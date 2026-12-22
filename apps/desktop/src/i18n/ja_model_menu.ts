export const jaModelMenu = {
  pickDeferred: (model: string) => `${model} はのメッセージからされます`,
  search: 'モデルを',
  noModels: 'モデルがつかりません',
  editModels: 'モデルを…',
  followDefault: 'のデフォルトを',
  refreshModels: 'モデルを',
  favorites: 'おにり',
  addFavorite: 'おにりに',
  removeFavorite: 'おにりから',
  favoriteShortcut: '⇧ クリック',
  fast: '',
  free: '',
  cacheRead: 'キャッシュみり',
  priceTitle: (input: string, output: string, cache: string) =>
    ` ${input}/Mtok ·  ${output}/Mtok` + (cache ? ` · キャッシュみり ${cache}/Mtok` : ''),
  localSetup: {
    title: 'ローカルで · ・プライベート',
    text: (model: string, size: string) => `${model} はこのマシンできます · ${size} をダウンロード`,
    action: 'する'
  },
  limited: '',
  limitedUntil: (time: string) => `${time} まで`,
  limitedTip: (provider: string, time: null | string) =>
    time
      ? `${provider} がにしました${time} にリセットされますリセットにうモデルはのうちにべます`
      : `${provider} がにしましたリセットにうモデルはのうちにべます`,
  modelResets: (time: string) => `${time} に`,
  modelLimitedTip: (time: string) =>
    `このモデルはのにしており${time} にしますここにあるのモデルはききえます`,
  allowanceUsed: (percent: string) => `${percent}% み`,
  allowanceRemaining: (percent: string) => `${percent}% り`,
  modelShares: 'モデルの',
  usageUnavailable: 'をできません',
  usageLastKnown: (percent: number, ago: string) => `り ${percent}%${ago}`,
  usageLeft: (percent: number, time: null | string) =>
    time ? `り ${percent}% · ${time} にリセット` : `り ${percent}%`,
  poolAccounts: (count: number) => `${count} アカウント`,
  poolLimited: (limited: number, total: number) => `${total} アカウント ${limited} が`,
  poolAccount: (number: number) => `アカウント ${number}`,
  poolUnknown: 'をできません',
  sessionExpired: 'セッションのれ',
  sessionExpiredDetail: 'セッションのがれましたしてしてください',
  signInExpired: (provider: string) => (provider ? `${provider} のサインインのがれました` : 'サインインのがれました'),
  poolUnavailable: 'ログインしてください',
  usageTip: (provider: string) => `${provider} はにづいています`,
  usageWindow: (label: string, percent: number, time: null | string) =>
    time ? `${label}: り ${percent}%${time} にリセット` : `${label}: り ${percent}%`
}
