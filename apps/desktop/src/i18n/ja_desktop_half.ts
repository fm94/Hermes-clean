import type { DesktopHalfMismatchTranslations } from './types_plugin_update'

/** Plugins: an agent's package differs from the app's one copy of its desktop half. */
export const jaDesktopHalf: DesktopHalfMismatchTranslations = {
  desktopHalfMismatch: (agent, agentVersion, appVersion) =>
    `${agent} は ${agentVersion} · アプリは ${appVersion} を`,
  useDesktopHalfInApp: version => `アプリで ${version} をう`,
  desktopHalfInApp: (name, version) => `アプリは ${name} ${version} をしています`,
  desktopHalfAdoptFailed: name => `アプリの ${name} をりえられませんでした`,
  desktopHalfRefused: (name, reason) =>
    `アプリは ${name} ののコピーをしました: パッケージのしいデスクトップはされました (${reason})`
}
