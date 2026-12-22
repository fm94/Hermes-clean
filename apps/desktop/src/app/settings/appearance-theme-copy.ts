import type { BundledLocale } from '@/i18n'
import { redesignCopy } from '@/i18n/redesign-copy'
import type { PortalSidebarStyle } from '@/store/portal-sidebar-style'

type Row = readonly [title: string, description: string]

/** Settings › Appearance › Theme (HADESK-644): color mode, accent and sidebar view as titled rows. */
export interface AppearanceThemeCopy {
  colorMode: Row
  accent: Row
  sidebarView: string
  /** Each look's name under its thumbnail, and the one-liner the row shows while it is pointed at or chosen. */
  sidebarViews: Record<PortalSidebarStyle, Row>
}

const COPY: Record<BundledLocale, AppearanceThemeCopy> = {
  en: {
    colorMode: ['Color mode', 'Use light or dark colors, or follow your system setting.'],
    accent: ['Accent', 'Set the color for highlights and selected controls.'],
    sidebarView: 'Sidebar view',
    sidebarViews: {
      cards: ['Default', 'Spacious cards, best if you run a few agents on one device.'],
      slim: ['Compact', 'Slimmer rows that still leave comfortable breathing room.'],
      rows: ['Extra compact', 'Maximum density to fit as many chats on screen as possible.']
    }
  },
  zh: {
    colorMode: ['', ''],
    accent: ['', ''],
    sidebarView: '',
    sidebarViews: {
      cards: ['', ''],
      slim: ['', ''],
      rows: ['', '']
    }
  },
  'zh-hant': {
    colorMode: ['', ''],
    accent: ['', ''],
    sidebarView: '',
    sidebarViews: {
      cards: ['', ''],
      slim: ['', ''],
      rows: ['', '']
    }
  },
  ja: {
    colorMode: ['カラーモード', 'ライトかダークをうかシステムにわせます'],
    accent: ['アクセント', 'ハイライトとののです'],
    sidebarView: 'サイドバーの',
    sidebarViews: {
      cards: ['', 'ゆったりしたカード1のデバイスでのエージェントをうにです'],
      slim: ['コンパクト', 'めのでなもします'],
      rows: ['コンパクト', 'できるだけくのチャットをにめるです']
    }
  },
  ar: {
    colorMode: ['وضع الألوان', 'استخدم الألوان الفاتحة أو الداكنة، أو اتبع إعداد النظام.'],
    accent: ['لون التمييز', 'يحدد لون العناصر المميزة وعناصر التحكم المحددة.'],
    sidebarView: 'عرض الشريط الجانبي',
    sidebarViews: {
      cards: ['افتراضي', 'بطاقات واسعة، الأفضل إذا كنت تشغّل عددًا قليلًا من الوكلاء على جهاز واحد.'],
      slim: ['مضغوط', 'صفوف أنحف مع مساحة مريحة.'],
      rows: ['مضغوط جدًا', 'أقصى كثافة لعرض أكبر عدد ممكن من المحادثات على الشاشة.']
    }
  },
  ru: {
    colorMode: ['Цветовой режим', 'Светлые или тёмные цвета либо как в системе.'],
    accent: ['Акцент', 'Цвет выделения и выбранных элементов управления.'],
    sidebarView: 'Вид боковой панели',
    sidebarViews: {
      cards: ['Стандартный', 'Просторные карточки — удобно, если на устройстве немного агентов.'],
      slim: ['Компактный', 'Строки уже, но с удобными отступами.'],
      rows: ['Сверхкомпактный', 'Максимальная плотность, чтобы на экране помещалось как можно больше чатов.']
    }
  },
  fr: {
    colorMode: ['Mode de couleur', 'Couleurs claires ou sombres, ou selon le réglage du système.'],
    accent: ['Accent', 'La couleur des éléments mis en avant et des commandes sélectionnées.'],
    sidebarView: 'Vue de la barre latérale',
    sidebarViews: {
      cards: ['Par défaut', 'Des cartes spacieuses, idéales avec quelques agents sur un appareil.'],
      slim: ['Compacte', 'Des lignes plus fines qui gardent un espace confortable.'],
      rows: ['Très compacte', 'Densité maximale pour afficher le plus de discussions possible.']
    }
  },
  de: {
    colorMode: ['Farbmodus', 'Helle oder dunkle Farben verwenden oder der Systemeinstellung folgen.'],
    accent: ['Akzent', 'Die Farbe für Hervorhebungen und ausgewählte Bedienelemente.'],
    sidebarView: 'Seitenleistenansicht',
    sidebarViews: {
      cards: ['Standard', 'Großzügige Karten, ideal für wenige Agenten auf einem Gerät.'],
      slim: ['Kompakt', 'Schmalere Zeilen mit angenehm viel Luft.'],
      rows: ['Extra kompakt', 'Maximale Dichte, damit möglichst viele Chats auf den Bildschirm passen.']
    }
  },
  es: {
    colorMode: ['Modo de color', 'Usa colores claros u oscuros, o sigue el ajuste del sistema.'],
    accent: ['Acento', 'El color de los resaltados y los controles seleccionados.'],
    sidebarView: 'Vista de la barra lateral',
    sidebarViews: {
      cards: ['Predeterminada', 'Tarjetas amplias, ideal si usas pocos agentes en un dispositivo.'],
      slim: ['Compacta', 'Filas más finas que conservan un espacio cómodo.'],
      rows: ['Muy compacta', 'Máxima densidad para ver tantos chats como sea posible.']
    }
  }
}

export const appearanceThemeCopy = redesignCopy('appearanceTheme', COPY)
