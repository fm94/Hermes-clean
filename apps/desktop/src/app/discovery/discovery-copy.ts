import { useI18n } from '@/i18n'
import { redesignCopy } from '@/i18n/redesign-copy'
import type { BundledLocale } from '@/i18n/types'
import type { OldNameAlias } from '@/lib/old-name-aliases'

/** The redesign's discovery surfaces (notifications tray, rename splash, new-version notice, the
 *  palette's old-word rows). Only the redesign renders them. The new nouns (Chats, Agents, ...)
 *  are the rail's own labels, read from the catalog where the rail reads them; this module holds
 *  only the classic words they replace and the surfaces' own sentences. */
export interface DiscoveryCopy {
  /** The words the classic interface used, as it showed them: the rename splash names them, and
   *  ⌘K matches them in this language. */
  classicNames: Record<OldNameAlias['code'], string>
  tray: {
    /** The bell's accessible name and the tray's heading. */
    title: string
    /** The bell's accessible description while something in the tray is new. */
    unseen: string
    empty: string
    /** Marks every listed notice read. */
    markAllRead: string
    /** A card's ×, in its tooltip. */
    dismissNotification: string
    /** The ×'s accessible name, which names the card it removes. */
    dismissNamed: (headline: string) => string
    /** The header's ×, in its tooltip and accessible name. */
    closeTray: string
    /** Exposed to assistive tech on a card the person has not read yet. */
    unread: string
    /** The footer's undismissed total. */
    notifications: (count: number) => string
    /** The tray's two section headings. */
    appUpdates: string
    fromHermes: string
    /** Announced after an external action's label. */
    opensInNewTab: string
    /** Reopens the welcome screen (the rename splash, or the first-time one for a newcomer). */
    openIntroduction: string
  }
  renameItem: { title: string; description: string; action: string }
  updateItem: { title: string; description: string; action: string }
  /** A routine finished with a result: the card's title is the routine's name, this its line. */
  routineResult: { description: (agent: string, when: string) => string; action: string }
  /** Hermes Mobile is out. The Cloud lines show only to a person on a paid Nous Portal plan. */
  mobileApp: {
    title: string
    description: string
    action: string
    cloudDescription: string
    cloudAction: string
    qrLabel: string
  }
  newVersion: {
    eyebrow: string
    title: string
    description: string
    notice: string
    refresh: string
    /** Puts the notice in the chat away; the tray keeps it. */
    later: string
  }
  renameSplash: {
    eyebrow: string
    title: string
    subtitle: string
    /** The rows' list, for assistive tech. */
    listLabel: string
    /** The row's accessible name, as its arrow shows it. */
    renamed: (classic: string, current: string) => string
    lines: Record<'agents' | 'chats' | 'library' | 'machines' | 'routines', string>
    /** A count with more beyond the loaded page ("128+"). */
    atLeast: (count: string) => string
    footnote: string
    done: string
  }
  /** A ⌘K row's second line for a renamed place, found by its classic word ("Formerly Sessions"). */
  formerlyLine: (classic: string) => string
}

const en: DiscoveryCopy = {
  classicNames: {
    sessions: 'Sessions',
    profiles: 'Profiles',
    artifacts: 'Artifacts',
    cron: 'Cron jobs',
    gateways: 'Gateways'
  },
  tray: {
    title: 'Notifications',
    unseen: 'Something new',
    empty: 'Nothing new right now.',
    markAllRead: 'Mark all read',
    dismissNotification: 'Dismiss notification',
    dismissNamed: headline => `Dismiss notification: ${headline}`,
    closeTray: 'Close tray',
    unread: 'Unread',
    notifications: count => `${count} ${count === 1 ? 'notification' : 'notifications'}`,
    appUpdates: 'App updates',
    fromHermes: 'From Hermes',
    opensInNewTab: 'opens in a new tab',
    openIntroduction: 'Open introduction'
  },
  renameItem: {
    title: 'Hermes got a new look',
    description: 'See the new names and where your work lives',
    action: 'Open'
  },
  updateItem: { title: 'Update available', description: 'Install when you’re ready', action: 'Update' },
  routineResult: { description: (agent, when) => `${agent} · finished ${when}`, action: 'Open' },
  mobileApp: {
    title: 'Hermes on your phone',
    description: 'Scan with your phone camera to get the app for iOS or Android.',
    action: 'Get the app',
    cloudDescription: 'Chat with your agents from your phone. Your plan includes Hermes Cloud: copy your agents there and they’re always on, ready in the app.',
    cloudAction: 'Transfer your agents to Hermes Cloud',
    qrLabel: 'QR code to download the Hermes mobile app'
  },
  newVersion: {
    eyebrow: 'Update ready',
    title: 'A new version of Hermes is ready',
    description: 'It loads when you start a new chat. Nothing you’re doing is lost.',
    notice: 'A new Hermes is ready. It loads when you start a new chat.',
    refresh: 'Refresh now',
    later: 'Later'
  },
  renameSplash: {
    eyebrow: 'Welcome back / What moved',
    title: 'Hermes got a new look',
    subtitle: 'New names, familiar concepts. Select a row to find its new home.',
    listLabel: 'What was renamed',
    renamed: (classic, current) => `${classic}, now ${current}`,
    lines: {
      chats: 'Each chat sits under the agent that ran it',
      agents: 'Your experts, with their settings and memory',
      library: 'Everything your agents make',
      routines: 'Tasks that keep running on a schedule',
      machines: 'Where your agents run'
    },
    atLeast: count => `${count}+`,
    footnote: 'Click a navigation item or press Esc to close. Reopen from Notifications.',
    done: 'Let’s get to work'
  },
  formerlyLine: classic => `Formerly ${classic}`
}

const fr: DiscoveryCopy = {
  classicNames: {
    sessions: 'Sessions',
    profiles: 'Profils',
    artifacts: 'Artefacts',
    cron: 'Tâches cron',
    gateways: 'Gateways'
  },
  tray: {
    title: 'Notifications',
    unseen: 'Du nouveau',
    empty: 'Rien de nouveau pour l’instant.',
    markAllRead: 'Tout marquer comme lu',
    dismissNotification: 'Ignorer la notification',
    dismissNamed: headline => `Ignorer la notification : ${headline}`,
    closeTray: 'Fermer le panneau',
    unread: 'Non lu',
    notifications: count => `${count} notification${count === 1 ? '' : 's'}`,
    appUpdates: 'Mises à jour de l’app',
    fromHermes: 'De Hermes',
    opensInNewTab: 's’ouvre dans un nouvel onglet',
    openIntroduction: 'Ouvrir la présentation'
  },
  renameItem: {
    title: 'Hermes fait peau neuve',
    description: 'Voyez les nouveaux noms et où se trouve votre travail',
    action: 'Ouvrir'
  },
  updateItem: { title: 'Mise à jour disponible', description: 'Installez quand vous voulez', action: 'Mettre à jour' },
  routineResult: { description: (agent, when) => `${agent} · terminé ${when}`, action: 'Ouvrir' },
  mobileApp: {
    title: 'Hermes sur votre téléphone',
    description: 'Scannez avec l’appareil photo de votre téléphone pour obtenir l’app pour iOS ou Android.',
    action: 'Obtenir l’app',
    cloudDescription: 'Discutez avec vos agents depuis votre téléphone. Votre abonnement inclut Hermes Cloud : copiez-y vos agents, ils restent toujours actifs, prêts dans l’app.',
    cloudAction: 'Transférer vos agents vers Hermes Cloud',
    qrLabel: 'Code QR pour télécharger l’app mobile Hermes'
  },
  newVersion: {
    eyebrow: 'Mise à jour prête',
    title: 'Une nouvelle version de Hermes est prête',
    description: 'Elle se charge quand vous lancez une nouvelle discussion. Rien de ce que vous faites n’est perdu.',
    notice: 'Une nouvelle version de Hermes est prête. Elle se charge quand vous lancez une nouvelle discussion.',
    refresh: 'Actualiser',
    later: 'Plus tard'
  },
  renameSplash: {
    eyebrow: 'Bon retour / Ce qui a changé',
    title: 'Hermes fait peau neuve',
    subtitle: 'Nouveaux noms, concepts familiers. Choisissez une ligne pour trouver sa nouvelle place.',
    listLabel: 'Ce qui a été renommé',
    renamed: (classic, current) => `${classic}, désormais ${current}`,
    lines: {
      chats: 'Chaque discussion se range sous l’agent qui l’a menée',
      agents: 'Vos experts, avec leurs réglages et leur mémoire',
      library: 'Tout ce que créent vos agents',
      routines: 'Des tâches qui tournent selon un planning',
      machines: 'Là où tournent vos agents'
    },
    atLeast: count => `${count}+`,
    footnote: 'Cliquez dans la navigation ou appuyez sur Échap pour fermer. Rouvrez depuis les notifications.',
    done: 'Au travail'
  },
  formerlyLine: classic => `Anciennement ${classic}`
}

const de: DiscoveryCopy = {
  classicNames: {
    sessions: 'Sessions',
    profiles: 'Profile',
    artifacts: 'Artefakte',
    cron: 'Cron-Jobs',
    gateways: 'Gateways'
  },
  tray: {
    title: 'Benachrichtigungen',
    unseen: 'Etwas Neues',
    empty: 'Gerade nichts Neues.',
    markAllRead: 'Alle als gelesen markieren',
    dismissNotification: 'Benachrichtigung verwerfen',
    dismissNamed: headline => `Benachrichtigung verwerfen: ${headline}`,
    closeTray: 'Benachrichtigungen schließen',
    unread: 'Ungelesen',
    notifications: count => `${count} Benachrichtigung${count === 1 ? '' : 'en'}`,
    appUpdates: 'App-Updates',
    fromHermes: 'Von Hermes',
    opensInNewTab: 'öffnet in einem neuen Tab',
    openIntroduction: 'Einführung öffnen'
  },
  renameItem: {
    title: 'Hermes sieht jetzt neu aus',
    description: 'Sieh dir die neuen Namen an und wo deine Arbeit liegt',
    action: 'Öffnen'
  },
  updateItem: { title: 'Update verfügbar', description: 'Installier es, wann du willst', action: 'Aktualisieren' },
  routineResult: { description: (agent, when) => `${agent} · fertig ${when}`, action: 'Öffnen' },
  mobileApp: {
    title: 'Hermes auf deinem Handy',
    description: 'Scanne mit der Kamera deines Handys, um die App für iOS oder Android zu holen.',
    action: 'App holen',
    cloudDescription: 'Chatte mit deinen Agenten auf deinem Handy. Dein Tarif enthält Hermes Cloud: Kopiere deine Agenten dorthin, dann sind sie immer an und in der App bereit.',
    cloudAction: 'Agenten in die Hermes Cloud übertragen',
    qrLabel: 'QR-Code zum Herunterladen der Hermes Mobile App'
  },
  newVersion: {
    eyebrow: 'Update bereit',
    title: 'Eine neue Version von Hermes ist bereit',
    description: 'Sie lädt, wenn du einen neuen Chat startest. Nichts, woran du arbeitest, geht verloren.',
    notice: 'Eine neue Version von Hermes ist bereit. Sie lädt, wenn du einen neuen Chat startest.',
    refresh: 'Jetzt neu laden',
    later: 'Später'
  },
  renameSplash: {
    eyebrow: 'Willkommen zurück / Was sich geändert hat',
    title: 'Hermes sieht jetzt neu aus',
    subtitle: 'Neue Namen, vertraute Konzepte. Wähl eine Zeile, um zu sehen, wo sie jetzt liegt.',
    listLabel: 'Was umbenannt wurde',
    renamed: (classic, current) => `${classic}, jetzt ${current}`,
    lines: {
      chats: 'Jeder Chat liegt unter dem Agenten, der ihn geführt hat',
      agents: 'Deine Experten, mit ihren Einstellungen und Erinnerungen',
      library: 'Alles, was deine Agenten erstellen',
      routines: 'Aufgaben, die nach Zeitplan weiterlaufen',
      machines: 'Wo deine Agenten laufen'
    },
    atLeast: count => `${count}+`,
    footnote: 'Klick in die Navigation oder drück Esc, um zu schließen. Unter Benachrichtigungen findest du es wieder.',
    done: 'Los geht’s'
  },
  formerlyLine: classic => `Früher ${classic}`
}

const es: DiscoveryCopy = {
  classicNames: {
    sessions: 'Sesiones',
    profiles: 'Perfiles',
    artifacts: 'Artefactos',
    cron: 'Tareas cron',
    gateways: 'Gateways'
  },
  tray: {
    title: 'Notificaciones',
    unseen: 'Hay novedades',
    empty: 'Nada nuevo por ahora.',
    markAllRead: 'Marcar todo como leído',
    dismissNotification: 'Descartar notificación',
    dismissNamed: headline => `Descartar notificación: ${headline}`,
    closeTray: 'Cerrar el panel',
    unread: 'No leído',
    notifications: count => `${count} ${count === 1 ? 'notificación' : 'notificaciones'}`,
    appUpdates: 'Actualizaciones de la app',
    fromHermes: 'De Hermes',
    opensInNewTab: 'se abre en una pestaña nueva',
    openIntroduction: 'Abrir la presentación'
  },
  renameItem: {
    title: 'Hermes tiene un nuevo aspecto',
    description: 'Mira los nuevos nombres y dónde está tu trabajo',
    action: 'Abrir'
  },
  updateItem: { title: 'Actualización disponible', description: 'Instálala cuando quieras', action: 'Actualizar' },
  routineResult: { description: (agent, when) => `${agent} · terminado ${when}`, action: 'Abrir' },
  mobileApp: {
    title: 'Hermes en tu teléfono',
    description: 'Escanea con la cámara de tu teléfono para obtener la app para iOS o Android.',
    action: 'Obtener la app',
    cloudDescription: 'Chatea con tus agentes desde tu teléfono. Tu plan incluye Hermes Cloud: copia allí tus agentes y estarán siempre activos, listos en la app.',
    cloudAction: 'Transferir tus agentes a Hermes Cloud',
    qrLabel: 'Código QR para descargar la app móvil de Hermes'
  },
  newVersion: {
    eyebrow: 'Actualización lista',
    title: 'Hay una nueva versión de Hermes lista',
    description: 'Se carga cuando empiezas un chat nuevo. No se pierde nada de lo que estás haciendo.',
    notice: 'Hay una nueva versión de Hermes lista. Se carga cuando empiezas un chat nuevo.',
    refresh: 'Actualizar ahora',
    later: 'Más tarde'
  },
  renameSplash: {
    eyebrow: 'Bienvenido de nuevo / Qué ha cambiado',
    title: 'Hermes tiene un nuevo aspecto',
    subtitle: 'Nombres nuevos, conceptos conocidos. Elige una fila para ver dónde está ahora.',
    listLabel: 'Qué cambió de nombre',
    renamed: (classic, current) => `${classic}, ahora ${current}`,
    lines: {
      chats: 'Cada chat está bajo el agente que lo llevó',
      agents: 'Tus expertos, con su configuración y su memoria',
      library: 'Todo lo que crean tus agentes',
      routines: 'Tareas que siguen funcionando según un horario',
      machines: 'Donde funcionan tus agentes'
    },
    atLeast: count => `${count}+`,
    footnote: 'Haz clic en la navegación o pulsa Esc para cerrar. Vuelve a abrirlo desde Notificaciones.',
    done: 'Manos a la obra'
  },
  formerlyLine: classic => `Antes ${classic}`
}

const ja: DiscoveryCopy = {
  classicNames: {
    sessions: 'セッション',
    profiles: 'プロファイル',
    artifacts: 'アーティファクト',
    cron: 'Cron ジョブ',
    gateways: 'ゲートウェイ'
  },
  tray: {
    title: '',
    unseen: 'あり',
    empty: 'はしいおらせはありません',
    markAllRead: 'すべてにする',
    dismissNotification: 'をじる',
    dismissNamed: headline => `をじる: ${headline}`,
    closeTray: 'パネルをじる',
    unread: '',
    notifications: count => `${count} の`,
    appUpdates: 'アプリのアップデート',
    fromHermes: 'Hermes から',
    opensInNewTab: 'しいタブできます',
    openIntroduction: 'をく'
  },
  renameItem: {
    title: 'Hermes がしくなりました',
    description: 'しいとのきを',
    action: 'く'
  },
  updateItem: { title: 'アップデートあり', description: 'ができたらインストール', action: 'アップデート' },
  routineResult: { description: (agent, when) => `${agent} · ${when} `, action: 'く' },
  mobileApp: {
    title: 'Hermes をスマートフォンで',
    description: 'スマートフォンのカメラでスキャンしてiOS または Android のアプリをできます',
    action: 'アプリを',
    cloudDescription: 'スマートフォンからエージェントとチャットできますプランには Hermes Cloud がまれていますエージェントをコピーすればしアプリですぐにえます',
    cloudAction: 'エージェントを Hermes Cloud に',
    qrLabel: 'Hermes モバイルアプリをダウンロードする QR コード'
  },
  newVersion: {
    eyebrow: 'アップデート',
    title: 'Hermes のしいバージョンのができました',
    description: 'しいチャットをめたときにみまれますのはわれません',
    notice: 'Hermes のしいバージョンのができましたしいチャットをめるとみまれます',
    refresh: 'すぐ',
    later: 'あとで'
  },
  renameSplash: {
    eyebrow: 'おかえりなさい / わったところ',
    title: 'Hermes がしくなりました',
    subtitle: 'はしくえはそのままをぶとしいがわかります',
    listLabel: 'がわったもの',
    renamed: (classic, current) => `${classic} は ${current} になりました`,
    lines: {
      chats: 'チャットはそれをしたエージェントのにびます',
      agents: 'とメモリーをつあなたのエキスパート',
      library: 'エージェントがったものすべて',
      routines: 'スケジュールにってきけるタスク',
      machines: 'エージェントがく'
    },
    atLeast: count => `${count}+`,
    footnote: 'ナビゲーションをクリックするか Esc キーでじますからもうけます',
    done: 'さっそくめる'
  },
  formerlyLine: classic => `: ${classic}`
}

const zh: DiscoveryCopy = {
  classicNames: {
    sessions: '',
    profiles: '',
    artifacts: '',
    cron: 'Cron ',
    gateways: ''
  },
  tray: {
    title: '',
    unseen: '',
    empty: '',
    markAllRead: '',
    dismissNotification: '',
    dismissNamed: headline => `${headline}`,
    closeTray: '',
    unread: '',
    notifications: count => `${count} `,
    appUpdates: '',
    fromHermes: ' Hermes',
    opensInNewTab: '',
    openIntroduction: ''
  },
  renameItem: {
    title: 'Hermes ',
    description: '',
    action: ''
  },
  updateItem: { title: '', description: '', action: '' },
  routineResult: { description: (agent, when) => `${agent} · ${when} `, action: '' },
  mobileApp: {
    title: 'Hermes ',
    description: ' iOS  Android ',
    action: '',
    cloudDescription: ' Hermes Cloud',
    cloudAction: ' Hermes Cloud',
    qrLabel: ' Hermes '
  },
  newVersion: {
    eyebrow: '',
    title: 'Hermes ',
    description: '',
    notice: 'Hermes ',
    refresh: '',
    later: ''
  },
  renameSplash: {
    eyebrow: ' / ',
    title: 'Hermes ',
    subtitle: '',
    listLabel: '',
    renamed: (classic, current) => `${classic} ${current}`,
    lines: {
      chats: '',
      agents: '',
      library: '',
      routines: '',
      machines: ''
    },
    atLeast: count => `${count}+`,
    footnote: ' Esc ',
    done: ''
  },
  formerlyLine: classic => ` ${classic}`
}

const zhHant: DiscoveryCopy = {
  classicNames: {
    sessions: '',
    profiles: '',
    artifacts: '',
    cron: 'Cron ',
    gateways: ''
  },
  tray: {
    title: '',
    unseen: '',
    empty: '',
    markAllRead: '',
    dismissNotification: '',
    dismissNamed: headline => `${headline}`,
    closeTray: '',
    unread: '',
    notifications: count => `${count} `,
    appUpdates: '',
    fromHermes: ' Hermes',
    opensInNewTab: '',
    openIntroduction: ''
  },
  renameItem: {
    title: 'Hermes ',
    description: '',
    action: ''
  },
  updateItem: { title: '', description: '', action: '' },
  routineResult: { description: (agent, when) => `${agent} · ${when} `, action: '' },
  mobileApp: {
    title: 'Hermes ',
    description: ' iOS  Android ',
    action: '',
    cloudDescription: ' Hermes Cloud',
    cloudAction: ' Hermes Cloud',
    qrLabel: ' Hermes  QR '
  },
  newVersion: {
    eyebrow: '',
    title: 'Hermes ',
    description: '',
    notice: 'Hermes ',
    refresh: '',
    later: ''
  },
  renameSplash: {
    eyebrow: ' / ',
    title: 'Hermes ',
    subtitle: '',
    listLabel: '',
    renamed: (classic, current) => `${classic} ${current}`,
    lines: {
      chats: '',
      agents: '',
      library: '',
      routines: '',
      machines: ''
    },
    atLeast: count => `${count}+`,
    footnote: ' Esc ',
    done: ''
  },
  formerlyLine: classic => ` ${classic}`
}

const ru: DiscoveryCopy = {
  classicNames: {
    sessions: 'Сеансы',
    profiles: 'Профили',
    artifacts: 'Артефакты',
    cron: 'Задачи cron',
    gateways: 'Шлюзы'
  },
  tray: {
    title: 'Уведомления',
    unseen: 'Есть новое',
    empty: 'Пока ничего нового.',
    markAllRead: 'Отметить всё прочитанным',
    dismissNotification: 'Скрыть уведомление',
    dismissNamed: headline => `Скрыть уведомление: ${headline}`,
    closeTray: 'Закрыть панель',
    unread: 'Непрочитано',
    notifications: count =>
      `${count} ${count === 1 ? 'уведомление' : count >= 2 && count <= 4 ? 'уведомления' : 'уведомлений'}`,
    appUpdates: 'Обновления приложения',
    fromHermes: 'От Hermes',
    opensInNewTab: 'открывается в новой вкладке',
    openIntroduction: 'Открыть знакомство'
  },
  renameItem: {
    title: 'Hermes выглядит по-новому',
    description: 'Новые названия и где теперь ваша работа',
    action: 'Открыть'
  },
  updateItem: { title: 'Доступно обновление', description: 'Установите, когда будете готовы', action: 'Обновить' },
  routineResult: { description: (agent, when) => `${agent} · завершено ${when}`, action: 'Открыть' },
  mobileApp: {
    title: 'Hermes на вашем телефоне',
    description: 'Отсканируйте камерой телефона, чтобы получить приложение для iOS или Android.',
    action: 'Скачать приложение',
    cloudDescription: 'Общайтесь со своими агентами с телефона. Ваш тариф включает Hermes Cloud: скопируйте туда агентов — они всегда будут на связи и готовы в приложении.',
    cloudAction: 'Перенести агентов в Hermes Cloud',
    qrLabel: 'QR-код для загрузки мобильного приложения Hermes'
  },
  newVersion: {
    eyebrow: 'Обновление готово',
    title: 'Новая версия Hermes готова',
    description: 'Она загрузится, когда вы начнёте новый чат. Ничего из того, что вы делаете, не потеряется.',
    notice: 'Новая версия Hermes готова. Она загрузится, когда вы начнёте новый чат.',
    refresh: 'Обновить сейчас',
    later: 'Позже'
  },
  renameSplash: {
    eyebrow: 'С возвращением / Что изменилось',
    title: 'Hermes выглядит по-новому',
    subtitle: 'Новые названия, знакомые понятия. Выберите строку, чтобы найти её новое место.',
    listLabel: 'Что переименовано',
    renamed: (classic, current) => `${classic}, теперь ${current}`,
    lines: {
      chats: 'Каждый чат находится под агентом, который его вёл',
      agents: 'Ваши эксперты, с их настройками и памятью',
      library: 'Всё, что создают ваши агенты',
      routines: 'Задачи, которые работают по расписанию',
      machines: 'Где работают ваши агенты'
    },
    atLeast: count => `${count}+`,
    footnote: 'Нажмите на пункт навигации или Esc, чтобы закрыть. Открыть снова можно из уведомлений.',
    done: 'За работу'
  },
  formerlyLine: classic => `Раньше: ${classic}`
}

const ar: DiscoveryCopy = {
  classicNames: {
    sessions: 'الجلسات',
    profiles: 'الملفات الشخصية',
    artifacts: 'المخرجات',
    cron: 'مهام cron',
    gateways: 'البوابات'
  },
  tray: {
    title: 'الإشعارات',
    unseen: 'يوجد جديد',
    empty: 'لا جديد الآن.',
    markAllRead: 'تعليم الكل كمقروء',
    dismissNotification: 'تجاهل الإشعار',
    dismissNamed: headline => `تجاهل الإشعار: ${headline}`,
    closeTray: 'إغلاق لوحة الإشعارات',
    unread: 'غير مقروء',
    notifications: count => (count === 1 ? 'إشعار واحد' : `${count} إشعارات`),
    appUpdates: 'تحديثات التطبيق',
    fromHermes: 'من Hermes',
    opensInNewTab: 'يفتح في علامة تبويب جديدة',
    openIntroduction: 'فتح التعريف'
  },
  renameItem: {
    title: 'Hermes بشكل جديد',
    description: 'اطّلع على الأسماء الجديدة وأين يوجد عملك',
    action: 'فتح'
  },
  updateItem: { title: 'تحديث متاح', description: 'ثبّته عندما تكون جاهزًا', action: 'تحديث' },
  routineResult: { description: (agent, when) => `${agent} · اكتمل ${when}`, action: 'فتح' },
  mobileApp: {
    title: 'Hermes على هاتفك',
    description: 'امسح بالكاميرا في هاتفك للحصول على تطبيق iOS أو Android.',
    action: 'احصل على التطبيق',
    cloudDescription: 'تحدث مع وكلائك من هاتفك. خطتك تتضمن Hermes Cloud: انسخ وكلاءك إليه ليبقوا يعملون دائمًا وجاهزين في التطبيق.',
    cloudAction: 'انقل وكلاءك إلى Hermes Cloud',
    qrLabel: 'رمز QR لتنزيل تطبيق Hermes للجوال'
  },
  newVersion: {
    eyebrow: 'التحديث جاهز',
    title: 'إصدار جديد من Hermes جاهز',
    description: 'يُحمَّل عندما تبدأ محادثة جديدة. لن يضيع شيء مما تعمل عليه.',
    notice: 'إصدار جديد من Hermes جاهز. يُحمَّل عندما تبدأ محادثة جديدة.',
    refresh: 'التحديث الآن',
    later: 'لاحقًا'
  },
  renameSplash: {
    eyebrow: 'مرحبًا بعودتك / ما الذي تغيّر',
    title: 'Hermes بشكل جديد',
    subtitle: 'أسماء جديدة، ومفاهيم مألوفة. اختر صفًا لتجد مكانه الجديد.',
    listLabel: 'ما الذي تغيّر اسمه',
    renamed: (classic, current) => `${classic}، أصبحت ${current}`,
    lines: {
      chats: 'كل محادثة تحت الوكيل الذي أجراها',
      agents: 'خبراؤك، بإعداداتهم وذاكرتهم',
      library: 'كل ما يصنعه وكلاؤك',
      routines: 'مهام تستمر في العمل وفق جدول',
      machines: 'حيث يعمل وكلاؤك'
    },
    atLeast: count => `${count}+`,
    footnote: 'انقر عنصرًا في شريط التنقل أو اضغط Esc للإغلاق. أعد فتحها من الإشعارات.',
    done: 'لنبدأ العمل'
  },
  formerlyLine: classic => `سابقًا ${classic}`
}

const COPY: Record<BundledLocale, DiscoveryCopy> = { en, fr, de, es, ja, zh, 'zh-hant': zhHant, ru, ar }

export const discoveryCopy = redesignCopy('discovery', COPY)

export function useDiscoveryCopy(): DiscoveryCopy {
  return discoveryCopy(useI18n().locale)
}