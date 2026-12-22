import type { ClarifyCopy } from './types_clarify'

export const zhClarify: Partial<ClarifyCopy> = {
  notReady: '',
  gatewayDisconnected: 'Hermes ',
  sendFailed: '',
  loadingQuestion: '…',
  other: ' ()',
  placeholder: '…',
  skip: '',
  skipped: '',
  noAnswer: '',
  confirmAndContinueLabel: '',
  singleSelectHint: '',
  multiSelectHint: '',
  oneQuestion: '1 ',
  questionProgress: (answered, total) => ` ${answered}/${total}`,
  notDelivered: ''
}
