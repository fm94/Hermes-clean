import { useI18n } from '@/i18n'
import { redesignCopy } from '@/i18n/redesign-copy'
import type { BundledLocale } from '@/i18n/types'

const copy = {
  en: {
    disconnectedTitle: '{name} is disconnected',
    disconnectedHelp: 'Messages sent there won’t reach this agent until you reconnect.',
    duplicate: 'Duplicate agent',
    setDefault: 'Set as default agent',
    openInNewWindow: 'Open agent in new window',
    copyPath: 'Copy agent folder path',
    defaultUnavailable: 'Setting a default agent is unavailable for this machine in this app.'
  },
  fr: {
    disconnectedTitle: '{name} est déconnecté',
    disconnectedHelp:
      'Les messages envoyés sur ce canal ne parviendront pas à cet agent tant que vous ne l’aurez pas reconnecté.',
    duplicate: 'Dupliquer l’agent',
    setDefault: 'Définir comme agent par défaut',
    openInNewWindow: 'Ouvrir l’agent dans une nouvelle fenêtre',
    copyPath: 'Copier le chemin du dossier de l’agent',
    defaultUnavailable: 'Définir un agent par défaut n’est pas disponible pour cette machine dans cette application.'
  },
  de: {
    disconnectedTitle: '{name} ist nicht verbunden',
    disconnectedHelp:
      'Dort gesendete Nachrichten erreichen diesen Agenten erst, wenn du die Verbindung wiederherstellst.',
    duplicate: 'Agent duplizieren',
    setDefault: 'Als Standardagent festlegen',
    openInNewWindow: 'Agent in neuem Fenster öffnen',
    copyPath: 'Pfad des Agentenordners kopieren',
    defaultUnavailable: 'Für diesen Rechner kann in dieser App kein Standardagent festgelegt werden.'
  },
  es: {
    disconnectedTitle: '{name} está desconectado',
    disconnectedHelp: 'Los mensajes enviados allí no llegarán a este agente hasta que vuelvas a conectarlo.',
    duplicate: 'Duplicar agente',
    setDefault: 'Establecer como agente predeterminado',
    openInNewWindow: 'Abrir agente en una ventana nueva',
    copyPath: 'Copiar ruta de la carpeta del agente',
    defaultUnavailable: 'No se puede establecer un agente predeterminado para esta máquina en esta aplicación.'
  },
  ja: {
    disconnectedTitle: '{name} はされています',
    disconnectedHelp: 'するまでそこでされたメッセージはこのエージェントにきません',
    duplicate: 'エージェントを',
    setDefault: 'のエージェントに',
    openInNewWindow: 'エージェントをしいウィンドウでく',
    copyPath: 'エージェントフォルダーのパスをコピー',
    defaultUnavailable: 'このアプリではこのマシンののエージェントをできません'
  },
  zh: {
    disconnectedTitle: '{name} ',
    disconnectedHelp: '',
    duplicate: '',
    setDefault: '',
    openInNewWindow: '',
    copyPath: '',
    defaultUnavailable: ''
  },
  'zh-hant': {
    disconnectedTitle: '{name} ',
    disconnectedHelp: '',
    duplicate: '',
    setDefault: '',
    openInNewWindow: '',
    copyPath: '',
    defaultUnavailable: ''
  },
  ru: {
    disconnectedTitle: '{name}: нет подключения',
    disconnectedHelp: 'Отправленные туда сообщения не дойдут до этого агента, пока вы не восстановите подключение.',
    duplicate: 'Дублировать агента',
    setDefault: 'Сделать агентом по умолчанию',
    openInNewWindow: 'Открыть агента в новом окне',
    copyPath: 'Копировать путь к папке агента',
    defaultUnavailable: 'В этом приложении нельзя выбрать агента по умолчанию для этого компьютера.'
  },
  ar: {
    disconnectedTitle: '{name} غير متصل',
    disconnectedHelp: 'لن تصل الرسائل المُرسلة هناك إلى هذا الوكيل حتى تعيد الاتصال.',
    duplicate: 'تكرار الوكيل',
    setDefault: 'تعيين كوكيل افتراضي',
    openInNewWindow: 'فتح الوكيل في نافذة جديدة',
    copyPath: 'نسخ مسار مجلد الوكيل',
    defaultUnavailable: 'تعيين وكيل افتراضي غير متاح لهذا الجهاز في هذا التطبيق.'
  }
} satisfies Record<BundledLocale, Record<string, string>>

export const overviewActionsCopy = redesignCopy('overviewActions', copy)

export function useOverviewActionsCopy() {
  const { locale } = useI18n()

  return overviewActionsCopy(locale)
}
