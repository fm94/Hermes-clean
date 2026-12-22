import type { Translations } from './types'
import type { DataPolicyErrorCopy } from './types_data_policy'

type ThreadCopy = Translations['assistant']['thread']

// Error-card copy outside the per-code entries (lib/error-surface-copy.ts): the layer fallbacks used when a
// failure code has no own entry, and the data_policy_denied free-model card with its action labels.
// Partial like the rest of this locale: an untranslated layer falls back to English.
export const jaErrorCard: Pick<ThreadCopy, keyof DataPolicyErrorCopy> & {
  [K in 'errorLayerBodies' | 'errorLayers']: Partial<ThreadCopy[K]>
} = {
  errorUpgradePlan: 'プランをアップグレード',
  errorChooseCompressionModel: 'モデルをぶ',
  errorDataPolicyFreeModel: {
    title: 'モデルはこのチャットをめません',
    body: 'このチャットにはみアプリのがまれておりモデルはあなたのデータでするがありますアップグレードしてしないモデルをうかそのをまないしいチャットをしてください'
  },
  errorLayers: {
    auth: 'エラー',
    billing: 'クレジット',
    disk: 'ディスク',
    endpoint: 'カスタムエンドポイントのエラー',
    gateway: 'メッセージをできませんでした',
    generic: 'ターンがしました',
    provider: 'プロバイダーのエラー',
    runtime: 'ローカルランタイムのエラー',
    streaming: 'ストリーミングのエラー'
  },
  errorLayerBodies: {
    generic:
      'Hermes のにがしましたしてくださいがくはエラーをコピーしてください',
    provider:
      'AI サービスがリクエストをできませんでしたしってするかプロバイダーをりえてください',
    endpoint: 'カスタムモデルサーバーにできませんサーバーがしているかしメッセージをしてください',
    streaming: 'がするにがれましたしてもうしてください'
  }
}
