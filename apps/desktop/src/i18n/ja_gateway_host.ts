import type { GatewayHostTranslations } from './types_gateway_host'

// Settings → Gateways copy where the connection cannot change, spread into ja.ts.
export const jaGatewayHost: GatewayHostTranslations = {
  unavailableTitle: 'ゲートウェイはできません',
  unavailableDesc: 'デスクトップ IPC ブリッジはゲートウェイをしていません',
  webappHostTitle: 'Hermes ホスト',
  webappHostDesc:
    'Webapp はにそれをする Hermes ホストでしますのみはこのマシンのでHermes Desktop アプリとされますのゲートウェイにはこのホストでします',
  webappOauthPaste: {
    title: 'サインインを',
    description: 'サインインのタブがみめないアドレスでまったこのブラウザがゲートウェイのマシンにないそのアドレスをここにりけてください',
    placeholder: 'http://127.0.0.1:…/webapp/gateway-connections/oauth/callback?…',
    finish: '',
    failed: 'サインインをできませんでした'
  },
  webAccess: {
    title: 'Web アクセス',
    intro: 'スマートフォンやのコンピューターからNous アカウントでサインインしてこのコンピューターの Hermes をきますサインインしたはこのコンピューターでコマンドをできます',
    failed: 'Web アクセスをできませんでした',
    running: '',
    stopped: '',
    starting: '',
    stopping: '',
    restartNeeded: 'が',
    unavailable: 'できません',
    notRunningDetail: 'するとのデバイスから Hermes をけます',
    needsNous: 'にプロバイダーで Nous アカウントにサインインしてください',
    runningLan: 'じネットワークのデバイスでこのアドレスをいてください',
    runningPublic: 'あなたの URL でです',
    runningLocal: 'このコンピューターからのみけますのデバイスからくにはしてからもうしてください',
    pendingOn: 'しましたゲートウェイのに Web アプリがされます',
    pendingOff: 'オフにしましたがゲートウェイはするまで Web アプリをしけます',
    unavailableDetail: reason => `ゲートウェイが Web アプリをできませんでした: ${reason}`,
    restartBusy: 'しましたチャットがのためゲートウェイはしませんでしたしたらゲートウェイををんでください',
    restartFailed: 'しましたがゲートウェイをできませんでしたゲートウェイををんでしてください',
    restartFailedBecause: reason => `ゲートウェイをできませんでした: ${reason}`,
    startTimedOut: 'ゲートウェイが 90 に Web アプリをしませんでした',
    stopTimedOut: 'ゲートウェイが 90 に Web アプリのをしませんでした',
    startStages: {
      preparing: 'Web アプリをしていますビルドにはかかることがあります',
      building: 'Web アプリをビルドしていますかかることがあります',
      registering: 'このアドレスの Nous サインインをしています',
      restarting: 'Web アプリをするためにゲートウェイをしています'
    },
    startElapsed: time => ` ${time}`,
    start: '',
    stop: '',
    restartGateway: 'ゲートウェイを',
    modeLan: 'このネットワーク',
    modeLanDetail: url => `Wi-Fi のデバイスで ${url} をきますできるネットワークでのみしてください`,
    lanUnencrypted: 'はされていませんじネットワークののがのをみれるがあります',
    noLan: 'このコンピューターにはのデバイスからできるネットワークアドレスがありません',
    modePublic: 'の URL',
    modePublicDetail: port => `Tailscale Serve やトンネルなどすでにしている HTTPS アドレスでhttp://127.0.0.1:${port} にするもの`,
    multiAccount: providers =>
      `${providers} によるサインインではのアカウントがれるがありますサインインしたはあなたとしてしじチャットメモリーエージェントターミナルをいますひとりにのプロファイルまたは Hermes インスタンスをしてください`,
    multiAccountDocs: 'Hermes のは'
  },
  userDevice: {
    section: 'あなたのコンピューター',
    title: 'このコンピューターでの',
    description:
      'のマシンでくこのエージェントがこのコンピューターでコマンドのファイルのみりとアプリのをえるようにしますはエージェントごとですHermes のコマンドはききされます',
    overviewDescription: 'このコンピューターでコマンドのファイルのアプリの',
    status: (os, shell) => `${os} · ${shell}`,
    noGitBash:
      'ここでコマンドをするには Git for Windows がですgit-scm.com からインストールしHermes をしてください',
    computerUseOn: 'コンピューターをできます',
    computerUseOff: 'このコンピューターにはコンピューターがインストールされていません',
    failed: 'このをできませんでした',
    notAsked: ': このエージェントがめてこのコンピューターをおうとしたときにします'
  }
}
