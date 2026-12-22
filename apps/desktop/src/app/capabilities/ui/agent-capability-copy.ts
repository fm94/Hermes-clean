import { useI18n } from '@/i18n'
import { redesignCopy } from '@/i18n/redesign-copy'
import type { BundledLocale } from '@/i18n/types'

/** Agent › Settings › Tools / Skills / Connectors & MCP / Plugins (Figma 895:13886, 895:14967,
 *  895:15892, 895:16810): the page summary, the catalog banner and each section's one-line note. */
export interface AgentCapabilityCopy {
  showAll: (count: number) => string
  moreTools: (count: number) => string
  less: string
  notAdded: string
  notAddedDesc: string
  tools: {
    summary: (toolsets: number, tools: number) => string
    bannerTitle: string
    bannerBody: string
    onDesc: string
    offDesc: (shown: number, total: number) => string
    /** Tools › Advanced: keys no toolset on this agent calls. */
    otherKeys: string
  }
  skills: {
    summary: (count: number) => string
    bannerTitle: string
    /** `count` arrives formatted for the locale. */
    bannerBody: (count: string) => string
    browse: string
    builtIn: string
    builtInDesc: (shown: number, total: number) => string
    added: string
    addedDesc: string
  }
  connectors: {
    bannerTitle: string
    bannerBody: string
    browse: string
    connected: string
    connectedDesc: string
    servers: string
    serversDesc: string
    addServer: string
  }
  plugins: {
    bannerTitle: string
    bannerBody: (count: string) => string
    browse: string
    onAgent: string
    onAgentDesc: string
    inApp: string
    inAppDesc: string
  }
}

const COPY: Record<BundledLocale, AgentCapabilityCopy> = {
  en: {
    showAll: count => `Show all ${count}`,
    moreTools: count => `+${count} more`,
    less: 'Less',
    notAdded: 'Not added to this agent',
    notAddedDesc: 'In the catalog, not on this agent yet.',
    tools: {
      summary: (toolsets, tools) =>
        `${toolsets} ${toolsets === 1 ? 'toolset' : 'toolsets'} on · ${tools} ${tools === 1 ? 'tool' : 'tools'}. Turn off any this agent shouldn’t use.`,
      bannerTitle: 'More toolsets in the catalog',
      bannerBody: 'Search, media, desktop control and more. All built in.',
      onDesc: 'A toolset switches all of its tools on or off together.',
      offDesc: (shown, total) =>
        shown < total
          ? `Showing ${shown} of ${total}. Turn one on to give this agent its tools.`
          : 'Turn one on to give this agent its tools.',
      otherKeys: 'Other'
    },
    skills: {
      summary: count =>
        `${count} ${count === 1 ? 'skill' : 'skills'} on for this agent. Turn off any it shouldn’t use.`,
      bannerTitle: 'Give this agent new expertise',
      bannerBody: count => `${count} ready-made skills, one click to add.`,
      browse: 'Browse the skill catalog',
      builtIn: 'Built in',
      builtInDesc: (shown, total) =>
        shown < total ? `Ship with every agent. Showing ${shown} of ${total}.` : 'Ship with every agent.',
      added: 'Added from the catalog',
      addedDesc: 'Installed for this agent only. Removing one doesn’t affect other agents.'
    },
    connectors: {
      bannerTitle: 'Bring your apps into chat',
      bannerBody: 'Sign in once, use it in every agent.',
      browse: 'Connect apps & add MCP servers',
      connected: 'Connected apps',
      connectedDesc: 'Signed in once for every agent. Turn off any this agent shouldn’t use.',
      servers: 'MCP servers',
      serversDesc: 'Installed for this agent only, with its own server address and arguments.',
      addServer: 'Add MCP server'
    },
    plugins: {
      bannerTitle: 'Extend Hermes with plugins',
      bannerBody: count => `${count} plugins from Nous and the community.`,
      browse: 'Browse the plugin catalog',
      onAgent: 'On this agent',
      onAgentDesc: 'This agent’s copy of each plugin. Removing one here doesn’t affect other agents.',
      inApp: 'Runs in the app',
      inAppDesc: 'Desktop plugins work for every agent at once. Switching or removing one here applies to all of them.'
    }
  },
  fr: {
    showAll: count => `Tout afficher (${count})`,
    moreTools: count => `+${count} de plus`,
    less: 'Moins',
    notAdded: 'Non ajoutés à cet agent',
    notAddedDesc: 'Dans le catalogue, pas encore sur cet agent.',
    tools: {
      summary: (toolsets, tools) =>
        `${toolsets} ensemble(s) d’outils actif(s) · ${tools} outil(s). Désactivez ceux que cet agent ne doit pas utiliser.`,
      bannerTitle: 'Plus d’outils dans le catalogue',
      bannerBody: 'Recherche, médias, contrôle du bureau et plus. Tout est intégré.',
      onDesc: 'Un ensemble active ou désactive tous ses outils à la fois.',
      offDesc: (shown, total) =>
        shown < total
          ? `${shown} sur ${total} affichés. Activez-en un pour donner ses outils à cet agent.`
          : 'Activez-en un pour donner ses outils à cet agent.',
      otherKeys: 'Autres'
    },
    skills: {
      summary: count =>
        `${count} compétence(s) active(s) pour cet agent. Désactivez celles qu’il ne doit pas utiliser.`,
      bannerTitle: 'Donnez de nouvelles compétences à cet agent',
      bannerBody: count => `${count} compétences prêtes à l’emploi, à ajouter en un clic.`,
      browse: 'Parcourir les compétences',
      builtIn: 'Intégrées',
      builtInDesc: (shown, total) =>
        shown < total ? `Fournies avec chaque agent. ${shown} sur ${total} affichées.` : 'Fournies avec chaque agent.',
      added: 'Ajoutées depuis le catalogue',
      addedDesc: 'Installées pour cet agent seulement. En retirer une n’affecte pas les autres agents.'
    },
    connectors: {
      bannerTitle: 'Amenez vos apps dans la discussion',
      bannerBody: 'Connectez-vous une fois, utilisez-les avec chaque agent.',
      browse: 'Connecter des apps et serveurs MCP',
      connected: 'Apps connectées',
      connectedDesc: 'Connexion partagée par tous les agents. Désactivez celles que cet agent ne doit pas utiliser.',
      servers: 'Serveurs MCP',
      serversDesc: 'Installés pour cet agent seulement, avec leur propre adresse et leurs arguments.',
      addServer: 'Ajouter un serveur MCP'
    },
    plugins: {
      bannerTitle: 'Étendez Hermes avec des plugins',
      bannerBody: count => `${count} plugins de Nous et de la communauté.`,
      browse: 'Parcourir les plugins',
      onAgent: 'Sur cet agent',
      onAgentDesc: 'La copie de chaque plugin pour cet agent. En retirer un n’affecte pas les autres agents.',
      inApp: 'Dans l’application',
      inAppDesc: 'Les plugins de bureau valent pour tous les agents à la fois. Activé ou retiré ici, le changement s’applique à tous.'
    }
  },
  de: {
    showAll: count => `Alle ${count} anzeigen`,
    moreTools: count => `+${count} weitere`,
    less: 'Weniger',
    notAdded: 'Nicht bei diesem Agenten',
    notAddedDesc: 'Im Katalog, aber noch nicht bei diesem Agenten.',
    tools: {
      summary: (toolsets, tools) =>
        `${toolsets} Toolsets an · ${tools} Tools. Schalte ab, was dieser Agent nicht nutzen soll.`,
      bannerTitle: 'Weitere Toolsets im Katalog',
      bannerBody: 'Suche, Medien, Desktopsteuerung und mehr. Alles eingebaut.',
      onDesc: 'Ein Toolset schaltet alle seine Tools gemeinsam an oder aus.',
      offDesc: (shown, total) =>
        shown < total
          ? `${shown} von ${total} angezeigt. Schalte eins an, um diesem Agenten seine Tools zu geben.`
          : 'Schalte eins an, um diesem Agenten seine Tools zu geben.',
      otherKeys: 'Sonstige'
    },
    skills: {
      summary: count => `${count} Skills für diesen Agenten an. Schalte ab, was er nicht nutzen soll.`,
      bannerTitle: 'Gib diesem Agenten neues Fachwissen',
      bannerBody: count => `${count} fertige Skills, mit einem Klick hinzugefügt.`,
      browse: 'Skill-Katalog durchsuchen',
      builtIn: 'Eingebaut',
      builtInDesc: (shown, total) =>
        shown < total ? `Bei jedem Agenten dabei. ${shown} von ${total} angezeigt.` : 'Bei jedem Agenten dabei.',
      added: 'Aus dem Katalog hinzugefügt',
      addedDesc: 'Nur für diesen Agenten installiert. Entfernen betrifft keine anderen Agenten.'
    },
    connectors: {
      bannerTitle: 'Hol deine Apps in den Chat',
      bannerBody: 'Einmal anmelden, in jedem Agenten nutzen.',
      browse: 'Apps verbinden & MCP-Server hinzufügen',
      connected: 'Verbundene Apps',
      connectedDesc: 'Einmal für alle Agenten angemeldet. Schalte ab, was dieser Agent nicht nutzen soll.',
      servers: 'MCP-Server',
      serversDesc: 'Nur für diesen Agenten installiert, mit eigener Serveradresse und Argumenten.',
      addServer: 'MCP-Server hinzufügen'
    },
    plugins: {
      bannerTitle: 'Erweitere Hermes mit Plugins',
      bannerBody: count => `${count} Plugins von Nous und der Community.`,
      browse: 'Plugin-Katalog durchsuchen',
      onAgent: 'Bei diesem Agenten',
      onAgentDesc: 'Die Kopie jedes Plugins für diesen Agenten. Entfernen betrifft keine anderen Agenten.',
      inApp: 'Läuft in der App',
      inAppDesc: 'Desktop-Plugins gelten für alle Agenten zugleich. Was hier umgeschaltet oder entfernt wird, gilt für alle.'
    }
  },
  es: {
    showAll: count => `Mostrar los ${count}`,
    moreTools: count => `+${count} más`,
    less: 'Menos',
    notAdded: 'No añadidos a este agente',
    notAddedDesc: 'En el catálogo, todavía no en este agente.',
    tools: {
      summary: (toolsets, tools) =>
        `${toolsets} conjuntos activos · ${tools} herramientas. Desactiva las que este agente no deba usar.`,
      bannerTitle: 'Más herramientas en el catálogo',
      bannerBody: 'Búsqueda, multimedia, control del escritorio y más. Todo integrado.',
      onDesc: 'Un conjunto activa o desactiva todas sus herramientas a la vez.',
      offDesc: (shown, total) =>
        shown < total
          ? `Mostrando ${shown} de ${total}. Activa uno para dar sus herramientas a este agente.`
          : 'Activa uno para dar sus herramientas a este agente.',
      otherKeys: 'Otras'
    },
    skills: {
      summary: count => `${count} habilidades activas para este agente. Desactiva las que no deba usar.`,
      bannerTitle: 'Dale nuevas habilidades a este agente',
      bannerBody: count => `${count} habilidades listas, se añaden con un clic.`,
      browse: 'Explorar habilidades',
      builtIn: 'Integradas',
      builtInDesc: (shown, total) =>
        shown < total ? `Vienen con cada agente. Mostrando ${shown} de ${total}.` : 'Vienen con cada agente.',
      added: 'Añadidas desde el catálogo',
      addedDesc: 'Instaladas solo para este agente. Quitar una no afecta a otros agentes.'
    },
    connectors: {
      bannerTitle: 'Trae tus apps al chat',
      bannerBody: 'Inicia sesión una vez y úsalas con cada agente.',
      browse: 'Conectar apps y añadir servidores MCP',
      connected: 'Apps conectadas',
      connectedDesc: 'Sesión compartida por todos los agentes. Desactiva las que este agente no deba usar.',
      servers: 'Servidores MCP',
      serversDesc: 'Instalados solo para este agente, con su propia dirección y argumentos.',
      addServer: 'Añadir servidor MCP'
    },
    plugins: {
      bannerTitle: 'Amplía Hermes con plugins',
      bannerBody: count => `${count} plugins de Nous y la comunidad.`,
      browse: 'Explorar plugins',
      onAgent: 'En este agente',
      onAgentDesc: 'La copia de cada plugin para este agente. Quitar uno no afecta a otros agentes.',
      inApp: 'Se ejecutan en la app',
      inAppDesc: 'Los plugins de escritorio valen para todos los agentes a la vez. Cambiarlos o quitarlos aquí afecta a todos.'
    }
  },
  ja: {
    showAll: count => `すべて${count}`,
    moreTools: count => `+${count}`,
    less: 'じる',
    notAdded: 'このエージェントに',
    notAddedDesc: 'カタログにありますがこのエージェントにはまだありません',
    tools: {
      summary: (toolsets, tools) =>
        `${toolsets}のツールセットがオン・ツール${tools}このエージェントになものはオフにします`,
      bannerTitle: 'カタログにはさらにツールセットがあります',
      bannerBody: 'メディアデスクトップなどすべてみみみです',
      onDesc: 'ツールセットはまれるツールをまとめてオン・オフします',
      offDesc: (shown, total) =>
        shown < total
          ? `${total}${shown}をオンにするとこのエージェントがえるようになります`
          : 'オンにするとこのエージェントがえるようになります',
      otherKeys: 'その'
    },
    skills: {
      summary: count => `このエージェントでオンのスキルは${count}ですなものはオフにします`,
      bannerTitle: 'このエージェントにしいを',
      bannerBody: count => `${count}のスキルをワンクリックでできます`,
      browse: 'スキルカタログをる',
      builtIn: 'みみ',
      builtInDesc: (shown, total) =>
        shown < total ? `すべてのエージェントに${total}${shown}を` : 'すべてのエージェントに',
      added: 'カタログから',
      addedDesc: 'このエージェントにだけインストールされていますしてものエージェントにはしません'
    },
    connectors: {
      bannerTitle: 'アプリをチャットに',
      bannerBody: 'サインインすればどのエージェントでもえます',
      browse: 'アプリを・MCP サーバーを',
      connected: 'みのアプリ',
      connectedDesc: 'サインインはすべてのエージェントでされますなものはオフにします',
      servers: 'MCP サーバー',
      serversDesc: 'このエージェントにだけインストールされのアドレスとをちます',
      addServer: 'MCP サーバーを'
    },
    plugins: {
      bannerTitle: 'プラグインで Hermes を',
      bannerBody: count => `Nous とコミュニティによる${count}のプラグイン`,
      browse: 'プラグインカタログをる',
      onAgent: 'このエージェント',
      onAgentDesc: 'プラグインのこのエージェントコピーしてものエージェントにはしません',
      inApp: 'アプリで',
      inAppDesc: 'デスクトッププラグインはすべてのエージェントにですここでのりえやはすべてにされます'
    }
  },
  zh: {
    showAll: count => ` ${count} `,
    moreTools: count => `+${count} `,
    less: '',
    notAdded: '',
    notAddedDesc: '',
    tools: {
      summary: (toolsets, tools) => ` ${toolsets}  · ${tools} `,
      bannerTitle: '',
      bannerBody: '',
      onDesc: '',
      offDesc: (shown, total) =>
        shown < total
          ? ` ${total}  ${shown} `
          : '',
      otherKeys: ''
    },
    skills: {
      summary: count => ` ${count} `,
      bannerTitle: '',
      bannerBody: count => `${count} `,
      browse: '',
      builtIn: '',
      builtInDesc: (shown, total) =>
        shown < total ? ` ${total}  ${shown} ` : '',
      added: '',
      addedDesc: ''
    },
    connectors: {
      bannerTitle: '',
      bannerBody: '',
      browse: ' MCP ',
      connected: '',
      connectedDesc: '',
      servers: 'MCP ',
      serversDesc: '',
      addServer: ' MCP '
    },
    plugins: {
      bannerTitle: ' Hermes',
      bannerBody: count => ` Nous  ${count} `,
      browse: '',
      onAgent: '',
      onAgentDesc: '',
      inApp: '',
      inAppDesc: ''
    }
  },
  'zh-hant': {
    showAll: count => ` ${count} `,
    moreTools: count => `+${count} `,
    less: '',
    notAdded: '',
    notAddedDesc: '',
    tools: {
      summary: (toolsets, tools) => ` ${toolsets}  · ${tools} `,
      bannerTitle: '',
      bannerBody: '',
      onDesc: '',
      offDesc: (shown, total) =>
        shown < total
          ? ` ${total}  ${shown} `
          : '',
      otherKeys: ''
    },
    skills: {
      summary: count => ` ${count} `,
      bannerTitle: '',
      bannerBody: count => `${count} `,
      browse: '',
      builtIn: '',
      builtInDesc: (shown, total) =>
        shown < total ? ` ${total}  ${shown} ` : '',
      added: '',
      addedDesc: ''
    },
    connectors: {
      bannerTitle: '',
      bannerBody: '',
      browse: ' MCP ',
      connected: '',
      connectedDesc: '',
      servers: 'MCP ',
      serversDesc: '',
      addServer: ' MCP '
    },
    plugins: {
      bannerTitle: ' Hermes',
      bannerBody: count => ` Nous  ${count} `,
      browse: '',
      onAgent: '',
      onAgentDesc: '',
      inApp: '',
      inAppDesc: ''
    }
  },
  ru: {
    showAll: count => `Показать все (${count})`,
    moreTools: count => `ещё ${count}`,
    less: 'Свернуть',
    notAdded: 'Не добавлены этому агенту',
    notAddedDesc: 'Есть в каталоге, но ещё не у этого агента.',
    tools: {
      summary: (toolsets, tools) =>
        `Наборов включено: ${toolsets} · инструментов: ${tools}. Выключите те, что не нужны этому агенту.`,
      bannerTitle: 'Больше наборов в каталоге',
      bannerBody: 'Поиск, медиа, управление рабочим столом и другое. Всё встроено.',
      onDesc: 'Набор включает или выключает все свои инструменты сразу.',
      offDesc: (shown, total) =>
        shown < total
          ? `Показано ${shown} из ${total}. Включите набор, чтобы дать агенту его инструменты.`
          : 'Включите набор, чтобы дать агенту его инструменты.',
      otherKeys: 'Прочее'
    },
    skills: {
      summary: count => `Включено навыков для этого агента: ${count}. Выключите те, что ему не нужны.`,
      bannerTitle: 'Дайте агенту новые знания',
      bannerBody: count => `Готовых навыков: ${count}, добавляются в один клик.`,
      browse: 'Открыть каталог навыков',
      builtIn: 'Встроенные',
      builtInDesc: (shown, total) =>
        shown < total ? `Есть у каждого агента. Показано ${shown} из ${total}.` : 'Есть у каждого агента.',
      added: 'Добавлены из каталога',
      addedDesc: 'Установлены только для этого агента. Удаление не затронет других агентов.'
    },
    connectors: {
      bannerTitle: 'Подключите приложения к чату',
      bannerBody: 'Войдите один раз и пользуйтесь в любом агенте.',
      browse: 'Подключить приложения и MCP-серверы',
      connected: 'Подключённые приложения',
      connectedDesc: 'Вход общий для всех агентов. Выключите те, что не нужны этому агенту.',
      servers: 'MCP-серверы',
      serversDesc: 'Установлены только для этого агента, со своим адресом и аргументами.',
      addServer: 'Добавить MCP-сервер'
    },
    plugins: {
      bannerTitle: 'Расширьте Hermes плагинами',
      bannerBody: count => `Плагинов от Nous и сообщества: ${count}.`,
      browse: 'Открыть каталог плагинов',
      onAgent: 'У этого агента',
      onAgentDesc: 'Копия каждого плагина для этого агента. Удаление здесь не затронет других агентов.',
      inApp: 'Работают в приложении',
      inAppDesc: 'Плагины рабочего стола действуют для всех агентов сразу. Переключение или удаление здесь затрагивает всех.'
    }
  },
  ar: {
    showAll: count => `عرض الكل (${count})`,
    moreTools: count => `+${count} أخرى`,
    less: 'أقل',
    notAdded: 'غير مضافة لهذا الوكيل',
    notAddedDesc: 'موجودة في الكتالوج، وليست لدى هذا الوكيل بعد.',
    tools: {
      summary: (toolsets, tools) =>
        `${toolsets} مجموعات أدوات مفعّلة · ${tools} أدوات. أوقف ما لا ينبغي لهذا الوكيل استخدامه.`,
      bannerTitle: 'مجموعات أدوات أخرى في الكتالوج',
      bannerBody: 'البحث والوسائط والتحكم في سطح المكتب وغيرها. كلها مدمجة.',
      onDesc: 'تشغّل المجموعة كل أدواتها أو توقفها معًا.',
      offDesc: (shown, total) =>
        shown < total
          ? `عرض ${shown} من ${total}. فعّل واحدة لتمنح هذا الوكيل أدواتها.`
          : 'فعّل واحدة لتمنح هذا الوكيل أدواتها.',
      otherKeys: 'أخرى'
    },
    skills: {
      summary: count => `${count} مهارات مفعّلة لهذا الوكيل. أوقف ما لا ينبغي له استخدامه.`,
      bannerTitle: 'امنح هذا الوكيل خبرة جديدة',
      bannerBody: count => `${count} مهارة جاهزة، تُضاف بنقرة واحدة.`,
      browse: 'تصفح كتالوج المهارات',
      builtIn: 'مدمجة',
      builtInDesc: (shown, total) =>
        shown < total ? `تأتي مع كل وكيل. عرض ${shown} من ${total}.` : 'تأتي مع كل وكيل.',
      added: 'مضافة من الكتالوج',
      addedDesc: 'مثبتة لهذا الوكيل فقط. إزالة إحداها لا تؤثر في الوكلاء الآخرين.'
    },
    connectors: {
      bannerTitle: 'أحضر تطبيقاتك إلى المحادثة',
      bannerBody: 'سجّل الدخول مرة واحدة، واستخدمها مع كل وكيل.',
      browse: 'ربط التطبيقات وإضافة خوادم MCP',
      connected: 'التطبيقات المتصلة',
      connectedDesc: 'تسجيل الدخول مشترك بين كل الوكلاء. أوقف ما لا ينبغي لهذا الوكيل استخدامه.',
      servers: 'خوادم MCP',
      serversDesc: 'مثبتة لهذا الوكيل فقط، بعنوان خادم ووسائط خاصة بها.',
      addServer: 'إضافة خادم MCP'
    },
    plugins: {
      bannerTitle: 'وسّع Hermes بالإضافات',
      bannerBody: count => `${count} إضافة من Nous والمجتمع.`,
      browse: 'تصفح كتالوج الإضافات',
      onAgent: 'لدى هذا الوكيل',
      onAgentDesc: 'نسخة هذا الوكيل من كل إضافة. إزالة إحداها هنا لا تؤثر في الوكلاء الآخرين.',
      inApp: 'تعمل في التطبيق',
      inAppDesc: 'تعمل إضافات سطح المكتب لكل الوكلاء معًا. التبديل أو الإزالة من هنا يؤثر على الجميع.'
    }
  }
}

export const agentCapabilityCopy = redesignCopy('agentCapability', COPY)

export function useAgentCapabilityCopy(): AgentCapabilityCopy {
  return agentCapabilityCopy(useI18n().locale)
}
