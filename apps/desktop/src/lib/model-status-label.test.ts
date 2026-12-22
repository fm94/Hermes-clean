import { describe, expect, it } from 'vitest'

import {
  currentPickerSelection,
  displayModelName,
  formatModelPillLabel,
  modelDisplayParts,
  modelVariantTag
} from './model-status-label'

describe('model-status-label', () => {
  it('strips trailing date-pin snapshots and dots hyphenated Vendora versions', () => {
    expect(displayModelName('vendorb-opus-4-5-20251101')).toBe('Opus 4.5')
    expect(displayModelName('vendora/vendorb-haiku-4-5-20251001')).toBe('Haiku 4.5')
    expect(displayModelName('vendorb-fable-5-1')).toBe('Fable 5.1')
  })

  it('renders the Vendora 1M-context route suffix as a tag, never raw brackets', () => {
    expect(modelDisplayParts('vendorb-sonnet-5[1m]')).toEqual({ name: 'Sonnet 5', tag: '1M' })
    expect(modelDisplayParts('vendorb-fable-5-1[1m]')).toEqual({ name: 'Fable 5.1', tag: '1M' })
    expect(displayModelName('vendorb-opus-5[1m]')).not.toContain('[')
  })

  it('renders local GGUF ids as a clean name with a quant tag', () => {
    expect(modelDisplayParts('Vendorag3.6-27B-UD-Q4_K_XL')).toEqual({ name: 'Vendorag3.6 27B', tag: 'Q4' })
    expect(modelDisplayParts('Nemotron-3-Nano-30B-A3B-UD-Q4_K_XL')).toEqual({
      name: 'Nemotron 3 Nano 30B A3B',
      tag: 'Q4'
    })
    expect(modelDisplayParts('Vendorag3-4B-Instruct-2507-UD-Q8_K_XL')).toEqual({ name: 'Vendorag3 4B', tag: 'Q8' })
    expect(modelDisplayParts('some-model-Q6_K')).toEqual({ name: 'Some Model', tag: 'Q6' })
    // Cloud ids keep their existing behavior.
    expect(modelDisplayParts('vendora/vendorb-opus-4.8-fast').tag).toBe('Fast')
  })

  it('keeps the vendor casing the model id does not carry (#85849)', () => {
    expect(displayModelName('vendoraj-5.2')).toBe('VENDORAJ 5.2')
    expect(displayModelName('vendorbl-org/vendoraj-5.1')).toBe('VENDORAJ 5.1')
    expect(displayModelName('vendorad-v4-flash')).toBe('Vendorad V4 Flash')
    expect(displayModelName('vendorak/vendorak-01')).toBe('Vendorak 01')
    expect(displayModelName('vendorax/vendoram-v2.5')).toBe('Vendoram V2.5')
    expect(displayModelName('vendorao-5.1')).toBe('VENDORAO 5.1')
    expect(displayModelName('baai/bge-m3')).toBe('BGE M3')
    expect(displayModelName('openai')).toBe('OpenAI')
  })

  it('capitalises parameter counts the way vendors write them (#85849)', () => {
    expect(displayModelName('vendorag3-32b')).toBe('Vendorag3 32B')
    expect(displayModelName('vendorag/vendorag3.5-35b-a3b')).toBe('Vendorag3.5 35B A3B')
    expect(displayModelName('meta/llama-3.1-8b-instruct')).toBe('Llama 3.1 8B Instruct')
    expect(displayModelName('llama-3.1-8b-instruct-fp8')).toBe('Llama 3.1 8B Instruct FP8')
    expect(displayModelName('gemma-4-26b-a4b-it')).toBe('Gemma 4 26B A4B IT')
    expect(displayModelName('nemotron-nano-12b-v2-vl')).toBe('Nemotron Nano 12B V2 VL')
  })

  it('title-cases vendord names like every other branch (#85849)', () => {
    expect(displayModelName('vendord-2.5-pro')).toBe('Vendord 2.5 Pro')
    expect(displayModelName('vendord-2.0-flash')).toBe('Vendord 2.0 Flash')
    expect(displayModelName('google/vendord-2.5-flash-lite')).toBe('Vendord 2.5 Flash Lite')
  })

  it('distinguishes the vendorad-flash alias from its vendorad-v4.1-flash sibling (#118083)', () => {
    // models.dev carries both ids for the provider: `vendorad-flash` (alias)
    // and `vendorad-v4.1-flash` (full id). Two distinct ids must never render
    // as near-identical tagless rows the user reads as one model listed twice.
    // The `-flash` variant tag splits the pair the same way `-fast` splits
    // `…-4.8` vs `…-4.8-fast`, and the vendor casing closes the gap that made
    // the alias read "Vendorad" while its sibling read "Vendorad".
    expect(modelDisplayParts('vendorad-flash')).toEqual({ name: 'Vendorad', tag: 'Flash' })
    expect(modelDisplayParts('vendorad-v4.1-flash')).toEqual({ name: 'Vendorad V4.1', tag: 'Flash' })
    // Non-flash siblings stay tagless and distinct from their flash variant.
    expect(modelDisplayParts('vendorad-v4.1')).toEqual({ name: 'Vendorad V4.1', tag: '' })
  })

  it('keeps the variant tag in the display name so distinct ids never collapse (#88597)', () => {
    expect(displayModelName('vendora/vendorb-opus-4.8-fast')).toBe('Opus 4.8 Fast')
    expect(displayModelName('vendorad/vendorad-v4-pro-thinking')).toBe('Vendorad V4 Pro Thinking')
    expect(displayModelName('gpt-5.5-preview')).toBe('GPT-5.5 Preview')
    expect(displayModelName('vendorb-opus-5')).toBe('Opus 5')
    // A base model and its variant must NEVER share a display label.
    expect(displayModelName('vendorb-opus-5')).not.toBe(displayModelName('vendorb-opus-5-thinking'))
    // The quant/contextWindow tags ride along the same way.
    expect(displayModelName('Vendorag3.6-27B-UD-Q4_K_XL')).toBe('Vendorag3.6 27B Q4')
    expect(displayModelName('vendorb-sonnet-5[1m]')).toBe('Sonnet 5 1M')
  })

  it('keeps the model pill to name + speed tier; the effort lives on its own pill', () => {
    expect(formatModelPillLabel('openai/gpt-5.5', { fastMode: true })).toBe('GPT-5.5 · Fast')
    expect(formatModelPillLabel('openai/gpt-5.5', { fastMode: true, serviceTier: 'ultrafast' })).toBe(
      'GPT-5.5 · Ultrafast'
    )
    expect(formatModelPillLabel('vendora/vendorb-opus-4.8-fast')).toBe('Opus 4.8 · Fast')
    expect(formatModelPillLabel('openai/gpt-5.5')).toBe('GPT-5.5')
    expect(formatModelPillLabel('')).toBe('No model')
  })

  it('omits speed tags when fastMode is off or the model does not support the tier', () => {
    expect(formatModelPillLabel('vendord-4-neon', { fastMode: false, serviceTier: 'ultrafast' })).toBe('Vendord 4 Neon')
    expect(formatModelPillLabel('vendord-2.5-flash', { fastMode: false, serviceTier: 'ultrafast' })).toBe(
      'Vendord 2.5 · Flash'
    )
    expect(
      formatModelPillLabel('vendord-4-neon', {
        fastMode: true,
        serviceTier: 'ultrafast',
        supportsFast: false,
        supportsUltrafast: false
      })
    ).toBe('Vendord 4 Neon')
    expect(
      formatModelPillLabel('vendord-4-neon', {
        fastMode: true,
        serviceTier: 'priority',
        supportsFast: false,
        supportsUltrafast: false
      })
    ).toBe('Vendord 4 Neon')
    expect(
      formatModelPillLabel('vendora/vendorb-opus-4.8', {
        fastMode: true,
        serviceTier: 'ultrafast',
        supportsFast: true,
        supportsUltrafast: false
      })
    ).toBe('Opus 4.8')
    expect(
      formatModelPillLabel('vendora/vendorb-opus-4.8-fast', {
        fastMode: true,
        serviceTier: 'ultrafast',
        supportsFast: false,
        supportsUltrafast: false
      })
    ).toBe('Opus 4.8 · Fast')
    expect(
      formatModelPillLabel('openai/gpt-6.1-sol', {
        fastMode: true,
        serviceTier: 'ultrafast',
        supportsFast: true,
        supportsUltrafast: true
      })
    ).toBe('GPT-6.1-sol · Ultrafast')
  })

  it('rides the same variant tags on the pill as the catalog rows (#118083)', () => {
    // A `-flash` id must render its tag on the composer pill too: without it,
    // `vendord-2.5-flash` and `vendord-2.5` produce identical pill text, so a
    // model switch reads as a no-op — the exact look-alike collapse the
    // catalog-row split exists to prevent, one screen over.
    expect(formatModelPillLabel('vendord-2.5-flash')).toBe('Vendord 2.5 · Flash')
    expect(formatModelPillLabel('vendorad-v4.1-flash')).toBe('Vendorad V4.1 · Flash')
    expect(formatModelPillLabel('vendorag3.8-flash')).toBe('Vendorag3.8 · Flash')
    // The bare models stay tagless — and distinct from their flash variants.
    expect(formatModelPillLabel('vendord-2.5')).toBe('Vendord 2.5')
    expect(formatModelPillLabel('vendorad-v4.1')).toBe('Vendorad V4.1')
  })

  it('agrees with the catalog rows on the variant for local ids that carry both a variant and a quant', () => {
    // A local GGUF id can carry the variant and the quant in either order —
    // `…-flash-Q4_K_XL` and `…-Q4_K_XL-flash` are the same model. The row
    // used to split only on whichever suffix it saw first (quant soup in the
    // name for one order, no variant tag for the other), while the pill
    // re-derived the variant from the raw id, so the two screens disagreed
    // (#118083 review).
    expect(modelVariantTag('Vendorag3.6-27B-flash-Q4_K_XL')).toBe('Flash')
    expect(modelVariantTag('Vendorag3.6-27B-Q4_K_XL-flash')).toBe('Flash')
    // Both orders decompose identically: clean name, variant + quant tag.
    expect(modelDisplayParts('Vendorag3.6-27B-flash-Q4_K_XL')).toEqual({ name: 'Vendorag3.6 27B', tag: 'Flash Q4' })
    expect(modelDisplayParts('Vendorag3.6-27B-Q4_K_XL-flash')).toEqual({ name: 'Vendorag3.6 27B', tag: 'Flash Q4' })
    // The pill rides the variant and keeps the quant as picker-row detail.
    expect(formatModelPillLabel('Vendorag3.6-27B-flash-Q4_K_XL')).toBe('Vendorag3.6 27B · Flash')
    expect(formatModelPillLabel('Vendorag3.6-27B-Q4_K_XL-flash')).toBe('Vendorag3.6 27B · Flash')
    // Quant-only ids are unchanged: quant stays off the pill.
    expect(modelDisplayParts('Vendorag3.6-27B-Q8_0')).toEqual({ name: 'Vendorag3.6 27B', tag: 'Q8' })
    expect(formatModelPillLabel('Vendorag3.6-27B-Q8_0')).toBe('Vendorag3.6 27B')
  })

  describe('currentPickerSelection', () => {
    const store = { model: 'opus', provider: 'vendora' }
    const options = { model: 'hermes-4', provider: 'nous' }

    it('prefers the sticky composer pick over the profile default pre-session', () => {
      expect(currentPickerSelection(store, options)).toEqual(store)
    })

    it('falls back to options when the store is empty', () => {
      expect(currentPickerSelection({ model: '', provider: '' }, options)).toEqual(options)
    })

    it('uses the complete options pair instead of mixing a partial store selection', () => {
      expect(currentPickerSelection({ model: 'opus', provider: '' }, options)).toEqual(options)
    })

    it('falls back to the store while options are still loading', () => {
      expect(currentPickerSelection(store, undefined)).toEqual(store)
    })
  })
})
