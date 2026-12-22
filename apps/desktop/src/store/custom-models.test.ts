// @vitest-environment jsdom
import type { ModelOptionProvider } from '@hermes/shared'
import { beforeEach, describe, expect, it } from 'vitest'

import {
  $customModels,
  addCustomModel,
  customModelCandidate,
  resetModelVisibilityKeepingCustoms,
  withCustomModels
} from './custom-models'
import {
  $knownModels,
  $visibleModels,
  defaultVisibleKeys,
  effectiveVisibleKeys,
  modelVisibilityKey,
  setVisibleModels
} from './model-visibility'

const provider = (slug: string, models: string[]): ModelOptionProvider => ({
  models,
  name: slug,
  slug
})

describe('custom models', () => {
  it('offers a typed id only while no provider lists it', () => {
    const providers = [provider('vendorc', ['openai/gpt-5'])]

    expect(customModelCandidate('acme/model-x', providers)).toBe('acme/model-x')
    expect(customModelCandidate('OpenAI/GPT-5', providers)).toBeNull()
    expect(customModelCandidate('two words', providers)).toBeNull()
  })

  it('offers no custom id for search text that cannot be one, and keeps every id shape', () => {
    const providers = [provider('vendorc', ['openai/gpt-5'])]

    for (const text of ['สวัสดี', '模型', '!!!', '-', '/', '[1m]', 'model[1m]x', 'model[big]']) {
      expect(customModelCandidate(text, providers)).toBeNull()
    }

    for (const id of [
      '@cf/meta/llama-3-8b',
      'vendorag2.5:7b',
      'us.vendora.vendorb-3-5-sonnet-20241022-v2:0',
      'gpt-4o@2024',
      'vendorb-sonnet-4[1m]',
      'vendora/vendorb-opus-4.5[200k]'
    ]) {
      expect(customModelCandidate(id, providers)).toBe(id)
    }
  })

  it('appends each remembered id under its own provider and keeps the input when nothing applies', () => {
    const providers = [provider('vendorc', ['openai/gpt-5']), provider('nous', ['hermes-4'])]

    const customs = [
      { model: 'acme/model-x', provider: 'vendorc' },
      { model: 'hermes-4', provider: 'nous' },
      { model: 'ghost', provider: 'missing' }
    ]

    const merged = withCustomModels(providers, customs)

    expect(merged.map(row => row.models)).toEqual([['openai/gpt-5', 'acme/model-x'], ['hermes-4']])
    expect(merged[1]).toBe(providers[1])
    expect(withCustomModels(providers, [])).toBe(providers)
  })

  it('merges custom models into a usage-window Nous row too (window plans allow any model)', () => {
    const nous: ModelOptionProvider = {
      ...provider('nous', ['example/model-b']),
      plan_usage: { kind: 'usage_window', gauges: [] }
    }

    const merged = withCustomModels([nous], [{ model: 'acme/model-x', provider: 'nous' }])

    expect(merged[0]?.models).toEqual(['example/model-b', 'acme/model-x'])
  })
})

describe('resetModelVisibilityKeepingCustoms', () => {
  beforeEach(() => {
    window.localStorage.clear()
    $customModels.set([])
    $visibleModels.set(null)
    $knownModels.set(null)
  })

  // An aggregator row: defaults are its featured shortlist, which a typed id
  // (appended after the catalog) is never part of.
  const vendorc = (): ModelOptionProvider => ({
    ...provider('vendorc', ['openai/gpt-5', 'openai/gpt-6', 'vendora/vendorb-x']),
    featured_models: ['openai/gpt-6', 'vendora/vendorb-x']
  })

  const vendorag = provider('vendorag', ['vendorag3-coder'])

  it('clears the stale snapshot but keeps a custom model stored and shown', () => {
    const catalog = withCustomModels([vendorc(), vendorag], $customModels.get())

    addCustomModel('vendorc', 'acme/model-x', vendorc())
    // A curation saved while the snapshot machinery was live: gpt-6 was listed
    // (a featured default) but left hidden, so the snapshot counts it as judged
    // and the default rule never re-admits it.
    setVisibleModels(new Set([modelVisibilityKey('vendorc', 'acme/model-x')]), catalog)
    expect(
      effectiveVisibleKeys($visibleModels.get(), catalog).has(modelVisibilityKey('vendorc', 'openai/gpt-6'))
    ).toBe(false)

    resetModelVisibilityKeepingCustoms(catalog)

    const visible = effectiveVisibleKeys($visibleModels.get(), catalog)

    expect($customModels.get()).toEqual([{ model: 'acme/model-x', provider: 'vendorc' }])
    expect(window.localStorage.getItem('hermes.desktop.custom-models')).toContain('acme/model-x')
    expect(visible.has(modelVisibilityKey('vendorc', 'acme/model-x'))).toBe(true)

    for (const key of defaultVisibleKeys(catalog)) {
      expect(visible.has(key)).toBe(true)
    }

    // A provider with no custom model is not re-curated: it tracks live defaults.
    expect([...($visibleModels.get() ?? [])].some(key => key.startsWith('vendorag::'))).toBe(false)
  })

  it('returns to the uncustomized state when every custom model is already a default', () => {
    addCustomModel('vendorag', 'vendorag-next', vendorag)
    const catalog = withCustomModels([vendorc(), vendorag], $customModels.get())

    resetModelVisibilityKeepingCustoms(catalog)

    expect($visibleModels.get()).toBeNull()
    expect($knownModels.get()).toBeNull()
    expect(effectiveVisibleKeys(null, catalog).has(modelVisibilityKey('vendorag', 'vendorag-next'))).toBe(true)
  })
})
