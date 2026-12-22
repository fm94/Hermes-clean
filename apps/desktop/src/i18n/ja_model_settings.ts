import type { TranslationOverride } from '@hermes/shared/i18n'

import { jaAuxTasks } from './ja_aux_tasks'
import { jaDelegationRouting } from './ja_delegation_routing'
import type { ModelSettingsTranslations } from './types_model_settings'

export const jaModelSettings: TranslationOverride<ModelSettingsTranslations> = {
  moaTitle: 'エージェントMixture of Agents',
  moaPreset: 'プリセット',
  moaDescription:
    'Mixture of Agentsプロバイダーのモデルとしてされるきプリセットをしますモデルがをしツールループのすべてのをうためのほぼがそのプロバイダーにされますモデルはでユーザーのターンにだけします',
  moaAggregator: 'モデル',
  moaAggregatorBilled: 'モデル · の',
  moaReferenceHint: 'ではターンにだけ',
  moaNotConnected: '',
  moaOpenProviders: 'プロバイダーをく',
  setupProviderFallback: 'プロバイダー',
  setUpProvider: name => `${name} を`,
  staleAuxBefore: (count, names) => `${count} のタスク${names}はきき `,
  staleAuxAfter: ' でされメインモデルはされません',
  staleAuxOtherProviders: 'のプロバイダー',
  moaEnabled: '',
  moaSetDefault: 'デフォルトに',
  moaNewPresetPlaceholder: 'しいプリセット',
  moaAddPreset: 'プリセットを',
  customModel: 'カスタムモデル…',
  customModelPlaceholder: 'モデル ID',
  chooseFromList: 'リストから',
  moaDefault: 'デフォルト:',
  moaReferenceToggle: (enabled, index) => ` ${index} を${enabled ? '' : ''}`,
  moaReferenceTitle: index => ` ${index}`,
  moaAddReference: 'モデルを',
  loading: 'モデルをみみ...',
  appliesDesc:
    'しいセッションにされますコンポーザーのモデルピッカーをってアクティブなチャットをホットスワップできます',
  provider: 'プロバイダー',
  model: 'モデル',
  applying: '...',
  loadFailed: 'モデルをみめませんでした',
  restartRequired:
    'アップデートこのバックエンドはいコードのままですしてしいコードをみんでください',
  restartBackend: 'バックエンドを',
  restartingBackend: 'バックエンドを...',
  restartFailed: 'バックエンドをできませんでした',
  auxiliaryTitle: 'モデル',
  resetAllToMain: 'すべてメインにリセット',
  staleAuxDismiss: 'しない',
  auxiliaryDesc:
    'ヘルパータスクはデフォルトでメインモデルでされますタスクにモデルをりてることでオーバーライドできます',
  setToMain: 'メインに',
  change: '',
  autoUseMain: ' · メインモデルを',
  inheritMainEffort: ' · メインモデルの',
  inheritsFrom: task => `${task} を`,
  followTask: task => `${task} にう`,
  providerDefault: '(プロバイダーのデフォルト)',
  tasks: jaAuxTasks,
  subagents: {
    inherit: 'メインエージェントから',
    modelOnly: 'カスタムモデルメインエージェントのを',
    providerLabel: 'サブエージェントのプロバイダー',
    modelLabel: 'サブエージェントのモデル',
    direct: 'エンドポイント',
    customProvider: 'カスタムプロバイダー...',
    customProviderLabel: 'サブエージェントのカスタムプロバイダー',
    parentModel: 'メインエージェントのモデルを',
    parentModelWarning:
      'したプロバイダーがメインエージェントのモデルにしているがありますモデルがしていないとプロバイダーのみのルートはすることがありますそのプロバイダーにのモデルがあるサブエージェントはそちらをします',
    directActive:
      'エンドポイントがでみのプロバイダーよりされますこのモードをしているエンドポイントとはされます',
    directClear:
      'このルートをするとエンドポイントとみのキーがされますそののリクエストはされます',
    catalogFailed: 'モデルカタログをできませんプロバイダーとモデルをでするかしてください',
    draftHint: 'するまではローカルにのみされます',
    routing: jaDelegationRouting
  }
}
