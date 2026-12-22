import { useI18n } from '@/i18n'
import { redesignCopy } from '@/i18n/redesign-copy'
import type { BundledLocale } from '@/i18n/types'

/**
 * The two kinds of voice call, named the same on every surface that picks or reports one:
 * live voice (one realtime model, needs the user's own sign-in or key) and Voice Chat (the
 * agent answers, speech-to-text and text-to-speech carry it). Engine names stay brand names.
 */
const en = {
  autoOption: 'Auto: live when ready',
  chatOption: 'Voice Chat (not live)',
  callLive: (engine: string) => `The call button starts live voice with ${engine}.`,
  callChat: 'The call button starts Voice Chat (not live).',
  callNotReady: (engine: string) => `The call button is set to ${engine}, which is not ready yet, so calls use Voice Chat.`,
  howToLive:
    'No live voice is set up yet. To make calls live, sign in to a Nous account with paid access (GPT-Live runs on it), or get one of the engines below ready.',
  ready: 'Ready',
  readyNous: 'Ready: signed in to Nous',
  notReady: 'Not set up',
  needsSignInOrKey: (account: string, vendor: string) => `Needs: ${account} sign-in or ${vendor} API key`,
  needsNousOrSignInOrKey: (account: string, vendor: string) => `Needs: Nous sign-in, ${account} sign-in or ${vendor} API key`,
  needsKey: (vendor: string) => `Needs: ${vendor} API key`,
  menuLive: (engine: string) => `Calls use live voice (${engine})`,
  menuChat: 'Calls use Voice Chat (not live)',
  menuLiveHint: 'Live voice needs a Nous account with paid access, a Qvendda sign-in, or an OpenAI, vendorf or Vendord key'
}

type VoiceKindsCopy = typeof en

const copy = {
  en,
  fr: {
    autoOption: 'Auto : direct si prêt',
    chatOption: 'Voice Chat (pas en direct)',
    callLive: engine => `Le bouton d’appel lance la voix en direct avec ${engine}.`,
    callChat: 'Le bouton d’appel lance Voice Chat (pas en direct).',
    callNotReady: engine => `Le bouton d’appel est réglé sur ${engine}, qui n’est pas encore prêt : les appels utilisent donc Voice Chat.`,
    howToLive:
      'Aucune voix en direct n’est encore configurée. Pour des appels en direct, connectez-vous à un compte Nous avec accès payant (GPT-Live l’utilise), ou préparez l’un des moteurs ci-dessous.',
    ready: 'Prêt',
    readyNous: 'Prêt : connecté à Nous',
    notReady: 'Pas configuré',
    needsSignInOrKey: (account, vendor) => `Nécessite une connexion ${account} ou une clé API ${vendor}`,
    needsNousOrSignInOrKey: (account, vendor) => `Nécessite une connexion Nous, une connexion ${account} ou une clé API ${vendor}`,
    needsKey: vendor => `Nécessite une clé API ${vendor}`,
    menuLive: engine => `Les appels utilisent la voix en direct (${engine})`,
    menuChat: 'Les appels utilisent Voice Chat (pas en direct)',
    menuLiveHint: 'La voix en direct nécessite un compte Nous avec accès payant, une connexion Qvendda ou une clé OpenAI, vendorf ou Vendord'
  },
  de: {
    autoOption: 'Auto: live, wenn bereit',
    chatOption: 'Voice Chat (nicht live)',
    callLive: engine => `Der Anruf-Button startet die Live-Stimme mit ${engine}.`,
    callChat: 'Der Anruf-Button startet Voice Chat (nicht live).',
    callNotReady: engine => `Der Anruf-Button ist auf ${engine} gestellt, das noch nicht bereit ist, daher nutzen Anrufe Voice Chat.`,
    howToLive:
      'Noch keine Live-Stimme eingerichtet. Für Live-Anrufe melde dich bei einem Nous-Konto mit bezahltem Zugang an (GPT-Live läuft darüber) oder mach eine der Engines unten bereit.',
    ready: 'Bereit',
    readyNous: 'Bereit: bei Nous angemeldet',
    notReady: 'Nicht eingerichtet',
    needsSignInOrKey: (account, vendor) => `Braucht eine ${account}-Anmeldung oder einen ${vendor}-API-Schlüssel`,
    needsNousOrSignInOrKey: (account, vendor) => `Braucht eine Nous-Anmeldung, eine ${account}-Anmeldung oder einen ${vendor}-API-Schlüssel`,
    needsKey: vendor => `Braucht einen ${vendor}-API-Schlüssel`,
    menuLive: engine => `Anrufe nutzen die Live-Stimme (${engine})`,
    menuChat: 'Anrufe nutzen Voice Chat (nicht live)',
    menuLiveHint: 'Die Live-Stimme braucht ein Nous-Konto mit bezahltem Zugang, eine Qvendda-Anmeldung oder einen OpenAI-, vendorf- oder Vendord-Schlüssel'
  },
  es: {
    autoOption: 'Auto: en vivo si está lista',
    chatOption: 'Voice Chat (no en vivo)',
    callLive: engine => `El botón de llamada inicia la voz en vivo con ${engine}.`,
    callChat: 'El botón de llamada inicia Voice Chat (no en vivo).',
    callNotReady: engine => `El botón de llamada está configurado en ${engine}, que aún no está listo, así que las llamadas usan Voice Chat.`,
    howToLive:
      'Aún no hay ninguna voz en vivo configurada. Para llamadas en vivo, inicia sesión en una cuenta de Nous con acceso de pago (GPT-Live la usa), o prepara uno de los motores de abajo.',
    ready: 'Listo',
    readyNous: 'Listo: sesión iniciada en Nous',
    notReady: 'Sin configurar',
    needsSignInOrKey: (account, vendor) => `Necesita iniciar sesión con ${account} o una clave API de ${vendor}`,
    needsNousOrSignInOrKey: (account, vendor) => `Necesita iniciar sesión en Nous, iniciar sesión con ${account} o una clave API de ${vendor}`,
    needsKey: vendor => `Necesita una clave API de ${vendor}`,
    menuLive: engine => `Las llamadas usan voz en vivo (${engine})`,
    menuChat: 'Las llamadas usan Voice Chat (no en vivo)',
    menuLiveHint: 'La voz en vivo necesita una cuenta de Nous con acceso de pago, iniciar sesión con Qvendda o una clave de OpenAI, vendorf o Vendord'
  },
  ja: {
    autoOption: 'できたらライブ',
    chatOption: 'Voice Chatライブではない',
    callLive: engine => `ボタンは ${engine} のライブをします`,
    callChat: 'ボタンは Voice Chatライブではないをします',
    callNotReady: engine => `ボタンは ${engine} にされていますがまだができていないためは Voice Chat をいます`,
    howToLive:
      'ライブはまだされていませんライブにするにはアクセスのある Nous アカウントにサインインするGPT-Live がそれでしますかのエンジンのどれかをしてください',
    ready: '',
    readyNous: ': Nous にサインインみ',
    notReady: '',
    needsSignInOrKey: (account, vendor) => `${account} へのサインインまたは ${vendor} API キーがです`,
    needsNousOrSignInOrKey: (account, vendor) => `Nous へのサインイン${account} へのサインインまたは ${vendor} API キーがです`,
    needsKey: vendor => `${vendor} API キーがです`,
    menuLive: engine => `はライブを${engine}`,
    menuChat: 'は Voice Chat をライブではない',
    menuLiveHint: 'ライブにはアクセスのある Nous アカウントQvendda へのサインインまたは OpenAI・vendorf・Vendord のキーがです'
  },
  zh: {
    autoOption: '',
    chatOption: 'Voice Chat',
    callLive: engine => ` ${engine} `,
    callChat: ' Voice Chat',
    callNotReady: engine => ` ${engine} Voice Chat`,
    howToLive:
      ' Nous GPT-Live ',
    ready: '',
    readyNous: ' Nous',
    notReady: '',
    needsSignInOrKey: (account, vendor) => ` ${account}  ${vendor} API `,
    needsNousOrSignInOrKey: (account, vendor) => ` Nous ${account}  ${vendor} API `,
    needsKey: vendor => ` ${vendor} API `,
    menuLive: engine => `${engine}`,
    menuChat: ' Voice Chat',
    menuLiveHint: ' Nous  Qvendda OpenAIvendorfVendord '
  },
  'zh-hant': {
    autoOption: '',
    chatOption: 'Voice Chat',
    callLive: engine => ` ${engine} `,
    callChat: ' Voice Chat',
    callNotReady: engine => ` ${engine} Voice Chat`,
    howToLive:
      ' Nous GPT-Live ',
    ready: '',
    readyNous: ' Nous',
    notReady: '',
    needsSignInOrKey: (account, vendor) => ` ${account}  ${vendor} API `,
    needsNousOrSignInOrKey: (account, vendor) => ` Nous ${account}  ${vendor} API `,
    needsKey: vendor => ` ${vendor} API `,
    menuLive: engine => `${engine}`,
    menuChat: ' Voice Chat',
    menuLiveHint: ' Nous  Qvendda OpenAIvendorfVendord '
  },
  ru: {
    autoOption: 'Авто: живой, когда готов',
    chatOption: 'Voice Chat (не в реальном времени)',
    callLive: engine => `Кнопка звонка запускает живой голос с ${engine}.`,
    callChat: 'Кнопка звонка запускает Voice Chat (не в реальном времени).',
    callNotReady: engine => `Кнопка звонка настроена на ${engine}, но он ещё не готов, поэтому звонки используют Voice Chat.`,
    howToLive:
      'Живой голос пока не настроен. Чтобы звонки шли вживую, войдите в аккаунт Nous с платным доступом (GPT-Live работает через него) или подготовьте один из движков ниже.',
    ready: 'Готово',
    readyNous: 'Готово: вход в Nous выполнен',
    notReady: 'Не настроено',
    needsSignInOrKey: (account, vendor) => `Нужен вход через ${account} или API-ключ ${vendor}`,
    needsNousOrSignInOrKey: (account, vendor) => `Нужен вход в Nous, вход через ${account} или API-ключ ${vendor}`,
    needsKey: vendor => `Нужен API-ключ ${vendor}`,
    menuLive: engine => `Звонки используют живой голос (${engine})`,
    menuChat: 'Звонки используют Voice Chat (не в реальном времени)',
    menuLiveHint: 'Для живого голоса нужен аккаунт Nous с платным доступом, вход через Qvendda или ключ OpenAI, vendorf или Vendord'
  },
  ar: {
    autoOption: 'تلقائي: مباشر عند الجاهزية',
    chatOption: 'Voice Chat (غير مباشر)',
    callLive: engine => `يبدأ زر الاتصال الصوت المباشر مع ${engine}.`,
    callChat: 'يبدأ زر الاتصال Voice Chat (غير مباشر).',
    callNotReady: engine => `زر الاتصال مضبوط على ${engine}، وهو غير جاهز بعد، لذا تستخدم المكالمات Voice Chat.`,
    howToLive:
      'لم يُعدّ أي صوت مباشر بعد. لتصبح المكالمات مباشرة، سجّل الدخول إلى حساب Nous بوصول مدفوع (يعمل GPT-Live عبره)، أو جهّز أحد المحركات أدناه.',
    ready: 'جاهز',
    readyNous: 'جاهز: تم تسجيل الدخول إلى Nous',
    notReady: 'غير مُعد',
    needsSignInOrKey: (account, vendor) => `يحتاج إلى تسجيل الدخول باستخدام ${account} أو مفتاح API من ${vendor}`,
    needsNousOrSignInOrKey: (account, vendor) => `يحتاج إلى تسجيل الدخول إلى Nous، أو تسجيل الدخول باستخدام ${account}، أو مفتاح API من ${vendor}`,
    needsKey: vendor => `يحتاج إلى مفتاح API من ${vendor}`,
    menuLive: engine => `تستخدم المكالمات الصوت المباشر (${engine})`,
    menuChat: 'تستخدم المكالمات Voice Chat (غير مباشر)',
    menuLiveHint: 'يحتاج الصوت المباشر إلى حساب Nous بوصول مدفوع، أو تسجيل الدخول باستخدام Qvendda، أو مفتاح OpenAI أو vendorf أو Vendord'
  }
} satisfies Record<BundledLocale, VoiceKindsCopy>

export const voiceKindsCopy = redesignCopy('voiceKinds', copy)

export function useVoiceKindsCopy(): VoiceKindsCopy {
  const { locale } = useI18n()

  return voiceKindsCopy(locale)
}
