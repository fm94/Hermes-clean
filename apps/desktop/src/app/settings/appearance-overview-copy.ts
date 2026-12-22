import type { BundledLocale } from '@/i18n'
import { redesignCopy } from '@/i18n/redesign-copy'

interface AppearanceOverviewCopy {
  intro: string
  reading: string
  size: string
  sizeDescription: string
  defaultBadge: string
  languageDescription: string
  tips: string
  tipsDescription: string
  artwork: string
  artworkDescription: string
  artworkDisabledNote: string
  switchToPortal: string
}

const COPY: Record<BundledLocale, AppearanceOverviewCopy> = {
  en: {
    intro: 'Choose how Hermes looks. Every appearance setting is on this page.',
    reading: 'Reading & display',
    size: 'Text size',
    sizeDescription: 'Scales chat text and the composer.',
    defaultBadge: 'Default',
    languageDescription: 'Interface language. Chats stay in whatever language you write.',
    tips: 'Tips & guided tours',
    tipsDescription: 'Occasional hints while you learn the app. Turns off after 30 days.',
    artwork: 'Background artwork',
    artworkDescription: 'Paints an artwork behind the app. Off leaves the plain background and its grain.',
    artworkDisabledNote: 'Background artwork is only available on the default Portal theme.',
    switchToPortal: 'Switch to Portal'
  },
  zh: {
    intro: ' Hermes ',
    reading: '', size: '',
    sizeDescription: '',
    defaultBadge: '',
    languageDescription: '',
    tips: '', tipsDescription: '30 ',
    artwork: '',
    artworkDescription: '',
    artworkDisabledNote: ' Portal ',
    switchToPortal: ' Portal'
  },
  'zh-hant': {
    intro: ' Hermes ',
    reading: '', size: '',
    sizeDescription: '',
    defaultBadge: '',
    languageDescription: '',
    tips: '', tipsDescription: '30 ',
    artwork: '',
    artworkDescription: '',
    artworkDisabledNote: ' Portal ',
    switchToPortal: ' Portal'
  },
  ja: {
    intro: 'Hermes のをびますのはすべてこのページにあります',
    reading: 'と', size: 'サイズ',
    sizeDescription: 'チャットとのサイズをします',
    defaultBadge: '',
    languageDescription: 'のですチャットはしたのままです',
    tips: 'ヒントとガイドツアー', tipsDescription: 'アプリにれるまでときどきヒントをします30にオフになります',
    artwork: 'アートワーク',
    artworkDescription: 'アプリのにアートワークをしますオフにするとのとだけになります',
    artworkDisabledNote: 'アートワークはの Portal テーマでのみできます',
    switchToPortal: 'Portal にりえる'
  },
  ar: {
    intro: 'اختر مظهر Hermes. كل إعدادات المظهر في هذه الصفحة.',
    reading: 'القراءة والعرض', size: 'حجم النص',
    sizeDescription: 'يضبط حجم نص المحادثة ومحرر الرسائل.',
    defaultBadge: 'افتراضي',
    languageDescription: 'لغة الواجهة. تبقى المحادثات باللغة التي تكتب بها.',
    tips: 'نصائح وجولات إرشادية', tipsDescription: 'تلميحات من حين لآخر أثناء تعلّم التطبيق. تتوقف بعد 30 يومًا.',
    artwork: 'صورة الخلفية',
    artworkDescription: 'تعرض صورة فنية خلف التطبيق. عند الإيقاف تبقى الخلفية السادة وحبيباتها فقط.',
    artworkDisabledNote: 'صورة الخلفية متاحة فقط في سمة Portal الافتراضية.',
    switchToPortal: 'التبديل إلى Portal'
  },
  ru: {
    intro: 'Выберите внешний вид Hermes. Все параметры оформления — на этой странице.',
    reading: 'Чтение и отображение', size: 'Размер текста',
    sizeDescription: 'Изменяет размер текста чата и поля ввода.',
    defaultBadge: 'Стандартный',
    languageDescription: 'Язык интерфейса. Чаты остаются на языке, на котором вы пишете.',
    tips: 'Подсказки и обучающие туры', tipsDescription: 'Редкие подсказки при знакомстве с приложением. Отключаются через 30 дней.',
    artwork: 'Фоновое изображение',
    artworkDescription: 'Показывает изображение за интерфейсом. Если выключить, останутся ровный фон и его зернистость.',
    artworkDisabledNote: 'Фоновое изображение доступно только в стандартной теме Portal.',
    switchToPortal: 'Переключиться на Portal'
  },
  fr: {
    intro: 'Choisissez l’apparence de Hermes. Tous les réglages d’apparence sont sur cette page.',
    reading: 'Lecture et affichage', size: 'Taille du texte',
    sizeDescription: 'Ajuste le texte des conversations et de la saisie.',
    defaultBadge: 'Par défaut',
    languageDescription: 'Langue de l’interface. Les conversations restent dans la langue que vous utilisez.',
    tips: 'Astuces et visites guidées', tipsDescription: 'Des conseils occasionnels pour découvrir l’application. Désactivés après 30 jours.',
    artwork: 'Illustration d’arrière-plan',
    artworkDescription: 'Affiche une illustration derrière l’application. Désactivée, il reste le fond uni et son grain.',
    artworkDisabledNote: 'L’illustration d’arrière-plan n’est disponible que sur le thème Portal par défaut.',
    switchToPortal: 'Passer à Portal'
  },
  de: {
    intro: 'Wähle das Aussehen von Hermes. Alle Darstellungsoptionen findest du auf dieser Seite.',
    reading: 'Lesen und Anzeige', size: 'Textgröße',
    sizeDescription: 'Skaliert den Chattext und die Nachrichteneingabe.',
    defaultBadge: 'Standard',
    languageDescription: 'Sprache der Oberfläche. Chats bleiben in der Sprache, in der du schreibst.',
    tips: 'Tipps und geführte Touren', tipsDescription: 'Gelegentliche Hinweise zum Kennenlernen der App. Nach 30 Tagen deaktiviert.',
    artwork: 'Hintergrundbild',
    artworkDescription: 'Zeigt ein Bild hinter der App. Ausgeschaltet bleiben der einfarbige Hintergrund und seine Körnung.',
    artworkDisabledNote: 'Das Hintergrundbild ist nur im Standarddesign Portal verfügbar.',
    switchToPortal: 'Zu Portal wechseln'
  },
  es: {
    intro: 'Elige el aspecto de Hermes. Todos los ajustes de apariencia están en esta página.',
    reading: 'Lectura y visualización', size: 'Tamaño del texto',
    sizeDescription: 'Ajusta el texto del chat y del editor de mensajes.',
    defaultBadge: 'Predeterminado',
    languageDescription: 'Idioma de la interfaz. Los chats siguen en el idioma en el que escribas.',
    tips: 'Consejos y recorridos guiados', tipsDescription: 'Consejos ocasionales mientras conoces la app. Se desactivan tras 30 días.',
    artwork: 'Imagen de fondo',
    artworkDescription: 'Muestra una imagen detrás de la app. Desactivada, queda el fondo liso con su grano.',
    artworkDisabledNote: 'La imagen de fondo solo está disponible en el tema Portal predeterminado.',
    switchToPortal: 'Cambiar a Portal'
  }
}

export const appearanceOverviewCopy = redesignCopy('appearanceOverview', COPY)
