import type { AuxTaskCopyMap } from './types_aux_tasks'

export const jaAuxTasks: AuxTaskCopyMap = {
  vision: { label: 'ビジョン', hint: '' },
  compression: { label: '', hint: 'コンテキストの' },
  approval: { label: '', hint: 'スマート' },
  mcp: { label: 'MCP', hint: 'MCP ツールルーティング' },
  title_generation: { label: 'タイトル', hint: 'セッションタイトル' },
  review: { label: 'レビュー', hint: '/review レビューサブエージェント' },
  voice_chat: { label: 'チャット', hint: 'モードの' },
  triage_specifier: { label: 'トリアージ', hint: 'カンバンの' },
  kanban_decomposer: { label: 'カンバン', hint: 'タスク' },
  profile_describer: { label: 'プロファイル', hint: 'プロファイルの' },
  curator: { label: 'キュレーター', hint: 'スキルレビュー' }
}
