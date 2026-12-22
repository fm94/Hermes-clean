import type { PluginUpdateAllTranslations } from './types_plugin_update'

/** Plugins tab: "Update all" and the auto-update switch. */
export const jaPluginUpdateAll: PluginUpdateAllTranslations = {
  updateAll: 'すべて',
  updatingAll: '…',
  updateAllTip: 'インストールみのすべてのプラグインをしなをします',
  updateAllDone: (updated: number, review: number, failed: number) =>
    `${updated} ` + (review ? `${review} はが` : '') + (failed ? `${failed} ` : ''),
  updateAllNone: 'すべてのプラグインはです',
  updateAllFailed: 'プラグインをできませんでした',
  checkForUpdates: 'を',
  checkingForUpdates: '…',
  updatesAvailable: (count: number) => `${count} のプラグインがあります`,
  checkFailed: 'をできませんでした',
  checkUnsupported: 'このバックエンドはプラグインのをできませんにするには Hermes をしてください',
  autoUpdate: '',
  autoUpdateTip: (hours: number) =>
    `ゲートウェイの${hours} ごとにプラグインのをでしますされたコードはしいセッションでみまれます`,
  autoUpdateFailed: 'プラグインのをできませんでした'
}
