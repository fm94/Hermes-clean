import type { PluginUpdateAllTranslations } from './types_plugin_update'

/** Plugins tab: "Update all" and the auto-update switch. */
export const zhHantPluginUpdateAll: PluginUpdateAllTranslations = {
  updateAll: '',
  updatingAll: '…',
  updateAllTip: '',
  updateAllDone: (updated: number, review: number, failed: number) =>
    ` ${updated} ` + (review ? `${review} ` : '') + (failed ? `${failed} ` : ''),
  updateAllNone: '',
  updateAllFailed: '',
  checkForUpdates: '',
  checkingForUpdates: '…',
  updatesAvailable: (count: number) => ` ${count} `,
  checkFailed: '',
  checkUnsupported: ' Hermes ',
  autoUpdate: '',
  autoUpdateTip: (hours: number) =>
    ` ${hours} `,
  autoUpdateFailed: ''
}
