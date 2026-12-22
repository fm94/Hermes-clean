import type { BundledLocale } from '@/i18n'
import { redesignCopy } from '@/i18n/redesign-copy'

type Row = readonly [title: string, description: string]

/** Redesigned Appearance › Advanced (Figma 829:2712): three groups of rows, plus this device's extras. */
export interface AppearanceAdvancedCopy {
  groups: { text: string; chat: string; layout: string; device: string }
  interfaceScale: Row
  chatFont: Row
  textDirection: Row
  toolCalls: Row
  hideCodeDiffs: Row
  linkPreviews: Row
  reactions: Row
  vibeHearts: Row
  bubble: Row
  collapseThinking: Row
  density: Row
  readingWidth: Row
  timeline: Row
  pricing: Row
  welcome: Row
}

const COPY: Record<BundledLocale, AppearanceAdvancedCopy> = {
  en: {
    groups: { text: 'Text', chat: 'Chat', layout: 'Layout', device: 'This device' },
    interfaceScale: ['Interface scale', 'Sizes menus and controls. Ctrl/Cmd + and − work too.'],
    chatFont: ['Chat font', 'Swap in a readability face such as OpenDyslexic.'],
    textDirection: ['Text direction', 'Auto follows each paragraph’s first letter. Code stays left-to-right.'],
    toolCalls: ['Tool calls', 'Simple hides raw payloads; Technical shows full input and output.'],
    hideCodeDiffs: ['Hide code diffs', 'Show file edits as a one-line summary of lines added and removed.'],
    linkPreviews: ['Link previews', 'Rich embeds from sites like YouTube and X.'],
    reactions: ['Message reactions', 'Emoji tapbacks on messages, both ways.'],
    vibeHearts: ['Vibe hearts', 'Floating hearts when you say thanks.'],
    bubble: ['Message bubble transparency', 'Solid at 0%; outline only at 100%.'],
    collapseThinking: ['Collapse thinking', 'Keep Hermes’s reasoning tucked away until you open it.'],
    density: ['Spacing', 'How much room rows take in lists and the sidebar.'],
    readingWidth: ['Reading width', 'How wide chat messages and the composer stretch on large monitors.'],
    timeline: ['Thread timeline', 'Navigation bars along the right edge of a conversation.'],
    pricing: ['Model pricing', 'Show per-million-token prices in the model picker.'],
    welcome: ['Welcome screen', 'Wordmark and prompt on an empty chat.']
  },
  fr: {
    groups: { text: 'Texte', chat: 'Discussion', layout: 'Disposition', device: 'Cet appareil' },
    interfaceScale: [
      'Échelle de l’interface',
      'Ajuste les menus et les commandes. Ctrl/Cmd + et − fonctionnent aussi.'
    ],
    chatFont: ['Police des discussions', 'Choisissez une police lisible comme OpenDyslexic.'],
    textDirection: [
      'Sens du texte',
      'Auto suit la première lettre de chaque paragraphe. Le code reste de gauche à droite.'
    ],
    toolCalls: [
      'Appels d’outils',
      'Simple masque les données brutes ; Technique montre l’entrée et la sortie complètes.'
    ],
    hideCodeDiffs: [
      'Masquer les diffs de code',
      'Affiche les modifications de fichiers en une ligne de lignes ajoutées et supprimées.'
    ],
    linkPreviews: ['Aperçus de liens', 'Intégrations enrichies de sites comme YouTube et X.'],
    reactions: ['Réactions aux messages', 'Réactions emoji sur les messages, dans les deux sens.'],
    vibeHearts: ['Cœurs flottants', 'Des cœurs s’envolent quand vous dites merci.'],
    bubble: ['Transparence des bulles', 'Pleine à 0 % ; contour seul à 100 %.'],
    collapseThinking: ['Replier la réflexion', 'Garde le raisonnement de Hermes replié jusqu’à ce que vous l’ouvriez.'],
    density: ['Espacement', 'La place que prennent les lignes dans les listes et la barre latérale.'],
    readingWidth: ['Largeur de lecture', 'Largeur maximale des messages et de la zone de saisie sur grand écran.'],
    timeline: ['Chronologie du fil', 'Barres de navigation le long du bord droit d’une conversation.'],
    pricing: ['Tarifs des modèles', 'Affiche les prix par million de jetons dans le sélecteur de modèle.'],
    welcome: ['Écran d’accueil', 'Logo et invite sur une discussion vide.']
  },
  de: {
    groups: { text: 'Text', chat: 'Chat', layout: 'Layout', device: 'Dieses Gerät' },
    interfaceScale: [
      'Oberflächenskalierung',
      'Skaliert Menüs und Bedienelemente. Strg/Cmd + und − funktionieren auch.'
    ],
    chatFont: ['Chatschrift', 'Eine gut lesbare Schrift wie OpenDyslexic verwenden.'],
    textDirection: ['Textrichtung', 'Auto folgt dem ersten Buchstaben jedes Absatzes. Code bleibt links nach rechts.'],
    toolCalls: ['Tool-Aufrufe', 'Einfach blendet Rohdaten aus; Technisch zeigt Ein- und Ausgabe vollständig.'],
    hideCodeDiffs: [
      'Code-Diffs ausblenden',
      'Dateiänderungen als einzeilige Zusammenfassung hinzugefügter und entfernter Zeilen.'
    ],
    linkPreviews: ['Linkvorschauen', 'Eingebettete Inhalte von Seiten wie YouTube und X.'],
    reactions: ['Nachrichtenreaktionen', 'Emoji-Reaktionen auf Nachrichten, in beide Richtungen.'],
    vibeHearts: ['Vibe-Herzen', 'Schwebende Herzen, wenn du Danke sagst.'],
    bubble: ['Transparenz der Nachrichtenblasen', 'Deckend bei 0 %; nur Umriss bei 100 %.'],
    collapseThinking: ['Denken einklappen', 'Hält Hermes’ Überlegungen eingeklappt, bis du sie öffnest.'],
    density: ['Abstände', 'Wie viel Platz Zeilen in Listen und in der Seitenleiste einnehmen.'],
    readingWidth: ['Lesebreite', 'Wie breit Nachrichten und Eingabefeld auf großen Monitoren werden.'],
    timeline: ['Verlaufsleiste', 'Navigationsbalken am rechten Rand einer Unterhaltung.'],
    pricing: ['Modellpreise', 'Preise pro Million Token in der Modellauswahl anzeigen.'],
    welcome: ['Begrüßungsbildschirm', 'Wortmarke und Eingabe in einem leeren Chat.']
  },
  es: {
    groups: { text: 'Texto', chat: 'Chat', layout: 'Diseño', device: 'Este dispositivo' },
    interfaceScale: ['Escala de la interfaz', 'Ajusta menús y controles. Ctrl/Cmd + y − también funcionan.'],
    chatFont: ['Fuente del chat', 'Usa una fuente legible como OpenDyslexic.'],
    textDirection: [
      'Dirección del texto',
      'Auto sigue la primera letra de cada párrafo. El código va de izquierda a derecha.'
    ],
    toolCalls: [
      'Llamadas a herramientas',
      'Simple oculta los datos sin procesar; Técnico muestra entrada y salida completas.'
    ],
    hideCodeDiffs: [
      'Ocultar diffs de código',
      'Muestra los cambios de archivos como un resumen de líneas añadidas y eliminadas.'
    ],
    linkPreviews: ['Vistas previas de enlaces', 'Contenido incrustado de sitios como YouTube y X.'],
    reactions: ['Reacciones a mensajes', 'Reacciones con emoji en los mensajes, en ambos sentidos.'],
    vibeHearts: ['Corazones flotantes', 'Corazones que flotan cuando das las gracias.'],
    bubble: ['Transparencia de las burbujas', 'Opaca al 0 %; solo contorno al 100 %.'],
    collapseThinking: ['Contraer razonamiento', 'Mantiene el razonamiento de Hermes plegado hasta que lo abras.'],
    density: ['Espaciado', 'Cuánto espacio ocupan las filas en las listas y la barra lateral.'],
    readingWidth: ['Ancho de lectura', 'Qué tanto se expanden los mensajes y el editor en monitores grandes.'],
    timeline: ['Línea de tiempo del hilo', 'Barras de navegación en el borde derecho de una conversación.'],
    pricing: ['Precios de modelos', 'Muestra precios por millón de tokens en el selector de modelo.'],
    welcome: ['Pantalla de bienvenida', 'Logotipo e indicación en un chat vacío.']
  },
  ja: {
    groups: { text: 'テキスト', chat: 'チャット', layout: 'レイアウト', device: 'このデバイス' },
    interfaceScale: ['の', 'メニューとのサイズですCtrl/Cmd と + / − でもできます'],
    chatFont: ['チャットのフォント', 'OpenDyslexic などみやすいフォントにりえます'],
    textDirection: ['の', 'ではののにいますコードはにからです'],
    toolCalls: ['ツールびし', 'シンプルはデータをしテクニカルはをすべてします'],
    hideCodeDiffs: ['コードのをす', 'ファイルを・の1のでします'],
    linkPreviews: ['リンクのプレビュー', 'YouTube や X などのサイトのめみです'],
    reactions: ['メッセージのリアクション', 'メッセージへのリアクション'],
    vibeHearts: ['ハートの', 'おをうとハートがかびます'],
    bubble: ['メッセージのきしの', '0% で100% でのみ'],
    collapseThinking: ['をりたたむ', 'エージェントのをくまでりたたんでおきます'],
    density: ['', 'リストとサイドバーののさです'],
    readingWidth: ['', 'いでチャットとをどこまでげるか'],
    timeline: ['スレッドのタイムライン', 'のにされるナビゲーションバーです'],
    pricing: ['モデルの', 'モデルに100トークンあたりのをします'],
    welcome: ['ようこそ', 'のチャットにするロゴとのです']
  },
  zh: {
    groups: { text: '', chat: '', layout: '', device: '' },
    interfaceScale: ['', ' Ctrl/Cmd  +  −'],
    chatFont: ['', ' OpenDyslexic '],
    textDirection: ['', ''],
    toolCalls: ['', ''],
    hideCodeDiffs: ['', ''],
    linkPreviews: ['', ' YouTubeX '],
    reactions: ['', ''],
    vibeHearts: ['', ''],
    bubble: ['', '0% 100% '],
    collapseThinking: ['', 'Hermes '],
    density: ['', ''],
    readingWidth: ['', ''],
    timeline: ['', ''],
    pricing: ['', ' token '],
    welcome: ['', '']
  },
  'zh-hant': {
    groups: { text: '', chat: '', layout: '', device: '' },
    interfaceScale: ['', ' Ctrl/Cmd  +  −'],
    chatFont: ['', ' OpenDyslexic '],
    textDirection: ['', ''],
    toolCalls: ['', ''],
    hideCodeDiffs: ['', ''],
    linkPreviews: ['', ' YouTubeX '],
    reactions: ['', ''],
    vibeHearts: ['', ''],
    bubble: ['', '0% 100% '],
    collapseThinking: ['', 'Hermes '],
    density: ['', ''],
    readingWidth: ['', ''],
    timeline: ['', ''],
    pricing: ['', ' token '],
    welcome: ['', '']
  },
  ru: {
    groups: { text: 'Текст', chat: 'Чат', layout: 'Расположение', device: 'Это устройство' },
    interfaceScale: ['Масштаб интерфейса', 'Размер меню и элементов управления. Ctrl/Cmd + и − тоже работают.'],
    chatFont: ['Шрифт чата', 'Удобочитаемый шрифт, например OpenDyslexic.'],
    textDirection: ['Направление текста', 'Авто следует первой букве абзаца. Код всегда слева направо.'],
    toolCalls: ['Вызовы инструментов', 'Простой скрывает сырые данные; технический показывает ввод и вывод полностью.'],
    hideCodeDiffs: ['Скрывать диффы кода', 'Правки файлов — одной строкой с числом добавленных и удалённых строк.'],
    linkPreviews: ['Превью ссылок', 'Встраивания с сайтов вроде YouTube и X.'],
    reactions: ['Реакции на сообщения', 'Эмодзи-реакции на сообщения в обе стороны.'],
    vibeHearts: ['Сердечки', 'Летящие сердечки, когда вы благодарите.'],
    bubble: ['Прозрачность пузырей сообщений', 'Сплошной при 0 %; только контур при 100 %.'],
    collapseThinking: ['Сворачивать размышления', 'Рассуждения Hermes свёрнуты, пока вы их не откроете.'],
    density: ['Интервалы', 'Сколько места занимают строки в списках и боковой панели.'],
    readingWidth: ['Ширина чтения', 'Насколько широко раскрываются сообщения и поле ввода на больших экранах.'],
    timeline: ['Шкала беседы', 'Панели навигации у правого края беседы.'],
    pricing: ['Цены моделей', 'Показывать цены за миллион токенов в выборе модели.'],
    welcome: ['Экран приветствия', 'Логотип и подсказка в пустом чате.']
  },
  ar: {
    groups: { text: 'النص', chat: 'المحادثة', layout: 'التخطيط', device: 'هذا الجهاز' },
    interfaceScale: ['حجم الواجهة', 'يضبط حجم القوائم وعناصر التحكم. يعمل أيضًا Ctrl/Cmd مع + و −.'],
    chatFont: ['خط المحادثة', 'استخدم خطًا سهل القراءة مثل OpenDyslexic.'],
    textDirection: ['اتجاه النص', 'تلقائي يتبع أول حرف في كل فقرة. تبقى الشيفرة من اليسار إلى اليمين.'],
    toolCalls: ['استدعاءات الأدوات', 'البسيط يخفي البيانات الخام؛ التقني يعرض المدخلات والمخرجات كاملة.'],
    hideCodeDiffs: ['إخفاء فروق الشيفرة', 'يعرض تعديلات الملفات كملخص من سطر واحد للأسطر المضافة والمحذوفة.'],
    linkPreviews: ['معاينات الروابط', 'تضمينات غنية من مواقع مثل YouTube وX.'],
    reactions: ['تفاعلات الرسائل', 'تفاعلات بالرموز التعبيرية على الرسائل في الاتجاهين.'],
    vibeHearts: ['قلوب عائمة', 'قلوب تطفو عندما تقول شكرًا.'],
    bubble: ['شفافية فقاعات الرسائل', 'مصمتة عند 0٪؛ إطار فقط عند 100٪.'],
    collapseThinking: ['طي التفكير', 'يبقي تفكير Hermes مطويًا حتى تفتحه.'],
    density: ['التباعد', 'المساحة التي تأخذها الصفوف في القوائم والشريط الجانبي.'],
    readingWidth: ['عرض القراءة', 'مدى اتساع رسائل المحادثة ومربع الإدخال على الشاشات الكبيرة.'],
    timeline: ['الخط الزمني للمحادثة', 'أشرطة التنقل على الحافة اليمنى للمحادثة.'],
    pricing: ['أسعار النماذج', 'يعرض الأسعار لكل مليون رمز في منتقي النموذج.'],
    welcome: ['شاشة الترحيب', 'الشعار والتلميح في محادثة فارغة.']
  }
}

export const appearanceAdvancedCopy = redesignCopy('appearanceAdvanced', COPY)

const READING_WIDTH_LABELS: Record<BundledLocale, { comfortable: string; wide: string; full: string }> = {
  en: { comfortable: 'Comfortable', wide: 'Wide', full: 'Full' },
  fr: { comfortable: 'Confortable', wide: 'Large', full: 'Plein' },
  de: { comfortable: 'Komfortabel', wide: 'Breit', full: 'Voll' },
  es: { comfortable: 'Cómodo', wide: 'Ancho', full: 'Completo' },
  ja: { comfortable: '', wide: 'ワイド', full: '' },
  zh: { comfortable: '', wide: '', full: '' },
  'zh-hant': { comfortable: '', wide: '', full: '' },
  ru: { comfortable: 'Обычная', wide: 'Широкая', full: 'Во всю ширину' },
  ar: { comfortable: 'مريح', wide: 'واسع', full: 'كامل' }
}

export const readingWidthLabels = redesignCopy('readingWidthLabels', READING_WIDTH_LABELS)
