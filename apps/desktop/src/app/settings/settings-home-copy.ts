import { type BundledLocale, useI18n } from '@/i18n'
import { redesignCopy } from '@/i18n/redesign-copy'

/** Every destination row on the full-page Settings home (HADESK-440), keyed by destination. */
export type SettingsHomeRowId =
  | 'billing'
  | 'usage'
  | 'sessions'
  | 'models'
  | 'backup'
  | 'providers'
  | 'appearance'
  | 'notifications'
  | 'keybinds'
  | 'gateway'
  | 'system'
  | 'about'
  | 'documentation'
  | 'plugins'
  | 'advanced'

/**
 * The Settings home's own copy: the page's description (first visit and after the banner is
 * dismissed), the one-time banner, the home's section headings, and one accurate line per row.
 * Labels stay in the existing catalogs; this module only adds what the landing never needed.
 */
export interface SettingsHomeCopy {
  /** The description under the H1, before and after the first-visit banner is dismissed. */
  description: { firstVisit: string; dismissed: string }
  /** The quiet header link that replaced the sidebar menu's Agent settings row. */
  agentSettingsLink: string
  banner: {
    title: string
    body: string
    dismiss: string
    agentSettings: string
  }
  sections: {
    account: { title: string; description: string }
    models: { title: string; description: string }
    look: { title: string; description: string }
    computers: { title: string; description: string }
    help: { title: string; description: string }
  }
  modelsRowLabel: string
  rows: Record<SettingsHomeRowId, string>
}

const COPY: Record<BundledLocale, SettingsHomeCopy> = {
  en: {
    description: {
      firstVisit:
        'How Hermes works for you, across every agent. Settings for a single agent live on that agent’s page.',
      dismissed:
        'These settings apply to all your agents. Each agent has its own settings for the model it uses and the providers it connects to.'
    },
    agentSettingsLink: 'Go to agent settings',
    banner: {
      title: 'These settings apply to every agent',
      body: 'Each agent also has its own settings: its AI model, instructions, tools, and when it asks you first. Change those on the agent’s page.',
      dismiss: 'Got it',
      agentSettings: 'Go to agent settings'
    },
    sections: {
      account: {
        title: 'Your account and data',
        description: 'Who is signed in, your plan, what you have used, and your past chats.'
      },
      models: {
        title: 'Models',
        description: 'Choose the main model, backup fallbacks, subagents, and provider keys.'
      },
      look: {
        title: 'Look and feel',
        description: 'How Hermes looks, and how it gets your attention.'
      },
      computers: {
        title: 'Your computers',
        description: 'Where your agents run, and whether Hermes is running well there.'
      },
      help: {
        title: 'Help and advanced',
        description: 'Updates, guides, and options for power users. Most people never need Advanced.'
      }
    },
    modelsRowLabel: 'Models & fallbacks',
    rows: {
      billing: 'Your Nous account, plan and billing',
      usage: 'How much AI you have used, by model and by agent',
      sessions: 'Archiving old chats, and where new chats start',
      models: 'Main model, fallback chain, subagent delegation, and auxiliary models',
      backup: 'Back up your settings, or move them to another computer',
      providers: 'Manage the accounts and API keys the active agent uses to access AI models.',
      appearance: 'Light or dark, text size, language and background',
      notifications: 'Alerts when Hermes needs you, and its sounds',
      keybinds: 'Keys for common actions, and how to change them',
      gateway: 'Computers your agents run on, and connecting more of them',
      system: 'Check that Hermes is running well on this computer, and fix problems',
      about: 'Your version, and getting the latest one',
      documentation: 'Guides and answers on the Hermes website',
      plugins: 'Settings pages added by your installed plugins',
      advanced: 'Startup, limits, import and export, and other technical options'
    }
  },
  fr: {
    description: {
      firstVisit:
        'Comment Hermes fonctionne pour vous, pour tous vos agents. Les réglages d’un seul agent se trouvent sur sa page.',
      dismissed:
        'Ces réglages s’appliquent à tous vos agents. Chaque agent a ses propres réglages pour le modèle qu’il utilise et les fournisseurs auxquels il se connecte.'
    },
    agentSettingsLink: 'Aller aux réglages de l’agent',
    banner: {
      title: 'Ces réglages s’appliquent à tous les agents',
      body: 'Chaque agent a aussi ses propres réglages : son modèle d’IA, ses instructions, ses outils et quand il vous demande confirmation. Modifiez-les sur la page de l’agent.',
      dismiss: 'Compris',
      agentSettings: 'Aller aux réglages de l’agent'
    },
    sections: {
      account: {
        title: 'Votre compte et vos données',
        description: 'Qui est connecté, votre forfait, ce que vous avez utilisé et vos conversations passées.'
      },
      models: {
        title: 'Modèles',
        description: 'Choisissez le modèle principal, les secours, les sous-agents et les clés.'
      },
      look: {
        title: 'Apparence et alertes',
        description: 'L’aspect de Hermes et la façon dont il attire votre attention.'
      },
      computers: {
        title: 'Vos ordinateurs',
        description: 'Où vos agents s’exécutent et si Hermes y fonctionne bien.'
      },
      help: {
        title: 'Aide et options avancées',
        description:
          'Mises à jour, guides et options pour les utilisateurs avancés. La plupart des gens n’ont jamais besoin des options avancées.'
      }
    },
    modelsRowLabel: 'Modèles et secours',
    rows: {
      billing: 'Votre compte Nous, votre forfait et votre facturation',
      usage: 'La quantité d’IA utilisée, par modèle et par agent',
      sessions: 'L’archivage des anciennes conversations et le point de départ des nouvelles',
      models: 'Modèle principal, chaîne de secours, délégation et modèles auxiliaires',
      backup: 'Sauvegardez vos réglages ou transférez-les vers un autre ordinateur',
      providers: 'Gérez les comptes et les clés API que l’agent actif utilise pour accéder aux modèles d’IA.',
      appearance: 'Clair ou sombre, taille du texte, langue et arrière-plan',
      notifications: 'Les alertes quand Hermes a besoin de vous, et ses sons',
      keybinds: 'Les raccourcis des actions courantes et comment les modifier',
      gateway: 'Les ordinateurs sur lesquels vos agents s’exécutent, et comment en connecter d’autres',
      system: 'Vérifiez que Hermes fonctionne bien sur cet ordinateur et corrigez les problèmes',
      about: 'Votre version et comment obtenir la dernière',
      documentation: 'Guides et réponses sur le site de Hermes',
      plugins: 'Les pages de réglages ajoutées par vos plugins installés',
      advanced: 'Démarrage, limites, import et export, et autres options techniques'
    }
  },
  de: {
    description: {
      firstVisit:
        'Wie Hermes für dich arbeitet – über alle Agenten hinweg. Einstellungen für einen einzelnen Agenten findest du auf dessen Seite.',
      dismissed:
        'Diese Einstellungen gelten für alle deine Agenten. Jeder Agent hat eigene Einstellungen für sein Modell und die Anbieter, mit denen er verbunden ist.'
    },
    agentSettingsLink: 'Zu den Agent-Einstellungen',
    banner: {
      title: 'Diese Einstellungen gelten für alle Agenten',
      body: 'Jeder Agent hat auch eigene Einstellungen: sein KI-Modell, seine Anweisungen, seine Werkzeuge und ob er vorher nachfragt. Ändere sie auf der Seite des Agenten.',
      dismiss: 'Verstanden',
      agentSettings: 'Zu den Agent-Einstellungen'
    },
    sections: {
      account: {
        title: 'Dein Konto und deine Daten',
        description: 'Wer angemeldet ist, dein Tarif, deine Nutzung und deine bisherigen Chats.'
      },
      models: {
        title: 'Modelle',
        description: 'Wähle Hauptmodell, Fallbacks, Subagenten und Anbieter-Schlüssel.'
      },
      look: {
        title: 'Aussehen und Hinweise',
        description: 'Wie Hermes aussieht und wie es dich auf sich aufmerksam macht.'
      },
      computers: {
        title: 'Deine Computer',
        description: 'Wo deine Agenten laufen und ob Hermes dort gut funktioniert.'
      },
      help: {
        title: 'Hilfe und Erweitert',
        description: 'Updates, Anleitungen und Optionen für Power-User. Die meisten brauchen „Erweitert“ nie.'
      }
    },
    modelsRowLabel: 'Modelle & Fallbacks',
    rows: {
      billing: 'Dein Nous-Konto, Tarif und Abrechnung',
      usage: 'Wie viel KI du genutzt hast, nach Modell und Agent',
      sessions: 'Alte Chats archivieren und wo neue Chats beginnen',
      models: 'Hauptmodell, Fallback-Kette, Subagenten-Delegation und Hilfsmodelle',
      backup: 'Sichere deine Einstellungen oder übertrage sie auf einen anderen Computer',
      providers:
        'Verwalte die Konten und API-Schlüssel, die der aktive Agent für den Zugriff auf KI-Modelle verwendet.',
      appearance: 'Hell oder dunkel, Textgröße, Sprache und Hintergrund',
      notifications: 'Hinweise, wenn Hermes dich braucht, und ihre Töne',
      keybinds: 'Tasten für häufige Aktionen und wie du sie änderst',
      gateway: 'Computer, auf denen deine Agenten laufen, und wie du weitere verbindest',
      system: 'Prüfe, ob Hermes auf diesem Computer gut läuft, und behebe Probleme',
      about: 'Deine Version und wie du die neueste bekommst',
      documentation: 'Anleitungen und Antworten auf der Hermes-Website',
      plugins: 'Einstellungsseiten, die deine installierten Plugins hinzufügen',
      advanced: 'Start, Limits, Import und Export sowie weitere technische Optionen'
    }
  },
  es: {
    description: {
      firstVisit:
        'Cómo funciona Hermes para ti, con todos tus agentes. Los ajustes de un agente individual están en su página.',
      dismissed:
        'Estos ajustes se aplican a todos tus agentes. Cada agente tiene sus propios ajustes para el modelo que usa y los proveedores a los que se conecta.'
    },
    agentSettingsLink: 'Ir a los ajustes del agente',
    banner: {
      title: 'Estos ajustes se aplican a todos los agentes',
      body: 'Cada agente también tiene sus propios ajustes: su modelo de IA, sus instrucciones, sus herramientas y cuándo te pregunta primero. Cámbialos en la página del agente.',
      dismiss: 'Entendido',
      agentSettings: 'Ir a los ajustes del agente'
    },
    sections: {
      account: {
        title: 'Tu cuenta y tus datos',
        description: 'Quién ha iniciado sesión, tu plan, lo que has usado y tus chats anteriores.'
      },
      models: {
        title: 'Modelos',
        description: 'Elige el modelo principal, respaldos, subagentes y claves de proveedores.'
      },
      look: {
        title: 'Aspecto y avisos',
        description: 'Cómo se ve Hermes y cómo vendorao tu atención.'
      },
      computers: {
        title: 'Tus ordenadores',
        description: 'Dónde se ejecutan tus agentes y si Hermes funciona bien allí.'
      },
      help: {
        title: 'Ayuda y opciones avanzadas',
        description:
          'Actualizaciones, guías y opciones para usuarios avanzados. La mayoría nunca necesita las opciones avanzadas.'
      }
    },
    modelsRowLabel: 'Modelos y respaldos',
    rows: {
      billing: 'Tu cuenta Nous, tu plan y tu facturación',
      usage: 'Cuánta IA has usado, por modelo y por agente',
      sessions: 'Archivar chats antiguos y dónde empiezan los nuevos',
      models: 'Modelo principal, cadena de respaldo, delegación y modelos auxiliares',
      backup: 'Haz copia de seguridad de tus ajustes o muévelos a otro ordenador',
      providers: 'Gestiona las cuentas y claves API que el agente activo usa para acceder a los modelos de IA.',
      appearance: 'Claro u oscuro, tamaño del texto, idioma y fondo',
      notifications: 'Avisos cuando Hermes te necesita, y sus sonidos',
      keybinds: 'Teclas para acciones comunes y cómo cambiarlas',
      gateway: 'Ordenadores donde se ejecutan tus agentes y cómo conectar más',
      system: 'Comprueba que Hermes funciona bien en este ordenador y corrige problemas',
      about: 'Tu versión y cómo obtener la última',
      documentation: 'Guías y respuestas en el sitio de Hermes',
      plugins: 'Páginas de ajustes añadidas por tus complementos instalados',
      advanced: 'Inicio, límites, importación y exportación, y otras opciones técnicas'
    }
  },
  ja: {
    description: {
      firstVisit:
        'すべてのエージェントにする Hermes のですのエージェントのはそのエージェントのページにあります',
      dismissed:
        'これらのはすべてのエージェントにされますエージェントにはするモデルやするプロバイダーのがあります'
    },
    agentSettingsLink: 'エージェントへ',
    banner: {
      title: 'これらのはすべてのエージェントにされます',
      body: 'エージェントにものがありますAI モデルツールをめるタイミングなどですエージェントのページでできます',
      dismiss: '',
      agentSettings: 'エージェントへ'
    },
    sections: {
      account: {
        title: 'アカウントとデータ',
        description: 'サインインしているユーザープランのチャット'
      },
      models: {
        title: 'モデル',
        description: 'メインモデルフォールバックサブエージェントプロバイダーキーをします'
      },
      look: {
        title: 'と',
        description: 'Hermes のたとをく'
      },
      computers: {
        title: 'コンピューター',
        description: 'エージェントがするとそこで Hermes がにいているか'
      },
      help: {
        title: 'ヘルプと',
        description: 'ガイドパワーユーザーけのオプションほとんどのにはです'
      }
    },
    modelsRowLabel: 'モデルとフォールバック',
    rows: {
      billing: 'Nous アカウントプラン',
      usage: 'モデル・エージェントの AI ',
      sessions: 'いチャットのアーカイブとしいチャットの',
      models: 'メインモデルフォールバックサブエージェントモデル',
      backup: 'をバックアップしたりのコンピューターにできます',
      providers: 'アクティブなエージェントが AI モデルへのアクセスにうアカウントと API キーをします',
      appearance: 'ライトまたはダークサイズ',
      notifications: 'Hermes があなたをとするときのとサウンド',
      keybinds: 'よくうのキーとその',
      gateway: 'エージェントがするコンピューターとさらにする',
      system: 'このコンピューターで Hermes がにいているかしを',
      about: 'バージョンとの',
      documentation: 'Hermes のウェブサイトにあるガイドと',
      plugins: 'インストールしたプラグインがするページ',
      advanced: 'インポートとエクスポートそののなオプション'
    }
  },
  zh: {
    description: {
      firstVisit: 'Hermes ',
      dismissed: ''
    },
    agentSettingsLink: '',
    banner: {
      title: '',
      body: 'AI ',
      dismiss: '',
      agentSettings: ''
    },
    sections: {
      account: {
        title: '',
        description: ''
      },
      models: {
        title: '',
        description: ''
      },
      look: {
        title: '',
        description: 'Hermes '
      },
      computers: {
        title: '',
        description: ' Hermes '
      },
      help: {
        title: '',
        description: ''
      }
    },
    modelsRowLabel: '',
    rows: {
      billing: ' Nous ',
      usage: ' AI ',
      sessions: '',
      models: '',
      backup: '',
      providers: ' AI  API ',
      appearance: '',
      notifications: 'Hermes ',
      keybinds: '',
      gateway: '',
      system: ' Hermes ',
      about: '',
      documentation: 'Hermes ',
      plugins: '',
      advanced: ''
    }
  },
  'zh-hant': {
    description: {
      firstVisit: 'Hermes ',
      dismissed: ''
    },
    agentSettingsLink: '',
    banner: {
      title: '',
      body: 'AI ',
      dismiss: '',
      agentSettings: ''
    },
    sections: {
      account: {
        title: '',
        description: ''
      },
      models: {
        title: '',
        description: ''
      },
      look: {
        title: '',
        description: 'Hermes '
      },
      computers: {
        title: '',
        description: ' Hermes '
      },
      help: {
        title: '',
        description: ''
      }
    },
    modelsRowLabel: '',
    rows: {
      billing: ' Nous ',
      usage: ' AI ',
      sessions: '',
      models: '',
      backup: '',
      providers: ' AI  API ',
      appearance: '',
      notifications: 'Hermes ',
      keybinds: '',
      gateway: '',
      system: ' Hermes ',
      about: '',
      documentation: 'Hermes ',
      plugins: '',
      advanced: ''
    }
  },
  ru: {
    description: {
      firstVisit:
        'Как Hermes работает для вас — со всеми агентами. Настройки отдельного агента находятся на его странице.',
      dismissed:
        'Эти настройки применяются ко всем вашим агентам. У каждого агента есть свои настройки для используемой модели и подключённых провайдеров.'
    },
    agentSettingsLink: 'Перейти к настройкам агента',
    banner: {
      title: 'Эти настройки применяются ко всем агентам',
      body: 'У каждого агента также есть свои настройки: модель ИИ, инструкции, инструменты и когда он сначала спрашивает вас. Измените их на странице агента.',
      dismiss: 'Понятно',
      agentSettings: 'Перейти к настройкам агента'
    },
    sections: {
      account: {
        title: 'Аккаунт и данные',
        description: 'Кто вошёл, ваш тариф, что вы использовали и прошлые чаты.'
      },
      models: {
        title: 'Модели',
        description: 'Выберите основную модель, резервные модели, субагентов и ключи провайдеров.'
      },
      look: {
        title: 'Внешний вид и уведомления',
        description: 'Как выглядит Hermes и как он привлекает ваше внимание.'
      },
      computers: {
        title: 'Ваши компьютеры',
        description: 'Где работают ваши агенты и хорошо ли там работает Hermes.'
      },
      help: {
        title: 'Справка и дополнительные параметры',
        description:
          'Обновления, руководства и параметры для опытных пользователей. Большинству дополнительные параметры не нужны.'
      }
    },
    modelsRowLabel: 'Модели и резервы',
    rows: {
      billing: 'Ваш аккаунт Nous, тариф и оплата',
      usage: 'Сколько ИИ вы использовали, по моделям и агентам',
      sessions: 'Архивирование старых чатов и место начала новых',
      models: 'Основная модель, цепочка резервов, делегирование и вспомогательные модели',
      backup: 'Создайте резервную копию настроек или перенесите их на другой компьютер',
      providers: 'Управляйте аккаунтами и ключами API, которые активный агент использует для доступа к моделям ИИ.',
      appearance: 'Светлая или тёмная тема, размер текста, язык и фон',
      notifications: 'Уведомления, когда Hermes нужен вам, и их звуки',
      keybinds: 'Клавиши для частых действий и способы их изменения',
      gateway: 'Компьютеры, на которых работают ваши агенты, и подключение новых',
      system: 'Проверьте, что Hermes хорошо работает на этом компьютере, и устраните проблемы',
      about: 'Ваша версия и способ получить последнюю',
      documentation: 'Руководства и ответы на сайте Hermes',
      plugins: 'Страницы настроек, добавленные установленными плагинами',
      advanced: 'Запуск, лимиты, импорт и экспорт, а также другие технические параметры'
    }
  },
  ar: {
    description: {
      firstVisit: 'كيف يعمل Hermes من أجلك، عبر كل الوكلاء. توجد إعدادات الوكيل الواحد في صفحة ذلك الوكيل.',
      dismissed:
        'تنطبق هذه الإعدادات على كل وكلائك. لكل وكيل إعداداته الخاصة للنموذج الذي يستخدمه والمزوّدين الذين يتصل بهم.'
    },
    agentSettingsLink: 'الانتقال إلى إعدادات الوكيل',
    banner: {
      title: 'تنطبق هذه الإعدادات على كل وكيل',
      body: 'لكل وكيل أيضًا إعداداته الخاصة: نموذج الذكاء الاصطناعي والتعليمات والأدوات ومتى يسألك أولًا. غيّرها في صفحة الوكيل.',
      dismiss: 'حسنًا',
      agentSettings: 'الانتقال إلى إعدادات الوكيل'
    },
    sections: {
      account: {
        title: 'حسابك وبياناتك',
        description: 'من سجّل الدخول، وخطتك، وما استخدمته، ومحادثاتك السابقة.'
      },
      models: {
        title: 'النماذج',
        description: 'اختر النموذج الرئيسي والنماذج البديلة والوكلاء الفرعيين ومفاتيح المزوّدين.'
      },
      look: {
        title: 'المظهر والتنبيهات',
        description: 'كيف يبدو Hermes وكيف يلفت انتباهك.'
      },
      computers: {
        title: 'أجهزة الكمبيوتر',
        description: 'أين يعمل وكلاؤك، وما إذا كان Hermes يعمل جيدًا هناك.'
      },
      help: {
        title: 'المساعدة والخيارات المتقدمة',
        description:
          'التحديثات والأدلة والخيارات للمستخدمين المتقدمين. معظم الناس لا يحتاجون إلى الخيارات المتقدمة أبدًا.'
      }
    },
    modelsRowLabel: 'النماذج والبدائل',
    rows: {
      billing: 'حساب Nous وخطتك وفوترتك',
      usage: 'مقدار الذكاء الاصطناعي الذي استخدمته، حسب النموذج والوكيل',
      sessions: 'أرشفة المحادثات القديمة وأين تبدأ المحادثات الجديدة',
      models: 'النموذج الرئيسي وسلسلة البدائل وتفويض الوكلاء الفرعيين والنماذج المساعدة',
      backup: 'احتفظ بنسخة احتياطية من إعداداتك أو انقلها إلى حاسوب آخر',
      providers: 'إدارة الحسابات ومفاتيح API التي يستخدمها الوكيل النشط للوصول إلى نماذج الذكاء الاصطناعي.',
      appearance: 'فاتح أو داكن، وحجم النص، واللغة، والخلفية',
      notifications: 'التنبيهات عندما يحتاجك Hermes، وأصواتها',
      keybinds: 'مفاتيح الإجراءات الشائعة وكيفية تغييرها',
      gateway: 'أجهزة الكمبيوتر التي يعمل عليها وكلاؤك، وكيفية توصيل المزيد منها',
      system: 'تحقق من أن Hermes يعمل جيدًا على هذا الكمبيوتر، وأصلح المشكلات',
      about: 'إصدارك وكيفية الحصول على أحدث إصدار',
      documentation: 'الأدلة والإجابات على موقع Hermes',
      plugins: 'صفحات الإعدادات التي تضيفها الإضافات المثبّتة',
      advanced: 'بدء التشغيل والحدود والاستيراد والتصدير وخيارات تقنية أخرى'
    }
  }
}

export const settingsHomeCopy = redesignCopy('settingsHome', COPY)

export function useSettingsHomeCopy(): SettingsHomeCopy {
  const { locale } = useI18n()

  return settingsHomeCopy(locale)
}
