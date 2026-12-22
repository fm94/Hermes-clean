import type { MemoryLayersTranslations } from './types_memory_layers'

export const zhHantMemoryLayers: MemoryLayersTranslations = {
  activeProvider: '',
  selectedProvider: '',
  selectedDesc: current => ` ${current}`,
  builtinMemory: '',
  noProvider: ' — ',
  noProviderDesc: 'Hermes   ›  ',
  providerDesc: name => `${name} `,
  providerNotReadyDesc: name => `${name} `,
  providerUnknownDesc: name => `${name} Hermes `,
  statusUnavailable: '',
  statusUnavailableDesc: '',
  retry: '',
  status: {
    ready: '',
    needs_config: '',
    unavailable: '',
    missing: ''
  },
  builtinLayer: '',
  onByDefault: '',
  on: '',
  off: '',
  onlyFile: file => ` ${file}`,
  builtinDesc:
    'MEMORY.md  USER.md  Hermes   ›  '
}
