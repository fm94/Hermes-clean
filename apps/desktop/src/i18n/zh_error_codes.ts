import type { Translations } from './types'

type ThreadCopy = Translations['assistant']['thread']

// The error card's per-code title and body (lib/error-surface-copy.ts), keyed by error_surface.code.
export const zhErrorCodes: Partial<ThreadCopy['errorCodes']> = {
  auth: {
    title: provider => `${provider}  API `,
    body: () => ''
  },
  auth_permanent: {
    title: provider => `${provider}  API `,
    body: () => ''
  },
  billing: {
    title: provider => `${provider} `,
    body: provider => ` ${provider} `
  },
  no_reply: {
    title: '',
    body: 'Hermes '
  },
  upstream_blocked: {
    title: provider => `${provider} `,
    body: provider => `${provider}  User-Agent`
  },
  context_overflow: {
    title: '',
    body: (_provider, model) => `${model ? ` ${model} ` : ''}`
  },
  payload_too_large: {
    title: '',
    body: provider => ` ${provider} `
  },
  model_not_found: {
    title: (_provider, model) => `${model || ''} `,
    body: (provider, model) => `${provider}  ${model || ''}`
  },
  truncated: {
    title: '',
    body: (_provider, model) => `${model || ''} “”`
  },
  loop_error: {
    title: 'Hermes ',
    body: ''
  },
  agent_init_failed: {
    title: '',
    body: provider => `Hermes  ${provider}`
  },
  SESSION_NOT_OWNED: {
    title: '',
    body: ' Hermes '
  },
  disk_full: {
    title: '',
    body: 'Hermes '
  },
  // Nous free tier. The body is normally the backend's own sentence; these stand in for an older backend.
  free_tier_disabled: {
    title: '',
    body: ' Nous '
  },
  free_tier_rate_limited: {
    title: '',
    body: ' Nous Portal '
  },
  free_tier_at_capacity: {
    title: '',
    body: ''
  },
  free_tier_model_not_free: {
    title: '',
    body: 'Hermes  Nous '
  },
  free_tier_route: {
    title: '',
    body: ' Nous  NOUS_INFERENCE_BASE_URL '
  },
  free_tier_outage: {
    title: '',
    body: ''
  },
  free_tier_refused: {
    title: '',
    body: ' Nous '
  },
  cron_session_read_only: {
    title: '',
    body: ''
  },
  session_read_only: {
    title: '',
    body: ' Hermes '
  },
  workspace_unavailable: {
    title: '',
    body: '“”'
  },
  launch_credentials_unavailable: {
    title: ' API ',
    body: ' API “”'
  },
  local_runtime_unavailable: {
    title: '',
    body: '',
    bodyNoRetry:
      ' Hermes “”“” `hermes model` '
  },
  data_policy_denied: {
    title: '',
    body: (provider, model) =>
      `${provider}  ${model || ''}  Hermes `
  }
}
