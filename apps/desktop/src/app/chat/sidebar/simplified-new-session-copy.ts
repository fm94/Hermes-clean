import { useI18n } from '@/i18n'
import { redesignCopy } from '@/i18n/redesign-copy'
import type { BundledLocale } from '@/i18n/types'

const copy = {
  en: {
    newSessionIn: 'New chat in',
    blank: 'Start blank chat',
    blankHint: 'Uses the default agent on this machine.'
  },
  fr: {
    newSessionIn: 'Nouvelle discussion avec',
    blank: 'Démarrer une discussion vierge',
    blankHint: 'Utilise l’agent par défaut de cette machine.'
  },
  de: {
    newSessionIn: 'Neuer Chat mit',
    blank: 'Leeren Chat starten',
    blankHint: 'Verwendet den Standardagenten dieses Rechners.'
  },
  es: {
    newSessionIn: 'Nuevo chat en',
    blank: 'Iniciar chat en blanco',
    blankHint: 'Usa el agente predeterminado de esta máquina.'
  },
  ja: {
    newSessionIn: 'しいチャットの',
    blank: 'のチャットを',
    blankHint: 'このマシンのデフォルトエージェントをします'
  },
  zh: {
    newSessionIn: '',
    blank: '',
    blankHint: ''
  },
  'zh-hant': {
    newSessionIn: '',
    blank: '',
    blankHint: ''
  },
  ru: {
    newSessionIn: 'Новый чат в',
    blank: 'Начать пустой чат',
    blankHint: 'Используется агент по умолчанию на этом компьютере.'
  },
  ar: {
    newSessionIn: 'محادثة جديدة مع',
    blank: 'بدء محادثة فارغة',
    blankHint: 'يستخدم الوكيل الافتراضي على هذا الجهاز.'
  }
} satisfies Record<BundledLocale, { newSessionIn: string; blank: string; blankHint: string }>

export const newSessionCopy = redesignCopy('newSession', copy)

export function useNewSessionCopy() {
  const { locale } = useI18n()

  return newSessionCopy(locale)
}
