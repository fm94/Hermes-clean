import { defineLocale, type TranslationOverrides } from './define-locale'
import { introZhHant } from './intro-zh-hant'
import { portalComposerCopy } from './portal-composer-copy'
import { simplifiedAgentsCopy } from './simplified-agents'
import { zhHantArtifacts } from './zh-hant_artifacts'
import { zhHantAssistant } from './zh-hant_assistant'
import { zhHantBoot } from './zh-hant_boot'
import { zhHantCapabilities } from './zh-hant_capabilities'
import { zhHantChat } from './zh-hant_chat'
import { zhHantChrome } from './zh-hant_chrome'
import { zhHantCommandCenter } from './zh-hant_command_center'
import { zhHantCommon } from './zh-hant_common'
import { zhHantConnectors } from './zh-hant_connectors'
import { zhHantDiagnostics } from './zh-hant_diagnostics'
import { zhHantFirstRun } from './zh-hant_first_run'
import { zhHantInbox } from './zh-hant_inbox'
import { zhHantSettings } from './zh-hant_settings'

export const zhHantOverrides = {
  githubPrLink: {
    stateMerged: '',
    stateOpen: '',
    stateDraft: '',
    stateClosed: '',
    branch: '',
    privateRepo: ''
  },
  linearIssueLink: {
    stateTriage: '',
    stateBacklog: '',
    stateUnstarted: '',
    stateStarted: '',
    stateCompleted: '',
    stateCanceled: '',
    priorityUrgent: '',
    priorityHigh: '',
    priorityMedium: '',
    priorityLow: '',
    priority: '',
    assignee: '',
    labels: ''
  },
  simplifiedAgents: simplifiedAgentsCopy['zh-hant'],
  keybinds: {
    actions: {
      'agents.new': '',
      'nav.back': '',
      'nav.forward': '',
      'composer.voice': ' / ',
      'composer.dictate': ' / '
    }
  },
  gatewayGroupOpen: {
    opening: '…',
    lookupFailed: "",
    missing: ''
  },

  chatAgentChip: {
    hideAgentName: '',
    showAgentName: ''
  },

  catalog: {
    searchCategories: '',
    noCategoryMatches: (query: string) => `${query}`,
    clearSearch: '',
    showAllCategories: (count: number) => ` ${count}`,
    add: '',
    added: '',
    discover: '',
    featured: '',
    explorePlugins: '',
    exploreSkills: '',
    mostStarred: '',
    newest: '',
    recentlyUpdated: '',
    mostUsed: '',
    relevance: '',
    updateAvailable: '',
    updatesAvailable: (count: number) => ` · ${count}`,
    alphabetical: '',
    sortBy: '',
    seeAll: '',
    related: '',
    tags: '',
    screenshots: '',
    listView: '',
    cardView: '',
    installTitle: (name: string) => `${name}`,
    installDescription: '',
    installTo: '',
    thisComputer: '',
    installing: '…',
    installComplete: (name: string) => `${name}`,
    destinationChanged: '',
    install: '',
    installed: '',
    searchSkills: '',
    searchPlugins: '',
    allSources: '',
    allCategories: '',
    about: '',
    author: '',
    source: '',
    category: '',
    version: '',
    platforms: '',
    requires: '',
    tools: '',
    hooks: '',
    middleware: '',
    commands: '',
    license: '',
    addedDate: '',
    updatedDate: '',
    repository: '',
    documentation: '',
    noResults: '',
    tryAnother: '',
    clearFilters: '',
    filters: '',
    loadFailed: '',
    retry: '',
    more: '',
    pinned: '',
    snapshotHint: ' Hermes ',
    installHint: '',
    results: (count: number) => `${count.toLocaleString('zh-Hant')} `,
    back: ''
  },
  connectors: {
    directory: {
      suggested: '',
      allApps: '',
      receiptConnected: apps => `${apps}`,
      receiptNone: '',
      receiptTimedOut: '10 ',
      finishInBrowser: '',
      signInFailed: ''
    }
  },
  skillDeepLink: {
    installTitle: (name: string) => `${name}`,
    installDescription: '',
    installTo: '',
    thisComputer: '',
    installing: '…',
    installComplete: (name: string) => `${name}`,
    destinationChanged: '',
    installed: '',
    source: ''
  },
  externalOpenFailed: {
    title: '',
    message: '',
    copyUrl: '',
    close: ''
  },
  sharedMetrics: {
    consentTitle: '',
    dialogTitle: '',
    consentBody:
      'Hermes ',
    whatIsCollected: '',
    collectedActivity: '',
    collectedModels: 'token Welcome  Portal ',
    collectedNames: '',
    collectedMilestones: '',
    collectedReliability: '',
    collectedUsage: '',
    collectedMachine: 'GPU Hermes ',
    sending:
      'Hermes  Nous ID Hermes ',
    readDocs: '',
    share: ' Nous ',
    off: '',
    saveFailed: '',
    sendLabel: ' Nous ',
    sendDesc: ' ID',
    unavailable: ' Hermes ',
    stripBody: '',
    stripReaskBody: '',
    stripChoices: { share: ' Nous ', off: '' },
    stripDetails: ''
  },
  firstRun: zhHantFirstRun,
  inbox: zhHantInbox,
  intro: introZhHant,
  sessionImport: zhHantConnectors.sessionImport,
  common: zhHantCommon.common,
  fileMenu: zhHantChrome.fileMenu,
  boot: zhHantBoot.boot,
  notifications: zhHantDiagnostics.notifications,
  remoteDisplayBanner: zhHantBoot.remoteDisplayBanner,
  butterbar: zhHantBoot.butterbar,
  promptNotices: zhHantBoot.promptNotices,
  keepAwakeOffer: zhHantBoot.keepAwakeOffer,
  billingBlock: zhHantCommon.billingBlock,
  freePlanLimit: zhHantCommon.freePlanLimit,
  sendDiagnostics: zhHantDiagnostics.sendDiagnostics,
  titlebar: zhHantChrome.titlebar,
  language: zhHantSettings.language,
  settings: zhHantSettings.settings,
  skills: zhHantCapabilities.skills,
  starmap: zhHantCapabilities.starmap,
  agents: zhHantCapabilities.agents,
  commandCenter: zhHantCommandCenter.commandCenter,
  messaging: zhHantCommandCenter.messaging,
  profiles: zhHantCommandCenter.profiles,
  modelAssignment: {
    saveFailed: 'Hermes ',
    confirmTitle: '',
    confirmDetail: '',
    confirmAction: '',
    declined: ' — '
  },
  cron: zhHantCommandCenter.cron,
  artifacts: zhHantArtifacts.artifacts,
  artifactCard: zhHantArtifacts.artifactCard,
  artifactPreview: zhHantArtifacts.artifactPreview,
  sidebar: zhHantChrome.sidebar,
  composer: {
    ...portalComposerCopy.zhhant,
    ...zhHantChat.composer,
    redirect: '',
    queueLostNote: '',
    workerChecking: '',
    workerPaused: '',
    workerStillPaused: '',
    workerCheckAgain: '',
    workerInspect: '',
    workerLeavePaused: '',
    workerCheckFailed: '',
    workerNoProgress: '',
    workerReadFailed: '',
    restoreImageDraft: '',
    queueCancelFailed: '',
    queueLostDiscard: '',
    queueLostDiscardTip: ''
  },
  statusStack: zhHantChat.statusStack,
  updates: zhHantBoot.updates,
  install: zhHantBoot.install,
  onboarding: zhHantBoot.onboarding,
  modelPicker: zhHantSettings.modelPicker,
  modelVisibility: zhHantSettings.modelVisibility,
  shell: zhHantChrome.shell,
  rightSidebar: zhHantChrome.rightSidebar,
  preview: zhHantArtifacts.preview,
  interfaceMode: {
    title: '',
    hint: ' Hermes ',
    sessionNote: '',
    simple: {
      label: '',
      description: ' Hermes '
    },
    advanced: {
      label: '',
      description: ''
    },
    actions: {
      switchToAdvanced: '',
      switchToSimple: '',
      currentlySimple: '',
      currentlyAdvanced: ''
    }
  },
  zones: zhHantChrome.zones,
  contextMenu: zhHantChrome.contextMenu,
  assistant: zhHantAssistant.assistant,
  prompts: zhHantChat.prompts,
  desktop: zhHantChat.desktop,
  errors: zhHantDiagnostics.errors,
  tips: zhHantChat.tips,
  ui: zhHantCommon.ui,
  pageDescriptions: {
    library: '',
    agent: '',
    providers: ' AI ',
    toolsKeys: '',
    mainModel: '',
    behavior: '',
    projectsDiscovery: ' Hermes '
  },
  freeTier: {
    offer: {
      heading: ' Hermes',
      body: ' Hermes  Nous ',
      signIn: '',
      notNow: ''
    }
  }
} satisfies TranslationOverrides

export const zhHant = defineLocale(zhHantOverrides)
