// Typed /undo /retry /steer /queue lines (en_session_commands.ts is the source).
export const zhSessionCommands = {
  undoUsage: '/undo [N]',
  undoNothing: '',
  undidOne: (count: string) => ` ${count}  — `,
  undidOther: (count: string) => ` ${count}  — `,
  retryNothing: '',
  retryUnsupported: '/retry',
  busy: (command: string) =>
    ` — Hermes Stop  Ctrl+C /${command}`,
  titleSet: (title: string, queued: boolean) => `${title}${queued ? '' : ''}`,
  titleCleared: '',
  busyCompressing: (command: string) =>
    ` —  /compress /${command}`,
  steerUsage: '/steer <>',
  steerQueued: (preview: string) => ` — “${preview}”`,
  steerNoActiveTurn: (preview: string) => ` — “${preview}”`,
  steerRejected: ' — ',
  queued: (preview: string) => `“${preview}”`,
  queueFailed: '',
  countOne: (count: string) => `${count} `,
  countOther: (count: string) => `${count} `,
  queueEditKeptTitle: '',
  queueEditKept: '',
  queueEditUnconfirmedTitle: '',
  queueEditUnconfirmed: 'Hermes '
}
