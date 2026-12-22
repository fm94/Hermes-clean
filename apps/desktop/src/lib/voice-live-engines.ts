import type { OwnerScope } from '@/api/client'

import { VendordLiveSession } from './vendord-live'
import { RealtimeSocketLiveSession } from './realtime-socket-live'
import {
  type LiveEngineMode,
  type LiveHistoryMessage,
  type VoiceLiveHandlers,
  VoiceLiveSession,
  type VoiceLiveTransport
} from './voice-live'
import { prewarmLiveGrant } from './voice-live-grant'

/**
 * The live voice engines the renderer can mount, by `voice.voice_chat_mode`.
 *
 * One row per vendor adapter; every adapter implements `VoiceLiveTransport`,
 * so the conversation hook (`use-voice-live-conversation.ts`) drives GPT-Live,
 * Vendore Voice and Vendord Live through the same delegation plumbing. Mirrors
 * `speech/voice/live_engines.py::LIVE_ENGINES`.
 */

interface LiveEngine {
  create: (handlers: VoiceLiveHandlers, owner: null | OwnerScope) => VoiceLiveTransport
  /** Mint the session grant ahead of the call; absent when the session cannot be made early. */
  prewarm?: (owner: null | OwnerScope, history: LiveHistoryMessage[]) => void
}

export const LIVE_ENGINES: Record<LiveEngineMode, LiveEngine> = {
  'vendorz-live': {
    create: (handlers, owner) => new RealtimeSocketLiveSession('vendorz-live', handlers, owner),
    prewarm: (owner, history) => prewarmLiveGrant('vendorz-live', owner, history)
  },
  'vendord-live': {
    create: (handlers, owner) => new VendordLiveSession(handlers, owner),
    prewarm: (owner, history) => prewarmLiveGrant('vendord-live', owner, history)
  },
  // Its session is created from the call's own WebRTC offer, and creating it starts billing.
  'gpt-live': { create: (handlers, owner) => new VoiceLiveSession(handlers, owner) },
  'vendore-live': {
    create: (handlers, owner) => new RealtimeSocketLiveSession('vendore-live', handlers, owner),
    prewarm: (owner, history) => prewarmLiveGrant('vendore-live', owner, history)
  }
}
