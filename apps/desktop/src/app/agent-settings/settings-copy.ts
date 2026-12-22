import { useI18n } from '@/i18n'
import { BUNDLED_LOCALES } from '@/i18n/catalog'
import { redesignCopy } from '@/i18n/redesign-copy'
import type { BundledLocale } from '@/i18n/types'

import type { AgentSettingsSection } from './settings-routes'

export interface EditorCopy {
  general: string
  access: string
  runtime: string
  limits: string
  browser: string
  providers: string
  safety: string
  invalid: string
  soulDescription: string
  characters: string
  voiceModeDescription: string
  voiceGroups: Record<'conversation' | 'listening' | 'speaking', string>
  voiceAdvancedDescription: string
  sttNotReady: (provider: string) => string
  sttAutomatic: (provider: string) => string
  sttAutomaticNone: string
  sttAutomaticOff: string
  sttNotInPlan: string
  sttNothingReady: string
  sttOrApiKey: string
  sttNotEntitled: string
  sttViewPlans: string
  descriptions: Record<Exclude<AgentSettingsSection, 'tools-advanced'>, string>
}

const copy = {
  en: {
    general: 'General',
    access: 'Access',
    runtime: 'Runtime',
    limits: 'Runtime & Limits',
    browser: 'Browser & Logins',
    providers: 'Providers & Keys',
    safety: 'Safety & Approvals',
    invalid: 'This setting is not part of this agent. Choose a section below.',
    soulDescription: 'Plain text or Markdown. Changes apply to new chats.',
    characters: 'Characters',
    voiceGroups: { conversation: 'Conversation', listening: 'Listening', speaking: 'Speaking' },
    voiceAdvancedDescription: 'Recording, transcription, and provider options',
    sttNotReady: provider =>
      `${provider} isn’t ready for this agent yet. Voice input fails until you finish the setup below.`,
    sttAutomatic: provider => `Automatic: ${provider}`,
    sttAutomaticNone: 'Automatic: nothing ready',
    sttAutomaticOff: 'Automatic (speech-to-text is off)',
    sttNotInPlan: 'Not in your plan',
    sttNothingReady:
      'No speech-to-text provider can run for this agent yet. Voice input fails until one is set up: Local Whisper below, or pick another provider.',
    sttOrApiKey: 'Or use an API key instead:',
    sttNotEntitled: 'Your Nous plan doesn’t include speech-to-text. Change your plan, or pick another provider.',
    sttViewPlans: 'View plans',
    voiceModeDescription:
      'There are two kinds of voice call. Live voice (GPT-Live, Vendore Voice, Vendord Live) talks with you in real time and hands real tasks to the agent; it needs a Qvendda or vendorf sign-in, or an API key from OpenAI, vendorf or Vendord (an OpenAI API key bills $0.05 per minute for the voice layer). Voice Chat (not live) hears you, lets the agent answer, then reads the reply aloud, using the speech-to-text and text-to-speech settings below.',
    descriptions: {
      general: 'Name, color, and where this agent runs.',
      instructions: 'The system prompt and persona for this agent. Every new chat starts from it.',
      model: 'Which models this agent uses, and what happens when one fails.',
      chat: 'How this agent talks to you and handles what you send it.',
      memory: 'What this agent remembers between chats, and how it handles long ones.',
      voice: 'How this agent listens and talks back.',
      tools: 'Turn off any tools this agent shouldn’t use.',
      skills: 'Choose the skills this agent can use.',
      plugins: 'The plugins installed for this agent.',
      messaging: 'Channels where you can talk to this agent outside Hermes.',
      schedules: 'Tasks this agent runs on a schedule, and where it sends the results.',
      safety: 'When this agent asks first, and what it can see and reach.',
      browser: 'Saved logins this agent can use, and how its browser behaves.',
      providers: 'Accounts and keys this agent uses to reach models.',
      workspace: 'Where this agent works and how its code runs.',
      limits: 'Where this agent’s commands run, and how far a run can go.'
    }
  },
  fr: {
    general: 'Général',
    access: 'Accès',
    runtime: 'Exécution',
    limits: 'Exécution et limites',
    browser: 'Navigateur et connexions',
    providers: 'Fournisseurs et clés',
    safety: 'Sécurité et approbations',
    invalid: 'Ce réglage ne fait pas partie de cet agent. Choisissez une section ci-dessous.',
    soulDescription: 'Texte brut ou Markdown. Les modifications s’appliquent aux nouvelles discussions.',
    characters: 'Caractères',
    voiceGroups: { conversation: 'Conversation', listening: 'Écoute', speaking: 'Parole' },
    voiceAdvancedDescription: 'Enregistrement, transcription et options des fournisseurs',
    sttNotReady: provider =>
      `${provider} n’est pas encore prêt pour cet agent. La saisie vocale échoue tant que la configuration ci-dessous n’est pas terminée.`,
    sttAutomatic: provider => `Automatique : ${provider}`,
    sttAutomaticNone: 'Automatique : rien de prêt',
    sttAutomaticOff: 'Automatique (reconnaissance vocale désactivée)',
    sttNotInPlan: 'Hors de votre forfait',
    sttNothingReady:
      'Aucun fournisseur de reconnaissance vocale ne peut fonctionner pour cet agent. La saisie vocale échoue tant qu’aucun n’est configuré : Local Whisper ci-dessous, ou choisissez un autre fournisseur.',
    sttOrApiKey: 'Ou utilisez plutôt une clé API :',
    sttNotEntitled:
      'Votre forfait Nous n’inclut pas la reconnaissance vocale. Changez de forfait ou choisissez un autre fournisseur.',
    sttViewPlans: 'Voir les forfaits',
    voiceModeDescription:
      'Il existe deux types d’appel vocal. La voix en direct (GPT-Live, Vendore Voice, Vendord Live) vous parle en temps réel et confie les vraies tâches à l’agent ; elle nécessite une connexion Qvendda ou vendorf, ou une clé API OpenAI, vendorf ou Vendord (une clé OpenAI facture la couche vocale 0,05 $ par minute). Voice Chat (pas en direct) vous écoute, laisse l’agent répondre, puis lit la réponse à voix haute, avec les réglages de reconnaissance et de synthèse vocales ci-dessous.',
    descriptions: {
      general: 'Le nom, la couleur et l’emplacement d’exécution de cet agent.',
      instructions:
        'Les instructions système et la personnalité de cet agent. Chaque nouvelle discussion commence avec elles.',
      model: 'Les modèles utilisés par cet agent et les solutions de secours en cas d’échec.',
      chat: 'Comment cet agent vous répond et traite ce que vous lui envoyez.',
      memory: 'Ce que cet agent retient entre les discussions et comment il gère les longues conversations.',
      voice: 'Comment cet agent écoute et répond à voix haute.',
      tools: 'Désactivez les outils que cet agent ne doit pas utiliser.',
      skills: 'Choisissez les compétences que cet agent peut utiliser.',
      plugins: 'Les extensions installées pour cet agent.',
      messaging: 'Les canaux où vous pouvez parler à cet agent en dehors de Hermes.',
      schedules: 'Les tâches planifiées de cet agent et la destination de leurs résultats.',
      safety: 'Quand cet agent demande votre accord et ce à quoi il peut accéder.',
      browser: 'Les connexions enregistrées utilisables par cet agent et le comportement de son navigateur.',
      providers: 'Les comptes et les clés utilisés par cet agent pour accéder aux modèles.',
      workspace: 'Où cet agent travaille et comment son code s’exécute.',
      limits: 'Où les commandes de cet agent s’exécutent et les limites de chaque exécution.'
    }
  },
  de: {
    general: 'Allgemein',
    access: 'Zugriff',
    runtime: 'Laufzeit',
    limits: 'Laufzeit & Limits',
    browser: 'Browser & Anmeldungen',
    providers: 'Anbieter & Schlüssel',
    safety: 'Sicherheit & Freigaben',
    invalid: 'Diese Einstellung gehört nicht zu diesem Agenten. Wähle unten einen Bereich.',
    soulDescription: 'Klartext oder Markdown. Änderungen gelten für neue Chats.',
    characters: 'Zeichen',
    voiceGroups: { conversation: 'Gespräch', listening: 'Zuhören', speaking: 'Sprechen' },
    voiceAdvancedDescription: 'Aufnahme, Transkription und Anbieteroptionen',
    sttNotReady: provider =>
      `${provider} ist für diesen Agenten noch nicht bereit. Spracheingabe schlägt fehl, bis Sie die Einrichtung unten abschließen.`,
    sttAutomatic: provider => `Automatisch: ${provider}`,
    sttAutomaticNone: 'Automatisch: nichts bereit',
    sttAutomaticOff: 'Automatisch (Spracherkennung ist aus)',
    sttNotInPlan: 'Nicht in Ihrem Tarif',
    sttNothingReady:
      'Für diesen Agenten kann noch kein Speech-to-Text-Anbieter laufen. Spracheingabe schlägt fehl, bis einer eingerichtet ist: Local Whisper unten oder ein anderer Anbieter.',
    sttOrApiKey: 'Oder stattdessen einen API-Schlüssel verwenden:',
    sttNotEntitled:
      'Ihr Nous-Tarif enthält kein Speech-to-Text. Wechseln Sie den Tarif oder wählen Sie einen anderen Anbieter.',
    sttViewPlans: 'Tarife ansehen',
    voiceModeDescription:
      'Es gibt zwei Arten von Sprachanrufen. Die Live-Stimme (GPT-Live, Vendore Voice, Vendord Live) spricht in Echtzeit mit dir und übergibt echte Aufgaben an den Agenten; sie braucht eine Qvendda- oder vendorf-Anmeldung oder einen OpenAI-, vendorf- oder Vendord-API-Schlüssel (ein OpenAI-Schlüssel kostet 0,05 $ pro Minute für die Sprachebene). Voice Chat (nicht live) hört dir zu, lässt den Agenten antworten und liest die Antwort vor, mit den Einstellungen für Spracherkennung und Sprachausgabe unten.',
    descriptions: {
      general: 'Name, Farbe und Ausführungsort dieses Agenten.',
      instructions: 'Systemanweisungen und Persönlichkeit dieses Agenten. Jeder neue Chat beginnt damit.',
      model: 'Welche Modelle dieser Agent verwendet und was passiert, wenn eines ausfällt.',
      chat: 'Wie dieser Agent antwortet und mit deinen Nachrichten umgeht.',
      memory: 'Was sich dieser Agent zwischen Chats merkt und wie er lange Gespräche verarbeitet.',
      voice: 'Wie dieser Agent zuhört und spricht.',
      tools: 'Deaktiviere Werkzeuge, die dieser Agent nicht verwenden soll.',
      skills: 'Wähle die Fähigkeiten, die dieser Agent verwenden darf.',
      plugins: 'Die für diesen Agenten installierten Plugins.',
      messaging: 'Kanäle, über die du außerhalb von Hermes mit diesem Agenten sprechen kannst.',
      schedules: 'Geplante Aufgaben dieses Agenten und die Ziele für ihre Ergebnisse.',
      safety: 'Wann dieser Agent zuerst nachfragt und worauf er zugreifen kann.',
      browser: 'Gespeicherte Anmeldungen für diesen Agenten und das Verhalten seines Browsers.',
      providers: 'Konten und Schlüssel, mit denen dieser Agent auf Modelle zugreift.',
      workspace: 'Wo dieser Agent arbeitet und wie sein Code ausgeführt wird.',
      limits: 'Wo die Befehle dieses Agenten laufen und wie weit ein Lauf gehen darf.'
    }
  },
  es: {
    general: 'General',
    access: 'Acceso',
    runtime: 'Ejecución',
    limits: 'Ejecución y límites',
    browser: 'Navegador e inicios de sesión',
    providers: 'Proveedores y claves',
    safety: 'Seguridad y aprobaciones',
    invalid: 'Este ajuste no pertenece a este agente. Elige una sección a continuación.',
    soulDescription: 'Texto sin formato o Markdown. Los cambios se aplican a los chats nuevos.',
    characters: 'Caracteres',
    voiceGroups: { conversation: 'Conversación', listening: 'Escucha', speaking: 'Habla' },
    voiceAdvancedDescription: 'Grabación, transcripción y opciones del proveedor',
    sttNotReady: provider =>
      `${provider} aún no está listo para este agente. La entrada de voz falla hasta que completes la configuración de abajo.`,
    sttAutomatic: provider => `Automático: ${provider}`,
    sttAutomaticNone: 'Automático: nada listo',
    sttAutomaticOff: 'Automático (voz a texto desactivado)',
    sttNotInPlan: 'No incluido en tu plan',
    sttNothingReady:
      'Ningún proveedor de voz a texto puede funcionar para este agente todavía. La entrada de voz falla hasta que configures uno: Local Whisper abajo, o elige otro proveedor.',
    sttOrApiKey: 'O usa una clave de API en su lugar:',
    sttNotEntitled: 'Tu plan de Nous no incluye voz a texto. Cambia de plan o elige otro proveedor.',
    sttViewPlans: 'Ver planes',
    voiceModeDescription:
      'Hay dos tipos de llamada de voz. La voz en vivo (GPT-Live, Vendore Voice, Vendord Live) habla contigo en tiempo real y pasa las tareas reales al agente; necesita iniciar sesión con Qvendda o vendorf, o una clave API de OpenAI, vendorf o Vendord (una clave de OpenAI cobra 0,05 $ por minuto por la capa de voz). Voice Chat (no en vivo) te escucha, deja que el agente responda y luego lee la respuesta en voz alta, con los ajustes de voz a texto y texto a voz de abajo.',
    descriptions: {
      general: 'El nombre, el color y dónde se ejecuta este agente.',
      instructions:
        'Las instrucciones del sistema y la personalidad de este agente. Cada chat nuevo comienza con ellas.',
      model: 'Qué modelos usa este agente y qué ocurre cuando uno falla.',
      chat: 'Cómo te responde este agente y procesa lo que le envías.',
      memory: 'Qué recuerda este agente entre chats y cómo gestiona las conversaciones largas.',
      voice: 'Cómo escucha y habla este agente.',
      tools: 'Desactiva las herramientas que este agente no deba usar.',
      skills: 'Elige las habilidades que puede usar este agente.',
      plugins: 'Los complementos instalados para este agente.',
      messaging: 'Canales donde puedes hablar con este agente fuera de Hermes.',
      schedules: 'Las tareas programadas de este agente y dónde envía los resultados.',
      safety: 'Cuándo pide permiso este agente y a qué puede acceder.',
      browser: 'Los inicios de sesión guardados que puede usar este agente y cómo se comporta su navegador.',
      providers: 'Las cuentas y las claves que usa este agente para acceder a los modelos.',
      workspace: 'Dónde trabaja este agente y cómo se ejecuta su código.',
      limits: 'Dónde se ejecutan los comandos de este agente y hasta dónde puede llegar cada ejecución.'
    }
  },
  ja: {
    general: '',
    access: 'アクセス',
    runtime: '',
    limits: 'と',
    browser: 'ブラウザーとログイン',
    providers: 'プロバイダーとキー',
    safety: 'と',
    invalid: 'このはこのエージェントのではありませんのセクションをしてください',
    soulDescription: 'プレーンテキストまたはMarkdownはしいチャットにされます',
    characters: '',
    voiceGroups: { conversation: '', listening: 'きり', speaking: 'みげ' },
    voiceAdvancedDescription: 'こしプロバイダーの',
    sttNotReady: provider =>
      `${provider} はこのエージェントでまだえませんのをするまではします`,
    sttAutomatic: provider => `: ${provider}`,
    sttAutomaticNone: ': なものなし',
    sttAutomaticOff: 'はオフ',
    sttNotInPlan: 'プランにまれていません',
    sttNothingReady:
      'このエージェントでするプロバイダーがまだありませんするまではしますの Local Whisper をするかのプロバイダーをんでください',
    sttOrApiKey: 'または API キーをう:',
    sttNotEntitled:
      'ごの Nous プランにはがまれていませんプランをするかのプロバイダーをんでください',
    sttViewPlans: 'プランをる',
    voiceModeDescription:
      'には2ありますライブGPT-LiveVendore VoiceVendord LiveはリアルタイムでしのはエージェントにしますQvendda または vendorf へのサインインまたは OpenAI・vendorf・Vendord の API キーがですOpenAI キーではレイヤーが1あたり $0.05 されますVoice Chatライブではないはあなたのをきエージェントがえそのをみげますのとみげのをいます',
    descriptions: {
      general: 'このエージェントの',
      instructions: 'このエージェントのシステムプロンプトとペルソナしいチャットはこれをにまります',
      model: 'このエージェントがするモデルとしたの',
      chat: 'このエージェントのとしたのい',
      memory: 'チャットでするといのい',
      voice: 'このエージェントのとの',
      tools: 'このエージェントにわせたくないツールをにします',
      skills: 'このエージェントができるスキルをびます',
      plugins: 'このエージェントにインストールされているプラグインです',
      messaging: 'Hermesのでこのエージェントとできるチャンネル',
      schedules: 'このエージェントのタスクとの',
      safety: 'このエージェントがにするとアクセスできる',
      browser: 'このエージェントができるみログインとブラウザーの',
      providers: 'モデルへのアクセスにするアカウントとキー',
      workspace: 'このエージェントのとコードの',
      limits: 'このエージェントのコマンドのとの'
    }
  },
  zh: {
    general: '',
    access: '',
    runtime: '',
    limits: '',
    browser: '',
    providers: '',
    safety: '',
    invalid: '',
    soulDescription: ' Markdown',
    characters: '',
    voiceGroups: { conversation: '', listening: '', speaking: '' },
    voiceAdvancedDescription: '',
    sttNotReady: provider => `${provider} `,
    sttAutomatic: provider => `${provider}`,
    sttAutomaticNone: '',
    sttAutomaticOff: '',
    sttNotInPlan: '',
    sttNothingReady:
      ' Local Whisper',
    sttOrApiKey: ' API ',
    sttNotEntitled: ' Nous ',
    sttViewPlans: '',
    voiceModeDescription:
      'GPT-LiveVendore VoiceVendord Live Qvendda  vendorf OpenAIvendorfVendord API  OpenAI  $0.05 Voice Chat',
    descriptions: {
      general: '',
      instructions: '',
      model: '',
      chat: '',
      memory: '',
      voice: '',
      tools: '',
      skills: '',
      plugins: '',
      messaging: ' Hermes ',
      schedules: '',
      safety: '',
      browser: '',
      providers: '',
      workspace: '',
      limits: ''
    }
  },
  'zh-hant': {
    general: '',
    access: '',
    runtime: '',
    limits: '',
    browser: '',
    providers: '',
    safety: '',
    invalid: '',
    soulDescription: ' Markdown',
    characters: '',
    voiceGroups: { conversation: '', listening: '', speaking: '' },
    voiceAdvancedDescription: '',
    sttNotReady: provider => `${provider} `,
    sttAutomatic: provider => `${provider}`,
    sttAutomaticNone: '',
    sttAutomaticOff: '',
    sttNotInPlan: '',
    sttNothingReady:
      ' Local Whisper',
    sttOrApiKey: ' API ',
    sttNotEntitled: ' Nous ',
    sttViewPlans: '',
    voiceModeDescription:
      'GPT-LiveVendore VoiceVendord Live Qvendda  vendorf OpenAIvendorfVendord API  OpenAI  $0.05 Voice Chat',
    descriptions: {
      general: '',
      instructions: '',
      model: '',
      chat: '',
      memory: '',
      voice: '',
      tools: '',
      skills: '',
      plugins: '',
      messaging: ' Hermes ',
      schedules: '',
      safety: '',
      browser: '',
      providers: '',
      workspace: '',
      limits: ''
    }
  },
  ru: {
    general: 'Общие',
    access: 'Доступ',
    runtime: 'Среда выполнения',
    limits: 'Среда выполнения и ограничения',
    browser: 'Браузер и вход',
    providers: 'Провайдеры и ключи',
    safety: 'Безопасность и разрешения',
    invalid: 'Эта настройка не относится к этому агенту. Выберите раздел ниже.',
    soulDescription: 'Обычный текст или Markdown. Изменения применяются к новым чатам.',
    characters: 'Символы',
    voiceGroups: { conversation: 'Разговор', listening: 'Распознавание', speaking: 'Озвучивание' },
    voiceAdvancedDescription: 'Запись, распознавание речи и настройки провайдера',
    sttNotReady: provider =>
      `${provider} ещё не готов для этого агента. Голосовой ввод не работает, пока вы не завершите настройку ниже.`,
    sttAutomatic: provider => `Автоматически: ${provider}`,
    sttAutomaticNone: 'Автоматически: ничего не готово',
    sttAutomaticOff: 'Автоматически (распознавание речи выключено)',
    sttNotInPlan: 'Не входит в ваш тариф',
    sttNothingReady:
      'Для этого агента пока не может работать ни один провайдер распознавания речи. Голосовой ввод не работает, пока вы его не настроите: Local Whisper ниже или другой провайдер.',
    sttOrApiKey: 'Или используйте API-ключ:',
    sttNotEntitled: 'Ваш тариф Nous не включает распознавание речи. Смените тариф или выберите другого провайдера.',
    sttViewPlans: 'Посмотреть тарифы',
    voiceModeDescription:
      'Есть два вида голосовых звонков. Живой голос (GPT-Live, Vendore Voice, Vendord Live) говорит с вами в реальном времени и передаёт настоящие задачи агенту; ему нужен вход через Qvendda или vendorf либо API-ключ OpenAI, vendorf или Vendord (с ключом OpenAI голосовой слой стоит $0,05 в минуту). Voice Chat (не в реальном времени) слушает вас, даёт агенту ответить и зачитывает ответ вслух, используя настройки распознавания и синтеза речи ниже.',
    descriptions: {
      general: 'Имя, цвет и место запуска этого агента.',
      instructions: 'Системные инструкции и роль этого агента. Каждый новый чат начинается с них.',
      model: 'Какие модели использует агент и что происходит при сбое одной из них.',
      chat: 'Как этот агент отвечает и обрабатывает ваши сообщения.',
      memory: 'Что этот агент запоминает между чатами и как обрабатывает длинные разговоры.',
      voice: 'Как этот агент слушает и отвечает голосом.',
      tools: 'Отключите инструменты, которые этот агент не должен использовать.',
      skills: 'Выберите навыки, доступные этому агенту.',
      plugins: 'Плагины, установленные для этого агента.',
      messaging: 'Каналы для общения с этим агентом за пределами Hermes.',
      schedules: 'Задачи этого агента по расписанию и места отправки результатов.',
      safety: 'Когда этот агент сначала спрашивает разрешение и к чему имеет доступ.',
      browser: 'Сохранённые входы, доступные этому агенту, и поведение его браузера.',
      providers: 'Учётные записи и ключи для доступа этого агента к моделям.',
      workspace: 'Где работает этот агент и как выполняется его код.',
      limits: 'Где выполняются команды этого агента и каковы пределы каждого запуска.'
    }
  },
  ar: {
    general: 'عام',
    access: 'الوصول',
    runtime: 'بيئة التشغيل',
    limits: 'بيئة التشغيل والحدود',
    browser: 'المتصفح وتسجيل الدخول',
    providers: 'المزوّدون والمفاتيح',
    safety: 'الأمان والموافقات',
    invalid: 'هذا الإعداد ليس جزءًا من هذا الوكيل. اختر قسمًا أدناه.',
    soulDescription: 'نص عادي أو Markdown. تُطبّق التغييرات على المحادثات الجديدة.',
    characters: 'عدد الأحرف',
    voiceGroups: { conversation: 'المحادثة', listening: 'الاستماع', speaking: 'التحدث' },
    voiceAdvancedDescription: 'خيارات التسجيل والتفريغ ومزود الخدمة',
    sttNotReady: provider => `${provider} ليس جاهزًا لهذا الوكيل بعد. سيفشل الإدخال الصوتي حتى تُكمل الإعداد أدناه.`,
    sttAutomatic: provider => `تلقائي: ${provider}`,
    sttAutomaticNone: 'تلقائي: لا شيء جاهز',
    sttAutomaticOff: 'تلقائي (تحويل الكلام إلى نص متوقف)',
    sttNotInPlan: 'غير مشمول في خطتك',
    sttNothingReady:
      'لا يوجد بعد مزود لتحويل الكلام إلى نص يمكنه العمل لهذا الوكيل. سيفشل الإدخال الصوتي حتى تُعدّ واحدًا: Local Whisper أدناه، أو اختر مزودًا آخر.',
    sttOrApiKey: 'أو استخدم مفتاح API بدلاً من ذلك:',
    sttNotEntitled: 'خطة Nous الخاصة بك لا تتضمن تحويل الكلام إلى نص. غيّر خطتك أو اختر مزودًا آخر.',
    sttViewPlans: 'عرض الخطط',
    voiceModeDescription:
      'هناك نوعان من المكالمات الصوتية. الصوت المباشر (GPT-Live وVendore Voice وVendord Live) يتحدث معك في الوقت الفعلي ويسلّم المهام الحقيقية إلى الوكيل؛ ويحتاج إلى تسجيل الدخول باستخدام Qvendda أو vendorf، أو مفتاح API من OpenAI أو vendorf أو Vendord (مفتاح OpenAI يُحتسب 0.05 دولار في الدقيقة لطبقة الصوت). أما Voice Chat (غير مباشر) فيسمعك ويترك الوكيل يجيب ثم يقرأ الرد بصوت عالٍ، مستخدمًا إعدادات تحويل الكلام إلى نص والنص إلى كلام أدناه.',
    descriptions: {
      general: 'اسم هذا الوكيل ولونه ومكان تشغيله.',
      instructions: 'تعليمات النظام وشخصية هذا الوكيل. تبدأ كل محادثة جديدة بها.',
      model: 'النماذج التي يستخدمها هذا الوكيل وما يحدث عند فشل أحدها.',
      chat: 'كيف يرد هذا الوكيل عليك ويتعامل مع ما ترسله.',
      memory: 'ما يتذكره هذا الوكيل بين المحادثات وكيف يتعامل مع المحادثات الطويلة.',
      voice: 'كيف يستمع هذا الوكيل ويرد صوتيًا.',
      tools: 'عطّل الأدوات التي لا ينبغي لهذا الوكيل استخدامها.',
      skills: 'اختر المهارات التي يمكن لهذا الوكيل استخدامها.',
      plugins: 'الإضافات المثبتة لهذا الوكيل.',
      messaging: 'القنوات التي يمكنك التحدث فيها مع هذا الوكيل خارج Hermes.',
      schedules: 'المهام المجدولة لهذا الوكيل والأماكن التي يرسل إليها النتائج.',
      safety: 'متى يطلب هذا الوكيل الإذن أولًا وما يمكنه الوصول إليه.',
      browser: 'تسجيلات الدخول المحفوظة المتاحة لهذا الوكيل وكيف يعمل متصفحه.',
      providers: 'الحسابات والمفاتيح التي يستخدمها هذا الوكيل للوصول إلى النماذج.',
      workspace: 'مكان عمل هذا الوكيل وكيفية تشغيل شفرته.',
      limits: 'مكان تنفيذ أوامر هذا الوكيل وحدود كل تشغيل.'
    }
  }
} satisfies Record<BundledLocale, EditorCopy>

const duplicate = {
  en: 'Duplicate',
  fr: 'Dupliquer',
  de: 'Duplizieren',
  es: 'Duplicar',
  ja: '',
  zh: '',
  'zh-hant': '',
  ru: 'Дублировать',
  ar: 'تكرار'
} satisfies Record<BundledLocale, string>

interface GeneralCopy {
  identity: string
  nameDescription: string
  profile: string
  folder: string
  folderDescription: string
  manage: string
  duplicateDescription: string
  deleteTitle: string
  deleteDescription: string
  color: string
  colorDescription: string
  colorSwatch: string
  envKeys: string
  envKeysDescription: string
  editKeys: string
  defaultAgent: string
  defaultAgentDescription: string
  /** The default agent's own row: the switch is on and only another agent can take it over. */
  isDefaultAgentDescription: string
}

const general = {
  en: {
    identity: 'Identity',
    nameDescription: 'Shown in the agent list and chat headers.',
    profile: 'Files',
    folder: 'Agent folder',
    folderDescription: 'Where this agent’s config, SOUL.md and memory live.',
    manage: 'Manage',
    duplicateDescription: 'Start a new agent from a copy of this one.',
    deleteTitle: 'Delete agent',
    deleteDescription: 'Permanently removes this agent and its settings.',
    color: 'Color',
    colorDescription: 'Tints this agent in the list.',
    colorSwatch: 'Color',
    envKeys: 'Environment keys',
    envKeysDescription: 'Variables and API keys in this agent’s .env file.',
    editKeys: 'Edit keys',
    defaultAgent: 'Default agent',
    defaultAgentDescription: 'Used for new chats when you don’t pick an agent.',
    isDefaultAgentDescription:
      'Used for new chats when you don’t pick an agent. To change it, make another agent the default.'
  },
  fr: {
    identity: 'Identité',
    nameDescription: 'Affiché dans la liste des agents et en tête des discussions.',
    profile: 'Fichiers',
    folder: 'Dossier de l’agent',
    folderDescription: 'Emplacement de la configuration, de SOUL.md et de la mémoire de cet agent.',
    manage: 'Gérer',
    duplicateDescription: 'Créer un nouvel agent à partir d’une copie de celui-ci.',
    deleteTitle: 'Supprimer l’agent',
    deleteDescription: 'Supprime définitivement cet agent et ses réglages.',
    color: 'Couleur',
    colorDescription: 'Teinte cet agent dans la liste.',
    colorSwatch: 'Couleur',
    envKeys: 'Variables d’environnement',
    envKeysDescription: 'Variables et clés API du fichier .env de cet agent.',
    editKeys: 'Modifier les clés',
    defaultAgent: 'Agent par défaut',
    defaultAgentDescription: 'Utilisé pour les nouvelles discussions quand vous ne choisissez pas d’agent.',
    isDefaultAgentDescription:
      'Utilisé pour les nouvelles discussions quand vous ne choisissez pas d’agent. Pour le changer, définissez un autre agent par défaut.'
  },
  de: {
    identity: 'Identität',
    nameDescription: 'Wird in der Agentenliste und in Chat-Kopfzeilen angezeigt.',
    profile: 'Dateien',
    folder: 'Agentenordner',
    folderDescription: 'Hier liegen Konfiguration, SOUL.md und Gedächtnis dieses Agenten.',
    manage: 'Verwalten',
    duplicateDescription: 'Einen neuen Agenten als Kopie dieses Agenten anlegen.',
    deleteTitle: 'Agent löschen',
    deleteDescription: 'Entfernt diesen Agenten und seine Einstellungen dauerhaft.',
    color: 'Farbe',
    colorDescription: 'Färbt diesen Agenten in der Liste.',
    colorSwatch: 'Farbe',
    envKeys: 'Umgebungsvariablen',
    envKeysDescription: 'Variablen und API-Schlüssel in der .env-Datei dieses Agenten.',
    editKeys: 'Schlüssel bearbeiten',
    defaultAgent: 'Standardagent',
    defaultAgentDescription: 'Wird für neue Chats verwendet, wenn du keinen Agenten wählst.',
    isDefaultAgentDescription:
      'Wird für neue Chats verwendet, wenn du keinen Agenten wählst. Um das zu ändern, mache einen anderen Agenten zum Standard.'
  },
  es: {
    identity: 'Identidad',
    nameDescription: 'Se muestra en la lista de agentes y en los encabezados de chat.',
    profile: 'Archivos',
    folder: 'Carpeta del agente',
    folderDescription: 'Donde viven la configuración, SOUL.md y la memoria de este agente.',
    manage: 'Gestionar',
    duplicateDescription: 'Crea un agente nuevo a partir de una copia de este.',
    deleteTitle: 'Eliminar agente',
    deleteDescription: 'Elimina de forma permanente este agente y su configuración.',
    color: 'Color',
    colorDescription: 'Tiñe este agente en la lista.',
    colorSwatch: 'Color',
    envKeys: 'Variables de entorno',
    envKeysDescription: 'Variables y claves API del archivo .env de este agente.',
    editKeys: 'Editar claves',
    defaultAgent: 'Agente predeterminado',
    defaultAgentDescription: 'Se usa en los chats nuevos cuando no eliges un agente.',
    isDefaultAgentDescription:
      'Se usa en los chats nuevos cuando no eliges un agente. Para cambiarlo, haz que otro agente sea el predeterminado.'
  },
  ja: {
    identity: 'ID',
    nameDescription: 'エージェントとチャットのヘッダーにされます',
    profile: 'ファイル',
    folder: 'エージェントフォルダー',
    folderDescription: 'このエージェントのSOUL.mdメモリーのです',
    manage: '',
    duplicateDescription: 'このエージェントのコピーからしいエージェントをします',
    deleteTitle: 'エージェントを',
    deleteDescription: 'このエージェントとをにします',
    color: '',
    colorDescription: 'でこのエージェントにけるです',
    colorSwatch: '',
    envKeys: '',
    envKeysDescription: 'このエージェントの .env ファイルにあると API キーです',
    editKeys: 'キーを',
    defaultAgent: 'のエージェント',
    defaultAgentDescription: 'エージェントをばずにめたしいチャットでいます',
    isDefaultAgentDescription:
      'エージェントをばずにめたしいチャットでいますするにはのエージェントをデフォルトにしてください'
  },
  zh: {
    identity: '',
    nameDescription: '',
    profile: '',
    folder: '',
    folderDescription: 'SOUL.md ',
    manage: '',
    duplicateDescription: '',
    deleteTitle: '',
    deleteDescription: '',
    color: '',
    colorDescription: '',
    colorSwatch: '',
    envKeys: '',
    envKeysDescription: ' .env  API ',
    editKeys: '',
    defaultAgent: '',
    defaultAgentDescription: '',
    isDefaultAgentDescription: ''
  },
  'zh-hant': {
    identity: '',
    nameDescription: '',
    profile: '',
    folder: '',
    folderDescription: 'SOUL.md ',
    manage: '',
    duplicateDescription: '',
    deleteTitle: '',
    deleteDescription: '',
    color: '',
    colorDescription: '',
    colorSwatch: '',
    envKeys: '',
    envKeysDescription: ' .env  API ',
    editKeys: '',
    defaultAgent: '',
    defaultAgentDescription: '',
    isDefaultAgentDescription: ''
  },
  ru: {
    identity: 'Идентификация',
    nameDescription: 'Отображается в списке агентов и в заголовках чатов.',
    profile: 'Файлы',
    folder: 'Папка агента',
    folderDescription: 'Здесь хранятся настройки, SOUL.md и память этого агента.',
    manage: 'Управление',
    duplicateDescription: 'Создать нового агента на основе копии этого.',
    deleteTitle: 'Удалить агента',
    deleteDescription: 'Безвозвратно удаляет этого агента и его настройки.',
    color: 'Цвет',
    colorDescription: 'Цвет этого агента в списке.',
    colorSwatch: 'Цвет',
    envKeys: 'Переменные окружения',
    envKeysDescription: 'Переменные и API-ключи в файле .env этого агента.',
    editKeys: 'Изменить ключи',
    defaultAgent: 'Агент по умолчанию',
    defaultAgentDescription: 'Используется в новых чатах, если агент не выбран.',
    isDefaultAgentDescription:
      'Используется в новых чатах, если агент не выбран. Чтобы изменить, сделайте основным другого агента.'
  },
  ar: {
    identity: 'الهوية',
    nameDescription: 'يظهر في قائمة الوكلاء وفي عناوين المحادثات.',
    profile: 'الملفات',
    folder: 'مجلد الوكيل',
    folderDescription: 'مكان إعدادات هذا الوكيل وملف SOUL.md وذاكرته.',
    manage: 'الإدارة',
    duplicateDescription: 'أنشئ وكيلًا جديدًا من نسخة من هذا الوكيل.',
    deleteTitle: 'حذف الوكيل',
    deleteDescription: 'يزيل هذا الوكيل وإعداداته نهائيًا.',
    color: 'اللون',
    colorDescription: 'يلوّن هذا الوكيل في القائمة.',
    colorSwatch: 'اللون',
    envKeys: 'متغيرات البيئة',
    envKeysDescription: 'المتغيرات ومفاتيح API في ملف ‎.env لهذا الوكيل.',
    editKeys: 'تعديل المفاتيح',
    defaultAgent: 'الوكيل الافتراضي',
    defaultAgentDescription: 'يُستخدم في المحادثات الجديدة عندما لا تختار وكيلًا.',
    isDefaultAgentDescription: 'يُستخدم في المحادثات الجديدة عندما لا تختار وكيلًا. لتغييره، اجعل وكيلًا آخر هو الافتراضي.'
  }
} satisfies Record<BundledLocale, GeneralCopy>

const editorCopy = (locale: BundledLocale) => ({
  ...copy[locale],
  duplicate: duplicate[locale],
  generalPage: general[locale]
})

export const agentSettingsEditorCopy = redesignCopy(
  'agentSettingsEditor',
  Object.fromEntries(BUNDLED_LOCALES.map(locale => [locale, editorCopy(locale)])) as Record<
    BundledLocale,
    ReturnType<typeof editorCopy>
  >
)

export function useAgentSettingsEditorCopy() {
  const { locale } = useI18n()

  return agentSettingsEditorCopy(locale)
}
