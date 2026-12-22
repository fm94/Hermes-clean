import type { TranslationOverride } from '@hermes/shared/i18n'

import type { Translations } from './types'

// The Markdown preview's Export menu (`preview.reportExport`).
export const jaReportExport: TranslationOverride<Translations['preview']['reportExport']> = {
  button: 'エクスポート',
  tip: 'このレポートを MarkdownWordPDF でエクスポート',
  title: 'このバージョンをエクスポート',
  snapshotNote: 'ここにされているテキストをファイルののフォルダーにエクスポートします',
  checking: 'このコンピューターでエクスポートできるをしています…',
  formats: { md: 'Markdown (.md)', docx: 'Word (.docx)', pdf: 'PDF (.pdf)' },
  reasons: {
    documents_env_missing: 'ドキュメントがですHermes にセットアップをしてください',
    python_docx_missing: 'python-docx がインストールされていません',
    needs_word: 'Word エクスポートがですができません',
    libreoffice_missing: 'LibreOffice がインストールされていません',
    remote_workspace: 'このファイルは SSH ワークスペースにありますエクスポートは Hermes がしているコンピューターでされます',
    not_written: 'このはきされませんでした'
  },
  unsupported: 'このバックエンドはレポートをエクスポートできませんHermes をするとできます',
  preflightFailed: 'なをできませんでした',
  exportAction: count => `${count} をエクスポート`,
  exporting: 'エクスポート…',
  doneTitle: 'レポートをエクスポートしました',
  doneMessage: (files, folder) => `${folder} に ${files}`,
  skipped: items => `エクスポートされなかった: ${items}`,
  unverified: formats => `リンクまたはがわれた: ${formats}`,
  openPdf: 'PDF をく',
  openCopy: 'コピーをく',
  showInFolder: 'フォルダーに',
  failedTitle: 'エクスポートにしました'
}
