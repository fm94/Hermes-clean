export const jaUpdateChannel = {
  title: 'アップデートチャンネル',
  backendTitle: 'バックエンドのアップデートチャンネル',
  description:
    'はみのリリースのみをインストールしますはナイトリービルドにしますすべてのコミットは main ブランチのにします',
  stable: 'リリース',
  main: 'すべてのコミット',
  stableConfirmTitle: 'リリースにりえますか',
  stableConfirmBody:
    'Hermes はのリリースにしますのコードよりいがありますしいコードがきんだデータはしくめないがあるためにバックアップしてください',
  stableConfirm: 'にりえ',
  failed: 'アップデートチャンネルをできませんでした',
  detailsLabel: 'チャンネル',
  branch: (b: string) => `ブランチ: ${b}`,
  change: '',
  latestRelease: (v: string) => `のリリース${v}をしています`,
  rollbackTitle: (v: string) => `リリース ${v} にす`,
  rollbackBody: (v: string) =>
    `このビルドはリリース ${v} よりしいですインストールすると Hermes はそのリリースにります`,
  heldBody: (v: string) =>
    `このビルドはリリース ${v} よりしくセッションはすでに ${v} ではけないゲートウェイ ランタイムをっていますしいリリースがるまでHermes はこのビルドのままです`,
  rollbackAction: (v: string) => `${v} にす`,
  allChanges: 'すべてのをる',
  packagedStableDescription:
    'このパッケージはリリースにしますこのアプリをきえずにナイトリービルドをすにはをインストールしてください',
  packagedStoreDescription:
    'このビルドのは Microsoft Store がしますはナイトリービルドをすためののインストールです',
  packagedCanaryDescription:
    'このパッケージはナイトリーのビルドにしますリリースもいたいはをインストールしてください',
  packagedChannelDescription: (c: string) =>
    `このパッケージは ${c} チャンネルけにビルドされていますリリースもいたいはをインストールしてください`,
  aboutCanary: 'について',
  downloadCanary: 'をダウンロード',
  downloadStable: 'をダウンロード'
}
