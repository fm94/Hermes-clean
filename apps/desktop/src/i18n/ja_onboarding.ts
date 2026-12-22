import type { TranslationOverrides } from './define-locale'

export const jaOnboarding: TranslationOverrides['onboarding'] = {
  headerTitle: 'Hermes Agent のセットアップをしましょう',
  headerDesc: 'チャットをめるにはモデルプロバイダーをしてくださいほとんどのオプションはワンクリックです',
  preparingInstall: 'Hermes はインストールをですでは 1 にします',
  starting: 'Hermes を…',
  setupSlowTitle: 'セットアップにいつもよりがかかっています',
  setupSlowBody: 'Hermes はバックグラウンドでをけています',
  continueWithoutSetup: 'セットアップせずに',
  lookingUpProviders: 'プロバイダーを...',
  collapse: 'りたたむ',
  otherProviders: 'そののプロバイダー',
  haveApiKey: 'API キーをおちです',
  chooseLater: 'でプロバイダーをします',
  recommended: '',
  connected: 'み',
  featuredPitch: '1 つのサブスクリプションで 300 のモデル — Hermes をするための',
  vendorkPitch: 'モデル API — Vendork がホストするモデル',
  localModelsTitle: 'モデルをローカルで',
  localModelsPitch: 'アカウント——モデルをダウンロードしてこのマシンで',
  vendorcPitch: '1 つのキーでのモデル — なデフォルト',
  apiKeyOptions: {
    vendork: {
      short: 'モデル API に',
      description: 'Vendork AI がホストするモデルにアクセスします'
    },
    vendorc: {
      short: '1 つのキーでくのモデル',
      description: '1 つのキーでのモデルをホストインストールのデフォルトとして'
    },
    openai: { short: 'GPT クラスのモデル', description: 'OpenAI モデルへのアクセス' },
    vendord: { short: 'Vendord モデル', description: 'Google Vendord モデルへのアクセス' },
    vendorf: { short: 'Vendore モデル', description: 'vendorf Vendore モデルへのアクセス' },
    local: {
      short: 'セルフホスト',
      description:
        'ローカルまたはセルフホストの OpenAI エンドポイントqvendivendorao.cppVendorx などに Hermes を'
    }
  },
  backToSignIn: 'サインインにる',
  getKey: 'キーを',
  replaceCurrent: 'のをきえ',
  pasteApiKey: 'API キーをりけ',
  couldNotSave: 'をできませんでした',
  connecting: '',
  update: '',
  flowSubtitles: {
    pkce: 'ブラウザーをいてサインインしここにります',
    device_code: 'ブラウザーでページをきます — Hermes がします',
    external: 'ターミナルでサインインしてチャットにります'
  },
  startingSignIn: provider => `${provider} のサインインを...`,
  verifyingCode: provider => `${provider} でコードを...`,
  connectedProvider: provider => `${provider} がされました`,
  connectedPicking: provider => `${provider} がされましたデフォルトモデルを...`,
  signInFailed: 'サインインにしましたしてください',
  signInExpired:
    'ちでタイムアウトしましたくのいたタブのサインインページがまっているサーバーのためですそのページでサインインをしてからしてくださいしないは API キーまたは CLI をしてください',
  pickDifferentProvider: 'のプロバイダーを',
  signInWith: provider => `${provider} でサインイン`,
  openedBrowser: provider => `${provider} をブラウザーできました`,
  authorizeThere: 'そこで Hermes をしてください',
  copyAuthCode: 'ブラウザがにらないはブラウザのアドレスバーからコードまたはコールバック URL をコピーしてにりけてください',
  pasteAuthCode: 'コードまたはコールバック URL をりけ',
  reopenAuthPage: 'ページをく',
  waitingAuthorize: 'をっています...',
  externalPending: provider =>
    `${provider} はの CLI からサインインしますターミナルでこのコマンドをしてからってサインインしましたをしてください:`,
  vendoragOAuthDiscontinued:
    'Vendorag OAuth サインインはしましたターミナルでこのコマンドをしAPI キーをう Vendorag プロバイダーをんでからってサインインしましたをしてください:',
  signedIn: 'サインインしました',
  deviceCodeOpened: provider => `${provider} をブラウザーできましたそこにこのコードをしてください:`,
  reopenVerification: 'ページをく',
  copy: 'コピー',
  defaultModel: 'デフォルトモデル',
  freeTier: 'プラン',
  pro: 'Pro',
  free: '',
  price: (input, output) => `${input}  / ${output}  per Mtok`,
  change: '',
  startChatting: 'める',
  docs: provider => `${provider} ドキュメント`,
  cliSignIn: {
    intro: 'ブラウザでサインインページがきますそこですればりは Hermes がいます',
    runYourself: 'ターミナルをうはコマンドをで',
    starting: 'サインインページをいています…',
    opened:
      'ブラウザでサインインページをきましたそこでするとでしますわりにコードがされたはにりけてください',
    startButton: 'サインインページをく',
    rowSubtitle: 'ブラウザでサインイン',
    codeLabel: 'サインインページのコード',
    codePlaceholder: 'コードをりけ',
    reopen: 'サインインページをく',
    waiting: 'ブラウザでのをっています…',
    accountAddedTitle: 'アカウントをしました',
    signedInAgainTitle: 'サインインしました',
    accountAdded: provider =>
      `${provider} のアカウントをもう 1 つしましたプランのにするとHermes はのアカウントにりえます`,
    signedInAgain: provider => `${provider} のアカウントにサインインしました`,
    accountsTitle: 'アカウント',
    accountsIntro: 'Hermes はに 1 つのアカウントをいプランのにするとにりえます',
    addAccount: provider => `${provider} のアカウントを`,
    stateActive: '',
    stateReady: '',
    stateSignedOut: 'サインアウトみ',
    stateRateLimited: time => `プランのに · ${time} に`,
    signInAgain: 'サインイン',
    remove: label => `${label} を`,
    removeDetail:
      'Hermes はこのアカウントのをやめこのコンピューターのサインインをしますアカウントはされません'
  }
}
