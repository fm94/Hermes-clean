import type { TranslationOverrides } from './define-locale'
import { zhDesktopCommands } from './zh_desktop_commands'
import { zhSessionCommands } from './zh_session_commands'

// Shell notices (remote-display toast, butterbar, keep-awake offer), spread into zh.ts.
export const zhNotices = {
  remoteDisplayBanner: {
    message: reason => ` — ${reason} GPU `
  },
  butterbar: {
    goTo: (index, total) => ` ${index}  ${total} `,
    legal: {
      before: ' Hermes Agent ',
      terms: '',
      between: '',
      privacy: '',
      after: ''
    }
  },
  promptNotices: {
    legacySendUnconfirmed: '',
    restoredDraftAttachmentsDropped: '',
    mcpReloadDeferred: 'MCP  MCP ',
    mcpReloadUnavailable: servers => `${servers}`,
    compactedTurnUnavailable: '',
    staleTurnUnavailable: '',
    sessionCommands: zhSessionCommands,
    desktopCommands: zhDesktopCommands
  },
  keepAwakeOffer: {
    title: ' Hermes ',
    message: 'Hermes ',
    action: ''
  },
  freePlanLimit: {
    title: '',
    body: time =>
      (time ? ` ${time} ` : '') +
      ' 20  Hermes Hermes ',
    status: time => (time ? ` · ${time} ` : ''),
    viewPlans: '',
    sendWhenResets: '',
    sendsAt: time => ` ${time} `,
    welcomeBack: '',
    sendPrompt: ''
  },
  billingBlock: {
    titleNous: 'Nous ',
    titleProvider: provider => ` — ${provider}`,
    fallbackMessage: '',
    openBilling: '',
    addCredits: '',
    dismiss: ''
  }
} satisfies Pick<
  TranslationOverrides,
  'remoteDisplayBanner' | 'butterbar' | 'promptNotices' | 'keepAwakeOffer' | 'billingBlock' | 'freePlanLimit'
>
