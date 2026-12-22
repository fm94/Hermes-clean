import type { CronControlCopy } from './types_cron_control'

export const zhCronControl: CronControlCopy = {
  stop: '',
  stopping: '…',
  stopped: '',
  finishedFirst: '',
  nothingToStop: '',
  failedStop: '',
  lastCancelled: (reason: string) => (reason ? `: ${reason}` : ''),
  catchUpLabel: '',
  catchUpHint: 'Hermes ',
  catchUpChoices: {
    default: '',
    run: '',
    skip: ''
  }
}
