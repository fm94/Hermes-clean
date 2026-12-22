import { type BundledLocale, useI18n } from '@/i18n'
import { redesignCopy } from '@/i18n/redesign-copy'
import { RU_PLURAL } from '@/i18n/ru_plural'
import { hostHas } from '@/lib/host-capabilities'

/** Copy the redesigned global Settings pages draw that classic never shows (Figma 856:*, 895:*):
 *  page descriptions, section names and the few row labels that differ from classic. */
export interface SettingsPagesCopy {
  archive: string
  newSessions: string
  intro: { account: string; gateways: string; sessions: string; about: string }
  /** Device-scoped pages, worded for where this renderer runs (Figma web note 832:2953). */
  hostIntro: { notifications: HostWording; keybinds: HostWording }
  /** The quiet note on a section whose settings live in this renderer's storage (856:2641). */
  savedHere: HostWording
  archiveChats: {
    period: string
    off: string
    afterDays: (days: number) => string
    archived: string
    archivedDesc: string
    view: string
    hide: string
  }
  gateway: {
    connectionMode: string
    thisHost: string
    saved: string
    savedDesc: string
    manage: string
    advancedDesc: string
    /** A saved connection's agent count, after its address (18563:12580 "[host] · [n] agents"). */
    agents: (count: number) => string
  }
  about: {
    whatsNew: string
    checkForUpdates: string
    detailsDesc: string
  }
  keybinds: { bindings: string; reset: string }
  /** `browserAlerts` names the alerts group in a browser tab (856:4096); the app keeps its own. */
  notifications: { advancedDesc: string; browserAlerts: string; completionSound: string }
  account: { planCredits: string }
  schedules: { scheduled: string; scheduledDesc: string }
  model: { fallbacks: string; fallbacksDesc: string }
  providers: { addKey: string }
  messaging: { channels: string; channelsDesc: string; addChannel: string; manage: string; reconnect: string }
  /** `offline`: the vault is read over the gateway socket, so nothing loads until it reconnects. */
  vault: { credentials: string; credentialsDesc: string; managers: string; managersDesc: string; offline: string }
  /** Export / import / reset of the profile's config, which classic keeps as rail-footer icons. */
  configuration: {
    title: string
    exportDesc: string
    importDesc: string
    resetDesc: string
    export: string
    import: string
    reset: string
  }
}

interface HostWording {
  browser: string
  device: string
}

/** The wording for where this renderer runs: a browser tab (the Webapp) or the desktop app. */
export function forHost(wording: HostWording): string {
  return hostHas('webappCopy') ? wording.browser : wording.device
}

const COPY: Record<BundledLocale, SettingsPagesCopy> = {
  en: {
    archive: 'Archive',
    newSessions: 'New chats',
    hostIntro: {
      notifications: {
        browser: 'Alerts from this browser when Hermes needs you while the tab is in the background.',
        device: 'Alerts from this computer when Hermes needs you while the app is in the background.'
      },
      keybinds: {
        browser: 'Key bindings for this browser. Click a shortcut to change it.',
        device: 'Key bindings for this computer. Click a shortcut to change it.'
      }
    },
    savedHere: { browser: 'Saved to this browser', device: 'Saved on this computer' },
    archiveChats: {
      period: 'Archive after',
      off: 'Never',
      afterDays: days => (days === 1 ? 'After 1 day' : `After ${days} days`),
      archived: 'Archived chats',
      archivedDesc: 'Unarchive chats or delete them permanently.',
      view: 'View archive',
      hide: 'Hide archive'
    },
    intro: {
      account: 'Your Nous account: plan, credits and payment. The same on every device you sign in to.',
      gateways:
        'Where your agents run, and the machines Hermes can reach. Agents are discovered from the machines you connect.',
      sessions: 'Chat history and where new chats start, across all agents.',
      about: 'Version details for this app and your machines.'
    },
    gateway: {
      connectionMode: 'Connection mode',
      thisHost: 'This machine',
      saved: 'Saved connections',
      savedDesc: 'Every machine running Hermes that this app can reach.',
      manage: 'Manage',
      advancedDesc: 'Remote updates and diagnostics',
      agents: count => (count === 1 ? '1 agent' : `${count} agents`)
    },
    about: {
      whatsNew: 'What’s new',
      checkForUpdates: 'Check for updates',
      detailsDesc: 'Build, runtime and install details'
    },
    keybinds: {
      bindings: 'Key bindings',
      reset: 'Reset shortcuts to defaults'
    },
    notifications: {
      advancedDesc: 'Less common alerts',
      browserAlerts: 'Browser notifications',
      completionSound: 'Completion sound'
    },
    account: { planCredits: 'Plan & credits' },
    schedules: { scheduled: 'Scheduled', scheduledDesc: 'Each run starts fresh and posts where you choose.' },
    model: {
      fallbacks: 'Fallback models',
      fallbacksDesc: 'Backup provider and model pairs tried in order if the main model fails or hits a rate limit.'
    },
    providers: { addKey: 'Add key' },
    messaging: {
      channels: 'Channels',
      channelsDesc: 'Messages sent here reach this agent.',
      addChannel: 'Add channel',
      manage: 'Manage',
      reconnect: 'Reconnect'
    },
    vault: {
      credentials: 'Saved credentials',
      credentialsDesc: 'Logins, cards and addresses, stored encrypted. The model never sees the password.',
      managers: 'Password managers',
      managersDesc: 'Unlock once per session to let the agent use them.',
      offline: 'Hermes is offline. Saved credentials appear once it reconnects.'
    },
    configuration: {
      title: 'Configuration',
      exportDesc: "Download this agent's settings as a JSON file.",
      importDesc: 'Replace settings with a previously exported JSON file.',
      resetDesc: 'Return every setting to Hermes defaults. This cannot be undone.',
      export: 'Export',
      import: 'Import',
      reset: 'Reset…'
    }
  },
  fr: {
    archive: 'Archives',
    newSessions: 'Nouvelles discussions',
    hostIntro: {
      notifications: {
        browser: 'Alertes de ce navigateur quand Hermes a besoin de vous et que l’onglet est en arrière-plan.',
        device: 'Alertes de cet ordinateur quand Hermes a besoin de vous et que l’app est en arrière-plan.'
      },
      keybinds: {
        browser: 'Raccourcis de ce navigateur. Cliquez sur un raccourci pour le modifier.',
        device: 'Raccourcis de cet ordinateur. Cliquez sur un raccourci pour le modifier.'
      }
    },
    savedHere: { browser: 'Enregistré dans ce navigateur', device: 'Enregistré sur cet ordinateur' },
    archiveChats: {
      period: 'Archiver après',
      off: 'Jamais',
      afterDays: days => (days === 1 ? 'Après 1 jour' : `Après ${days} jours`),
      archived: 'Discussions archivées',
      archivedDesc: 'Désarchivez des discussions ou supprimez-les définitivement.',
      view: 'Voir les archives',
      hide: 'Masquer les archives'
    },
    intro: {
      account:
        'Votre compte Nous : forfait, crédits et paiement. Identique sur chaque appareil où vous vous connectez.',
      gateways:
        'Où vos agents s’exécutent, et les machines que Hermes peut joindre. Les agents sont découverts via les machines connectées.',
      sessions: 'L’historique des discussions et le point de départ des nouvelles discussions, pour tous les agents.',
      about: 'Les versions de cette app et de vos machines.'
    },
    gateway: {
      connectionMode: 'Mode de connexion',
      thisHost: 'Cette machine',
      saved: 'Connexions enregistrées',
      savedDesc: 'Chaque machine exécutant Hermes que cette app peut joindre.',
      manage: 'Gérer',
      advancedDesc: 'Mises à jour distantes et diagnostics',
      agents: count => (count < 2 ? `${count} agent` : `${count} agents`)
    },
    about: {
      whatsNew: 'Nouveautés',
      checkForUpdates: 'Rechercher des mises à jour',
      detailsDesc: 'Détails de build, d’exécution et d’installation'
    },
    keybinds: {
      bindings: 'Raccourcis',
      reset: 'Rétablir les raccourcis par défaut'
    },
    notifications: {
      advancedDesc: 'Alertes moins courantes',
      browserAlerts: 'Notifications du navigateur',
      completionSound: 'Son de fin'
    },
    account: { planCredits: 'Forfait et crédits' },
    schedules: {
      scheduled: 'Planifiées',
      scheduledDesc: 'Chaque exécution repart de zéro et publie où vous le choisissez.'
    },
    model: { fallbacks: 'Secours', fallbacksDesc: 'Essayés dans l’ordre si le modèle principal échoue.' },
    providers: { addKey: 'Ajouter une clé' },
    messaging: {
      channels: 'Canaux',
      channelsDesc: 'Les messages envoyés ici parviennent à cet agent.',
      addChannel: 'Ajouter un canal',
      manage: 'Gérer',
      reconnect: 'Reconnecter'
    },
    vault: {
      credentials: 'Identifiants enregistrés',
      credentialsDesc: 'Identifiants, cartes et adresses, stockés chiffrés. Le modèle ne voit jamais le mot de passe.',
      managers: 'Gestionnaires de mots de passe',
      managersDesc: 'Déverrouillez-les une fois par session pour que l’agent puisse les utiliser.',
      offline: 'Hermes est hors ligne. Les identifiants enregistrés s’afficheront à la reconnexion.'
    },
    configuration: {
      title: 'Configuration',
      exportDesc: 'Télécharger les réglages de cet agent dans un fichier JSON.',
      importDesc: 'Remplacer les réglages par un fichier JSON exporté.',
      resetDesc: 'Rétablir tous les réglages par défaut de Hermes. Action irréversible.',
      export: 'Exporter',
      import: 'Importer',
      reset: 'Réinitialiser…'
    }
  },
  de: {
    archive: 'Archiv',
    newSessions: 'Neue Chats',
    hostIntro: {
      notifications: {
        browser: 'Hinweise von diesem Browser, wenn Hermes dich braucht und der Tab im Hintergrund ist.',
        device: 'Hinweise von diesem Computer, wenn Hermes dich braucht und die App im Hintergrund ist.'
      },
      keybinds: {
        browser: 'Tastenkürzel für diesen Browser. Klicke auf ein Kürzel, um es zu ändern.',
        device: 'Tastenkürzel für diesen Computer. Klicke auf ein Kürzel, um es zu ändern.'
      }
    },
    savedHere: { browser: 'In diesem Browser gespeichert', device: 'Auf diesem Computer gespeichert' },
    archiveChats: {
      period: 'Archivieren nach',
      off: 'Nie',
      afterDays: days => (days === 1 ? 'Nach 1 Tag' : `Nach ${days} Tagen`),
      archived: 'Archivierte Chats',
      archivedDesc: 'Chats wiederherstellen oder endgültig löschen.',
      view: 'Archiv anzeigen',
      hide: 'Archiv ausblenden'
    },
    intro: {
      account: 'Dein Nous-Konto: Tarif, Guthaben und Zahlung. Auf jedem Gerät gleich, auf dem du angemeldet bist.',
      gateways:
        'Wo deine Agenten laufen und welche Rechner Hermes erreicht. Agenten werden über die verbundenen Rechner gefunden.',
      sessions: 'Chatverlauf und wo neue Chats starten, für alle Agenten.',
      about: 'Versionen dieser App und deiner Rechner.'
    },
    gateway: {
      connectionMode: 'Verbindungsart',
      thisHost: 'Dieser Rechner',
      saved: 'Gespeicherte Verbindungen',
      savedDesc: 'Jeder Rechner mit Hermes, den diese App erreicht.',
      manage: 'Verwalten',
      advancedDesc: 'Remote-Updates und Diagnose',
      agents: count => `${count} ${count === 1 ? 'Agent' : 'Agents'}`
    },
    about: {
      whatsNew: 'Neuigkeiten',
      checkForUpdates: 'Nach Updates suchen',
      detailsDesc: 'Build-, Laufzeit- und Installationsdetails'
    },
    keybinds: {
      bindings: 'Tastenbelegung',
      reset: 'Tastenkürzel zurücksetzen'
    },
    notifications: {
      advancedDesc: 'Seltenere Hinweise',
      browserAlerts: 'Browser-Benachrichtigungen',
      completionSound: 'Abschlusston'
    },
    account: { planCredits: 'Tarif & Guthaben' },
    schedules: { scheduled: 'Geplant', scheduledDesc: 'Jeder Lauf startet frisch und postet, wo du es festlegst.' },
    model: { fallbacks: 'Ausweichmodelle', fallbacksDesc: 'Der Reihe nach versucht, wenn das Hauptmodell ausfällt.' },
    providers: { addKey: 'Schlüssel hinzufügen' },
    messaging: {
      channels: 'Kanäle',
      channelsDesc: 'Nachrichten hier erreichen diesen Agenten.',
      addChannel: 'Kanal hinzufügen',
      manage: 'Verwalten',
      reconnect: 'Neu verbinden'
    },
    vault: {
      credentials: 'Gespeicherte Zugangsdaten',
      credentialsDesc: 'Logins, Karten und Adressen, verschlüsselt gespeichert. Das Modell sieht nie das Passwort.',
      managers: 'Passwortmanager',
      managersDesc: 'Einmal pro Sitzung entsperren, damit der Agent sie nutzen kann.',
      offline: 'Hermes ist offline. Gespeicherte Zugangsdaten erscheinen, sobald die Verbindung wieder steht.'
    },
    configuration: {
      title: 'Konfiguration',
      exportDesc: 'Die Einstellungen dieses Agenten als JSON-Datei herunterladen.',
      importDesc: 'Einstellungen durch eine exportierte JSON-Datei ersetzen.',
      resetDesc: 'Alle Einstellungen auf die Hermes-Standardwerte zurücksetzen. Nicht umkehrbar.',
      export: 'Exportieren',
      import: 'Importieren',
      reset: 'Zurücksetzen…'
    }
  },
  es: {
    archive: 'Archivo',
    newSessions: 'Chats nuevos',
    hostIntro: {
      notifications: {
        browser: 'Avisos de este navegador cuando Hermes te necesita y la pestaña está en segundo plano.',
        device: 'Avisos de este ordenador cuando Hermes te necesita y la app está en segundo plano.'
      },
      keybinds: {
        browser: 'Atajos de teclado de este navegador. Haz clic en un atajo para cambiarlo.',
        device: 'Atajos de teclado de este ordenador. Haz clic en un atajo para cambiarlo.'
      }
    },
    savedHere: { browser: 'Guardado en este navegador', device: 'Guardado en este ordenador' },
    archiveChats: {
      period: 'Archivar tras',
      off: 'Nunca',
      afterDays: days => (days === 1 ? 'Tras 1 día' : `Tras ${days} días`),
      archived: 'Chats archivados',
      archivedDesc: 'Desarchiva chats o elimínalos para siempre.',
      view: 'Ver archivo',
      hide: 'Ocultar archivo'
    },
    intro: {
      account: 'Tu cuenta de Nous: plan, créditos y pago. Igual en cada dispositivo donde inicies sesión.',
      gateways:
        'Dónde se ejecutan tus agentes y qué máquinas puede alcanzar Hermes. Los agentes se descubren desde las máquinas que conectas.',
      sessions: 'El historial de chats y dónde empiezan los chats nuevos, en todos los agentes.',
      about: 'Las versiones de esta app y de tus máquinas.'
    },
    gateway: {
      connectionMode: 'Modo de conexión',
      thisHost: 'Esta máquina',
      saved: 'Conexiones guardadas',
      savedDesc: 'Cada máquina con Hermes que esta app puede alcanzar.',
      manage: 'Gestionar',
      advancedDesc: 'Actualizaciones remotas y diagnóstico',
      agents: count => (count === 1 ? '1 agente' : `${count} agentes`)
    },
    about: {
      whatsNew: 'Novedades',
      checkForUpdates: 'Buscar actualizaciones',
      detailsDesc: 'Detalles de compilación, ejecución e instalación'
    },
    keybinds: {
      bindings: 'Atajos',
      reset: 'Restablecer atajos predeterminados'
    },
    notifications: {
      advancedDesc: 'Alertas menos habituales',
      browserAlerts: 'Notificaciones del navegador',
      completionSound: 'Sonido de finalización'
    },
    account: { planCredits: 'Plan y créditos' },
    schedules: { scheduled: 'Programadas', scheduledDesc: 'Cada ejecución empieza de cero y publica donde elijas.' },
    model: { fallbacks: 'Alternativos', fallbacksDesc: 'Se prueban en orden si falla el modelo principal.' },
    providers: { addKey: 'Añadir clave' },
    messaging: {
      channels: 'Canales',
      channelsDesc: 'Los mensajes enviados aquí llegan a este agente.',
      addChannel: 'Añadir canal',
      manage: 'Gestionar',
      reconnect: 'Reconectar'
    },
    vault: {
      credentials: 'Credenciales guardadas',
      credentialsDesc: 'Inicios de sesión, tarjetas y direcciones, cifrados. El modelo nunca ve la contraseña.',
      managers: 'Gestores de contraseñas',
      managersDesc: 'Desbloquéalos una vez por sesión para que el agente pueda usarlos.',
      offline: 'Hermes está sin conexión. Las credenciales guardadas aparecerán cuando se reconecte.'
    },
    configuration: {
      title: 'Configuración',
      exportDesc: 'Descarga los ajustes de este agente como archivo JSON.',
      importDesc: 'Sustituye los ajustes por un archivo JSON exportado.',
      resetDesc: 'Restablece todos los ajustes a los valores de Hermes. No se puede deshacer.',
      export: 'Exportar',
      import: 'Importar',
      reset: 'Restablecer…'
    }
  },
  ja: {
    archive: 'アーカイブ',
    newSessions: 'しいチャット',
    hostIntro: {
      notifications: {
        browser: 'タブがバックグラウンドのときに Hermes がびかけるこのブラウザーのです',
        device: 'アプリがバックグラウンドのときに Hermes がびかけるこのコンピューターのです'
      },
      keybinds: {
        browser: 'このブラウザーのキーりてですショートカットをクリックしてします',
        device: 'このコンピューターのキーりてですショートカットをクリックしてします'
      }
    },
    savedHere: { browser: 'このブラウザーに', device: 'このコンピューターに' },
    archiveChats: {
      period: 'アーカイブまでの',
      off: 'しない',
      afterDays: days => `${days}`,
      archived: 'アーカイブみのチャット',
      archivedDesc: 'チャットをアーカイブからすかにします',
      view: 'アーカイブを',
      hide: 'アーカイブをす'
    },
    intro: {
      account: 'Nous アカウントプランクレジットいサインインしたどのデバイスでもじです',
      gateways:
        'エージェントがくとHermes ができるマシンエージェントはしたマシンからされます',
      sessions: 'すべてのエージェントのチャットとしいチャットの',
      about: 'このアプリとマシンのバージョン'
    },
    gateway: {
      connectionMode: '',
      thisHost: 'このマシン',
      saved: 'みの',
      savedDesc: 'このアプリができるHermes がしているすべてのマシン',
      manage: '',
      advancedDesc: 'リモートと',
      agents: count => `${count} エージェント`
    },
    about: {
      whatsNew: '',
      checkForUpdates: 'アップデートを',
      detailsDesc: 'ビルドランタイムインストールの'
    },
    keybinds: {
      bindings: 'キーりて',
      reset: 'ショートカットをにす'
    },
    notifications: { advancedDesc: 'あまりわない', browserAlerts: 'ブラウザー', completionSound: '' },
    account: { planCredits: 'プランとクレジット' },
    schedules: { scheduled: 'スケジュールみ', scheduledDesc: 'ごとにしくまりんだにします' },
    model: { fallbacks: 'フォールバック', fallbacksDesc: 'メインモデルがしたときににします' },
    providers: { addKey: 'キーを' },
    messaging: {
      channels: 'チャネル',
      channelsDesc: 'ここにったメッセージはこのエージェントにきます',
      addChannel: 'チャネルを',
      manage: '',
      reconnect: ''
    },
    vault: {
      credentials: 'みの',
      credentialsDesc: 'ログインカードをしてしますモデルがパスワードをることはありません',
      managers: 'パスワードマネージャー',
      managersDesc: 'セッションごとにロックをするとエージェントができます',
      offline: 'Hermes はオフラインですするとみのがされます'
    },
    configuration: {
      title: '',
      exportDesc: 'このエージェントのを JSON ファイルとしてダウンロードします',
      importDesc: 'エクスポートした JSON ファイルでをきえます',
      resetDesc: 'すべてのを Hermes のにしますにせません',
      export: 'エクスポート',
      import: 'インポート',
      reset: 'リセット…'
    }
  },
  zh: {
    archive: '',
    newSessions: '',
    hostIntro: {
      notifications: {
        browser: 'Hermes ',
        device: 'Hermes '
      },
      keybinds: {
        browser: '',
        device: ''
      }
    },
    savedHere: { browser: '', device: '' },
    archiveChats: {
      period: '',
      off: '',
      afterDays: days => `${days} `,
      archived: '',
      archivedDesc: '',
      view: '',
      hide: ''
    },
    intro: {
      account: ' Nous ',
      gateways: ' Hermes ',
      sessions: '',
      about: ''
    },
    gateway: {
      connectionMode: '',
      thisHost: '',
      saved: '',
      savedDesc: ' Hermes ',
      manage: '',
      advancedDesc: '',
      agents: count => `${count} `
    },
    about: {
      whatsNew: '',
      checkForUpdates: '',
      detailsDesc: ''
    },
    keybinds: {
      bindings: '',
      reset: ''
    },
    notifications: { advancedDesc: '', browserAlerts: '', completionSound: '' },
    account: { planCredits: '' },
    schedules: { scheduled: '', scheduledDesc: '' },
    model: { fallbacks: '', fallbacksDesc: '' },
    providers: { addKey: '' },
    messaging: {
      channels: '',
      channelsDesc: '',
      addChannel: '',
      manage: '',
      reconnect: ''
    },
    vault: {
      credentials: '',
      credentialsDesc: '',
      managers: '',
      managersDesc: '',
      offline: 'Hermes '
    },
    configuration: {
      title: '',
      exportDesc: ' JSON ',
      importDesc: ' JSON ',
      resetDesc: ' Hermes ',
      export: '',
      import: '',
      reset: '…'
    }
  },
  'zh-hant': {
    archive: '',
    newSessions: '',
    hostIntro: {
      notifications: {
        browser: 'Hermes ',
        device: 'Hermes '
      },
      keybinds: {
        browser: '',
        device: ''
      }
    },
    savedHere: { browser: '', device: '' },
    archiveChats: {
      period: '',
      off: '',
      afterDays: days => `${days} `,
      archived: '',
      archivedDesc: '',
      view: '',
      hide: ''
    },
    intro: {
      account: ' Nous ',
      gateways: ' Hermes ',
      sessions: '',
      about: ' App '
    },
    gateway: {
      connectionMode: '',
      thisHost: '',
      saved: '',
      savedDesc: ' App  Hermes ',
      manage: '',
      advancedDesc: '',
      agents: count => `${count} `
    },
    about: {
      whatsNew: '',
      checkForUpdates: '',
      detailsDesc: ''
    },
    keybinds: {
      bindings: '',
      reset: ''
    },
    notifications: { advancedDesc: '', browserAlerts: '', completionSound: '' },
    account: { planCredits: '' },
    schedules: { scheduled: '', scheduledDesc: '' },
    model: { fallbacks: '', fallbacksDesc: '' },
    providers: { addKey: '' },
    messaging: {
      channels: '',
      channelsDesc: '',
      addChannel: '',
      manage: '',
      reconnect: ''
    },
    vault: {
      credentials: '',
      credentialsDesc: '',
      managers: '',
      managersDesc: '',
      offline: 'Hermes '
    },
    configuration: {
      title: '',
      exportDesc: ' JSON ',
      importDesc: ' JSON ',
      resetDesc: ' Hermes ',
      export: '',
      import: '',
      reset: '…'
    }
  },
  ru: {
    archive: 'Архив',
    newSessions: 'Новые чаты',
    hostIntro: {
      notifications: {
        browser: 'Оповещения этого браузера, когда Hermes нужен ваш ответ, а вкладка в фоне.',
        device: 'Оповещения этого компьютера, когда Hermes нужен ваш ответ, а приложение в фоне.'
      },
      keybinds: {
        browser: 'Сочетания клавиш для этого браузера. Нажмите на сочетание, чтобы изменить его.',
        device: 'Сочетания клавиш для этого компьютера. Нажмите на сочетание, чтобы изменить его.'
      }
    },
    savedHere: { browser: 'Сохранено в этом браузере', device: 'Сохранено на этом компьютере' },
    archiveChats: {
      period: 'Архивировать через',
      off: 'Никогда',
      afterDays: days => `Через ${days} дн.`,
      archived: 'Архивные чаты',
      archivedDesc: 'Верните чаты из архива или удалите их навсегда.',
      view: 'Открыть архив',
      hide: 'Скрыть архив'
    },
    intro: {
      account: 'Ваш аккаунт Nous: тариф, кредиты и оплата. Одинаков на всех устройствах, где вы вошли.',
      gateways: 'Где работают ваши агенты и какие компьютеры доступны Hermes. Агенты обнаруживаются на подключённых вами компьютерах.',
      sessions: 'История чатов и место, где начинаются новые чаты, для всех агентов.',
      about: 'Версии этого приложения и ваших компьютеров.'
    },
    gateway: {
      connectionMode: 'Способ подключения',
      thisHost: 'Этот компьютер',
      saved: 'Сохранённые подключения',
      savedDesc: 'Все компьютеры с Hermes, доступные этому приложению.',
      manage: 'Управлять',
      advancedDesc: 'Удалённые обновления и диагностика',
      agents: count => `${count} ${RU_PLURAL(count, 'агент', 'агента', 'агентов')}`
    },
    about: {
      whatsNew: 'Что нового',
      checkForUpdates: 'Проверить обновления',
      detailsDesc: 'Сборка, среда выполнения и установка'
    },
    keybinds: {
      bindings: 'Сочетания клавиш',
      reset: 'Сбросить сочетания по умолчанию'
    },
    notifications: {
      advancedDesc: 'Редкие уведомления',
      browserAlerts: 'Уведомления браузера',
      completionSound: 'Звук завершения'
    },
    account: { planCredits: 'Тариф и кредиты' },
    schedules: {
      scheduled: 'Запланированные',
      scheduledDesc: 'Каждый запуск начинается с нуля и публикует туда, куда вы выберете.'
    },
    model: { fallbacks: 'Резервные', fallbacksDesc: 'Пробуются по порядку, если основная модель не сработала.' },
    providers: { addKey: 'Добавить ключ' },
    messaging: {
      channels: 'Каналы',
      channelsDesc: 'Сообщения, отправленные сюда, получает этот агент.',
      addChannel: 'Добавить канал',
      manage: 'Управлять',
      reconnect: 'Переподключить'
    },
    vault: {
      credentials: 'Сохранённые данные входа',
      credentialsDesc: 'Логины, карты и адреса хранятся зашифрованными. Модель никогда не видит пароль.',
      managers: 'Менеджеры паролей',
      managersDesc: 'Разблокируйте один раз за сеанс, чтобы агент мог ими пользоваться.',
      offline: 'Hermes не в сети. Сохранённые данные входа появятся после переподключения.'
    },
    configuration: {
      title: 'Конфигурация',
      exportDesc: 'Скачать настройки этого агента в файле JSON.',
      importDesc: 'Заменить настройки ранее экспортированным файлом JSON.',
      resetDesc: 'Вернуть все настройки Hermes по умолчанию. Это нельзя отменить.',
      export: 'Экспорт',
      import: 'Импорт',
      reset: 'Сбросить…'
    }
  },
  ar: {
    archive: 'الأرشيف',
    newSessions: 'المحادثات الجديدة',
    hostIntro: {
      notifications: {
        browser: 'تنبيهات من هذا المتصفح عندما يحتاجك Hermes والتبويب في الخلفية.',
        device: 'تنبيهات من هذا الحاسوب عندما يحتاجك Hermes والتطبيق في الخلفية.'
      },
      keybinds: {
        browser: 'اختصارات لوحة المفاتيح لهذا المتصفح. انقر على اختصار لتغييره.',
        device: 'اختصارات لوحة المفاتيح لهذا الحاسوب. انقر على اختصار لتغييره.'
      }
    },
    savedHere: { browser: 'محفوظ في هذا المتصفح', device: 'محفوظ على هذا الحاسوب' },
    archiveChats: {
      period: 'الأرشفة بعد',
      off: 'أبدًا',
      afterDays: days => (days === 1 ? 'بعد يوم واحد' : `بعد ${days} أيام`),
      archived: 'المحادثات المؤرشفة',
      archivedDesc: 'ألغِ أرشفة المحادثات أو احذفها نهائيًا.',
      view: 'عرض الأرشيف',
      hide: 'إخفاء الأرشيف'
    },
    intro: {
      account: 'حسابك في Nous: الخطة والأرصدة والدفع. هو نفسه على كل جهاز تسجّل الدخول منه.',
      gateways: 'أين تعمل وكلاؤك، والأجهزة التي يصل إليها Hermes. يُكتشف الوكلاء من الأجهزة التي توصلها.',
      sessions: 'سجل المحادثات وأين تبدأ المحادثات الجديدة، لكل الوكلاء.',
      about: 'تفاصيل إصدار هذا التطبيق وأجهزتك.'
    },
    gateway: {
      connectionMode: 'طريقة الاتصال',
      thisHost: 'هذا الجهاز',
      saved: 'الاتصالات المحفوظة',
      savedDesc: 'كل جهاز يشغّل Hermes يمكن لهذا التطبيق الوصول إليه.',
      manage: 'إدارة',
      advancedDesc: 'التحديثات عن بُعد والتشخيص',
      agents: count => `${count} ${count === 1 ? 'وكيل' : 'وكلاء'}`
    },
    about: {
      whatsNew: 'الجديد',
      checkForUpdates: 'التحقق من التحديثات',
      detailsDesc: 'تفاصيل البناء وبيئة التشغيل والتثبيت'
    },
    keybinds: {
      bindings: 'اختصارات المفاتيح',
      reset: 'إعادة الاختصارات إلى الافتراضي'
    },
    notifications: {
      advancedDesc: 'تنبيهات أقل شيوعًا',
      browserAlerts: 'إشعارات المتصفح',
      completionSound: 'صوت الإكمال'
    },
    account: { planCredits: 'الخطة والأرصدة' },
    schedules: { scheduled: 'المجدولة', scheduledDesc: 'يبدأ كل تشغيل من جديد وينشر حيث تختار.' },
    model: { fallbacks: 'البدائل', fallbacksDesc: 'تُجرَّب بالترتيب إذا فشل النموذج الرئيسي.' },
    providers: { addKey: 'إضافة مفتاح' },
    messaging: {
      channels: 'القنوات',
      channelsDesc: 'الرسائل المرسلة هنا تصل إلى هذا الوكيل.',
      addChannel: 'إضافة قناة',
      manage: 'إدارة',
      reconnect: 'إعادة الاتصال'
    },
    vault: {
      credentials: 'بيانات الدخول المحفوظة',
      credentialsDesc: 'تسجيلات الدخول والبطاقات والعناوين مخزنة مشفرة. لا يرى النموذج كلمة المرور أبدًا.',
      managers: 'مديرو كلمات المرور',
      managersDesc: 'افتحها مرة واحدة لكل جلسة ليستخدمها الوكيل.',
      offline: 'Hermes غير متصل الآن. ستظهر بيانات الدخول المحفوظة عند إعادة الاتصال.'
    },
    configuration: {
      title: 'الإعدادات',
      exportDesc: 'نزّل إعدادات هذا الوكيل كملف JSON.',
      importDesc: 'استبدل الإعدادات بملف JSON صُدّر سابقًا.',
      resetDesc: 'أعد كل الإعدادات إلى قيم Hermes الافتراضية. لا يمكن التراجع عن ذلك.',
      export: 'تصدير',
      import: 'استيراد',
      reset: 'إعادة الضبط…'
    }
  }
}

export const settingsPagesCopy = redesignCopy('settingsPages', COPY)

export function useSettingsPagesCopy(): SettingsPagesCopy {
  return settingsPagesCopy(useI18n().locale)
}
