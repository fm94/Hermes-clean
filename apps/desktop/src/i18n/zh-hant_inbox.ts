import type { InboxCopy } from './types_inbox'

export const zhHantInbox: InboxCopy = {
  title: '',
  unreadCount: (count: number) => `${count} `,
  loading: '…',
  loadFailed: '',
  emptyTitle: '',
  emptyDesc: '',
  running: '',
  unread: '',
  noPreview: '',
  refresh: '',
  refreshing: '…',
  marvendorawdFailed: '',
  newResultsTitle: (count: number) => `${count} `,
  newResultsBody: ''
}
