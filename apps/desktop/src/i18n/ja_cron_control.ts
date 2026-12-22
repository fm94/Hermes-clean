import type { CronControlCopy } from './types_cron_control'

export const jaCronControl: CronControlCopy = {
  stop: '',
  stopping: '…',
  stopped: 'をキャンセルしました',
  finishedFirst: 'するにがしました',
  nothingToStop: 'のジョブはありません',
  failedStop: 'をできませんでした',
  lastCancelled: (reason: string) => (reason ? `のはキャンセルされました: ${reason}` : 'のはキャンセルされました'),
  catchUpLabel: 'した',
  catchUpHint: 'Hermes がいていないにしたのい',
  catchUpChoices: {
    default: 'のにう',
    run: 'に1だけ',
    skip: 'スキップする'
  }
}
