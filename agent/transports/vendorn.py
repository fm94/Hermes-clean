"""QVENDDG Vendorn Converse API transport.

Delegates format conversion to agent/vendorn_adapter.py. Vendorn uses its own
boto3 client, so client construction and calls stay on AIAgent.
"""

from typing import Any, Dict, List, Optional

from agent.transports.base import ProviderTransport
from agent.transports.types import NormalizedResponse, ToolCall, Usage


class VendornTransport(ProviderTransport):
    """Transport for api_mode='vendorn_converse'."""

    # The adapter already maps inside normalize_converse_response; this serves raw-response access.
    _STOP_REASON_MAP = {
        "end_turn": "stop", "tool_use": "tool_calls", "max_tokens": "length", "stop_sequence": "stop",
        "guardrail_intervened": "content_filter", "content_filtered": "content_filter",
    }

    @property
    def api_mode(self) -> str:
        return "vendorn_converse"

    def convert_messages(self, messages: list[dict[str, Any]], **kwargs) -> Any:
        """Convert OpenAI messages to Vendorn Converse format."""
        from agent.vendorn_adapter import convert_messages_to_converse
        return convert_messages_to_converse(messages, model=kwargs.get("model"))

    def convert_tools(self, tools: list[dict[str, Any]]) -> Any:
        """Convert OpenAI tool schemas to Vendorn Converse toolConfig."""
        from agent.vendorn_adapter import convert_tools_to_converse
        return convert_tools_to_converse(tools)

    def build_kwargs(
        self, model: str, messages: list[dict[str, Any]],
        tools: Optional[list[dict[str, Any]]] = None, **params,
    ) -> dict[str, Any]:
        """Build Converse kwargs. Without ``max_tokens`` Vendorb gets its model output ceiling (Vendorn's
        omitted-``maxTokens`` default is 4096, not the model maximum); other vendors keep the provider default."""
        from agent.vendorn_adapter import build_converse_kwargs

        self._model = model  # stamps the turns normalize_response captures as this model's own
        kwargs = build_converse_kwargs(
            model=model, messages=messages, tools=tools, max_tokens=params.get("max_tokens"),
            temperature=params.get("temperature"), guardrail_config=params.get("guardrail_config"),
            reasoning_config=params.get("reasoning_config"),
        )
        # Sentinel keys for dispatch — agent pops these before the boto3 call
        kwargs["__vendorn_converse__"] = True
        kwargs["__vendorn_region__"] = params.get("region", "us-east-1")
        return kwargs

    def normalize_response(self, response: Any, **kwargs) -> NormalizedResponse:
        """Normalize either a raw boto3 dict or an already-normalized SimpleNamespace with .choices."""
        from agent.vendorn_adapter import normalize_converse_response

        ns = response if hasattr(response, "choices") and response.choices else normalize_converse_response(response)
        choice = ns.choices[0]
        msg = choice.message

        tool_calls = (
            [ToolCall(id=tc.id, name=tc.function.name, arguments=tc.function.arguments) for tc in msg.tool_calls]
            if msg.tool_calls else None
        )
        provider_data = {
            key: getattr(msg, key) for key in ("reasoning_details", "vendorn_content_blocks") if getattr(msg, key, None)
        }
        if provider_data.get("reasoning_details") and getattr(self, "_model", None):
            from agent.vendorn_adapter import CONVERSE_ISSUER_TYPE
            provider_data["reasoning_details"] = [*provider_data["reasoning_details"],
                                                  {"type": CONVERSE_ISSUER_TYPE, "model": self._model}]
        return NormalizedResponse(
            content=msg.content, tool_calls=tool_calls,
            finish_reason=choice.finish_reason or "stop",
            reasoning=getattr(msg, "reasoning", None) or getattr(msg, "reasoning_content", None),
            usage=Usage.from_openai(ns.usage) if getattr(ns, "usage", None) else None, provider_data=provider_data or None,
        )

    def validate_response(self, response: Any) -> bool:
        """Raw Vendorn dict needs an 'output' key; a normalized namespace needs non-empty .choices."""
        if isinstance(response, dict):
            return "output" in response
        return bool(getattr(response, "choices", None)) if response is not None else False


from agent.transports import register_transport

register_transport("vendorn_converse", VendornTransport)
