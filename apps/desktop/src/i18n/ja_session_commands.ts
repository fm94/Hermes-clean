// Typed /undo /retry /steer /queue lines (en_session_commands.ts is the source).
export const jaSessionCommands = {
  undoUsage: 'い: /undo [N]',
  undoNothing: 'にすものはありません',
  undidOne: (count: string) => `${count} のメッセージをにしました — したメッセージはにあります`,
  undidOther: (count: string) => `${count} のメッセージをにしました — したメッセージはにあります`,
  retryNothing: 'するものはありません',
  retryUnsupported: '/retry: メディアやなコンテンツをむターンはできません',
  busy: (command: string) =>
    `セッションがです — Hermes はまだですにのをしてからボタンまたはターミナルでは Ctrl+C/${command} をしてください`,
  titleSet: (title: string, queued: boolean) => `セッションのタイトルをしました: ${title}${queued ? 'セッションのに' : ''}`,
  titleCleared: 'セッションのタイトルをしました',
  busyCompressing: (command: string) =>
    `セッションがです — /compress をですしたら /${command} をしてください`,
  steerUsage: 'い: /steer <プロンプト>',
  steerQueued: (preview: string) => `をしました — のツールびしのにきます: ${preview}`,
  steerNoActiveTurn: (preview: string) => `のターンがありません — のターンにしました: ${preview}`,
  steerRejected: 'はされました — のターンがないためのターンにしました',
  queued: (preview: string) => `キューに: ${preview}`,
  queueFailed: 'メッセージをキューにできませんでした',
  countOne: (count: string) => `キューのメッセージ ${count} `,
  countOther: (count: string) => `キューのメッセージ ${count} `,
  queueEditKeptTitle: 'キューのメッセージはされていません',
  queueEditKept: 'をするにされたかされましたしたテキストはにあります',
  queueEditUnconfirmedTitle: 'をできません',
  queueEditUnconfirmed: 'Hermes はをできませんでしたもうするとじをしますにキューにることはありません'
}
