import type { TranslationOverride } from '@hermes/shared/i18n'

import type { Translations } from './types'

// The Markdown preview's Export menu (`preview.reportExport`).
export const zhHantReportExport: TranslationOverride<Translations['preview']['reportExport']> = {
  button: '',
  tip: ' MarkdownWord  PDF',
  title: '',
  snapshotNote: '',
  checking: '…',
  formats: { md: 'Markdown (.md)', docx: 'Word (.docx)', pdf: 'PDF (.pdf)' },
  reasons: {
    documents_env_missing: ' Hermes ',
    python_docx_missing: ' python-docx',
    needs_word: ' Word ',
    libreoffice_missing: ' LibreOffice',
    remote_workspace: ' SSH  Hermes ',
    not_written: ''
  },
  unsupported: ' Hermes ',
  preflightFailed: '',
  exportAction: count => ` ${count} `,
  exporting: '…',
  doneTitle: '',
  doneMessage: (files, folder) => `${files} ${folder}`,
  skipped: items => `${items}`,
  unverified: formats => `${formats}`,
  openPdf: ' PDF',
  openCopy: '',
  showInFolder: '',
  failedTitle: ''
}
