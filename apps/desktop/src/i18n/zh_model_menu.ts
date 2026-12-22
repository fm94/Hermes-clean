export const zhModelMenu = {
  pickDeferred: (model: string) => `${model} `,
  search: '',
  noModels: '',
  editModels: '…',
  followDefault: '',
  refreshModels: '',
  favorites: '',
  addFavorite: '',
  removeFavorite: '',
  favoriteShortcut: '⇧ ',
  fast: '',
  free: '',
  cacheRead: '',
  priceTitle: (input: string, output: string, cache: string) =>
    ` ${input}/Mtok ·  ${output}/Mtok` + (cache ? ` ·  ${cache}/Mtok` : ''),
  localSetup: {
    title: ' · ',
    text: (model: string, size: string) => `${model}  ·  ${size}`,
    action: ''
  },
  limited: '',
  limitedUntil: (time: string) => ` ${time}`,
  limitedTip: (provider: string, time: null | string) =>
    time
      ? `${provider}  ${time} `
      : `${provider} `,
  modelResets: (time: string) => `${time} `,
  modelLimitedTip: (time: string) => ` ${time} `,
  allowanceUsed: (percent: string) => `${percent}% `,
  allowanceRemaining: (percent: string) => `${percent}% `,
  modelShares: '',
  usageUnavailable: '',
  usageLastKnown: (percent: number, ago: string) => ` ${percent}%${ago}`,
  usageLeft: (percent: number, time: null | string) => (time ? ` ${percent}% · ${time} ` : ` ${percent}%`),
  poolAccounts: (count: number) => `${count} `,
  poolLimited: (limited: number, total: number) => `${limited}/${total} `,
  poolAccount: (number: number) => ` ${number}`,
  poolUnknown: '',
  sessionExpired: '',
  sessionExpiredDetail: '',
  signInExpired: (provider: string) => (provider ? `${provider} ` : ''),
  poolUnavailable: '',
  usageTip: (provider: string) => `${provider} `,
  usageWindow: (label: string, percent: number, time: null | string) =>
    time ? `${label} ${percent}%${time} ` : `${label} ${percent}%`
}
