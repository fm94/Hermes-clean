// Desktop-side /rollback /agents /config /history /save /export /import /timestamps lines
// (en_desktop_commands.ts is the source).
export const jaDesktopCommands = {
  error: (message: string) => `エラー: ${message}`,
  rollbackUsage: 'い: /rollback [list] | diff <n|hash> | <n|hash> [file] [--all]',
  checkpointsDisabled:
    'このセッションではチェックポイントがになっていませんconfig.yaml で checkpoints.enabled をしてください',
  checkpointsEmpty: 'このディレクトリにはまだチェックポイントがありません',
  checkpointsHeader: 'チェックポイントしい:',
  checkpointsHint:
    '/rollback <n> [file] でします--all をけるとのもきします/rollback diff <n> でプレビューできます',
  noDiff: 'そのチェックポイントのはありません',
  rollbackFailed: (error: string) => `ロールバックにしました: ${error}`,
  unknownError: 'なエラー',
  restored: (hash: string) => (hash ? `チェックポイント ${hash} をしました` : 'チェックポイントをしました'),
  rewound: (count: string) => `このから ${count} のメッセージをきしました`,
  reopenForRewind: 'きしたをするにはこのチャットをきしてください',
  agentsEmpty: 'このチャットにのサブエージェントやバックグラウンドプロセスはありません',
  subagentsHeader: (count: string) => `サブエージェント${count}:`,
  subagentFallback: 'サブエージェント',
  statusRunning: '',
  toolCalls: (count: string) => `ツールびし ${count} `,
  processesHeader: (count: string) => `バックグラウンドプロセス${count}:`,
  configHeader: 'りけののみそれはされません:',
  configDefaults: '',
  configFooter:
    'でするかゲートウェイのホストで `hermes config edit` をって config.yaml をしてください',
  historyHeader: (count: string) => `${count} のメッセージ:`,
  historyEmpty: 'まだメッセージはありません',
  historyYou: 'あなた',
  historyHermes: 'Hermes',
  saveUsage: 'い: /save [json|md|html] [filename] [redact]',
  backupUsage: 'い: /backup export [profile] | /backup import — /backup snapshot はターミナルでします',
  saveLegacyRefused:
    'されませんでした: このゲートウェイは・ファイル・JSON のコピーをきせませんゲートウェイをするかオプションなしで /save をしてゲートウェイのホストにの JSON をきんでください',
  savedOnHost: (path: string) => `ゲートウェイのホストにしました: ${path}`,
  unknownPath: 'パス',
  saveUnsupported: 'エラー: このデスクトップはファイルをできません',
  saveDialogTitle: 'を',
  savedTo: (path: string) => `を ${path} にしました`,
  saveCancelled: 'されませんでしたキャンセル',
  exportRemote:
    '/export はゲートウェイのホストからプロファイルをパッケージしますがそのホストはこのコンピューターではありませんそのホストで `hermes profile export` をしてください',
  importRemote:
    '/import はゲートウェイのホストにプロファイルをインストールしますがそのホストはこのコンピューターではありませんそのホストで `hermes profile import <archive>` をしてください',
  timestampsUsage: 'い: /timestamps [on|off|status]',
  timestampsOn: 'タイムスタンプ: オンこのウィンドウのみするには config.yaml で display.timestamps を',
  timestampsOff: 'タイムスタンプ: オフこのウィンドウのみするには config.yaml で display.timestamps を'
}
