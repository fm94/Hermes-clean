import type { Translations } from './types'
import type { DataPolicyErrorCopy } from './types_data_policy'

type ThreadCopy = Translations['assistant']['thread']

// Error-card copy outside the per-code entries (lib/error-surface-copy.ts): the layer fallbacks used when a
// failure code has no own entry, and the data_policy_denied free-model card with its action labels.
// Partial like the rest of this locale: an untranslated layer falls back to English.
export const zhErrorCard: Pick<ThreadCopy, keyof DataPolicyErrorCopy> & {
  [K in 'errorLayerBodies' | 'errorLayers']: Partial<ThreadCopy[K]>
} = {
  errorUpgradePlan: '',
  errorChooseCompressionModel: '',
  errorDataPolicyFreeModel: {
    title: '',
    body: ''
  },
  errorLayers: {
    auth: '',
    billing: '',
    disk: '',
    endpoint: '',
    gateway: '',
    generic: '',
    provider: '',
    runtime: '',
    streaming: ''
  },
  errorLayerBodies: {
    generic: 'Hermes ',
    provider: 'AI ',
    endpoint: 'Hermes ',
    streaming: ''
  }
}
