import type { PluginPreviewAccessTranslations } from './types_plugin_preview_access'

/** Copy for the preview-script consent prompt and the per-plugin grant list (Capabilities ▸ Plugins). */
export const zhHantPluginPreviewAccess: PluginPreviewAccessTranslations = {
  previewScriptPromptTitle: (plugin: string) => ` ${plugin} `,
  previewScriptPromptBody: (plugin: string, origin: string) =>
    `${plugin}  ${origin}  JavaScript`,
  previewScriptPromptRisk: '',
  previewScriptPromptRevokeHint: '  ▸  ',
  previewScriptAllow: '',
  previewScriptDeny: '',
  previewScriptAccessLabel: '',
  previewScriptAccessNone: '',
  previewScriptRevoke: (origin: string) => ` ${origin} `,
  previewScriptRevoked: (plugin: string, origin: string) => `${plugin}  ${origin} `,
  previewScriptRevokeUnsaved: (plugin: string, origin: string) =>
    ` Hermes  ${plugin}  ${origin} `
}
