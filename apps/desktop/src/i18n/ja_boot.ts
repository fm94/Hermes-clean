import type { TranslationOverrides } from './define-locale'

// The boot screen's copy, composed by ja.ts.
export const jaBoot = {
  boot: {
    ready: 'Hermes Desktop のができました',
    loadingDesktopHeadline: 'デスクトップアプリをみみ…',
    loadingSubtitle: 'エージェントのができここにされますしがかかることがあります',
    desktopBootFailedWithMessage: message => `デスクトップのにしました: ${message}`,
    steps: {
      connectingGateway: 'ライブデスクトップゲートウェイに',
      loadingSettings: 'Hermes のをみみ',
      loadingSessions: 'のセッションをみみ',
      retryingRemoteBackend: 'リモート Hermes バックエンドに…',
      startingDesktopConnection: 'デスクトップを',
      startingHermesDesktop: 'Hermes Desktop を…'
    },
    // Webapp のテキストブラウザータブはデスクトップアプリをらないlib/boot-copy
    webapp: {
      ready: 'Hermes のができました',
      loadingHeadline: 'Web アプリをみみ…',
      steps: {
        startingConnection: 'を',
        startingHermes: 'Hermes を…'
      }
    },
    errors: {
      backgroundExited: 'Hermes バックグラウンドプロセスがしました',
      backgroundExitedDuringStartup: 'に Hermes バックグラウンドプロセスがしました',
      backendStopped: 'バックエンドがしました',
      desktopBootFailed: 'デスクトップのにしました',
      gatewayConnectionLost: 'ゲートウェイへのがされました',
      gatewayConnectionLostDetail:
        'Still retrying in the background. You can keep reading and drafting — open Gateway settings if this persists.',
      gatewaySignInRequired: 'ゲートウェイへのサインインがです',
      ipcBridgeUnavailable: 'デスクトップ IPC ブリッジができません'
    },
    failure: {
      title: 'Hermes をできませんでした',
      description:
        'バックグラウンドゲートウェイがしませんでしたのをおしくださいチャットやはされません',
      remoteTitle: 'リモートゲートウェイへのサインインがです',
      remoteDescription:
        'リモートゲートウェイのセッションがれですするにはもうサインインしてくださいチャットやはされません',
      retry: '',
      repairInstall: 'インストールを',
      useLocalGateway: 'ローカルゲートウェイを',
      gatewaySettings: 'ゲートウェイ',
      back: 'る',
      openLogs: 'ログをく',
      repairHint: 'はインストーラーをしますしいマシンではかかるがあります',
      remoteSignInHint: signInLabel =>
        `みのリモートブラウザセッションからサインアウトし${signInLabel}をきますわりにバンドルされたバックエンドにりえるにはローカルゲートウェイををしてください`,
      signOutAndSignIn: 'サインアウトしてサインイン',
      remoteFailureHint:
        'ゲートウェイでゲートウェイの URL とサインインをするかローカルゲートウェイにりえてください',
      cloudDownTitle: 'Nous Cloud エージェントがしています',
      cloudDownDescription:
        'このゲートウェイがしている Nous のクラウドエージェントがサーバーエラーをしていますここからすることはできませんステータスをするかローカルゲートウェイにりえるかサポートにしてください',
      cloudDownHint:
        'のボタンから Nous PortalインスタンスのとをくかDiscord でサポートをけられます',
      cloudDownCheckPortal: 'Portal のステータスを',
      cloudDownDiscord: 'Discord でサポートをける',
      hideRecentLogs: 'のログを',
      showRecentLogs: 'のログを',
      signedInTitle: 'サインインしました',
      signedInMessage: 'リモートゲートウェイに…',
      signInIncompleteTitle: 'サインインがしていません',
      signInIncompleteMessage: 'がするにログインウィンドウがじられました',
      signInFailed: 'サインインにしました',
      signInToRemoteGateway: 'リモートゲートウェイにサインイン',
      signInWithProvider: provider => `${provider} でサインイン`,
      identityProvider: 'ID プロバイダー'
    }
  }
} satisfies Pick<TranslationOverrides, 'boot'>
