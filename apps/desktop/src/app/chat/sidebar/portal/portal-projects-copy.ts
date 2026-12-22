import { type BundledLocale, useI18n } from '@/i18n'
import { redesignCopy } from '@/i18n/redesign-copy'

/** Redesigned sidebar projects copy (portal-agent-projects.tsx & portal-create-project-dialog.tsx). */
export interface PortalProjectsCopy {
  newChat: string
  newChatIn: (project: string) => string
  projectActions: (project: string) => string
  renameLabel: (project: string) => string
  addFolder: string
  attachFolder: string
  choosingFolder: string
  removeFolder: string
  deleteProject: string
  deleteConfirmTitle: (project: string) => string
  attachedFolderToast: (project: string) => string
  deletedToast: (project: string) => string
  createdToast: (project: string) => string
  createTitle: string
  createForAgent: (agent: string) => string
  createForAgentAndMove: (agent: string, session: string) => string
  nameLabel: string
  namePlaceholder: string
  nameTooLong: (max: number) => string
  nameDuplicate: (name: string) => string
  folderLabel: string
  optionalLabel: string
  undo: string
  folderHint: string
  creating: string
  createAndMove: string
  createProject: string
  /** One-time import of chats filed into projects in this browser's `localStorage`. */
  importPrompt: (count: number) => string
  importSync: string
  importSyncing: string
  importDismiss: string
  importRetry: (count: number) => string
  importPartial: (imported: number, failed: number) => string
  importDone: (count: number) => string
  importNothing: string
}

const COPY: Record<BundledLocale, PortalProjectsCopy> = {
  en: {
    newChat: 'New chat',
    newChatIn: project => `New chat in ${project}`,
    projectActions: project => `Project actions: ${project}`,
    renameLabel: project => `Rename ${project}`,
    addFolder: 'Add folder…',
    attachFolder: 'Attach folder…',
    choosingFolder: 'Choosing folder…',
    removeFolder: 'Remove folder',
    deleteProject: 'Delete project',
    deleteConfirmTitle: project => `Delete “${project}”?`,
    attachedFolderToast: project => `Attached folder to ${project}.`,
    deletedToast: project => `${project} deleted.`,
    createdToast: project => `${project} created.`,
    createTitle: 'Create a new project',
    createForAgent: agent => `Create a project for ${agent}.`,
    createForAgentAndMove: (agent, session) => `Create a project for ${agent} and move ${session}.`,
    nameLabel: 'Name',
    namePlaceholder: 'Launch prep',
    nameTooLong: max => `Use ${max} characters or fewer so the name fits in the sidebar.`,
    nameDuplicate: name => `A project named “${name}” already exists for this agent.`,
    undo: 'Undo',
    folderLabel: 'Folder',
    optionalLabel: 'Optional',
    folderHint: 'New chats in this project start in this folder with Git and file tools attached.',
    creating: 'Creating…',
    createAndMove: 'Create and move',
    createProject: 'Create project',
    importPrompt: count => `Sync ${count} local project filing${count === 1 ? '' : 's'} to this Hermes?`,
    importSync: 'Sync',
    importSyncing: 'Syncing…',
    importDismiss: 'Dismiss',
    importRetry: count => `Sync ${count} local project filing${count === 1 ? '' : 's'}…`,
    importPartial: (imported, failed) =>
      `Synced ${imported} chat${imported === 1 ? '' : 's'}; ${failed} failed and can be retried.`,
    importDone: count => `Synced ${count} local project filing${count === 1 ? '' : 's'} to this Hermes.`,
    importNothing: 'All local project filings were already synced or no longer apply.'
  },
  fr: {
    newChat: 'Nouvelle discussion',
    newChatIn: project => `Nouvelle discussion dans ${project}`,
    projectActions: project => `Actions du projet : ${project}`,
    renameLabel: project => `Renommer ${project}`,
    addFolder: 'Ajouter un dossier…',
    attachFolder: 'Associer un dossier…',
    choosingFolder: 'Sélection du dossier…',
    removeFolder: 'Retirer le dossier',
    deleteProject: 'Supprimer le projet',
    deleteConfirmTitle: project => `Supprimer « ${project} » ?`,
    attachedFolderToast: project => `Dossier associé à ${project}.`,
    deletedToast: project => `${project} supprimé.`,
    createdToast: project => `${project} créé.`,
    createTitle: 'Créer un projet',
    createForAgent: agent => `Créer un projet pour ${agent}.`,
    createForAgentAndMove: (agent, session) => `Créer un projet pour ${agent} et déplacer ${session}.`,
    nameLabel: 'Nom',
    namePlaceholder: 'Préparation lancement',
    nameTooLong: max => `Utilisez ${max} caractères maximum pour que le nom tienne dans la barre latérale.`,
    nameDuplicate: name => `Un projet nommé « ${name} » existe déjà pour cet agent.`,
    undo: 'Annuler',
    folderLabel: 'Dossier',
    optionalLabel: 'Facultatif',
    folderHint: 'Les nouvelles discussions de ce projet démarrent dans ce dossier avec Git et les outils fichiers.',
    creating: 'Création…',
    createAndMove: 'Créer et déplacer',
    createProject: 'Créer le projet',
    importPrompt: count =>
      `Synchroniser avec ce Hermes ${count} discussion${count > 1 ? 's' : ''} classée${count > 1 ? 's' : ''} localement ?`,
    importSync: 'Synchroniser',
    importSyncing: 'Synchronisation…',
    importDismiss: 'Ignorer',
    importRetry: count =>
      `Synchroniser ${count} discussion${count > 1 ? 's' : ''} classée${count > 1 ? 's' : ''} localement…`,
    importPartial: (imported, failed) => `Discussions synchronisées : ${imported} ; échecs à réessayer : ${failed}.`,
    importDone: count => `Classements locaux synchronisés avec ce Hermes : ${count}.`,
    importNothing: 'Tous les classements locaux sont déjà synchronisés ou ne s’appliquent plus.'
  },
  de: {
    newChat: 'Neuer Chat',
    newChatIn: project => `Neuer Chat in ${project}`,
    projectActions: project => `Projektaktionen: ${project}`,
    renameLabel: project => `${project} umbenennen`,
    addFolder: 'Ordner hinzufügen…',
    attachFolder: 'Ordner verknüpfen…',
    choosingFolder: 'Ordner wird ausgewählt…',
    removeFolder: 'Ordner entfernen',
    deleteProject: 'Projekt löschen',
    deleteConfirmTitle: project => `„${project}“ löschen?`,
    attachedFolderToast: project => `Ordner mit ${project} verknüpft.`,
    deletedToast: project => `${project} gelöscht.`,
    createdToast: project => `${project} erstellt.`,
    createTitle: 'Neues Projekt erstellen',
    createForAgent: agent => `Projekt für ${agent} erstellen.`,
    createForAgentAndMove: (agent, session) => `Projekt für ${agent} erstellen und ${session} verschieben.`,
    nameLabel: 'Name',
    namePlaceholder: 'Release-Vorbereitung',
    nameTooLong: max => `Maximal ${max} Zeichen verwenden, damit der Name in die Seitenleiste passt.`,
    nameDuplicate: name => `Ein Projekt namens „${name}“ existiert für diesen Agent bereits.`,
    undo: 'Rückgängig',
    folderLabel: 'Ordner',
    optionalLabel: 'Optional',
    folderHint: 'Neue Chats in diesem Projekt starten in diesem Ordner mit Git- und Datei-Tools.',
    creating: 'Wird erstellt…',
    createAndMove: 'Erstellen & verschieben',
    createProject: 'Projekt erstellen',
    importPrompt: count => `Lokale Projektzuordnungen von Chats mit diesem Hermes synchronisieren (${count})?`,
    importSync: 'Synchronisieren',
    importSyncing: 'Wird synchronisiert…',
    importDismiss: 'Ausblenden',
    importRetry: count => `Lokale Projektzuordnungen synchronisieren (${count})…`,
    importPartial: (imported, failed) =>
      `Synchronisierte Chats: ${imported}; fehlgeschlagen (erneut versuchbar): ${failed}.`,
    importDone: count => `Lokale Projektzuordnungen mit diesem Hermes synchronisiert: ${count}.`,
    importNothing: 'Alle lokalen Projektzuordnungen sind bereits synchronisiert oder gelten nicht mehr.'
  },
  es: {
    newChat: 'Nuevo chat',
    newChatIn: project => `Nuevo chat en ${project}`,
    projectActions: project => `Acciones del proyecto: ${project}`,
    renameLabel: project => `Renombrar ${project}`,
    addFolder: 'Añadir carpeta…',
    attachFolder: 'Adjuntar carpeta…',
    choosingFolder: 'Eligiendo carpeta…',
    removeFolder: 'Quitar carpeta',
    deleteProject: 'Eliminar proyecto',
    deleteConfirmTitle: project => `¿Eliminar «${project}»?`,
    attachedFolderToast: project => `Carpeta adjuntada a ${project}.`,
    deletedToast: project => `${project} eliminado.`,
    createdToast: project => `${project} creado.`,
    createTitle: 'Crear un proyecto nuevo',
    createForAgent: agent => `Crear un proyecto para ${agent}.`,
    createForAgentAndMove: (agent, session) => `Crear un proyecto para ${agent} y mover ${session}.`,
    nameLabel: 'Nombre',
    namePlaceholder: 'Preparación de lanzamiento',
    nameTooLong: max => `Usa ${max} caracteres o menos para que el nombre quepa en la barra lateral.`,
    nameDuplicate: name => `Ya existe un proyecto llamado «${name}» para este agente.`,
    undo: 'Deshacer',
    folderLabel: 'Carpeta',
    optionalLabel: 'Opcional',
    folderHint: 'Los nuevos chats de este proyecto empiezan en esta carpeta con Git y herramientas de archivo.',
    creating: 'Creando…',
    createAndMove: 'Crear y mover',
    createProject: 'Crear proyecto',
    importPrompt: count => `¿Sincronizar con este Hermes las asignaciones locales de chats a proyectos (${count})?`,
    importSync: 'Sincronizar',
    importSyncing: 'Sincronizando…',
    importDismiss: 'Descartar',
    importRetry: count => `Sincronizar asignaciones locales a proyectos (${count})…`,
    importPartial: (imported, failed) =>
      `Chats sincronizados: ${imported}; con error (se pueden reintentar): ${failed}.`,
    importDone: count => `Asignaciones locales sincronizadas con este Hermes: ${count}.`,
    importNothing: 'Todas las asignaciones locales a proyectos ya estaban sincronizadas o ya no aplican.'
  },
  ja: {
    newChat: 'しいチャット',
    newChatIn: project => `${project} でしいチャット`,
    projectActions: project => `プロジェクト: ${project}`,
    renameLabel: project => `${project} のを`,
    addFolder: 'フォルダーを…',
    attachFolder: 'フォルダーをけ…',
    choosingFolder: 'フォルダーを…',
    removeFolder: 'フォルダーを',
    deleteProject: 'プロジェクトを',
    deleteConfirmTitle: project => `${project}をしますか`,
    attachedFolderToast: project => `${project} にフォルダーをけました`,
    deletedToast: project => `${project} をしました`,
    createdToast: project => `${project} をしました`,
    createTitle: 'しいプロジェクトを',
    createForAgent: agent => `${agent} のプロジェクトをします`,
    createForAgentAndMove: (agent, session) => `${agent} のプロジェクトをし${session} をします`,
    nameLabel: '',
    namePlaceholder: 'リリース',
    nameTooLong: max => `サイドバーにまるよう ${max} にしてください`,
    nameDuplicate: name => `${name}というプロジェクトはこのエージェントにすでにします`,
    undo: 'にす',
    folderLabel: 'フォルダー',
    optionalLabel: '',
    folderHint: 'このプロジェクトのしいチャットはGit とファイルツールきでこのフォルダーからします',
    creating: '…',
    createAndMove: 'して',
    createProject: 'プロジェクトを',
    importPrompt: count => `ローカルでプロジェクトにしたチャット ${count} をこの Hermes にしますか`,
    importSync: '',
    importSyncing: '…',
    importDismiss: 'じる',
    importRetry: count => `ローカルでしたチャット ${count} を…`,
    importPartial: (imported, failed) =>
      `${imported} のチャットをしました${failed} はしましたできます`,
    importDone: count => `ローカルでしたチャット ${count} をこの Hermes にしました`,
    importNothing: 'ローカルのプロジェクトはすべてみかもうされません'
  },
  zh: {
    newChat: '',
    newChatIn: project => ` ${project} `,
    projectActions: project => `${project}`,
    renameLabel: project => ` ${project}`,
    addFolder: '…',
    attachFolder: '…',
    choosingFolder: '…',
    removeFolder: '',
    deleteProject: '',
    deleteConfirmTitle: project => `“${project}”`,
    attachedFolderToast: project => ` ${project} `,
    deletedToast: project => ` ${project}`,
    createdToast: project => ` ${project}`,
    createTitle: '',
    createForAgent: agent => ` ${agent} `,
    createForAgentAndMove: (agent, session) => ` ${agent}  ${session}`,
    nameLabel: '',
    namePlaceholder: '',
    nameTooLong: max => ` ${max} `,
    nameDuplicate: name => `“${name}”`,
    undo: '',
    folderLabel: '',
    optionalLabel: '',
    folderHint: ' Git ',
    creating: '…',
    createAndMove: '',
    createProject: '',
    importPrompt: count => ` ${count}  Hermes`,
    importSync: '',
    importSyncing: '…',
    importDismiss: '',
    importRetry: count => ` ${count} …`,
    importPartial: (imported, failed) => ` ${imported} ${failed} `,
    importDone: count => ` ${count}  Hermes`,
    importNothing: ''
  },
  'zh-hant': {
    newChat: '',
    newChatIn: project => ` ${project} `,
    projectActions: project => `${project}`,
    renameLabel: project => ` ${project}`,
    addFolder: '…',
    attachFolder: '…',
    choosingFolder: '…',
    removeFolder: '',
    deleteProject: '',
    deleteConfirmTitle: project => `${project}`,
    attachedFolderToast: project => ` ${project}`,
    deletedToast: project => ` ${project}`,
    createdToast: project => ` ${project}`,
    createTitle: '',
    createForAgent: agent => ` ${agent} `,
    createForAgentAndMove: (agent, session) => ` ${agent}  ${session}`,
    nameLabel: '',
    namePlaceholder: '',
    nameTooLong: max => ` ${max} `,
    nameDuplicate: name => `${name}`,
    undo: '',
    folderLabel: '',
    optionalLabel: '',
    folderHint: ' Git ',
    creating: '…',
    createAndMove: '',
    createProject: '',
    importPrompt: count => ` ${count}  Hermes `,
    importSync: '',
    importSyncing: '…',
    importDismiss: '',
    importRetry: count => ` ${count} …`,
    importPartial: (imported, failed) => ` ${imported} ${failed} `,
    importDone: count => ` ${count}  Hermes`,
    importNothing: ''
  },
  ru: {
    newChat: 'Новый чат',
    newChatIn: project => `Новый чат в ${project}`,
    projectActions: project => `Действия проекта: ${project}`,
    renameLabel: project => `Переименовать ${project}`,
    addFolder: 'Добавить папку…',
    attachFolder: 'Прикрепить папку…',
    choosingFolder: 'Выбор папки…',
    removeFolder: 'Убрать папку',
    deleteProject: 'Удалить проект',
    deleteConfirmTitle: project => `Удалить «${project}»?`,
    attachedFolderToast: project => `Папка прикреплена к ${project}.`,
    deletedToast: project => `${project} удалён.`,
    createdToast: project => `${project} создан.`,
    createTitle: 'Создать проект',
    createForAgent: agent => `Создать проект для ${agent}.`,
    createForAgentAndMove: (agent, session) => `Создать проект для ${agent} и переместить ${session}.`,
    nameLabel: 'Название',
    namePlaceholder: 'Подготовка релиза',
    nameTooLong: max => `Не более ${max} символов, чтобы название поместилось в боковой панели.`,
    nameDuplicate: name => `Проект «${name}» у этого агента уже существует.`,
    undo: 'Отменить',
    folderLabel: 'Папка',
    optionalLabel: 'Необязательно',
    folderHint: 'Новые чаты в проекте запускаются в этой папке с инструментами Git и файлов.',
    creating: 'Создание…',
    createAndMove: 'Создать и переместить',
    createProject: 'Создать проект',
    importPrompt: count => `Синхронизировать с этим Hermes локальные привязки чатов к проектам (${count})?`,
    importSync: 'Синхронизировать',
    importSyncing: 'Синхронизация…',
    importDismiss: 'Скрыть',
    importRetry: count => `Синхронизировать локальные привязки к проектам (${count})…`,
    importPartial: (imported, failed) =>
      `Синхронизировано чатов: ${imported}; не удалось (можно повторить): ${failed}.`,
    importDone: count => `Локальные привязки к проектам синхронизированы с этим Hermes: ${count}.`,
    importNothing: 'Все локальные привязки к проектам уже синхронизированы или больше не действуют.'
  },
  ar: {
    newChat: 'محادثة جديدة',
    newChatIn: project => `محادثة جديدة في ${project}`,
    projectActions: project => `إجراءات المشروع: ${project}`,
    renameLabel: project => `إعادة تسمية ${project}`,
    addFolder: 'إضافة مجلد…',
    attachFolder: 'إرفاق مجلد…',
    choosingFolder: 'جارٍ اختيار المجلد…',
    removeFolder: 'إزالة المجلد',
    deleteProject: 'حذف المشروع',
    deleteConfirmTitle: project => `حذف «${project}»؟`,
    attachedFolderToast: project => `تم إرفاق مجلد بـ ${project}.`,
    deletedToast: project => `تم حذف ${project}.`,
    createdToast: project => `تم إنشاء ${project}.`,
    createTitle: 'إنشاء مشروع جديد',
    createForAgent: agent => `إنشاء مشروع لـ ${agent}.`,
    createForAgentAndMove: (agent, session) => `إنشاء مشروع لـ ${agent} ونقل ${session}.`,
    nameLabel: 'الاسم',
    namePlaceholder: 'تحضير الإطلاق',
    nameTooLong: max => `استخدم ${max} حرفًا أو أقل ليتسع الاسم في الشريط الجانبي.`,
    nameDuplicate: name => `يوجد بالفعل مشروع باسم «${name}» لهذا الوكيل.`,
    undo: 'تراجع',
    folderLabel: 'المجلد',
    optionalLabel: 'اختياري',
    folderHint: 'تبدأ المحادثات الجديدة في هذا المشروع داخل هذا المجلد مع أدوات Git والملفات.',
    creating: 'جارٍ الإنشاء…',
    createAndMove: 'إنشاء ونقل',
    createProject: 'إنشاء مشروع',
    importPrompt: count => `هل تريد مزامنة الروابط المحلية بين المحادثات والمشاريع (${count}) مع Hermes هذا؟`,
    importSync: 'مزامنة',
    importSyncing: 'جارٍ المزامنة…',
    importDismiss: 'تجاهل',
    importRetry: count => `مزامنة الروابط المحلية بين المحادثات والمشاريع (${count})…`,
    importPartial: (imported, failed) =>
      `المحادثات التي تمت مزامنتها: ${imported}؛ تعذّرت مزامنة ${failed} ويمكن إعادة المحاولة.`,
    importDone: count => `تمت مزامنة الروابط المحلية بين المحادثات والمشاريع مع Hermes هذا: ${count}.`,
    importNothing: 'كل الروابط المحلية بين المحادثات والمشاريع متزامنة بالفعل أو لم تعد سارية.'
  }
}

export const portalProjectsCopy = redesignCopy('portalProjects', COPY)

export function usePortalProjectsCopy(): PortalProjectsCopy {
  return portalProjectsCopy(useI18n().locale)
}
