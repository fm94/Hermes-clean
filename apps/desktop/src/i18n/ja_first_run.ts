import type { FirstRunCopy } from './types_first_run'

export const jaFirstRun: FirstRunCopy = {
  guide: {
    title: 'Hermes を',
    resume: 'セットアップを',
    upgradeRequired:
      'セッションなしのセットアップにはこのマシンの Hermes のがですそのマシンで hermes update をしHermes をしてからしてくださいチャットはされません',
    intro: 'のをいくつかぶといつものチャットをえますセットアップでがされることはありません',
    appearance: '',
    model: 'モデルを',
    ready: 'モデルのができました',
    providerNeeded: 'メッセージをするにプロバイダーをするかモデルをしてください',
    freeModel: 'モデルを',
    freeUnavailable: 'ここではモデルをできませんプロバイダーをするかでしてください',
    providers: 'プロバイダーを',
    finish: 'セットアップを',
    skip: 'セットアップをスキップ',
    back: 'る',
    check: 'を',
    checking: '…',
    privacy: 'ののはです'
  },
  beats: {
    name: '',
    theme: 'アクセントカラー',
    layout: 'レイアウト',
    connectors: 'アプリ',
    plugins: 'プラグイン',
    tour: 'ツアー',
    build: 'のタスク'
  },
  namePlaceholder: 'あなたの',
  useName: name => `${name}をう`,
  install: 'インストール',
  installed: 'インストールみ',
  loading: 'みみ…',
  noPlugins: 'できるプラグインはありません',
  noneChosen: 'なし',
  noAnswer: 'なし',
  answerRefused: 'はけけられませんでした',
  tours: {
    quick: 'クイックツアー',
    full: 'すべてせて',
    skip: 'スキップしてかろう'
  },
  skippedAll: 'セットアップをスキップしました',
  skip: 'セットアップをスキップ',
  skipTip: 'ガイドきセットアップをししいチャットをきます',
  skipFailed: 'セットアップをスキップできませんでした',
  slashOffTitle: 'セットアップはスラッシュコマンドをえません',
  slashOffBody: 'セットアップがわるとどおりえます',
  localModel: {
    title: 'このコンピューターはモデルをローカルでできます',
    text: (model, size) =>
      `${model}${size}はおいのハードウェアにしていますでしチャットはこのコンピューターからません`,
    setUp: 'セットアップする',
    notNow: 'はしない'
  },
  intro: {
    greeting: 'こんにちはHermes です',
    plan: 'まずはあなたにわせてしましょうそのあとかすごいものをりましょう'
  },
  rerun: {
    title: 'オンボーディングをもう',
    description: 'のモデルでセットアップのをたどるしいセットアップチャットをきます',
    action: 'もう',
    failed: 'オンボーディングをできませんでした'
  }
}
