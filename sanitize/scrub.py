#!/usr/bin/env python3
"""Replace provider / vendor names with unique neutral placeholders across the tree."""
import os, re, sys

ROOT = sys.argv[1] if len(sys.argv) > 1 else str(__import__("pathlib").Path(__file__).resolve().parents[1])
SKIP_DIRS = {".git", ".venv", "node_modules", "__pycache__"}
SKIP_PREFIX = ("plugins/model-providers/github-copilot/",)

GROUPS = [
    ["anthropic"], ["claude"], ["openrouter"], ["gemini"], ["grok"], ["xai"],
    ["mistral", "mistralai"], ["groq"], ["cerebras"], ["perplexity"], ["fireworks"],
    ["deepinfra"], ["huggingface", "hugging face"], ["bedrock"], ["vertex"], ["azure"],
    ["nvidia"], ["novita"], ["nebius"], ["upstage"], ["kilocode"], ["opencode"], ["cohere"],
    ["ollama"], ["lmstudio", "lm studio"], ["elevenlabs", "eleven labs"], ["firecrawl"],
    ["tavily"], ["openai-codex", "openai_codex", "openai codex"],
    ["deepseek"], ["moonshot"], ["kimi"], ["qwen"], ["dashscope"], ["zhipu"], ["glm"],
    ["minimax"], ["stepfun"], ["mimo"], ["baidu"], ["ernie"], ["alibaba"], ["tencent"],
    ["bytedance"], ["doubao"], ["volcengine"], ["siliconflow"], ["aliyun"], ["hunyuan"],
    ["xiaomi"], ["weixin"], ["wechat"], ["wecom"], ["qqbot"], ["dingtalk"], ["feishu"],
    ["yuanbao"], ["douyin"], ["xiaohongshu"], ["bilibili"], ["alipay"], ["taobao"],
    ["huawei"], ["zai"], ["arcee"], ["commandcode"],
]


def excel_col(i: int) -> str:
    s = ""
    i += 1
    while i:
        i, r = divmod(i - 1, 26)
        s = chr(97 + r) + s
    return s


tm = {}
for idx, grp in enumerate(GROUPS):
    base = "vendor" + excel_col(idx)
    for t in grp:
        tm[t.lower()] = base

_TOKS = sorted(tm, key=len, reverse=True)


def _style(s: str, base: str) -> str:
    if s.isupper():
        return base.upper()
    if s[0].isupper():
        return base.capitalize()
    return base


_WORD_PAT = re.compile(r"(?<![A-Za-z])(" + "|".join(re.escape(t) for t in _TOKS) + r")(?![A-Za-z])", re.IGNORECASE)
_ANY_PAT = re.compile("|".join(re.escape(t) for t in _TOKS), re.IGNORECASE)

SUB_EXCLUDE = {"zai", "ernie", "glm", "mimo", "kimi", "xai"}
_parts = []
for _t in _TOKS:
    if _t in SUB_EXCLUDE:
        continue
    if _t == "cohere":
        _parts.append(r"cohere(?!n(?:t|ce))")
    else:
        _parts.append(re.escape(_t))
_SUB_PAT = re.compile("(" + "|".join(_parts) + ")", re.IGNORECASE)


def _base_for(s: str):
    low = s.lower()
    b = tm.get(low)
    if b is None:
        for t in _TOKS:
            if low.startswith(t):
                b = tm[t]
                break
    return b


def word_pass(text: str) -> str:
    return _WORD_PAT.sub(lambda m: _style(m.group(1), tm[m.group(1).lower()]), text)


def sub_pass(text: str) -> str:
    if not _ANY_PAT.search(text):
        return text
    def rep(m):
        b = _base_for(m.group(1))
        return _style(m.group(1), b) if b else m.group(1)
    return _SUB_PAT.sub(rep, text)


_CLEANUP = [
    (re.compile(r"xai", re.IGNORECASE), "vendorf"),
    (re.compile(r"(?<!ha)kimi", re.IGNORECASE), "vendoraf"),
    (re.compile(r"mimo", re.IGNORECASE), "vendoram"),
    (re.compile(r"(?<!e)glm", re.IGNORECASE), "vendoraj"),
]


def _cleanup_pass(text: str) -> str:
    for pat, base in _CLEANUP:
        text = pat.sub(lambda m, b=base: _style(m.group(0), b), text)
    return text


def transform(text: str) -> str:
    if not _ANY_PAT.search(text):
        return text
    return _cleanup_pass(sub_pass(word_pass(text)))


if __name__ == "__main__":
    nfiles = 0
    for dp, dn, fn in os.walk(ROOT):
        dn[:] = [d for d in dn if d not in SKIP_DIRS]
        for f in fn:
            p = os.path.join(dp, f)
            relp = os.path.relpath(p, ROOT).replace(os.sep, "/")
            if any(relp.startswith(x) for x in SKIP_PREFIX):
                continue
            try:
                data = open(p, "rb").read()
            except Exception:
                continue
            if b"\x00" in data[:2000]:
                continue
            try:
                text = data.decode("utf-8")
            except UnicodeDecodeError:
                continue
            new = transform(text)
            if new != text:
                open(p, "w", encoding="utf-8").write(new)
                nfiles += 1
    print("content files scrubbed:", nfiles)
    renamed = 0
    for dp, dn, fn in os.walk(ROOT, topdown=False):
        if any(x in dp.split(os.sep) for x in SKIP_DIRS):
            continue
        for name in fn + dn:
            nn = transform(name)
            if nn != name and nn.strip():
                src = os.path.join(dp, name)
                dst = os.path.join(dp, nn)
                if os.path.exists(dst):
                    continue
                os.rename(src, dst)
                renamed += 1
    print("paths renamed:", renamed)
