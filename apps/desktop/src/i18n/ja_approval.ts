import type { ApprovalCopy } from './types_approval'

export const jaApproval: Partial<ApprovalCopy> = {
  gatewayDisconnected: 'Hermes ゲートウェイがされていません',
  sendFailed: 'をできませんでした',
  run: '',
  command: 'コマンド',
  moreOptions: 'そののオプション',
  allowSession: 'このセッションで',
  alwaysAllowMenu: 'に…',
  jumpToApproval: 'が',
  reject: '',
  alwaysTitle: 'このコマンドをにしますか',
  alwaysDescription: pattern =>
    `これにより "${pattern}" パターンがなリスト (~/.hermes/config.yaml) にされますHermes はこのセッションやのセッションでこのようなコマンドについてねません`,
  alwaysAllow: 'に',
  deny: '',
  allow: '',
  allowHint: 'サンドボックスをオフにするまで',
  denyReason: 'の',
  denyReasonPlaceholder: 'Hermes にをえる',
  access: {
    title: 'フォルダーアクセス',
    readOnly: 'みり',
    readWrite: 'みり/きみ',
    timedOut: folder =>
      `リクエストがタイムアウトしました — フォルダー ${folder} へのアクセスはされませんでしたHermes にもうすようしてください`,
    alwaysTitle: 'このフォルダーをにしますか',
    alwaysDescription:
      'フォルダーがこのプロファイルのサンドボックスにされますHermes はどのチャットでもねません'
  },
  network: {
    title: 'サイトへのアクセス',
    timedOut: site =>
      `リクエストがタイムアウトしました — ${site} へのアクセスはされませんでしたHermes にもうすようしてください`,
    alwaysTitle: 'このサイトをにしますか',
    alwaysDescription:
      'サイトがこのプロファイルのみサイトにされますHermes はどのチャットでもねません'
  },
  device: {
    badge: 'あなたのコンピューター',
    badgeHint: 'エージェントのマシンではなくあなたのコンピューターでされました',
    askTitle: (agent, machine) => `${machine} の ${agent} にこのコンピューターのをしますか`,
    askBody:
      'このエージェントはのコマンドをてここでコマンドのファイルのアプリのができますしないをぶとこのエージェントではオフになりますエージェントのページからびオンにできます',
    allow: '',
    deny: 'しない',
    askFailed: 'をできませんでした'
  },
  runsOn: {
    device: 'あなたのコンピューターで',
    deviceHint: 'このアプリでエージェントのマシンやサンドボックスのでされますこのコンピューターでってよいだけをしてください',
    ssh: 'エージェントのSSHホストで',
    docker: 'エージェントのDockerコンテナで',
    sandbox: 'エージェントのクラウドサンドボックスで',
    other: name => `エージェントの${name}で`,
    agentHint: 'マウントされたファイルにするがあります'
  },
  boundary: {
    hostLabel: '',
    toolHost: 'エージェントのツールホスト',
    device: 'このコンピューター',
    availabilityLabel: '',
    availability: { verified: 'み', configured: 'み', unavailable: '', unknown: '' },
    unavailableNotice: 'できませんこのコマンドはされずHermes がのでわりにすることもありません',
    filesLabel: 'ファイル',
    files: { host: 'そのマシン', device: 'このコンピューター', unknown: 'なし' },
    filesNone: 'マウントされたフォルダーなし',
    filesMore: count => `ほか ${count} `,
    hostAccess: 'ホストアクセス',
    networkLabel: 'ネットワーク',
    network: { unrestricted: 'サンドボックスなし', on: 'オン', off: 'オフ', unknown: 'なし' },
    source: { verified: 'み', configured: '', unknown: '' }
  }
}
