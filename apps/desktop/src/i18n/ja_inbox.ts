import type { InboxCopy } from './types_inbox'

export const jaInbox: InboxCopy = {
  title: 'トレイ',
  unreadCount: (count: number) => ` ${count} `,
  loading: 'トレイをみみ…',
  loadFailed: 'トレイをみめませんでした',
  emptyTitle: 'まだはありません',
  emptyDesc: 'このトレイにはこのプロファイルのスケジュールみジョブがここにったがされますジョブのとのはスケジュールみジョブでできます',
  running: '',
  unread: '',
  noPreview: 'なしでしました',
  refresh: '',
  refreshing: '…',
  marvendorawdFailed: 'をにできませんでした',
  newResultsTitle: (count: number) => `スケジュールみジョブのしいが ${count} あります`,
  newResultsBody: 'トレイをいてしてください'
}
