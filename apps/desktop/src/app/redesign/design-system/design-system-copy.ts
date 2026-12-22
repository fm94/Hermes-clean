import { useI18n } from '@/i18n'
import { redesignCopy } from '@/i18n/redesign-copy'
import type { BundledLocale } from '@/i18n/types'

import type { GalleryGroup } from './registry/types'

/** The design system page's chrome. What it documents (token names, values, the source comments, the
 *  primitives' one-line uses, DESIGN.md's table) is the code's own text and stays as written. */
export interface DesignSystemCopy {
  title: string
  description: string
  /** The page panel's title. */
  contents: string
  preview: string
  previewNote: string
  mode: string
  light: string
  dark: string
  accent: string
  tokens: string
  tokensIntro: string
  tokenCount: (count: number) => string
  /** Token families, by token file (`raw` for raw.css). A file without a name shows its file name. */
  families: Record<string, string>
  copyName: (name: string) => string
  components: string
  componentsIntro: string
  contentSystem: string
  contentSystemIntro: string
  groups: Record<GalleryGroup, string>
  notShown: string
  notShownIntro: string
  stillToUnify: string
  stillToUnifyIntro: string
}

const en: DesignSystemCopy = {
  title: 'Design system',
  description:
    'The tokens and primitives the redesign is built from, drawn from the code that ships them. Figma sets the direction; this page, the tokens and DESIGN.md are the reference.',
  contents: 'Contents',
  preview: 'Preview',
  previewNote: 'These change your appearance setting.',
  mode: 'Mode',
  light: 'Light',
  dark: 'Dark',
  accent: 'Accent',
  tokens: 'Tokens',
  tokensIntro:
    'Every token in src/app/redesign/tokens, read from the CSS. Values are resolved in the current theme; select a name to copy it.',
  tokenCount: count => `${count} ${count === 1 ? 'token' : 'tokens'}`,
  families: {
    raw: 'Primitives',
    color: 'Colour',
    type: 'Type',
    space: 'Space and layout',
    shape: 'Shape',
    motion: 'Motion',
    layers: 'Layers',
    bridge: 'Bridge',
    sidebar: 'Chat sidebar',
    tailwind: 'Utilities'
  },
  copyName: name => `Copy ${name}`,
  components: 'Components',
  componentsIntro:
    'The primitives in src/components/ui and the page frame, rendered live in their variants and states.',
  groups: {
    actions: 'Actions',
    inputs: 'Inputs',
    overlays: 'Overlays',
    feedback: 'Feedback',
    layout: 'Layout',
    text: 'Text',
    icons: 'Icons'
  },
  notShown: 'Not shown',
  notShownIntro: 'Files in src/components/ui this page does not render, and why.',
  contentSystem: 'Content system',
  contentSystemIntro:
    'How a section, its rows, a notice and a usage row share one text edge, one family and two sizes.',
  stillToUnify: 'Still to unify',
  stillToUnifyIntro: 'Where the implementation still differs from the language, from DESIGN.md, which owns the list.'
}

const fr: DesignSystemCopy = {
  title: 'Système de design',
  description:
    'Les jetons et primitives qui composent la refonte, tirés du code qui les livre. Figma donne la direction ; cette page, les jetons et DESIGN.md font référence.',
  contents: 'Sommaire',
  preview: 'Aperçu',
  previewNote: 'Ces choix modifient votre réglage d’apparence.',
  mode: 'Mode',
  light: 'Clair',
  dark: 'Sombre',
  accent: 'Accent',
  tokens: 'Jetons',
  tokensIntro:
    'Tous les jetons de src/app/redesign/tokens, lus dans le CSS. Les valeurs sont résolues dans le thème actuel ; sélectionnez un nom pour le copier.',
  tokenCount: count => `${count} ${count === 1 ? 'jeton' : 'jetons'}`,
  families: {
    raw: 'Primitives',
    color: 'Couleur',
    type: 'Typographie',
    space: 'Espace et mise en page',
    shape: 'Forme',
    motion: 'Mouvement',
    layers: 'Calques',
    bridge: 'Pont',
    sidebar: 'Barre latérale du chat',
    tailwind: 'Utilitaires'
  },
  copyName: name => `Copier ${name}`,
  components: 'Composants',
  componentsIntro:
    'Les primitives de src/components/ui et le cadre de page, rendus en direct dans leurs variantes et leurs états.',
  groups: {
    actions: 'Actions',
    inputs: 'Saisie',
    overlays: 'Superpositions',
    feedback: 'Retour',
    layout: 'Mise en page',
    text: 'Texte',
    icons: 'Icônes'
  },
  notShown: 'Non affichés',
  notShownIntro: 'Les fichiers de src/components/ui que cette page n’affiche pas, et pourquoi.',
  contentSystem: 'Système de contenu',
  contentSystemIntro:
    'Comment une section, ses lignes, un avis et une ligne d’usage partagent un seul bord de texte, une seule famille et deux tailles.',
  stillToUnify: 'Reste à unifier',
  stillToUnifyIntro: 'Là où l’implémentation diffère encore du langage, d’après DESIGN.md, qui tient la liste.'
}

const de: DesignSystemCopy = {
  title: 'Designsystem',
  description:
    'Die Tokens und Grundbausteine des Redesigns, direkt aus dem Code, der sie ausliefert. Figma gibt die Richtung vor; diese Seite, die Tokens und DESIGN.md sind die Referenz.',
  contents: 'Inhalt',
  preview: 'Vorschau',
  previewNote: 'Diese Auswahl ändert deine Darstellungseinstellung.',
  mode: 'Modus',
  light: 'Hell',
  dark: 'Dunkel',
  accent: 'Akzent',
  tokens: 'Tokens',
  tokensIntro:
    'Alle Tokens aus src/app/redesign/tokens, aus dem CSS gelesen. Werte sind im aktuellen Design aufgelöst; wähle einen Namen, um ihn zu kopieren.',
  tokenCount: count => `${count} ${count === 1 ? 'Token' : 'Tokens'}`,
  families: {
    raw: 'Grundwerte',
    color: 'Farbe',
    type: 'Schrift',
    space: 'Abstand und Layout',
    shape: 'Form',
    motion: 'Bewegung',
    layers: 'Ebenen',
    bridge: 'Brücke',
    sidebar: 'Chat-Seitenleiste',
    tailwind: 'Hilfsklassen'
  },
  copyName: name => `${name} kopieren`,
  components: 'Komponenten',
  componentsIntro:
    'Die Grundbausteine aus src/components/ui und der Seitenrahmen, live in ihren Varianten und Zuständen.',
  groups: {
    actions: 'Aktionen',
    inputs: 'Eingaben',
    overlays: 'Überlagerungen',
    feedback: 'Rückmeldung',
    layout: 'Layout',
    text: 'Text',
    icons: 'Symbole'
  },
  notShown: 'Nicht gezeigt',
  notShownIntro: 'Dateien in src/components/ui, die diese Seite nicht zeigt, und warum.',
  contentSystem: 'Inhaltssystem',
  contentSystemIntro:
    'Wie ein Abschnitt, seine Zeilen, ein Hinweis und eine Nutzungszeile eine Textkante, eine Schriftfamilie und zwei Größen teilen.',
  stillToUnify: 'Noch zu vereinheitlichen',
  stillToUnifyIntro: 'Wo die Umsetzung noch von der Sprache abweicht, laut DESIGN.md, das die Liste führt.'
}

const es: DesignSystemCopy = {
  title: 'Sistema de diseño',
  description:
    'Los tokens y primitivas con los que se construye el rediseño, tomados del código que los publica. Figma marca la dirección; esta página, los tokens y DESIGN.md son la referencia.',
  contents: 'Contenido',
  preview: 'Vista previa',
  previewNote: 'Esto cambia tu ajuste de apariencia.',
  mode: 'Modo',
  light: 'Claro',
  dark: 'Oscuro',
  accent: 'Acento',
  tokens: 'Tokens',
  tokensIntro:
    'Todos los tokens de src/app/redesign/tokens, leídos del CSS. Los valores se resuelven en el tema actual; selecciona un nombre para copiarlo.',
  tokenCount: count => `${count} ${count === 1 ? 'token' : 'tokens'}`,
  families: {
    raw: 'Primitivas',
    color: 'Color',
    type: 'Tipografía',
    space: 'Espacio y diseño',
    shape: 'Forma',
    motion: 'Movimiento',
    layers: 'Capas',
    bridge: 'Puente',
    sidebar: 'Barra lateral del chat',
    tailwind: 'Utilidades'
  },
  copyName: name => `Copiar ${name}`,
  components: 'Componentes',
  componentsIntro:
    'Las primitivas de src/components/ui y el marco de página, mostradas en vivo en sus variantes y estados.',
  groups: {
    actions: 'Acciones',
    inputs: 'Entradas',
    overlays: 'Superposiciones',
    feedback: 'Respuesta',
    layout: 'Diseño',
    text: 'Texto',
    icons: 'Iconos'
  },
  notShown: 'No mostrados',
  notShownIntro: 'Archivos de src/components/ui que esta página no muestra, y por qué.',
  contentSystem: 'Sistema de contenido',
  contentSystemIntro:
    'Cómo una sección, sus filas, un aviso y una fila de uso comparten un borde de texto, una familia y dos tamaños.',
  stillToUnify: 'Pendiente de unificar',
  stillToUnifyIntro: 'Donde la implementación aún difiere del lenguaje, según DESIGN.md, que mantiene la lista.'
}

const ja: DesignSystemCopy = {
  title: 'デザインシステム',
  description:
    'リデザインをするトークンとプリミティブをそれをするコードからしていますFigma はをしこのページ・トークン・DESIGN.md がです',
  contents: '',
  preview: 'プレビュー',
  previewNote: 'ここでのはのをします',
  mode: 'モード',
  light: 'ライト',
  dark: 'ダーク',
  accent: 'アクセント',
  tokens: 'トークン',
  tokensIntro:
    'src/app/redesign/tokens のすべてのトークンを CSS からみんでいますはのテーマでされますをぶとコピーされます',
  tokenCount: count => `${count} のトークン`,
  families: {
    raw: 'プリミティブ',
    color: 'カラー',
    type: 'タイポグラフィ',
    space: 'スペースとレイアウト',
    shape: 'シェイプ',
    motion: 'モーション',
    layers: 'レイヤー',
    bridge: 'ブリッジ',
    sidebar: 'チャットサイドバー',
    tailwind: 'ユーティリティ'
  },
  copyName: name => `${name} をコピー`,
  components: 'コンポーネント',
  componentsIntro: 'src/components/ui のプリミティブとページフレームをバリアントとごとにライブでしています',
  groups: {
    actions: 'アクション',
    inputs: '',
    overlays: 'オーバーレイ',
    feedback: 'フィードバック',
    layout: 'レイアウト',
    text: 'テキスト',
    icons: 'アイコン'
  },
  notShown: 'していないもの',
  notShownIntro: 'このページでしていない src/components/ui のファイルとその',
  contentSystem: 'コンテンツシステム',
  contentSystemIntro:
    'セクションのがじテキストの1つの2つのサイズをするみ',
  stillToUnify: 'がっている',
  stillToUnifyIntro: 'がまだとなるですは DESIGN.md がしています'
}

const zh: DesignSystemCopy = {
  title: '',
  description:
    'Figma  DESIGN.md ',
  contents: '',
  preview: '',
  previewNote: '',
  mode: '',
  light: '',
  dark: '',
  accent: '',
  tokens: '',
  tokensIntro: 'src/app/redesign/tokens  CSS ',
  tokenCount: count => `${count} `,
  families: {
    raw: '',
    color: '',
    type: '',
    space: '',
    shape: '',
    motion: '',
    layers: '',
    bridge: '',
    sidebar: '',
    tailwind: ''
  },
  copyName: name => ` ${name}`,
  components: '',
  componentsIntro: 'src/components/ui ',
  groups: {
    actions: '',
    inputs: '',
    overlays: '',
    feedback: '',
    layout: '',
    text: '',
    icons: ''
  },
  notShown: '',
  notShownIntro: ' src/components/ui ',
  contentSystem: '',
  contentSystemIntro: '',
  stillToUnify: '',
  stillToUnifyIntro: ' DESIGN.md '
}

const zhHant: DesignSystemCopy = {
  title: '',
  description:
    'Figma  DESIGN.md ',
  contents: '',
  preview: '',
  previewNote: '',
  mode: '',
  light: '',
  dark: '',
  accent: '',
  tokens: '',
  tokensIntro: 'src/app/redesign/tokens  CSS ',
  tokenCount: count => `${count} `,
  families: {
    raw: '',
    color: '',
    type: '',
    space: '',
    shape: '',
    motion: '',
    layers: '',
    bridge: '',
    sidebar: '',
    tailwind: ''
  },
  copyName: name => ` ${name}`,
  components: '',
  componentsIntro: 'src/components/ui ',
  groups: {
    actions: '',
    inputs: '',
    overlays: '',
    feedback: '',
    layout: '',
    text: '',
    icons: ''
  },
  notShown: '',
  notShownIntro: ' src/components/ui ',
  contentSystem: '',
  contentSystemIntro: '',
  stillToUnify: '',
  stillToUnifyIntro: ' DESIGN.md '
}

const ru: DesignSystemCopy = {
  title: 'Дизайн-система',
  description:
    'Токены и примитивы, из которых собран редизайн, взятые из кода, который их поставляет. Figma задаёт направление; эталон — эта страница, токены и DESIGN.md.',
  contents: 'Содержание',
  preview: 'Предпросмотр',
  previewNote: 'Эти переключатели меняют настройку оформления.',
  mode: 'Режим',
  light: 'Светлый',
  dark: 'Тёмный',
  accent: 'Акцент',
  tokens: 'Токены',
  tokensIntro:
    'Все токены из src/app/redesign/tokens, прочитанные из CSS. Значения вычислены в текущей теме; выберите имя, чтобы скопировать его.',
  tokenCount: count => `Токенов: ${count}`,
  families: {
    raw: 'Примитивы',
    color: 'Цвет',
    type: 'Шрифт',
    space: 'Отступы и сетка',
    shape: 'Форма',
    motion: 'Движение',
    layers: 'Слои',
    bridge: 'Мост',
    sidebar: 'Боковая панель чата',
    tailwind: 'Утилиты'
  },
  copyName: name => `Скопировать ${name}`,
  components: 'Компоненты',
  componentsIntro: 'Примитивы из src/components/ui и рамка страницы, вживую во всех вариантах и состояниях.',
  groups: {
    actions: 'Действия',
    inputs: 'Ввод',
    overlays: 'Оверлеи',
    feedback: 'Обратная связь',
    layout: 'Компоновка',
    text: 'Текст',
    icons: 'Значки'
  },
  notShown: 'Не показаны',
  notShownIntro: 'Файлы из src/components/ui, которых нет на этой странице, и причины.',
  contentSystem: 'Система контента',
  contentSystemIntro:
    'Как раздел, его строки, уведомление и строка использования делят один край текста, одно семейство и два размера.',
  stillToUnify: 'Ещё не унифицировано',
  stillToUnifyIntro: 'Где реализация пока расходится с языком; список ведёт DESIGN.md.'
}

const ar: DesignSystemCopy = {
  title: 'نظام التصميم',
  description:
    'الرموز والعناصر الأساسية التي بُني منها التصميم الجديد، مأخوذة من الشيفرة التي تشحنها. يحدّد Figma الاتجاه؛ وهذه الصفحة والرموز وDESIGN.md هي المرجع.',
  contents: 'المحتويات',
  preview: 'معاينة',
  previewNote: 'تغيّر هذه الخيارات إعداد المظهر لديك.',
  mode: 'الوضع',
  light: 'فاتح',
  dark: 'داكن',
  accent: 'لون التمييز',
  tokens: 'الرموز',
  tokensIntro: 'كل الرموز في src/app/redesign/tokens، مقروءة من CSS. القيم محسوبة في السمة الحالية؛ اختر اسمًا لنسخه.',
  tokenCount: count => `${count} رمز`,
  families: {
    raw: 'القيم الأساسية',
    color: 'الألوان',
    type: 'الخطوط',
    space: 'المسافات والتخطيط',
    shape: 'الأشكال',
    motion: 'الحركة',
    layers: 'الطبقات',
    bridge: 'الجسر',
    sidebar: 'الشريط الجانبي للمحادثة',
    tailwind: 'الأدوات المساعدة'
  },
  copyName: name => `نسخ ${name}`,
  components: 'المكوّنات',
  componentsIntro: 'العناصر الأساسية في src/components/ui وإطار الصفحة، معروضة مباشرةً بأشكالها وحالاتها.',
  groups: {
    actions: 'الإجراءات',
    inputs: 'الإدخال',
    overlays: 'الطبقات العائمة',
    feedback: 'الاستجابة',
    layout: 'التخطيط',
    text: 'النص',
    icons: 'الأيقونات'
  },
  notShown: 'غير معروضة',
  notShownIntro: 'ملفات src/components/ui التي لا تعرضها هذه الصفحة، وسبب ذلك.',
  contentSystem: 'نظام المحتوى',
  contentSystemIntro:
    'كيف يتشارك القسم وصفوفه وإشعاره وصف الاستخدام حافة نص واحدة وعائلة خط واحدة وحجمين.',
  stillToUnify: 'ما زال بحاجة إلى توحيد',
  stillToUnifyIntro: 'حيث ما زال التنفيذ يختلف عن اللغة، وفق DESIGN.md الذي يحتفظ بالقائمة.'
}

const COPY: Record<BundledLocale, DesignSystemCopy> = { en, fr, de, es, ja, zh, 'zh-hant': zhHant, ru, ar }

export const designSystemCopy = redesignCopy('designSystem', COPY)

export function useDesignSystemCopy(): DesignSystemCopy {
  return designSystemCopy(useI18n().locale)
}
