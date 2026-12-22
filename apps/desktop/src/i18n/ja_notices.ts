import type { TranslationOverrides } from './define-locale'
import { jaDesktopCommands } from './ja_desktop_commands'
import { jaSessionCommands } from './ja_session_commands'

// Shell notices (remote-display toast, butterbar, keep-awake offer), spread into ja.ts.
export const jaNotices = {
  remoteDisplayBanner: {
    message: reason =>
      `ソフトウェアレンダリングがです — リモートディスプレイをしました${reason}ちらつきをぐため GPU アクセラレーションはされています`
  },
  butterbar: {
    goTo: (index, total) => `おらせ ${index} / ${total} を`,
    legal: {
      before: 'Hermes Agent のごには',
      terms: '',
      between: 'および',
      privacy: 'プライバシーポリシー',
      after: 'がされます'
    }
  },
  promptNotices: {
    legacySendUnconfirmed:
      'このサーバーはこのメッセージののをできなかったためすでにされたがありますするにをしてください',
    restoredDraftAttachmentsDropped:
      'のメッセージのファイルはされませんでしたするにもうしてください',
    mcpReloadDeferred:
      'このチャットはですMCP のはのターンがわって MCP をみみしたときまたはチャットをきしたときにされます',
    mcpReloadUnavailable: servers => `できませんでした: ${servers}`,
    compactedTurnUnavailable: 'このメッセージはチャットのにされたためやはできなくなりました',
    staleTurnUnavailable: 'このメッセージはこのチャットのにはもうありません',
    sessionCommands: jaSessionCommands,
    desktopCommands: jaDesktopCommands
  },
  keepAwakeOffer: {
    title: 'Hermes のにコンピューターがスリープしました',
    message:
      'タスクのはHermes がコンピューターのスリープをげますはいつもどおりオフになりバッテリーはスリープすることがあります',
    action: 'はスリープしない'
  },
  freePlanLimit: {
    title: 'をいりました',
    body: time =>
      (time ? `は${time}にリセットされます` : '') +
      '20ドルからのプランにはどのモデルでもえるとクラウドでく Hermes がまれますパソコンのをっても Hermes はをけます',
    status: time => (time ? `のに · ${time}にリセット` : 'のに'),
    viewPlans: 'プランをる',
    sendWhenResets: 'リセットに',
    sendsAt: time => `${time}に`,
    welcomeBack: 'おかえりなさいほどのメッセージをしますか',
    sendPrompt: 'ほどのメッセージを'
  },
  billingBlock: {
    titleNous: 'Nous クレジットがしています',
    titleProvider: provider => `クレジット — ${provider}`,
    fallbackMessage: 'アカウントのクレジットがしていますするにはクレジットをしてください',
    openBilling: 'をく',
    addCredits: 'クレジットを',
    dismiss: 'じる'
  }
} satisfies Pick<
  TranslationOverrides,
  'remoteDisplayBanner' | 'butterbar' | 'promptNotices' | 'keepAwakeOffer' | 'billingBlock' | 'freePlanLimit'
>
