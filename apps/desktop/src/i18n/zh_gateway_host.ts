import type { GatewayHostTranslations } from './types_gateway_host'

// Settings → Gateways copy where the connection cannot change, spread into zh.ts.
export const zhGatewayHost: GatewayHostTranslations = {
  unavailableTitle: '',
  unavailableDesc: ' IPC ',
  webappHostTitle: 'Hermes ',
  webappHostDesc:
    'Webapp  Hermes  Hermes Desktop ',
  webappOauthPaste: {
    title: '',
    description: '',
    placeholder: 'http://127.0.0.1:…/webapp/gateway-connections/oauth/callback?…',
    finish: '',
    failed: ''
  },
  webAccess: {
    title: '',
    intro: ' Nous  Hermes',
    failed: '',
    running: '',
    stopped: '',
    starting: '',
    stopping: '',
    restartNeeded: '',
    unavailable: '',
    notRunningDetail: ' Hermes',
    needsNous: '“” Nous ',
    runningLan: '',
    runningPublic: '',
    runningLocal: '',
    pendingOn: '',
    pendingOff: '',
    unavailableDetail: reason => `${reason}`,
    restartBusy: '“”',
    restartFailed: '“”',
    restartFailedBecause: reason => `${reason}`,
    startTimedOut: ' 90 ',
    stopTimedOut: ' 90 ',
    startStages: {
      preparing: '',
      building: '',
      registering: ' Nous ',
      restarting: ''
    },
    startElapsed: time => ` ${time}`,
    start: '',
    stop: '',
    restartGateway: '',
    modeLan: '',
    modeLanDetail: url => ` Wi-Fi  ${url}`,
    lanUnencrypted: '',
    noLan: '',
    modePublic: '',
    modePublicDetail: port => ` HTTPS  Tailscale Serve  http://127.0.0.1:${port}`,
    multiAccount: providers =>
      ` ${providers}  Hermes `,
    multiAccountDocs: ' Hermes '
  },
  userDevice: {
    section: '',
    title: '',
    description:
      'Hermes ',
    overviewDescription: '',
    status: (os, shell) => `${os} · ${shell}`,
    noGitBash:
      ' Git for Windows  git-scm.com  Hermes',
    computerUseOn: '',
    computerUseOff: '',
    failed: '',
    notAsked: 'Hermes '
  }
}
