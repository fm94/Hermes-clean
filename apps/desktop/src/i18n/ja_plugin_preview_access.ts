import type { PluginPreviewAccessTranslations } from './types_plugin_preview_access'

/** Copy for the preview-script consent prompt and the per-plugin grant list (Capabilities ▸ Plugins). */
export const jaPluginPreviewAccess: PluginPreviewAccessTranslations = {
  previewScriptPromptTitle: (plugin: string) => `${plugin} にこのページでスクリプトのをしますか`,
  previewScriptPromptBody: (plugin: string, origin: string) =>
    `${plugin} がプレビューブラウザーの ${origin} で JavaScript をしようとしています`,
  previewScriptPromptRisk: 'スクリプトはそのサイトのすべてをみり・できますログインのアカウントのページもまれます',
  previewScriptPromptRevokeHint: 'このサイトにのみされますスキルとツール ▸ プラグインでいつでもりせます',
  previewScriptAllow: 'このサイトで',
  previewScriptDeny: 'しない',
  previewScriptAccessLabel: 'ページスクリプト',
  previewScriptAccessNone: 'ページでスクリプトをするにします',
  previewScriptRevoke: (origin: string) => `${origin} へのアクセスをりす`,
  previewScriptRevoked: (plugin: string, origin: string) => `${plugin} は ${origin} でスクリプトをできなくなりました`,
  previewScriptRevokeUnsaved: (plugin: string, origin: string) =>
    `をできなかったためHermes をするまでのなです ${plugin} は ${origin} でブロックされています`
}
