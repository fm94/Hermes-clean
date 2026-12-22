export const zhHantUpdateChannel = {
  title: '',
  backendTitle: '',
  description: ' main ',
  stable: '',
  main: '',
  stableConfirmTitle: '',
  stableConfirmBody:
    'Hermes ',
  stableConfirm: '',
  failed: '',
  detailsLabel: '',
  branch: (b: string) => `${b}`,
  change: '',
  latestRelease: (v: string) => `${v}`,
  rollbackTitle: (v: string) => ` ${v}`,
  rollbackBody: (v: string) => ` ${v}  Hermes `,
  heldBody: (v: string) =>
    ` ${v}  ${v} Hermes `,
  rollbackAction: (v: string) => ` ${v}`,
  allChanges: '',
  packagedStableDescription:
    '',
  packagedStoreDescription:
    ' Microsoft Store ',
  packagedCanaryDescription: '',
  packagedChannelDescription: (c: string) =>
    ` ${c} `,
  aboutCanary: '',
  downloadCanary: '',
  downloadStable: ''
}
