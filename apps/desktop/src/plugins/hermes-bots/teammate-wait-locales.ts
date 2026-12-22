/**
 * Copy for the "Waiting on teammates" strip above a Bot Chat's composer
 * (`teammate-waits.tsx`). Its own bundle so the strip's keys sit together; wired
 * into `BotsMessages.waiting` for every locale Bot Mode ships.
 */

// A type alias, not an interface: the plugin bundle's index signature must accept it.
export type TeammateWaitMessages = {
  title: string
  queued: string
  claimed: string
  working: string
  waitingClarify: string
  waitingApproval: string
  failed: (reason: string) => string
  /** Plain words for the typed failure reasons (`bots/failure_reasons.py`); `unknown` is the fallback. */
  reasons: Record<string, string> & { unknown: string }
  unknownOutcome: string
  open: string
  dismiss: string
  /** The do-not-resend rule, shown under a row whose outcome is unknown and as the strip's tooltip. */
  neverResent: string
  /** The last poll failed: the rows shown are the last ones the gateway answered. */
  stale: string
}

const en: TeammateWaitMessages = {
  title: 'Waiting on teammates',
  queued: 'Queued',
  claimed: 'Picked up',
  working: 'Working on it',
  waitingClarify: 'Waiting on you — answer its question',
  waitingApproval: 'Waiting on you — approve or deny',
  failed: reason => `Failed: ${reason}`,
  reasons: {
    provider_auth_or_access: 'its model provider rejected the key',
    provider_quota_limit: 'its provider is out of credits',
    provider_rate_limit: 'its provider is rate-limiting',
    provider_server_error: 'its provider is unreachable',
    missing_config: 'it has no model set up',
    model_unavailable: 'its model is unavailable',
    context_overflow: 'its context is full',
    runtime_offline: 'it is offline',
    queued_expired: 'it never picked it up',
    delivery_timeout: 'timed out',
    agent_blocked: 'it is blocked',
    cancelled: 'cancelled',
    unknown: 'unknown error'
  },
  unknownOutcome: 'Outcome unknown',
  open: 'Open',
  dismiss: 'Dismiss',
  neverResent:
    'Nothing here is ever resent. An unknown outcome means the teammate may already have acted — open its chat before asking again.',
  stale: "Couldn't refresh — showing the last known state."
}

const ja: TeammateWaitMessages = {
  title: 'チームメイトのち',
  queued: '',
  claimed: 'み',
  working: '',
  waitingClarify: 'あなたのち — にえてください',
  waitingApproval: 'あなたのち — または',
  failed: reason => `: ${reason}`,
  reasons: {
    provider_auth_or_access: 'モデルプロバイダーがキーを',
    provider_quota_limit: 'プロバイダーのクレジットれ',
    provider_rate_limit: 'プロバイダーのレート',
    provider_server_error: 'プロバイダーにできません',
    missing_config: 'モデルが',
    model_unavailable: 'モデルができません',
    context_overflow: 'コンテキストが',
    runtime_offline: 'オフライン',
    queued_expired: 'けられませんでした',
    delivery_timeout: 'タイムアウト',
    agent_blocked: 'ブロック',
    cancelled: 'キャンセル',
    unknown: 'なエラー'
  },
  unknownOutcome: '',
  open: 'く',
  dismiss: 'じる',
  neverResent:
    'ここにあるはでされませんのがすでにしたがありますもうむにそのチャットをしてください',
  stale: 'できませんでした — にしたをしています'
}

const zh: TeammateWaitMessages = {
  title: '',
  queued: '',
  claimed: '',
  working: '',
  waitingClarify: ' — ',
  waitingApproval: ' — ',
  failed: reason => `${reason}`,
  reasons: {
    provider_auth_or_access: '',
    provider_quota_limit: '',
    provider_rate_limit: '',
    provider_server_error: '',
    missing_config: '',
    model_unavailable: '',
    context_overflow: '',
    runtime_offline: '',
    queued_expired: '',
    delivery_timeout: '',
    agent_blocked: '',
    cancelled: '',
    unknown: ''
  },
  unknownOutcome: '',
  open: '',
  dismiss: '',
  neverResent: '——',
  stale: '——'
}

const zhHant: TeammateWaitMessages = {
  title: '',
  queued: '',
  claimed: '',
  working: '',
  waitingClarify: ' — ',
  waitingApproval: ' — ',
  failed: reason => `${reason}`,
  reasons: {
    provider_auth_or_access: '',
    provider_quota_limit: '',
    provider_rate_limit: '',
    provider_server_error: '',
    missing_config: '',
    model_unavailable: '',
    context_overflow: '',
    runtime_offline: '',
    queued_expired: '',
    delivery_timeout: '',
    agent_blocked: '',
    cancelled: '',
    unknown: ''
  },
  unknownOutcome: '',
  open: '',
  dismiss: '',
  neverResent: '——',
  stale: '——'
}

export const TEAMMATE_WAIT_LOCALES = { en, ja, zh, 'zh-hant': zhHant }
