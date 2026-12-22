import { useI18n } from '@/i18n'
import { redesignCopy } from '@/i18n/redesign-copy'
import type { BundledLocale } from '@/i18n/types'

const en = {
  hiddenAgents: 'Hidden agents',
  hide: 'Hide from chat list',
  show: 'Show',
  showInChatList: 'Show in chat list',
  newChat: 'New chat with this agent',
  manageAgent: 'View and manage agent',
  actions: 'Agent actions',
  hiddenNotMuted: 'Hidden, not muted',
  hideDescription: 'Removes this agent from your chat list only. Its chats stay in search, and it keeps working.',
  notificationsContinue: 'Notifications still come through.',
  attentionExplanation: 'If it needs you, like an approval or a failed routine, a dot shows under Hidden agents.',
  restoreExplanation: 'Undo anytime from Hidden agents at the bottom of your chat list.',
  approval: 'Waiting for your approval',
  input: 'Needs input',
  failed: 'Failed',
  running: 'Running',
  unread: 'Unread'
}

type HiddenAgentCopy = { [Key in keyof typeof en]: string }

const copy = {
  en,
  fr: {
    hiddenAgents: 'Agents masqués',
    hide: 'Masquer de la liste des discussions',
    show: 'Afficher',
    showInChatList: 'Afficher dans la liste des discussions',
    newChat: 'Nouvelle discussion avec cet agent',
    manageAgent: 'Voir et gérer l’agent',
    actions: 'Actions de l’agent',
    hiddenNotMuted: 'Masqué, pas silencieux',
    hideDescription:
      'Retire cet agent de votre liste de discussions uniquement. Ses discussions restent accessibles dans la recherche et il continue de travailler.',
    notificationsContinue: 'Les notifications continuent.',
    attentionExplanation:
      'Si cet agent attend une approbation ou si une routine échoue, un point apparaît à côté des agents masqués.',
    restoreExplanation: 'Vous pouvez le réafficher depuis les agents masqués en bas de la liste des discussions.',
    approval: 'En attente de votre approbation',
    input: 'Réponse requise',
    failed: 'Échec',
    running: 'En cours',
    unread: 'Non lu'
  },
  de: {
    hiddenAgents: 'Ausgeblendete Agenten',
    hide: 'Aus Chatliste ausblenden',
    show: 'Anzeigen',
    showInChatList: 'In Chatliste anzeigen',
    newChat: 'Neuer Chat mit diesem Agenten',
    manageAgent: 'Agent ansehen und verwalten',
    actions: 'Agentenaktionen',
    hiddenNotMuted: 'Ausgeblendet, nicht stummgeschaltet',
    hideDescription:
      'Entfernt diesen Agenten nur aus deiner Chatliste. Seine Chats bleiben über die Suche erreichbar und er arbeitet weiter.',
    notificationsContinue: 'Benachrichtigungen bleiben aktiv.',
    attentionExplanation:
      'Wenn dieser Agent eine Freigabe benötigt oder eine Routine fehlschlägt, erscheint ein Punkt neben den ausgeblendeten Agenten.',
    restoreExplanation: 'Du kannst ihn unter den ausgeblendeten Agenten am Ende der Chatliste wieder anzeigen.',
    approval: 'Wartet auf deine Freigabe',
    input: 'Eingabe erforderlich',
    failed: 'Fehlgeschlagen',
    running: 'Läuft',
    unread: 'Ungelesen'
  },
  es: {
    hiddenAgents: 'Agentes ocultos',
    hide: 'Ocultar de la lista de chats',
    show: 'Mostrar',
    showInChatList: 'Mostrar en la lista de chats',
    newChat: 'Nuevo chat con este agente',
    manageAgent: 'Ver y gestionar el agente',
    actions: 'Acciones del agente',
    hiddenNotMuted: 'Oculto, no silenciado',
    hideDescription:
      'Quita este agente solo de tu lista de chats. Sus chats siguen en la búsqueda y continúa trabajando.',
    notificationsContinue: 'Las notificaciones continúan.',
    attentionExplanation:
      'Si este agente necesita aprobación o falla una rutina, aparece un punto junto a los agentes ocultos.',
    restoreExplanation: 'Puedes volver a mostrarlo desde los agentes ocultos al final de la lista de chats.',
    approval: 'Esperando tu aprobación',
    input: 'Necesita una respuesta',
    failed: 'Falló',
    running: 'En ejecución',
    unread: 'Sin leer'
  },
  ja: {
    hiddenAgents: 'のエージェント',
    hide: 'チャットからにする',
    show: '',
    showInChatList: 'チャットに',
    newChat: 'このエージェントとしいチャット',
    manageAgent: 'エージェントを・',
    actions: 'エージェントの',
    hiddenNotMuted: 'でもは',
    hideDescription:
      'このエージェントをチャットからのみにしますチャットはききできもします',
    notificationsContinue: 'はきききます',
    attentionExplanation:
      'がなやルーティンがしたのエージェントのにドットがされます',
    restoreExplanation: 'チャットのにあるのエージェントからできます',
    approval: 'あなたのをっています',
    input: 'が',
    failed: '',
    running: '',
    unread: ''
  },
  zh: {
    hiddenAgents: '',
    hide: '',
    show: '',
    showInChatList: '',
    newChat: '',
    manageAgent: '',
    actions: '',
    hiddenNotMuted: '',
    hideDescription: '',
    notificationsContinue: '',
    attentionExplanation: '',
    restoreExplanation: '',
    approval: '',
    input: '',
    failed: '',
    running: '',
    unread: ''
  },
  'zh-hant': {
    hiddenAgents: '',
    hide: '',
    show: '',
    showInChatList: '',
    newChat: '',
    manageAgent: '',
    actions: '',
    hiddenNotMuted: '',
    hideDescription: '',
    notificationsContinue: '',
    attentionExplanation: '',
    restoreExplanation: '',
    approval: '',
    input: '',
    failed: '',
    running: '',
    unread: ''
  },
  ru: {
    hiddenAgents: 'Скрытые агенты',
    hide: 'Скрыть из списка чатов',
    show: 'Показать',
    showInChatList: 'Показать в списке чатов',
    newChat: 'Новый чат с этим агентом',
    manageAgent: 'Просмотр и управление агентом',
    actions: 'Действия агента',
    hiddenNotMuted: 'Скрыт, но уведомления включены',
    hideDescription: 'Убирает агента только из списка чатов. Его чаты остаются в поиске, и он продолжает работать.',
    notificationsContinue: 'Уведомления продолжают поступать.',
    attentionExplanation:
      'Если агенту нужно разрешение или регулярная задача завершилась с ошибкой, рядом со скрытыми агентами появится точка.',
    restoreExplanation: 'Агента можно снова показать в разделе скрытых агентов внизу списка чатов.',
    approval: 'Ожидает вашего разрешения',
    input: 'Нужен ответ',
    failed: 'Ошибка',
    running: 'Выполняется',
    unread: 'Не прочитано'
  },
  ar: {
    hiddenAgents: 'الوكلاء المخفيون',
    hide: 'إخفاء من قائمة المحادثات',
    show: 'إظهار',
    showInChatList: 'إظهار في قائمة المحادثات',
    newChat: 'محادثة جديدة مع هذا الوكيل',
    manageAgent: 'عرض الوكيل وإدارته',
    actions: 'إجراءات الوكيل',
    hiddenNotMuted: 'مخفي، وليس مكتومًا',
    hideDescription: 'يزيل هذا الوكيل من قائمة المحادثات فقط. تظل محادثاته متاحة في البحث ويواصل عمله.',
    notificationsContinue: 'تستمر الإشعارات.',
    attentionExplanation: 'إذا احتاج هذا الوكيل إلى موافقة أو فشلت مهمة روتينية، تظهر نقطة بجانب الوكلاء المخفيين.',
    restoreExplanation: 'يمكنك إظهاره مجددًا من الوكلاء المخفيين أسفل قائمة المحادثات.',
    approval: 'بانتظار موافقتك',
    input: 'يحتاج إلى إدخال',
    failed: 'فشل',
    running: 'قيد التشغيل',
    unread: 'غير مقروء'
  }
} satisfies Record<BundledLocale, HiddenAgentCopy>

export const hiddenAgentCopy = redesignCopy('hiddenAgent', copy)

export function useHiddenAgentCopy(): HiddenAgentCopy {
  const { locale } = useI18n()

  return hiddenAgentCopy(locale)
}
