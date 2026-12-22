import type { ClarifyCopy } from './types_clarify'

export const jaClarify: Partial<ClarifyCopy> = {
  notReady: 'リクエストはまだできていません',
  gatewayDisconnected: 'Hermes ゲートウェイがされていません',
  sendFailed: 'をできませんでした',
  loadingQuestion: 'をみみ…',
  other: 'そのを',
  placeholder: 'を…',
  skip: 'スキップ',
  skipped: 'スキップみ',
  noAnswer: 'なし',
  confirmAndContinueLabel: 'して',
  singleSelectHint: '1つぶ',
  multiSelectHint: 'するものをすべて',
  oneQuestion: '1',
  questionProgress: (answered, total) => `${total}${answered}み`,
  notDelivered:
    'このはアプリにかなかったためここではできませんをしてターンをしチャットでしてください'
}
