import type { ApprovalCopy } from './types_approval'

export const zhApproval: Partial<ApprovalCopy> = {
  gatewayDisconnected: 'Hermes ',
  sendFailed: '',
  run: '',
  command: '',
  moreOptions: '',
  allowSession: '',
  alwaysAllowMenu: '…',
  jumpToApproval: '',
  reject: '',
  alwaysTitle: '',
  alwaysDescription: pattern =>
    `“${pattern}” (~/.hermes/config.yaml)Hermes `,
  alwaysAllow: '',
  deny: '',
  allow: '',
  allowHint: '',
  denyReason: '',
  denyReasonPlaceholder: ' Hermes ',
  access: {
    title: '',
    readOnly: '',
    readWrite: '',
    timedOut: folder => ` —  ${folder}  Hermes `,
    alwaysTitle: '',
    alwaysDescription: 'Hermes '
  },
  network: {
    title: '',
    timedOut: site => ` —  ${site}  Hermes `,
    alwaysTitle: '',
    alwaysDescription: 'Hermes '
  },
  device: {
    badge: '',
    badgeHint: '',
    askTitle: (agent, machine) => ` ${machine}  ${agent} `,
    askBody:
      '“”',
    allow: '',
    deny: '',
    askFailed: ''
  },
  runsOn: {
    device: '',
    deviceHint: '',
    ssh: ' SSH ',
    docker: ' Docker ',
    sandbox: '',
    other: name => ` ${name} `,
    agentHint: ''
  },
  boundary: {
    hostLabel: '',
    toolHost: '',
    device: '',
    availabilityLabel: '',
    availability: { verified: '', configured: '', unavailable: '', unknown: '' },
    unavailableNotice: 'Hermes ',
    filesLabel: '',
    files: { host: '', device: '', unknown: '' },
    filesNone: '',
    filesMore: count => ` ${count} `,
    hostAccess: '',
    networkLabel: '',
    network: { unrestricted: '', on: '', off: '', unknown: '' },
    source: { verified: '', configured: '', unknown: '' }
  }
}
