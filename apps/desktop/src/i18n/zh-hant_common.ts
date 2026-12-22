import type { TranslationOverrides } from './define-locale'

export const zhHantCommon = {
  common: {
    apply: '',
    back: '',
    save: '',
    saving: '…',
    cancel: '',
    change: '',
    choose: '',
    clear: '',
    close: '',
    collapse: '',
    confirm: '',
    connect: '',
    connecting: '',
    continue: '',
    bots: '',
    copied: '',
    copy: '',
    copyFailed: '',
    delete: '',
    docs: '',
    done: '',
    error: '',
    expand: '',
    failed: '',
    formatJson: ' JSON',
    free: '',
    loading: '…',
    notSet: '',
    refresh: '',
    remove: '',
    replace: '',
    retry: '',
    run: '',
    send: '',
    set: '',
    skip: '',
    update: '',
    tryHint: term => `${term}`,
    on: '',
    off: ''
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
  },

  ui: {
    search: {
      clear: ''
    },
    logs: {
      bottom: '',
      search: '…',
      top: ''
    },
    pagination: {
      label: '',
      previous: '',
      previousAria: '',
      next: '',
      nextAria: ''
    },
    sidebar: {
      title: '',
      description: '',
      toggle: open => `${open ? '' : ''}`
    }
  }
} satisfies Pick<TranslationOverrides, 'common' | 'billingBlock' | 'freePlanLimit' | 'ui'>
