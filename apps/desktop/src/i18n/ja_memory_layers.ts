import type { MemoryLayersTranslations } from './types_memory_layers'

export const jaMemoryLayers: MemoryLayersTranslations = {
  activeProvider: 'なメモリプロバイダー',
  selectedProvider: 'のメモリプロバイダー',
  selectedDesc: current => `まだではありませんこのがされるまでセッションは ${current} をいけます`,
  builtinMemory: 'みみメモリのみ',
  noProvider: 'なし — みみメモリのみ',
  noProviderDesc:
    'Hermes はのみみレイヤーのみをしますするには › メモリとコンテキストでプロバイダーをしてください',
  providerDesc: name => `${name} はみみレイヤーにえてすべてのセッションにのをします`,
  providerNotReadyDesc: name =>
    `${name} はみのプロバイダーですがができるまではされませんみみレイヤーはどちらのもします`,
  providerUnknownDesc: name =>
    `${name} はみのプロバイダーですができているかを Hermes はみれませんでした`,
  statusUnavailable: 'メモリのをできません',
  statusUnavailableDesc: 'どのメモリプロバイダーがかまたができているかをみれませんでした',
  retry: '',
  status: {
    ready: '',
    needs_config: 'が',
    unavailable: '',
    missing: 'インストール'
  },
  builtinLayer: 'みみレイヤー',
  onByDefault: 'でオン',
  on: 'オン',
  off: 'オフ',
  onlyFile: file => `${file} のみ`,
  builtinDesc:
    'MEMORY.md と USER.md はプロバイダーとはの Hermes のメモリですどちらもでセッションにみまれ › メモリとコンテキストのメモリとユーザープロファイルのりえでそれぞれオフにできますプロバイダーはこのレイヤーにされるものできえることはありません'
}
