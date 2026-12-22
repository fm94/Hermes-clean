/**
 * Plugin-scoped i18n for kanban — bundles shipped under the plugin id via
 * ctx.i18n.register (#67303), never touching core en.ts. usePluginI18n('kanban')
 * returns a stringly-typed t(key, …); `useKanban()` binds it to the message
 * SHAPE so components keep typed `k.newTask` / `k.moveTo(label)` access.
 */

import { type PluginLocaleBundles, type PluginTranslate, usePluginI18n } from '@hermes/plugin-sdk'
import { useMemo } from 'react'

type KanbanMessages = {
  nav: string
  openBoard: string
  /** Command label — shows in the ⌘K palette AND as the keybind panel row,
   *  so it carries the "Kanban: " prefix the palette convention wants. */
  newTaskCommand: string
  countTip: (running: number, ready: number) => string
  col: Record<
    'archived' | 'blocked' | 'done' | 'ready' | 'review' | 'running' | 'scheduled' | 'todo' | 'triage',
    { label: string; help: string }
  >
  locked: { review: string; running: string; scheduled: string }
  arcRunning: string
  arcStale: string
  title: string
  orchestrationSettings: string
  newTask: string
  filterCards: string
  noMatch: string
  noTasks: string
  open: string
  select: (modifier: string) => string
  deselect: string
  moveTo: (label: string) => string
  delete: string
  reviewChecking: string
  attachedTip: (name: string) => string
  orchestratorTip: (name: string) => string
  autoAssignTip: (name: string) => string
  wontRun: string
  wontRunTip: string
  noHeartbeat: string
  expand: (label: string) => string
  collapse: (label: string) => string
  newTaskIn: (label: string) => string
  empty: string
  unassigned: string
  filters: string
  allProfiles: string
  allTenants: string
  showArchived: string
  groupRunning: string
  nSelected: (n: number) => string
  moveToShort: string
  assign: string
  unassignAction: string
  archive: string
  clearSelection: string
  refused: string
  bulkFailed: (failed: number, total: number, err: string) => string
  titlePlaceholderTriage: string
  titlePlaceholder: string
  descPlaceholder: string
  priority: string
  workspace: string
  boardDefaultSuffix: string
  workspaceOverride: string
  model: string
  modelInherit: string
  modelClear: string
  modelHint: string
  workspaceInherit: string
  workspaceInheritDir: (dir: string) => string
  workspaceInheritGeneric: string
  assignee: string
  defaultOption: (name: string) => string
  parkedOption: string
  skills: string
  skillsPlaceholder: string
  parent: string
  noParent: string
  goalMode: string
  creating: string
  createTask: string
  cancel: string
  save: string
  estimate: string
  estimateEffort: string
  estimating: string
  reEstimate: string
  makesModelCall: string
  estimateTip: string
  estimateTipLong: string
  roughEstimate: string
  tokUnit: string
  couldNotEstimate: string
  complexity: Record<'L' | 'M' | 'S', string>
  introBody: string
  introGotIt: string
  // drawer — activity prose
  evtCreated: (where: string, assignee: string) => string
  evtMovedTo: (col: string) => string
  evtParentReopened: (parent: string) => string
  evtAssignedTo: (assignee: string) => string
  evtUnassigned: string
  evtCommentBy: (author: string) => string
  evtClaimedReview: string
  evtClaimedWorker: string
  evtWorkerStarted: string
  evtCompleted: string
  evtBlocked: string
  evtUnblocked: (col: string) => string
  evtReclaimed: string
  evtSpecified: string
  evtPromoted: string
  evtScheduled: string
  evtArchived: string
  evtReprioritized: (priority: string) => string
  someone: string
  // drawer — meta + sections
  metaPriority: string
  metaTenant: string
  metaCreatedBy: string
  metaCreated: string
  metaWorkerPid: string
  /** #124391 — blocked-card detail: why it blocked and what it cost. */
  blockKindTip: (kind: string) => string
  blocvendorawson: string
  blockRecurrences: string
  blockRecurrencesTip: string
  consecutiveFailures: string
  lastFailureError: string
  unblockedMessage: (id: string) => string
  readyUnassignedTitle: string
  readyUnassignedBody: string
  diagnosticsN: (n: number) => string
  commandCopied: string
  description: string
  editDescription: string
  cancelEdit: string
  noDescription: string
  result: string
  latestSummary: string
  dependencies: string
  blockedBy: string
  blocks: string
  comments: (n: number) => string
  commentsHelpRunning: string
  commentsHelp: string
  send: string
  comment: string
  messageWorker: string
  addComment: string
  deliveredLive: string
  requeueWithNote: string
  notePosted: string
  activity: (n: number) => string
  runs: (n: number) => string
  workerLog: string
  workerLogTail: string
  attachments: (n: number) => string
  noAttachments: string
  uploadAttachment: string
  taskActions: string
  copyTaskId: string
  copyTitle: string
  copiedId: (id: string) => string
  copiedTitle: string
  close: string
  working: string
  // board switcher
  board: string
  newBoard: string
  /** Tooltip on the page-header trigger — names the ACTION, since the visible
   *  text is the board's own name and reads as a static label otherwise. */
  switchBoard: string
  pinBoard: string
  unpinBoard: string
  /** Accessible name of the pinned-tab strip. */
  pinnedBoards: string
  pinnedBoardsHint: string
  newBoardDots: string
  // Menu labels are bare verbs — the board they act on is the one named in the
  // switcher's trigger. The nouns come back for the native file-dialog and
  // in-app dialog titles, which stand alone.
  exportDots: string
  importDots: string
  renameDots: string
  settingsDots: string
  exportBoardTitle: string
  importBoardTitle: string
  boardExported: (path: string) => string
  boardImported: (name: string) => string
  boardImportedAs: (slug: string) => string
  renameBoardTitle: string
  deleteBoardTitle: (name: string) => string
  deleteBoardConfirm: string
  boardArchived: (path: string) => string
  boardSettingsFor: (name: string) => string
  projectOwnerMissing: (agent: string) => string
  name: string
  boardNamePlaceholder: string
  slug: (slug: string) => string
  project: string
  noProject: string
  projectHintPre: string
  projectHintCmd: string
  createBoard: string
  // orchestration
  orchestratorProfile: string
  defaultAssignee: string
  defaultParen: string
  autoDecompose: string
  profileDescriptions: string
  profileDescriptionsHint: string
  profileGoodAt: string
  auto: string
  // native/toast notifications for terminal worker events (completion-notify)
  notify: {
    completedTitle: string
    blockedTitle: string
    blockLoopTitle: string
    gaveUpTitle: string
    /** Body for gave_up — the raw worker error rides in the toast `detail`. */
    gaveUpBody: string
    crashedTitle: string
    timedOutTitle: string
    openKanban: string
    artifacts: (n: number) => string
  }
}

export const en: KanbanMessages = {
  nav: 'Kanban',
  openBoard: 'Kanban: Open board',
  newTaskCommand: 'Kanban: New task',
  countTip: (running, ready) => `Kanban — ${running} running, ${ready} ready`,
  col: {
    triage: { label: 'Triage', help: 'Raw ideas — a specifier fleshes out the spec.' },
    todo: { label: 'Todo', help: 'Waiting on dependencies, or unassigned.' },
    scheduled: { label: 'Scheduled', help: 'Waiting for a scheduled time to arrive.' },
    ready: { label: 'Ready', help: 'Dependencies satisfied — assign a profile and the dispatcher runs it.' },
    running: { label: 'Running', help: 'Claimed by a worker — an agent is on it. Set by the dispatcher.' },
    blocked: { label: 'Blocked', help: 'The worker asked for human input.' },
    review: { label: 'Review', help: 'A review agent is checking the work. Set by the dispatcher.' },
    done: { label: 'Done', help: 'Completed; dependent children become ready.' },
    archived: { label: 'Archived', help: 'Hidden from the default board view.' }
  },
  locked: {
    review: 'Review is entered by the dispatcher when a review agent takes the card.',
    running: 'Running is set by the dispatcher when a worker claims the card.',
    scheduled: 'Scheduled needs a wake-up time — agents set it; it can’t be dragged into.'
  },
  arcRunning: 'An agent is working on this now.',
  arcStale: 'Claimed, but no worker heartbeat for 2+ minutes — the dispatcher will reclaim it.',
  title: 'Kanban',
  orchestrationSettings: 'Orchestration settings',
  newTask: 'New task',
  filterCards: 'Filter cards…',
  noMatch: 'No tasks match the filters',
  noTasks: 'No tasks on this board',
  open: 'Open',
  select: modifier => `Select (${modifier}-click)`,
  deselect: 'Deselect',
  moveTo: label => `Move to ${label}`,
  delete: 'Delete',
  reviewChecking: 'A review agent is checking the completed work.',
  attachedTip: name => `${name} is attached — the dispatcher hands this over on its next tick (≤1m).`,
  orchestratorTip: name => `${name} (the orchestrator) picks this up on the next tick and writes the spec.`,
  autoAssignTip: name => `Auto-assigns to “${name}” (kanban.default_assignee) on the next dispatch tick.`,
  wontRun: "won't run",
  wontRunTip:
    'Ready cards only run once a profile is assigned. Open the card and set an assignee, or configure a default assignee in orchestration settings.',
  noHeartbeat: 'no heartbeat',
  expand: label => `Expand ${label}`,
  collapse: label => `Collapse ${label}`,
  newTaskIn: label => `New task in ${label}`,
  empty: 'Empty',
  unassigned: 'unassigned',
  filters: 'Filters',
  allProfiles: 'All profiles',
  allTenants: 'All tenants',
  showArchived: 'Show archived',
  groupRunning: 'Group Running by profile',
  nSelected: n => `${n} selected`,
  moveToShort: 'Move to',
  assign: 'Assign',
  unassignAction: 'Unassign',
  archive: 'Archive',
  clearSelection: 'Clear selection (Esc)',
  refused: 'refused',
  bulkFailed: (failed, total, err) => `${failed} of ${total} failed — ${err}. Failed cards stay selected.`,
  titlePlaceholderTriage: 'Rough idea — a specifier will flesh it out',
  titlePlaceholder: 'Title',
  descPlaceholder: 'Description (optional)',
  priority: 'Priority',
  workspace: 'Workspace',
  boardDefaultSuffix: ' · board default',
  workspaceOverride: 'Workspace path (optional override)',
  model: 'Model',
  modelInherit: 'Profile default',
  modelClear: 'Clear model override',
  modelHint: 'Runs this task on a specific model and thinking depth. Unset uses the assigned profile’s own.',
  workspaceInherit: 'Inherits the board’s project directory',
  workspaceInheritDir: dir => `Leave empty to inherit ${dir}`,
  workspaceInheritGeneric: 'Leave empty to inherit the board’s project directory.',
  assignee: 'Assignee',
  defaultOption: name => `${name} (default)`,
  parkedOption: "unassigned (parked — won't run)",
  skills: 'Skills (comma-separated)',
  skillsPlaceholder: 'translation, github',
  parent: "Parent (blocks until it's done)",
  noParent: '— no parent —',
  goalMode: "Goal mode (worker loops until a judge agrees it's done)",
  creating: 'Creating…',
  createTask: 'Create task',
  cancel: 'Cancel',
  save: 'Save',
  estimate: 'Estimate',
  estimateEffort: 'Estimate effort',
  estimating: 'Estimating…',
  reEstimate: 'Re-estimate',
  makesModelCall: 'makes a model call',
  estimateTip: 'Rough token + complexity estimate from the auxiliary model — makes a model call.',
  estimateTipLong: 'Runs a quick auxiliary-model call to estimate tokens + complexity. A rough guide, not a bill.',
  roughEstimate: 'Rough estimate',
  tokUnit: 'tok',
  couldNotEstimate: 'Could not estimate',
  complexity: { S: 'Small', M: 'Medium', L: 'Large' },
  introBody:
    'You don’t run the cards — agents do. Put a card in Ready with an assignee and an agent picks it up within a minute. No assignee, no run. Triage: an agent rewrites the idea into a proper task first. Todo: waiting on other cards. Scheduled: waiting on a timer. Running and Review: the agents’ lanes, hands off. Blocked: it’s waiting on you. Results come back on the card.',
  introGotIt: 'Got it',
  evtCreated: (where, assignee) =>
    `created${where ? ` in ${where}` : ''}${assignee ? ` · assigned to ${assignee}` : ''}`,
  evtMovedTo: col => `moved to ${col}`,
  evtParentReopened: parent => `parent ${parent} reopened`,
  evtAssignedTo: assignee => `assigned to ${assignee}`,
  evtUnassigned: 'unassigned',
  evtCommentBy: author => `comment by ${author}`,
  evtClaimedReview: 'claimed by a review agent',
  evtClaimedWorker: 'claimed by a worker',
  evtWorkerStarted: 'worker started',
  evtCompleted: 'completed',
  evtBlocked: 'blocked — needs human input',
  evtUnblocked: col => `unblocked${col ? ` → ${col}` : ' → Ready'}`,
  evtReclaimed: 'reclaimed — returned to the queue',
  evtSpecified: 'spec written by the triage agent',
  evtPromoted: 'dependencies done — promoted to Ready',
  evtScheduled: 'scheduled for later',
  evtArchived: 'archived',
  evtReprioritized: priority => `priority set to ${priority}`,
  someone: 'someone',
  metaPriority: 'Priority',
  metaTenant: 'Tenant',
  metaCreatedBy: 'Created by',
  metaCreated: 'Created',
  metaWorkerPid: 'Worker pid',
  blockKindTip: kind =>
    kind === 'needs_input'
      ? 'The worker asked for human input.'
      : kind === 'capability'
        ? 'The worker hit a capability wall it cannot get past.'
        : kind === 'transient'
          ? 'The worker failed on a transient error.'
          : 'The worker reported a dependency it must wait on.',
  blocvendorawson: 'Block kind',
  blockRecurrences: 'Block recurrences',
  blockRecurrencesTip: 'Times this task re-blocked for the same reason after a human unblock.',
  consecutiveFailures: 'Consecutive failures',
  lastFailureError: 'Last failure',
  unblockedMessage: id => `Unblocked ${id}. Task is ready for the next tick.`,
  readyUnassignedTitle: 'Ready, but unassigned — this card will never run.',
  readyUnassignedBody:
    'The dispatcher only claims Ready cards that have an assignee. Pick a profile in the Assignee field above (or set a default assignee in the orchestration settings) and it runs within a minute.',
  diagnosticsN: n => `Diagnostics · ${n}`,
  commandCopied: 'Command copied',
  description: 'Description',
  editDescription: 'Edit description',
  cancelEdit: 'Cancel edit',
  noDescription: 'No description yet.',
  result: 'Result',
  latestSummary: 'Latest summary',
  dependencies: 'Dependencies',
  blockedBy: 'Blocked by',
  blocks: 'Blocks',
  comments: n => `Comments · ${n}`,
  commentsHelpRunning:
    'This task is running. Your note is folded into the worker’s current turn within a few seconds — no block/unblock dance. “Requeue with note” instead restarts the task from scratch with your note in context.',
  commentsHelp:
    'Comments are added to the task thread. When a worker picks the task up it reads them as part of its context.',
  send: 'Send',
  comment: 'Comment',
  messageWorker: 'Message the running worker…',
  addComment: 'Add a comment…',
  deliveredLive: 'Delivered to the running worker within a few seconds.',
  requeueWithNote: 'Requeue with note',
  notePosted: 'Note posted — worker requeued',
  activity: n => `Activity · ${n}`,
  runs: n => `Runs · ${n}`,
  workerLog: 'Worker log',
  workerLogTail: 'Worker log · tail',
  attachments: n => `Attachments · ${n}`,
  noAttachments: 'No attachments yet.',
  uploadAttachment: 'Upload attachment',
  taskActions: 'Task actions',
  copyTaskId: 'Copy task id',
  copyTitle: 'Copy title',
  copiedId: id => `Copied ${id}`,
  copiedTitle: 'Copied title',
  close: 'Close',
  working: 'working',
  board: 'Board',
  newBoard: 'New board',
  switchBoard: 'Switch board',
  pinBoard: 'Pin board',
  unpinBoard: 'Unpin board',
  pinnedBoards: 'Pinned boards',
  pinnedBoardsHint: 'Drag to reorder, or press Alt + Left/Right',
  newBoardDots: 'New board…',
  exportDots: 'Export…',
  importDots: 'Import…',
  renameDots: 'Rename…',
  settingsDots: 'Settings…',
  exportBoardTitle: 'Export board…',
  importBoardTitle: 'Import board…',
  boardExported: path => `Board exported to ${path}`,
  boardImported: name => `Imported ${name}`,
  boardImportedAs: slug => `That name was taken — imported as ${slug}`,
  renameBoardTitle: 'Rename board',
  deleteBoardTitle: name => `Delete "${name}"?`,
  deleteBoardConfirm: 'The board is archived, not erased — its tasks and attachments stay on disk and can be restored.',
  boardArchived: path => `Board archived to ${path}`,
  boardSettingsFor: name => `Board settings — ${name}`,
  projectOwnerMissing: agent => `This board's project belonged to agent “${agent}”, which no longer has it. New tasks are refused until you pick a project here.`,
  name: 'Name',
  boardNamePlaceholder: 'Board name',
  slug: slug => `slug: ${slug}`,
  project: 'Project',
  noProject: 'No project (scratch sandboxes)',
  projectHintPre:
    'New tasks run in the project’s repo (a worktree per task); each task can still override its workspace at creation. Manage projects with ',
  projectHintCmd: 'hermes project',
  createBoard: 'Create board',
  orchestratorProfile: 'Orchestrator profile',
  defaultAssignee: 'Default assignee',
  defaultParen: '(default)',
  autoDecompose: 'Auto-decompose triage tasks',
  profileDescriptions: 'Profile descriptions',
  profileDescriptionsHint:
    'Descriptions guide the decomposer’s routing. Auto-generate with the auxiliary model, or write your own.',
  profileGoodAt: 'What is this profile good at?',
  auto: 'Auto',
  notify: {
    completedTitle: 'Task completed',
    blockedTitle: 'Task blocked — needs your input',
    blockLoopTitle: 'Task routed to triage — needs a decision',
    gaveUpTitle: 'Task stopped',
    gaveUpBody: 'Hermes couldn’t finish this task. Open Kanban to see why and reassign it.',
    crashedTitle: 'Task hit a problem — Hermes will retry it automatically',
    timedOutTitle: 'Task took too long — Hermes will retry it automatically',
    openKanban: 'Open Kanban',
    artifacts: (n: number) => `${n} artifacts`
  }
}

const ja: KanbanMessages = {
  nav: 'カンバン',
  openBoard: 'カンバン: ボードをく',
  newTaskCommand: 'カンバン: しいタスク',
  countTip: (running, ready) => `カンバン —  ${running} ${ready}`,
  col: {
    triage: { label: 'トリアージ', help: 'のアイデア — スペシファイアがにえます' },
    todo: { label: 'Todo', help: 'のちまたはりて' },
    scheduled: { label: 'スケジュール', help: 'をっています' },
    ready: { label: 'Ready', help: 'がみ — プロフィールをりてるとディスパッチャがします' },
    running: { label: '', help: 'ワーカーがみ — エージェントがディスパッチャがします' },
    blocked: { label: 'ブロック', help: 'ワーカーがのをめています' },
    review: { label: 'レビュー', help: 'レビューエージェントがをディスパッチャがします' },
    done: { label: '', help: 'するタスクが Ready になります' },
    archived: { label: 'アーカイブ', help: 'デフォルトのボードから' }
  },
  locked: {
    review: 'レビューはレビューエージェントがカードをするとディスパッチャによってされます',
    running: 'はワーカーがカードをするとディスパッチャによってされます',
    scheduled: 'スケジュールにはがです — エージェントがしますドラッグではできません'
  },
  arcRunning: 'エージェントがです',
  arcStale: 'みですが2ワーカーのハートビートがありません — ディスパッチャがします',
  title: 'カンバン',
  orchestrationSettings: 'オーケストレーション',
  newTask: 'しいタスク',
  filterCards: 'カードをりみ…',
  noMatch: 'フィルタにするタスクはありません',
  noTasks: 'このボードにタスクはありません',
  open: 'く',
  select: modifier => `${modifier}クリック`,
  deselect: '',
  moveTo: label => `${label} へ`,
  delete: '',
  reviewChecking: 'レビューエージェントがしたをです',
  attachedTip: name => `${name} が — ディスパッチャがのティック≤1できします`,
  orchestratorTip: name => `${name}オーケストレーターがのティックでこれをしをきます`,
  autoAssignTip: name => `のディスパッチティックで${name}kanban.default_assigneeにりてされます`,
  wontRun: 'されません',
  wontRunTip:
    'Ready のカードはプロフィールがりてられてめてされますカードをいてをするかオーケストレーションでデフォルトのをしてください',
  noHeartbeat: 'ハートビートなし',
  expand: label => `${label} を`,
  collapse: label => `${label} をりたたむ`,
  newTaskIn: label => `${label} にしいタスク`,
  empty: '',
  unassigned: 'りて',
  filters: 'フィルタ',
  allProfiles: 'すべてのプロフィール',
  allTenants: 'すべてのテナント',
  showArchived: 'アーカイブを',
  groupRunning: 'をプロフィールでグループ',
  nSelected: n => `${n} `,
  moveToShort: '',
  assign: 'りて',
  unassignAction: 'りて',
  archive: 'アーカイブ',
  clearSelection: 'をクリアEsc',
  refused: 'されました',
  bulkFailed: (failed, total, err) => `${total}  ${failed} が — ${err}したカードはされたままです`,
  titlePlaceholderTriage: 'まかなアイデア — スペシファイアがします',
  titlePlaceholder: 'タイトル',
  descPlaceholder: '',
  priority: '',
  workspace: 'ワークスペース',
  boardDefaultSuffix: '・ボード',
  workspaceOverride: 'ワークスペースパスのき',
  model: 'モデル',
  modelInherit: 'プロファイル',
  modelClear: 'モデルを',
  modelHint: 'このタスクをのモデルとでしますならプロファイルのをします',
  workspaceInherit: 'ボードのプロジェクトディレクトリを',
  workspaceInheritDir: dir => `にすると ${dir} をします`,
  workspaceInheritGeneric: 'にするとボードのプロジェクトディレクトリをします',
  assignee: '',
  defaultOption: name => `${name}`,
  parkedOption: 'りて — されません',
  skills: 'スキルカンマり',
  skillsPlaceholder: 'translation, github',
  parent: 'するまでブロック',
  noParent: '— なし —',
  goalMode: 'ゴールモードジャッジがとめるまでワーカーがループ',
  creating: '…',
  createTask: 'タスクを',
  cancel: 'キャンセル',
  save: '',
  estimate: 'もり',
  estimateEffort: 'をもり',
  estimating: 'もり…',
  reEstimate: 'もり',
  makesModelCall: 'モデルびしあり',
  estimateTip: 'モデルによるトークンとの — モデルびしをいます',
  estimateTipLong: 'モデルをびしてトークンとをしますでありではありません',
  roughEstimate: '',
  tokUnit: 'tok',
  couldNotEstimate: 'もりできませんでした',
  complexity: { S: '', M: '', L: '' },
  introBody:
    'カードはあなたではなくエージェントがしますをしたカードを Ready にくと1にエージェントがしますがなければされませんトリアージ: エージェントがまずアイデアをなタスクにきしますTodo: のカードちスケジュール: タイマーちとレビュー: エージェントのレーンなのでをさないでくださいブロック: あなたのちですはカードにってきます',
  introGotIt: '',
  evtCreated: (where, assignee) => `${where ? `${where}` : ''}${assignee ? `・${assignee} にりて` : ''}`,
  evtMovedTo: col => `${col} へ`,
  evtParentReopened: parent => ` ${parent} がオープン`,
  evtAssignedTo: assignee => `${assignee} にりて`,
  evtUnassigned: 'りて',
  evtCommentBy: author => `${author} のコメント`,
  evtClaimedReview: 'レビューエージェントが',
  evtClaimedWorker: 'ワーカーが',
  evtWorkerStarted: 'ワーカー',
  evtCompleted: '',
  evtBlocked: 'ブロック — のが',
  evtUnblocked: col => `ブロック${col ? ` → ${col}` : ' → Ready'}`,
  evtReclaimed: ' — キューにしました',
  evtSpecified: 'トリアージエージェントがを',
  evtPromoted: 'が — Ready に',
  evtScheduled: 'でするようスケジュール',
  evtArchived: 'アーカイブみ',
  evtReprioritized: priority => `を ${priority} に`,
  someone: 'か',
  metaPriority: '',
  metaTenant: 'テナント',
  metaCreatedBy: '',
  metaCreated: '',
  metaWorkerPid: 'ワーカー PID',
  blockKindTip: kind =>
    kind === 'needs_input'
      ? 'ワーカーがのをめています'
      : kind === 'capability'
        ? 'ワーカーがえられないのにたりました'
        : kind === 'transient'
          ? 'ワーカーがなエラーでしました'
          : 'ワーカーがすべきをしました',
  blocvendorawson: 'ブロック',
  blockRecurrences: 'ブロック',
  blockRecurrencesTip: 'がブロックしたじでブロックされた',
  consecutiveFailures: '',
  lastFailureError: 'の',
  unblockedMessage: id => `${id} をブロックしましたのティックでできます`,
  readyUnassignedTitle: 'Ready ですがりて — このカードはされません',
  readyUnassignedBody:
    'ディスパッチャはのある Ready カードのみしますのフィールドでプロフィールをぶまたはオーケストレーションでデフォルトのをすると1にされます',
  diagnosticsN: n => `・${n}`,
  commandCopied: 'コマンドをコピーしました',
  description: '',
  editDescription: 'を',
  cancelEdit: 'をキャンセル',
  noDescription: 'まだはありません',
  result: '',
  latestSummary: 'のサマリー',
  dependencies: '',
  blockedBy: 'ブロック',
  blocks: 'ブロック',
  comments: n => `コメント・${n}`,
  commentsHelpRunning:
    'このタスクはですあなたのメモはにワーカーののターンにりまれます — ブロック/のはですメモをけてキューをぶとメモをにめてタスクをからやりします',
  commentsHelp:
    'コメントはタスクのスレッドにされますワーカーがタスクをするとのとしてみみます',
  send: '',
  comment: 'コメント',
  messageWorker: 'のワーカーにメッセージ…',
  addComment: 'コメントを…',
  deliveredLive: 'にのワーカーへきます',
  requeueWithNote: 'メモをけてキュー',
  notePosted: 'メモをしました — ワーカーをキューしました',
  activity: n => `アクティビティ・${n}`,
  runs: n => `・${n}`,
  workerLog: 'ワーカーログ',
  workerLogTail: 'ワーカーログ・',
  attachments: n => `・${n}`,
  noAttachments: 'まだはありません',
  uploadAttachment: 'をアップロード',
  taskActions: 'タスクの',
  copyTaskId: 'タスク ID をコピー',
  copyTitle: 'タイトルをコピー',
  copiedId: id => `${id} をコピーしました`,
  copiedTitle: 'タイトルをコピーしました',
  close: 'じる',
  working: '',
  board: 'ボード',
  newBoard: 'しいボード',
  switchBoard: 'ボードをりえ',
  pinBoard: 'ボードを',
  unpinBoard: 'ボードのを',
  pinnedBoards: 'したボード',
  pinnedBoardsHint: 'ドラッグまたは Alt + キーでべえ',
  newBoardDots: 'しいボード…',
  exportDots: 'エクスポート…',
  importDots: 'インポート…',
  renameDots: 'を…',
  settingsDots: '…',
  exportBoardTitle: 'ボードをエクスポート…',
  importBoardTitle: 'ボードをインポート…',
  boardExported: path => `ボードを ${path} にエクスポートしました`,
  boardImported: name => `${name} をインポートしました`,
  boardImportedAs: slug => `そのはのため ${slug} としてインポートしました`,
  renameBoardTitle: 'ボードを',
  deleteBoardTitle: name => `${name}をしますか`,
  deleteBoardConfirm: 'ボードはされずアーカイブされますタスクとファイルはディスクにりできます',
  boardArchived: path => `ボードを ${path} にアーカイブしました`,
  boardSettingsFor: name => `ボード — ${name}`,
  projectOwnerMissing: agent => `このボードのプロジェクトはエージェント${agent}のものでしたがそのエージェントにはもうありませんここでプロジェクトをびすまでしいタスクはできません`,
  name: '',
  boardNamePlaceholder: 'ボード',
  slug: slug => `slug: ${slug}`,
  project: 'プロジェクト',
  noProject: 'プロジェクトなしスクラッチのサンドボックス',
  projectHintPre:
    'しいタスクはプロジェクトのリポジトリでされますタスクごとに worktreeタスクはにワークスペースをきできますプロジェクトのは ',
  projectHintCmd: 'hermes project',
  createBoard: 'ボードを',
  orchestratorProfile: 'オーケストレータープロフィール',
  defaultAssignee: 'デフォルトの',
  defaultParen: '',
  autoDecompose: 'トリアージタスクを',
  profileDescriptions: 'プロフィールの',
  profileDescriptionsHint:
    'はデコンポーザーのルーティングをきますモデルでするかでいてください',
  profileGoodAt: 'このプロフィールのは',
  auto: '',
  notify: {
    completedTitle: 'タスク',
    blockedTitle: 'タスクがブロック — がです',
    blockLoopTitle: 'タスクをトリアージへ — がです',
    gaveUpTitle: 'タスクがしました',
    gaveUpBody: 'Hermes はこのタスクをできませんでしたかんばんをいてをしりてしてください',
    crashedTitle: 'タスクでが — Hermes がでします',
    timedOutTitle: 'タスクにがかかりすぎました — Hermes がでします',
    openKanban: 'かんばんをく',
    artifacts: (n: number) => ` ${n} `
  }
}

const zh: KanbanMessages = {
  nav: '',
  openBoard: '',
  newTaskCommand: '',
  countTip: (running, ready) => ` —  ${running} ${ready}`,
  col: {
    triage: { label: '', help: ' — ' },
    todo: { label: '', help: '' },
    scheduled: { label: '', help: '' },
    ready: { label: '', help: ' — ' },
    running: { label: '', help: ' — ' },
    blocked: { label: '', help: '' },
    review: { label: '', help: '' },
    done: { label: '', help: '' },
    archived: { label: '', help: '' }
  },
  locked: {
    review: '',
    running: '',
    scheduled: ' — '
  },
  arcRunning: '',
  arcStale: ' 2  — ',
  title: '',
  orchestrationSettings: '',
  newTask: '',
  filterCards: '…',
  noMatch: '',
  noTasks: '',
  open: '',
  select: modifier => `${modifier}`,
  deselect: '',
  moveTo: label => ` ${label}`,
  delete: '',
  reviewChecking: '',
  attachedTip: name => `${name}  — ≤1 `,
  orchestratorTip: name => `${name}`,
  autoAssignTip: name => `“${name}”kanban.default_assignee`,
  wontRun: '',
  wontRunTip: '',
  noHeartbeat: '',
  expand: label => ` ${label}`,
  collapse: label => ` ${label}`,
  newTaskIn: label => ` ${label} `,
  empty: '',
  unassigned: '',
  filters: '',
  allProfiles: '',
  allTenants: '',
  showArchived: '',
  groupRunning: '',
  nSelected: n => ` ${n} `,
  moveToShort: '',
  assign: '',
  unassignAction: '',
  archive: '',
  clearSelection: 'Esc',
  refused: '',
  bulkFailed: (failed, total, err) => `${total}  ${failed}  — ${err}`,
  titlePlaceholderTriage: ' — ',
  titlePlaceholder: '',
  descPlaceholder: '',
  priority: '',
  workspace: '',
  boardDefaultSuffix: '・',
  workspaceOverride: '',
  model: '',
  modelInherit: '',
  modelClear: '',
  modelHint: '',
  workspaceInherit: '',
  workspaceInheritDir: dir => ` ${dir}`,
  workspaceInheritGeneric: '',
  assignee: '',
  defaultOption: name => `${name}`,
  parkedOption: ' — ',
  skills: '',
  skillsPlaceholder: 'translation, github',
  parent: '',
  noParent: '—  —',
  goalMode: '',
  creating: '…',
  createTask: '',
  cancel: '',
  save: '',
  estimate: '',
  estimateEffort: '',
  estimating: '…',
  reEstimate: '',
  makesModelCall: '',
  estimateTip: ' — ',
  estimateTipLong: '',
  roughEstimate: '',
  tokUnit: 'tok',
  couldNotEstimate: '',
  complexity: { S: '', M: '', L: '' },
  introBody:
    '“”',
  introGotIt: '',
  evtCreated: (where, assignee) => `${where ? `${where}` : ''}${assignee ? `・ ${assignee}` : ''}`,
  evtMovedTo: col => ` ${col}`,
  evtParentReopened: parent => ` ${parent} `,
  evtAssignedTo: assignee => ` ${assignee}`,
  evtUnassigned: '',
  evtCommentBy: author => `${author} `,
  evtClaimedReview: '',
  evtClaimedWorker: '',
  evtWorkerStarted: '',
  evtCompleted: '',
  evtBlocked: ' — ',
  evtUnblocked: col => `${col ? ` → ${col}` : ' → '}`,
  evtReclaimed: ' — ',
  evtSpecified: '',
  evtPromoted: ' — ',
  evtScheduled: '',
  evtArchived: '',
  evtReprioritized: priority => ` ${priority}`,
  someone: '',
  metaPriority: '',
  metaTenant: '',
  metaCreatedBy: '',
  metaCreated: '',
  metaWorkerPid: ' PID',
  blockKindTip: kind =>
    kind === 'needs_input'
      ? ''
      : kind === 'capability'
        ? ''
        : kind === 'transient'
          ? ''
          : '',
  blocvendorawson: '',
  blockRecurrences: '',
  blockRecurrencesTip: '',
  consecutiveFailures: '',
  lastFailureError: '',
  unblockedMessage: id => ` ${id} `,
  readyUnassignedTitle: ' — ',
  readyUnassignedBody:
    '',
  diagnosticsN: n => `・${n}`,
  commandCopied: '',
  description: '',
  editDescription: '',
  cancelEdit: '',
  noDescription: '',
  result: '',
  latestSummary: '',
  dependencies: '',
  blockedBy: '',
  blocks: '',
  comments: n => `・${n}`,
  commentsHelpRunning:
    ' — /“”',
  commentsHelp: '',
  send: '',
  comment: '',
  messageWorker: '…',
  addComment: '…',
  deliveredLive: '',
  requeueWithNote: '',
  notePosted: ' — ',
  activity: n => `・${n}`,
  runs: n => `・${n}`,
  workerLog: '',
  workerLogTail: '・',
  attachments: n => `・${n}`,
  noAttachments: '',
  uploadAttachment: '',
  taskActions: '',
  copyTaskId: ' ID',
  copyTitle: '',
  copiedId: id => ` ${id}`,
  copiedTitle: '',
  close: '',
  working: '',
  board: '',
  newBoard: '',
  switchBoard: '',
  pinBoard: '',
  unpinBoard: '',
  pinnedBoards: '',
  pinnedBoardsHint: ' Alt + /',
  newBoardDots: '…',
  exportDots: '…',
  importDots: '…',
  renameDots: '…',
  settingsDots: '…',
  exportBoardTitle: '…',
  importBoardTitle: '…',
  boardExported: path => ` ${path}`,
  boardImported: name => ` ${name}`,
  boardImportedAs: slug => ` ${slug}`,
  renameBoardTitle: '',
  deleteBoardTitle: name => `“${name}”`,
  deleteBoardConfirm: '',
  boardArchived: path => ` ${path}`,
  boardSettingsFor: name => ` — ${name}`,
  projectOwnerMissing: agent => `“${agent}”`,
  name: '',
  boardNamePlaceholder: '',
  slug: slug => `slug: ${slug}`,
  project: '',
  noProject: '',
  projectHintPre:
    ' worktree ',
  projectHintCmd: 'hermes project',
  createBoard: '',
  orchestratorProfile: '',
  defaultAssignee: '',
  defaultParen: '',
  autoDecompose: '',
  profileDescriptions: '',
  profileDescriptionsHint: '',
  profileGoodAt: '',
  auto: '',
  notify: {
    completedTitle: '',
    blockedTitle: ' — ',
    blockLoopTitle: ' — ',
    gaveUpTitle: '',
    gaveUpBody: 'Hermes ',
    crashedTitle: ' — Hermes ',
    timedOutTitle: ' — Hermes ',
    openKanban: '',
    artifacts: (n: number) => `${n} `
  }
}

const zhHant: KanbanMessages = {
  nav: '',
  openBoard: '',
  newTaskCommand: '',
  countTip: (running, ready) => ` —  ${running} ${ready}`,
  col: {
    triage: { label: '', help: ' — ' },
    todo: { label: '', help: '' },
    scheduled: { label: '', help: '' },
    ready: { label: '', help: ' — ' },
    running: { label: '', help: ' — ' },
    blocked: { label: '', help: '' },
    review: { label: '', help: '' },
    done: { label: '', help: '' },
    archived: { label: '', help: '' }
  },
  locked: {
    review: '',
    running: '',
    scheduled: ' — '
  },
  arcRunning: '',
  arcStale: ' 2  — ',
  title: '',
  orchestrationSettings: '',
  newTask: '',
  filterCards: '…',
  noMatch: '',
  noTasks: '',
  open: '',
  select: modifier => `${modifier}`,
  deselect: '',
  moveTo: label => ` ${label}`,
  delete: '',
  reviewChecking: '',
  attachedTip: name => `${name}  — ≤1 `,
  orchestratorTip: name => `${name}`,
  autoAssignTip: name => `${name}kanban.default_assignee`,
  wontRun: '',
  wontRunTip: '',
  noHeartbeat: '',
  expand: label => ` ${label}`,
  collapse: label => ` ${label}`,
  newTaskIn: label => ` ${label} `,
  empty: '',
  unassigned: '',
  filters: '',
  allProfiles: '',
  allTenants: '',
  showArchived: '',
  groupRunning: '',
  nSelected: n => ` ${n} `,
  moveToShort: '',
  assign: '',
  unassignAction: '',
  archive: '',
  clearSelection: 'Esc',
  refused: '',
  bulkFailed: (failed, total, err) => `${total}  ${failed}  — ${err}`,
  titlePlaceholderTriage: ' — ',
  titlePlaceholder: '',
  descPlaceholder: '',
  priority: '',
  workspace: '',
  boardDefaultSuffix: '・',
  workspaceOverride: '',
  model: '',
  modelInherit: '',
  modelClear: '',
  modelHint: '',
  workspaceInherit: '',
  workspaceInheritDir: dir => ` ${dir}`,
  workspaceInheritGeneric: '',
  assignee: '',
  defaultOption: name => `${name}`,
  parkedOption: ' — ',
  skills: '',
  skillsPlaceholder: 'translation, github',
  parent: '',
  noParent: '—  —',
  goalMode: '',
  creating: '…',
  createTask: '',
  cancel: '',
  save: '',
  estimate: '',
  estimateEffort: '',
  estimating: '…',
  reEstimate: '',
  makesModelCall: '',
  estimateTip: ' token  — ',
  estimateTipLong: ' token ',
  roughEstimate: '',
  tokUnit: 'tok',
  couldNotEstimate: '',
  complexity: { S: '', M: '', L: '' },
  introBody:
    '',
  introGotIt: '',
  evtCreated: (where, assignee) => `${where ? `${where}` : ''}${assignee ? `・ ${assignee}` : ''}`,
  evtMovedTo: col => ` ${col}`,
  evtParentReopened: parent => ` ${parent} `,
  evtAssignedTo: assignee => ` ${assignee}`,
  evtUnassigned: '',
  evtCommentBy: author => `${author} `,
  evtClaimedReview: '',
  evtClaimedWorker: '',
  evtWorkerStarted: '',
  evtCompleted: '',
  evtBlocked: ' — ',
  evtUnblocked: col => `${col ? ` → ${col}` : ' → '}`,
  evtReclaimed: ' — ',
  evtSpecified: '',
  evtPromoted: ' — ',
  evtScheduled: '',
  evtArchived: '',
  evtReprioritized: priority => ` ${priority}`,
  someone: '',
  metaPriority: '',
  metaTenant: '',
  metaCreatedBy: '',
  metaCreated: '',
  metaWorkerPid: ' PID',
  blockKindTip: kind =>
    kind === 'needs_input'
      ? ''
      : kind === 'capability'
        ? ''
        : kind === 'transient'
          ? ''
          : '',
  blocvendorawson: '',
  blockRecurrences: '',
  blockRecurrencesTip: '',
  consecutiveFailures: '',
  lastFailureError: '',
  unblockedMessage: id => ` ${id} `,
  readyUnassignedTitle: ' — ',
  readyUnassignedBody:
    '',
  diagnosticsN: n => `・${n}`,
  commandCopied: '',
  description: '',
  editDescription: '',
  cancelEdit: '',
  noDescription: '',
  result: '',
  latestSummary: '',
  dependencies: '',
  blockedBy: '',
  blocks: '',
  comments: n => `・${n}`,
  commentsHelpRunning:
    ' — /',
  commentsHelp: '',
  send: '',
  comment: '',
  messageWorker: '…',
  addComment: '…',
  deliveredLive: '',
  requeueWithNote: '',
  notePosted: ' — ',
  activity: n => `・${n}`,
  runs: n => `・${n}`,
  workerLog: '',
  workerLogTail: '・',
  attachments: n => `・${n}`,
  noAttachments: '',
  uploadAttachment: '',
  taskActions: '',
  copyTaskId: ' ID',
  copyTitle: '',
  copiedId: id => ` ${id}`,
  copiedTitle: '',
  close: '',
  working: '',
  board: '',
  newBoard: '',
  switchBoard: '',
  pinBoard: '',
  unpinBoard: '',
  pinnedBoards: '',
  pinnedBoardsHint: ' Alt + /',
  newBoardDots: '…',
  exportDots: '…',
  importDots: '…',
  renameDots: '…',
  settingsDots: '…',
  exportBoardTitle: '…',
  importBoardTitle: '…',
  boardExported: path => ` ${path}`,
  boardImported: name => ` ${name}`,
  boardImportedAs: slug => ` ${slug}`,
  renameBoardTitle: '',
  deleteBoardTitle: name => `${name}`,
  deleteBoardConfirm: '',
  boardArchived: path => ` ${path}`,
  boardSettingsFor: name => ` — ${name}`,
  projectOwnerMissing: agent => `${agent}`,
  name: '',
  boardNamePlaceholder: '',
  slug: slug => `slug: ${slug}`,
  project: '',
  noProject: '',
  projectHintPre:
    ' worktree ',
  projectHintCmd: 'hermes project',
  createBoard: '',
  orchestratorProfile: '',
  defaultAssignee: '',
  defaultParen: '',
  autoDecompose: '',
  profileDescriptions: '',
  profileDescriptionsHint: '',
  profileGoodAt: '',
  auto: '',
  notify: {
    completedTitle: '',
    blockedTitle: ' — ',
    blockLoopTitle: ' — ',
    gaveUpTitle: '',
    gaveUpBody: 'Hermes ',
    crashedTitle: ' — Hermes ',
    timedOutTitle: ' — Hermes ',
    openKanban: '',
    artifacts: (n: number) => `${n} `
  }
}

/** Registered via `ctx.i18n.register` at plugin load (disposer tracked). */
export const KANBAN_LOCALES: PluginLocaleBundles = { en, ja, zh, 'zh-hant': zhHant }

// Bind the message SHAPE to a plugin translator: string leaves resolve now,
// function leaves forward their args through t(path, …). One tiny generic
// instead of a hand-written accessor per key.
type Bound<T> = {
  [K in keyof T]: T[K] extends (...args: infer A) => string
    ? (...args: A) => string
    : T[K] extends object
      ? Bound<T[K]>
      : string
}

function bind<T extends object>(t: PluginTranslate, template: T, prefix = ''): Bound<T> {
  const out = {} as Record<string, unknown>

  for (const [key, value] of Object.entries(template)) {
    const path = prefix ? `${prefix}.${key}` : key
    out[key] =
      typeof value === 'function'
        ? (...args: unknown[]) => t(path, ...args)
        : value && typeof value === 'object'
          ? bind(t, value as object, path)
          : t(path)
  }

  return out as Bound<T>
}

export type KanbanText = Bound<KanbanMessages>

/** The kanban strings for the active locale — one hook every component reads. */
export function useKanban(): KanbanText {
  const t = usePluginI18n('kanban')

  return useMemo(() => bind(t, en), [t])
}

// Column labels/help live in i18n; unknown backend statuses fall back to the id.
export const columnLabel = (k: KanbanText, name: string) => k.col[name as keyof KanbanText['col']]?.label ?? name
export const columnHelp = (k: KanbanText, name: string) => k.col[name as keyof KanbanText['col']]?.help ?? ''
export const lockedReason = (k: KanbanText, name: string) => k.locked[name as keyof KanbanText['locked']] ?? ''
