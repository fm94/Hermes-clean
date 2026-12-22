import { act, cleanup } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  $currentModel,
  $currentProvider,
  setCurrentModel,
  setCurrentModelSource,
  setCurrentProvider
} from '@/store/session'

import { type MessageStreamHarness, renderMessageStream } from './test-harness'

let stream: MessageStreamHarness

function mountStream(activeSessionId: string | null) {
  stream = renderMessageStream(activeSessionId)
}

describe('session.info does not clobber composer model selection', () => {
  beforeEach(() => {
    setCurrentModel('vendorad-v4-flash')
    setCurrentProvider('vendorad')
    setCurrentModelSource('manual')
  })

  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
    setCurrentModel('')
    setCurrentProvider('')
    setCurrentModelSource('')
  })

  it('keeps a sticky manual pick when a global session.info carries the profile default', () => {
    mountStream(null)

    act(() =>
      stream.handleEvent({
        payload: { model: 'vendorad-chat', provider: 'vendorad' },
        type: 'session.info'
      })
    )

    expect($currentModel.get()).toBe('vendorad-v4-flash')
    expect($currentProvider.get()).toBe('vendorad')
  })
})
