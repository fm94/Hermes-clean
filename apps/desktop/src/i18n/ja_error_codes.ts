import type { Translations } from './types'

type ThreadCopy = Translations['assistant']['thread']

// The error card's per-code title and body (lib/error-surface-copy.ts), keyed by error_surface.code.
export const jaErrorCodes: Partial<ThreadCopy['errorCodes']> = {
  cron_session_read_only: {
    title: 'このチャットはスケジュールされたジョブです',
    body: 'このチャットはそのジョブののためメッセージはされませんでしたするにはしいチャットをしてください'
  },
  session_read_only: {
    title: 'このチャットはみりです',
    body: 'Hermes がはできてもできないみののためメッセージはされませんでしたするにはしいチャットをしてください'
  },
  workspace_unavailable: {
    title: 'このチャットのフォルダーがつかりません',
    body: 'このチャットのフォルダーがまたはされたためメッセージはされませんでしたフォルダーをりすかMove to projectでのフォルダーをりててからもうおしください'
  },
  auth: {
    title: provider => `${provider} が API キーをしました`,
    body: () => 'されたキーがかりされていますキーをしてからメッセージをしてください'
  },
  auth_permanent: {
    title: provider => `${provider} が API キーをしました`,
    body: () => 'されたキーがかりされていますキーをしてからメッセージをしてください'
  },
  billing: {
    title: provider => `${provider} のクレジットがしています`,
    body: provider => `${provider} でモデルをいけるにはクレジットをしてください`
  },
  no_reply: {
    title: 'がきませんでした',
    body: 'Hermes はこのターンをしましたががこのウィンドウにきませんでしたしてもうしてください'
  },
  upstream_blocked: {
    title: provider => `${provider} がこのリクエストをブロックしました`,
    body: provider =>
      `${provider} のにあるファイアウォールがモデルにくにリクエストをしましたプロバイダーをりえるかカスタムの User-Agent をしてください`
  },
  context_overflow: {
    title: 'このチャットはすぎます',
    body: (_provider, model) =>
      `が${model ? ` ${model} の` : 'モデルの'}コンテキストウィンドウにまらなくなりましたけるにはをしてください`
  },
  payload_too_large: {
    title: 'このメッセージはきすぎます',
    body: provider =>
      `ファイルをむリクエストが ${provider} のサイズをえていますをするかファイルをしてください`
  },
  model_not_found: {
    title: (_provider, model) => `${model || 'このモデル'} はできません`,
    body: (provider, model) =>
      `${provider} はおいのアカウントで ${model || 'このモデル'} をしていませんのモデルをんでください`
  },
  truncated: {
    title: 'がでれました',
    body: (_provider, model) =>
      `${model || 'モデル'} のがにまりましたでしたところからできます`
  },
  loop_error: {
    title: 'Hermes はこのステップをできませんでした',
    body: 'のにがしましたしてくださいびするはからをしてください'
  },
  agent_init_failed: {
    title: 'このチャットをできませんでした',
    body: provider =>
      `Hermes はこのチャットで ${provider} にできませんでしたしてくださいがくはでプロバイダーをしてください`
  },
  SESSION_NOT_OWNED: {
    title: 'チャットがのでかれています',
    body: 'このチャットはの Hermes ウィンドウまたはターミナルでかれていますここでしいチャットをするかにそちらでじてください'
  },
  disk_full: {
    title: 'ディスクがいっぱいです',
    body: 'Hermes はこのをできませんでしたきをしてからしてください'
  },
  free_tier_disabled: {
    title: 'サインインしてチャットをける',
    body: 'Nous アカウントでサインインするとチャットをけられますです'
  },
  free_tier_rate_limited: {
    title: 'をいりました',
    body: 'けるには Nous Portal にサインインまたはするかのプロバイダーをしてください'
  },
  free_tier_at_capacity: {
    title: 'がみっています',
    body: 'サインインするとたずにえますまたはしばらくしてからもうおしください'
  },
  free_tier_model_not_free: {
    title: 'このモデルにはサインインがです',
    body: 'はモデルをしていますNous アカウントでサインインするとよりくのモデルをでえます'
  },
  free_tier_route: {
    title: 'モデルにできません',
    body: 'Nous アカウントででサインインするかNOUS_INFERENCE_BASE_URL のをしてください'
  },
  free_tier_outage: {
    title: 'モデルでがしています',
    body: '1 ほどしてからメッセージをしてください'
  },
  free_tier_refused: {
    title: 'サインインしてチャットをける',
    body: 'Nous アカウントでのサインインはです'
  },
  launch_credentials_unavailable: {
    title: 'このチャットの API キーがされました',
    body: 'このチャットのの API キーがそのまたはされたためメッセージはされませんでしたいているチャットがでのキーにりわることはありませんしいセッションをでのキーをってください'
  },
  local_runtime_unavailable: {
    title: 'ローカルモデルサーバーにできません',
    body: 'ローカルモデルサーバーはまだしていませんのがありますしってからするかのモデルにりえてください',
    bodyNoRetry:
      'Hermes デスクトップアプリでランタイムをインストールをしてくださいインストールみのはオンにするをしますターミナルで `hermes model` をするかのモデルにりえることもできます'
  },
  data_policy_denied: {
    title: 'このチャットにはあなたのデータでしないモデルがです',
    body: (provider, model) =>
      `このチャットにはみアプリのがまれています${provider} の ${model || 'このモデル'} はあなたのデータでするがあるためHermes はしませんでしたしないモデルをぶかしいチャットをしてください`
  }
}
