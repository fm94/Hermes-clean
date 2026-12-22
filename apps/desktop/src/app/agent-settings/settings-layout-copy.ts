import { useI18n } from '@/i18n'
import { redesignCopy } from '@/i18n/redesign-copy'
import type { BundledLocale } from '@/i18n/types'

type Row = readonly [title: string, description: string]

/** Agent › Settings page layout copy (Figma 895:*): card group names, the one-line summary under
 *  each Advanced disclosure, and the titles/descriptions of the primary rows drawn on each page. */
export interface AgentSettingsLayoutCopy {
  groups: { responses: string; memory: string; longChats: string; project: string; execution: string }
  summaries: Record<
    'model' | 'chat' | 'memory' | 'workspace' | 'limits' | 'safety' | 'browser' | 'providers' | 'tools',
    string
  >
  rows: Record<string, Row>
}

const COPY: Record<BundledLocale, AgentSettingsLayoutCopy> = {
  en: {
    groups: {
      responses: 'Responses',
      memory: 'Memory',
      longChats: 'Long chats',
      project: 'Project',
      execution: 'Execution'
    },
    summaries: {
      model: 'Subagents and multi-model setups',
      chat: 'Additional chat options',
      memory: 'Budgets and compression tuning',
      workspace: 'Repository discovery, shell environment and file limits',
      limits: 'Retries, timeouts and output limits',
      safety: 'Approval timeouts, reload confirmation and private URLs',
      browser: 'Private network access and local URL routing',
      providers: 'Custom endpoints and environment variables',
      tools: 'Toolsets and tool-use enforcement'
    },
    rows: {
      'display.personality': ['Personality', 'The default style for new chats. You can still steer tone in any chat.'],
      'display.show_reasoning': ['Show reasoning', 'How the model’s thinking appears, when it shares it.'],
      'memory.memory_enabled': ['Persistent memory', 'Save durable memories that help future chats.'],
      'memory.user_profile_enabled': ['User profile', 'Keep a compact profile of your preferences.'],
      'memory.provider': ['Memory provider', 'Where memories are stored.'],
      'context.engine': ['Context engine', 'What keeps long chats within the model’s context.'],
      'compression.enabled': ['Auto-compression', 'Summarize older context when a chat gets long.'],
      'stt.enabled': ['Speech to text', 'Turn your voice messages into text.'],
      'stt.provider': ['Speech-to-text provider', 'Transcribes what you say.'],
      'voice.auto_tts': ['Read responses aloud', 'Speak this agent’s replies automatically.'],
      'tts.provider': ['Text-to-speech provider', 'Turns replies into speech.'],
      'terminal.cwd': ['Working directory', 'Default folder for this agent’s tool and terminal work.'],
      'code_execution.mode': ['Code execution mode', 'How strictly code stays inside the current project.'],
      'terminal.backend': ['Execution backend', 'Where terminal commands run.'],
      'agent.max_turns': ['Max agent steps', 'Most tool-calling turns before a run stops.'],
      vault: ['Passwords & logins', 'Credentials the browser agent can use.']
    }
  },
  fr: {
    groups: {
      responses: 'Réponses',
      memory: 'Mémoire',
      longChats: 'Longues discussions',
      project: 'Projet',
      execution: 'Exécution'
    },
    summaries: {
      model: 'Sous-agents et configurations multi-modèles',
      chat: 'Options de discussion supplémentaires',
      memory: 'Budgets et réglage de la compression',
      workspace: 'Découverte des dépôts, environnement du shell et limites de fichiers',
      limits: 'Nouvelles tentatives, délais et limites de sortie',
      safety: 'Délais d’approbation, confirmation de rechargement et URL privées',
      browser: 'Accès au réseau privé et routage des URL locales',
      providers: 'Points de terminaison personnalisés et variables d’environnement',
      tools: 'Toolsets et application de l’usage des outils'
    },
    rows: {
      'display.personality': [
        'Personnalité',
        'Le style par défaut des nouvelles discussions. Vous pouvez toujours ajuster le ton.'
      ],
      'display.show_reasoning': [
        'Afficher le raisonnement',
        'Comment la réflexion du modèle s’affiche quand il la partage.'
      ],
      'memory.memory_enabled': [
        'Mémoire persistante',
        'Enregistre des souvenirs durables utiles aux prochaines discussions.'
      ],
      'memory.user_profile_enabled': ['Profil utilisateur', 'Garde un profil compact de vos préférences.'],
      'memory.provider': ['Fournisseur de mémoire', 'Où les souvenirs sont stockés.'],
      'context.engine': ['Moteur de contexte', 'Ce qui garde les longues discussions dans le contexte du modèle.'],
      'compression.enabled': ['Compression automatique', 'Résume l’ancien contexte quand une discussion s’allonge.'],
      'stt.enabled': ['Reconnaissance vocale', 'Transforme vos messages vocaux en texte.'],
      'stt.provider': ['Fournisseur de reconnaissance vocale', 'Transcrit ce que vous dites.'],
      'voice.auto_tts': ['Lire les réponses à voix haute', 'Lit automatiquement les réponses de cet agent.'],
      'tts.provider': ['Fournisseur de synthèse vocale', 'Transforme les réponses en voix.'],
      'terminal.cwd': ['Dossier de travail', 'Dossier par défaut pour les outils et le terminal de cet agent.'],
      'code_execution.mode': ['Mode d’exécution du code', 'À quel point le code reste dans le projet actuel.'],
      'terminal.backend': ['Environnement d’exécution', 'Où les commandes du terminal s’exécutent.'],
      'agent.max_turns': ['Étapes maximales', 'Nombre maximal de tours d’outils avant l’arrêt d’une exécution.'],
      vault: ['Mots de passe et identifiants', 'Les identifiants que l’agent de navigation peut utiliser.']
    }
  },
  de: {
    groups: {
      responses: 'Antworten',
      memory: 'Gedächtnis',
      longChats: 'Lange Chats',
      project: 'Projekt',
      execution: 'Ausführung'
    },
    summaries: {
      model: 'Subagenten und Multi-Modell-Setups',
      chat: 'Weitere Chat-Optionen',
      memory: 'Budgets und Komprimierung',
      workspace: 'Repository-Suche, Shell-Umgebung und Dateilimits',
      limits: 'Wiederholungen, Zeitlimits und Ausgabegrenzen',
      safety: 'Zeitlimits für Freigaben, Neuladebestätigung und private URLs',
      browser: 'Zugriff aufs private Netzwerk und lokales URL-Routing',
      providers: 'Eigene Endpunkte und Umgebungsvariablen',
      tools: 'Toolsets und Durchsetzung der Tool-Nutzung'
    },
    rows: {
      'display.personality': [
        'Persönlichkeit',
        'Der Standardstil neuer Chats. Den Ton kannst du in jedem Chat anpassen.'
      ],
      'display.show_reasoning': ['Denken anzeigen', 'Wie das Denken des Modells erscheint, wenn es es teilt.'],
      'memory.memory_enabled': ['Dauerhaftes Gedächtnis', 'Speichert Erinnerungen, die künftigen Chats helfen.'],
      'memory.user_profile_enabled': ['Benutzerprofil', 'Hält ein kompaktes Profil deiner Vorlieben.'],
      'memory.provider': ['Gedächtnisanbieter', 'Wo Erinnerungen gespeichert werden.'],
      'context.engine': ['Kontext-Engine', 'Hält lange Chats im Kontext des Modells.'],
      'compression.enabled': ['Automatische Komprimierung', 'Fasst älteren Kontext zusammen, wenn ein Chat lang wird.'],
      'stt.enabled': ['Sprache zu Text', 'Wandelt deine Sprachnachrichten in Text um.'],
      'stt.provider': ['Spracherkennungsanbieter', 'Transkribiert, was du sagst.'],
      'voice.auto_tts': ['Antworten vorlesen', 'Liest die Antworten dieses Agenten automatisch vor.'],
      'tts.provider': ['Sprachausgabeanbieter', 'Wandelt Antworten in Sprache um.'],
      'terminal.cwd': ['Arbeitsverzeichnis', 'Standardordner für die Tool- und Terminalarbeit dieses Agenten.'],
      'code_execution.mode': ['Codeausführungsmodus', 'Wie streng Code im aktuellen Projekt bleibt.'],
      'terminal.backend': ['Ausführungsumgebung', 'Wo Terminalbefehle laufen.'],
      'agent.max_turns': ['Maximale Agentenschritte', 'Höchstzahl an Tool-Runden, bevor ein Lauf stoppt.'],
      vault: ['Passwörter & Anmeldungen', 'Zugangsdaten, die der Browser-Agent verwenden kann.']
    }
  },
  es: {
    groups: {
      responses: 'Respuestas',
      memory: 'Memoria',
      longChats: 'Chats largos',
      project: 'Proyecto',
      execution: 'Ejecución'
    },
    summaries: {
      model: 'Subagentes y configuraciones multimodelo',
      chat: 'Opciones adicionales de chat',
      memory: 'Presupuestos y ajuste de la compresión',
      workspace: 'Descubrimiento de repositorios, entorno del shell y límites de archivos',
      limits: 'Reintentos, tiempos de espera y límites de salida',
      safety: 'Tiempos de aprobación, confirmación de recarga y URL privadas',
      browser: 'Acceso a la red privada y enrutamiento de URL locales',
      providers: 'Endpoints personalizados y variables de entorno',
      tools: 'Conjuntos de herramientas y aplicación del uso de herramientas'
    },
    rows: {
      'display.personality': [
        'Personalidad',
        'El estilo predeterminado de los chats nuevos. Puedes ajustar el tono en cualquier chat.'
      ],
      'display.show_reasoning': ['Mostrar razonamiento', 'Cómo aparece el razonamiento del modelo cuando lo comparte.'],
      'memory.memory_enabled': ['Memoria persistente', 'Guarda recuerdos duraderos que ayudan en chats futuros.'],
      'memory.user_profile_enabled': ['Perfil de usuario', 'Mantiene un perfil breve de tus preferencias.'],
      'memory.provider': ['Proveedor de memoria', 'Dónde se guardan los recuerdos.'],
      'context.engine': ['Motor de contexto', 'Mantiene los chats largos dentro del contexto del modelo.'],
      'compression.enabled': ['Compresión automática', 'Resume el contexto antiguo cuando un chat se alarga.'],
      'stt.enabled': ['Voz a texto', 'Convierte tus mensajes de voz en texto.'],
      'stt.provider': ['Proveedor de voz a texto', 'Transcribe lo que dices.'],
      'voice.auto_tts': ['Leer respuestas en voz alta', 'Lee automáticamente las respuestas de este agente.'],
      'tts.provider': ['Proveedor de texto a voz', 'Convierte las respuestas en voz.'],
      'terminal.cwd': [
        'Directorio de trabajo',
        'Carpeta predeterminada para las herramientas y la terminal de este agente.'
      ],
      'code_execution.mode': [
        'Modo de ejecución de código',
        'Qué tan estrictamente el código se queda en el proyecto actual.'
      ],
      'terminal.backend': ['Entorno de ejecución', 'Dónde se ejecutan los comandos de terminal.'],
      'agent.max_turns': [
        'Pasos máximos del agente',
        'Máximo de turnos con herramientas antes de detener una ejecución.'
      ],
      vault: ['Contraseñas e inicios de sesión', 'Credenciales que puede usar el agente del navegador.']
    }
  },
  ja: {
    groups: {
      responses: '',
      memory: 'メモリー',
      longChats: 'いチャット',
      project: 'プロジェクト',
      execution: ''
    },
    summaries: {
      model: 'サブエージェントとモデルの',
      chat: 'チャットのオプション',
      memory: 'との',
      workspace: 'リポジトリのシェルファイルの',
      limits: 'タイムアウトの',
      safety: 'のタイムアウトみみのプライベート URL',
      browser: 'プライベートネットワークへのアクセスとローカル URL のルーティング',
      providers: 'カスタムエンドポイントと',
      tools: 'ツールセットとツールの'
    },
    rows: {
      'display.personality': ['パーソナリティ', 'しいチャットののしですチャットごとにもできます'],
      'display.show_reasoning': ['を', 'モデルがしたときののです'],
      'memory.memory_enabled': ['メモリー', 'のチャットにつをします'],
      'memory.user_profile_enabled': ['ユーザープロフィール', 'あなたのみをなプロフィールにちます'],
      'memory.provider': ['メモリープロバイダー', 'のです'],
      'context.engine': ['コンテキストエンジン', 'いチャットをモデルのコンテキストにめます'],
      'compression.enabled': ['', 'チャットがくなったらいをします'],
      'stt.enabled': ['', 'メッセージをテキストにします'],
      'stt.provider': ['プロバイダー', 'したをこしします'],
      'voice.auto_tts': ['をみげる', 'このエージェントのをでみげます'],
      'tts.provider': ['プロバイダー', 'をにします'],
      'terminal.cwd': ['ディレクトリ', 'このエージェントのツールとターミナルのフォルダーです'],
      'code_execution.mode': ['コードモード', 'コードをのプロジェクトにどれだけしくめるかです'],
      'terminal.backend': ['', 'ターミナルのコマンドをするです'],
      'agent.max_turns': ['ステップ', 'をめるまでのツールびしのです'],
      vault: ['パスワードとログイン', 'ブラウザエージェントがえるです']
    }
  },
  zh: {
    groups: { responses: '', memory: '', longChats: '', project: '', execution: '' },
    summaries: {
      model: '',
      chat: '',
      memory: '',
      workspace: 'Shell ',
      limits: '',
      safety: ' URL',
      browser: ' URL ',
      providers: '',
      tools: ''
    },
    rows: {
      'display.personality': ['', ''],
      'display.show_reasoning': ['', ''],
      'memory.memory_enabled': ['', ''],
      'memory.user_profile_enabled': ['', ''],
      'memory.provider': ['', ''],
      'context.engine': ['', ''],
      'compression.enabled': ['', ''],
      'stt.enabled': ['', ''],
      'stt.provider': ['', ''],
      'voice.auto_tts': ['', ''],
      'tts.provider': ['', ''],
      'terminal.cwd': ['', ''],
      'code_execution.mode': ['', ''],
      'terminal.backend': ['', ''],
      'agent.max_turns': ['', ''],
      vault: ['', '']
    }
  },
  'zh-hant': {
    groups: { responses: '', memory: '', longChats: '', project: '', execution: '' },
    summaries: {
      model: '',
      chat: '',
      memory: '',
      workspace: 'Shell ',
      limits: '',
      safety: ' URL',
      browser: ' URL ',
      providers: '',
      tools: ''
    },
    rows: {
      'display.personality': ['', ''],
      'display.show_reasoning': ['', ''],
      'memory.memory_enabled': ['', ''],
      'memory.user_profile_enabled': ['', ''],
      'memory.provider': ['', ''],
      'context.engine': ['', ''],
      'compression.enabled': ['', ''],
      'stt.enabled': ['', ''],
      'stt.provider': ['', ''],
      'voice.auto_tts': ['', ''],
      'tts.provider': ['', ''],
      'terminal.cwd': ['', ''],
      'code_execution.mode': ['', ''],
      'terminal.backend': ['', ''],
      'agent.max_turns': ['', ''],
      vault: ['', '']
    }
  },
  ru: {
    groups: {
      responses: 'Ответы',
      memory: 'Память',
      longChats: 'Длинные чаты',
      project: 'Проект',
      execution: 'Выполнение'
    },
    summaries: {
      model: 'Субагенты и многомодельные настройки',
      chat: 'Дополнительные параметры чата',
      memory: 'Лимиты и настройка сжатия',
      workspace: 'Поиск репозиториев, окружение оболочки и лимиты файлов',
      limits: 'Повторы, тайм-ауты и лимиты вывода',
      safety: 'Тайм-ауты подтверждений, подтверждение перезагрузки и частные URL',
      browser: 'Доступ к частной сети и маршрутизация локальных URL',
      providers: 'Свои эндпоинты и переменные окружения',
      tools: 'Наборы инструментов и контроль использования инструментов'
    },
    rows: {
      'display.personality': ['Характер', 'Стиль новых чатов по умолчанию. Тон можно менять в любом чате.'],
      'display.show_reasoning': [
        'Показывать рассуждения',
        'Как отображаются размышления модели, когда она ими делится.'
      ],
      'memory.memory_enabled': ['Постоянная память', 'Сохраняет воспоминания, полезные в будущих чатах.'],
      'memory.user_profile_enabled': ['Профиль пользователя', 'Хранит краткий профиль ваших предпочтений.'],
      'memory.provider': ['Провайдер памяти', 'Где хранятся воспоминания.'],
      'context.engine': ['Движок контекста', 'Удерживает длинные чаты в контексте модели.'],
      'compression.enabled': ['Автосжатие', 'Сжимает старый контекст, когда чат становится длинным.'],
      'stt.enabled': ['Речь в текст', 'Превращает голосовые сообщения в текст.'],
      'stt.provider': ['Провайдер распознавания речи', 'Расшифровывает то, что вы говорите.'],
      'voice.auto_tts': ['Читать ответы вслух', 'Автоматически озвучивает ответы этого агента.'],
      'tts.provider': ['Провайдер синтеза речи', 'Превращает ответы в речь.'],
      'terminal.cwd': ['Рабочая папка', 'Папка по умолчанию для инструментов и терминала этого агента.'],
      'code_execution.mode': ['Режим выполнения кода', 'Насколько строго код остаётся внутри текущего проекта.'],
      'terminal.backend': ['Среда выполнения', 'Где выполняются команды терминала.'],
      'agent.max_turns': ['Максимум шагов', 'Сколько раундов с инструментами до остановки запуска.'],
      vault: ['Пароли и входы', 'Учётные данные, которые может использовать браузерный агент.']
    }
  },
  ar: {
    groups: {
      responses: 'الردود',
      memory: 'الذاكرة',
      longChats: 'المحادثات الطويلة',
      project: 'المشروع',
      execution: 'التنفيذ'
    },
    summaries: {
      model: 'الوكلاء الفرعيون وإعدادات النماذج المتعددة',
      chat: 'خيارات محادثة إضافية',
      memory: 'الحدود وضبط الضغط',
      workspace: 'اكتشاف المستودعات وبيئة الصدفة وحدود الملفات',
      limits: 'إعادة المحاولة والمهلات وحدود المخرجات',
      safety: 'مهلات الموافقة وتأكيد إعادة التحميل وعناوين URL الخاصة',
      browser: 'الوصول إلى الشبكة الخاصة وتوجيه عناوين URL المحلية',
      providers: 'نقاط نهاية مخصصة ومتغيرات البيئة',
      tools: 'مجموعات الأدوات وفرض استخدام الأدوات'
    },
    rows: {
      'display.personality': ['الشخصية', 'الأسلوب الافتراضي للمحادثات الجديدة. يمكنك تعديل النبرة في أي محادثة.'],
      'display.show_reasoning': ['إظهار التفكير', 'كيف يظهر تفكير النموذج عندما يشاركه.'],
      'memory.memory_enabled': ['ذاكرة دائمة', 'يحفظ ذكريات دائمة تفيد المحادثات القادمة.'],
      'memory.user_profile_enabled': ['ملف المستخدم', 'يحتفظ بملف موجز لتفضيلاتك.'],
      'memory.provider': ['مزوّد الذاكرة', 'مكان حفظ الذكريات.'],
      'context.engine': ['محرك السياق', 'يُبقي المحادثات الطويلة ضمن سياق النموذج.'],
      'compression.enabled': ['الضغط التلقائي', 'يلخص السياق الأقدم عندما تطول المحادثة.'],
      'stt.enabled': ['تحويل الكلام إلى نص', 'يحوّل رسائلك الصوتية إلى نص.'],
      'stt.provider': ['مزوّد التعرف على الكلام', 'يفرّغ ما تقوله نصًا.'],
      'voice.auto_tts': ['قراءة الردود بصوت عالٍ', 'ينطق ردود هذا الوكيل تلقائيًا.'],
      'tts.provider': ['مزوّد تحويل النص إلى كلام', 'يحوّل الردود إلى كلام.'],
      'terminal.cwd': ['مجلد العمل', 'المجلد الافتراضي لأدوات هذا الوكيل والطرفية.'],
      'code_execution.mode': ['وضع تنفيذ الشيفرة', 'مدى صرامة بقاء الشيفرة داخل المشروع الحالي.'],
      'terminal.backend': ['بيئة التنفيذ', 'مكان تشغيل أوامر الطرفية.'],
      'agent.max_turns': ['أقصى خطوات للوكيل', 'أقصى عدد لجولات الأدوات قبل توقف التشغيل.'],
      vault: ['كلمات المرور وتسجيلات الدخول', 'بيانات الاعتماد التي يمكن لوكيل المتصفح استخدامها.']
    }
  }
}

export const agentSettingsLayoutCopy = redesignCopy('agentSettingsLayout', COPY)

export function useAgentSettingsLayoutCopy(): AgentSettingsLayoutCopy {
  const { locale } = useI18n()

  return agentSettingsLayoutCopy(locale)
}
