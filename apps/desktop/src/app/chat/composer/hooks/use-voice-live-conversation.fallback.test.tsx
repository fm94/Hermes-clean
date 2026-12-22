// @vitest-environment jsdom
import { act, cleanup, renderHook, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { type LiveEngineMode, parseVoiceLiveStatus, type VoiceLiveStatus } from '@/lib/voice-live'
import { notifyError } from '@/store/notifications'
import { autoFallbackMode } from '@/store/voice-live'

import { useVoiceLiveConversation } from './use-voice-live-conversation'

// Auto picks an engine because a credential is present, not because the vendor accepts it. When
// that session is refused, the conversation must move on to the next engine (or chained) instead
// of ending on "Could not start voice session"; a chosen engine still fails loudly.

const engines = vi.hoisted(() => ({ refused: new Set<string>(), started: [] as string[] }))

vi.mock('@/lib/voice-live-engines', () => {
  const engine = (mode: string) => ({
    create: () => ({
      close: vi.fn(),
      setMuted: vi.fn(),
      start: async () => {
        engines.started.push(mode)

        if (engines.refused.has(mode)) {
          throw new Error(`${mode} session creation failed (401)`)
        }
      }
    })
  })

  return {
    LIVE_ENGINES: {
      'vendord-live': engine('vendord-live'),
      'gpt-live': engine('gpt-live'),
      'vendore-live': engine('vendore-live')
    }
  }
})

vi.mock('@/store/notifications', () => ({ notify: vi.fn(), notifyError: vi.fn() }))

afterEach(() => {
  cleanup()
  engines.refused.clear()
  engines.started.length = 0
  vi.mocked(notifyError).mockClear()
})

const ready = { available: true, model: '', reason: null, source: null, voice: '' }

const STATUS: VoiceLiveStatus = {
  ...ready,
  engines: { 'vendord-live': ready, 'gpt-live': { ...ready, available: false }, 'vendore-live': ready },
  greeting: false,
  mode: 'vendore-live',
  selected: 'auto'
}

function mountLive(mode: LiveEngineMode, onStartFailed: (error: unknown, mode: LiveEngineMode) => boolean) {
  const onFatalError = vi.fn()

  const hook = renderHook(
    ({ engine }) =>
      useVoiceLiveConversation({
        busy: false,
        consumePendingResponse: vi.fn(),
        enabled: true,
        mode: engine,
        onFatalError,
        onStartFailed,
        onSubmit: vi.fn(),
        pendingResponse: () => null,
        seedHistory: () => []
      }),
    { initialProps: { engine: mode } }
  )

  return { hook, onFatalError }
}

describe('useVoiceLiveConversation — Auto falls back when an engine refuses', () => {
  it('moves the call to the next engine with a credential and reports no start failure', async () => {
    engines.refused.add('vendore-live')
    const refused: LiveEngineMode[] = []
    let rerender: (props: { engine: LiveEngineMode }) => void = () => undefined

    const live = mountLive('vendore-live', (_error, mode) => {
      refused.push(mode)
      const next = autoFallbackMode(STATUS, refused)
      expect(next).toBe('vendord-live')
      rerender({ engine: next as LiveEngineMode })

      return true
    })

    rerender = live.hook.rerender

    await act(async () => {
      await live.hook.result.current.start()
    })

    await waitFor(() => expect(engines.started).toEqual(['vendore-live', 'vendord-live']))
    expect(notifyError).not.toHaveBeenCalled()
    expect(live.onFatalError).not.toHaveBeenCalled()
    // Every engine with a credential refused: Auto ends on chained, never on a dead call.
    expect(autoFallbackMode(STATUS, ['vendore-live', 'vendord-live'])).toBe('chained')
  })

  it('retries only the backend Auto candidates, and never Vendorz on an older gateway', () => {
    const status = parseVoiceLiveStatus({ ...STATUS, auto_candidates: ['vendore-live'] })

    expect(autoFallbackMode(status, ['vendore-live'])).toBe('chained')
    expect(autoFallbackMode(parseVoiceLiveStatus({ ...STATUS, auto_candidates: [] }), [])).toBe('chained')

    const legacy = parseVoiceLiveStatus({ ...STATUS, engines: { ...STATUS.engines, 'vendorz-live': ready } })

    expect(autoFallbackMode(legacy, ['vendore-live', 'vendord-live'])).toBe('chained')
  })

  it('still fails loudly for an engine the user chose', async () => {
    engines.refused.add('vendore-live')
    const live = mountLive('vendore-live', () => false)

    await act(async () => {
      await live.hook.result.current.start()
    })

    await waitFor(() => expect(live.onFatalError).toHaveBeenCalledTimes(1))
    expect(vi.mocked(notifyError).mock.calls[0][0]).toEqual(new Error('vendore-live session creation failed (401)'))
    expect(engines.started).toEqual(['vendore-live'])
  })
})
