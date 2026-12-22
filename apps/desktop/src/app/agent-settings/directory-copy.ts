import { useI18n } from '@/i18n'
import { redesignCopy } from '@/i18n/redesign-copy'
import type { BundledLocale } from '@/i18n/types'

interface AgentDirectoryCopy {
  addSection: string
  createAgent: string
  importAgent: string
  sectionDialog: {
    create: string
    helper: string
    name: string
    title: string
  }
}

const COPY: Record<BundledLocale, AgentDirectoryCopy> = {
  en: {
    addSection: 'Add section',
    importAgent: 'Import agent from file…',
    createAgent: 'Create agent',
    sectionDialog: {
      title: 'Add section',
      name: 'Section name',
      create: 'Create section',
      helper:
        "Organize agents under a heading, like Clients. After you create it, use an agent's menu to move it here."
    }
  },
  fr: {
    addSection: 'Ajouter une section',
    importAgent: 'Importer un agent depuis un fichier…',
    createAgent: 'Créer un agent',
    sectionDialog: {
      title: 'Ajouter une section',
      name: 'Nom de la section',
      create: 'Créer la section',
      helper:
        'Organisez les agents sous un titre, comme Clients. Une fois la section créée, utilisez le menu d’un agent pour l’y déplacer.'
    }
  },
  de: {
    addSection: 'Abschnitt hinzufügen',
    importAgent: 'Agent aus Datei importieren…',
    createAgent: 'Agent erstellen',
    sectionDialog: {
      title: 'Abschnitt hinzufügen',
      name: 'Name des Abschnitts',
      create: 'Abschnitt erstellen',
      helper:
        'Ordne Agenten unter einer Überschrift wie Kunden an. Nachdem du den Abschnitt erstellt hast, kannst du einen Agenten über sein Menü hierher verschieben.'
    }
  },
  es: {
    addSection: 'Añadir sección',
    importAgent: 'Importar agente desde archivo…',
    createAgent: 'Crear agente',
    sectionDialog: {
      title: 'Añadir sección',
      name: 'Nombre de la sección',
      create: 'Crear sección',
      helper:
        'Organiza agentes bajo un encabezado, como Clientes. Después de crearla, usa el menú de un agente para moverlo aquí.'
    }
  },
  ja: {
    addSection: 'セクションを',
    importAgent: 'ファイルからエージェントをみむ…',
    createAgent: 'エージェントを',
    sectionDialog: {
      title: 'セクションを',
      name: 'セクション',
      create: 'セクションを',
      helper:
        'クライアントのようなしのにエージェントをしますはエージェントのメニューからここへできます'
    }
  },
  zh: {
    addSection: '',
    importAgent: '…',
    createAgent: '',
    sectionDialog: {
      title: '',
      name: '',
      create: '',
      helper: '“”'
    }
  },
  'zh-hant': {
    addSection: '',
    importAgent: '…',
    createAgent: '',
    sectionDialog: {
      title: '',
      name: '',
      create: '',
      helper: ''
    }
  },
  ru: {
    addSection: 'Добавить раздел',
    importAgent: 'Импортировать агента из файла…',
    createAgent: 'Создать агента',
    sectionDialog: {
      title: 'Добавить раздел',
      name: 'Название раздела',
      create: 'Создать раздел',
      helper:
        'Соберите агентов под заголовком, например «Клиенты». После создания используйте меню агента, чтобы переместить его сюда.'
    }
  },
  ar: {
    addSection: 'إضافة قسم',
    importAgent: 'استيراد وكيل من ملف…',
    createAgent: 'إنشاء وكيل',
    sectionDialog: {
      title: 'إضافة قسم',
      name: 'اسم القسم',
      create: 'إنشاء قسم',
      helper: 'نظّم الوكلاء تحت عنوان مثل العملاء. بعد إنشائه، استخدم قائمة الوكيل لنقله إلى هنا.'
    }
  }
}

export const agentDirectoryCopy = redesignCopy('agentDirectory', COPY)

export function useAgentDirectoryCopy() {
  const { locale } = useI18n()

  return agentDirectoryCopy(locale)
}
