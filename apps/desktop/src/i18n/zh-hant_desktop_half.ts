import type { DesktopHalfMismatchTranslations } from './types_plugin_update'

/** Plugins: an agent's package differs from the app's one copy of its desktop half. */
export const zhHantDesktopHalf: DesktopHalfMismatchTranslations = {
  desktopHalfMismatch: (agent, agentVersion, appVersion) =>
    `${agent}  ${agentVersion} ·  ${appVersion}`,
  useDesktopHalfInApp: version => ` ${version}`,
  desktopHalfInApp: (name, version) => ` ${name} ${version}`,
  desktopHalfAdoptFailed: name => ` ${name}`,
  desktopHalfRefused: (name, reason) => ` ${name} ${reason}`
}
