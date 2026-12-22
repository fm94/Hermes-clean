import type { RedesignOverlay } from './types'

// Traditional Chinese wording for the redesigned shell: only the keys whose text differs from the base catalog.
export const zhHantRedesign: RedesignOverlay = {
  inbox: {
    emptyDesc: '',
    newResultsTitle: (count: number) => `${count} `
  },
  sharedMetrics: {
    collectedReliability:
      '',
    collectedMilestones: '',
    collectedUsage: '',
    sending:
      'Hermes  Nous ID Hermes ',
    sendDesc: ' ID',
    consentBody:
      'Hermes ',
    collectedActivity: ''
  },
  common: {
    bots: ''
  },
  boot: {
    steps: {
      connectingGateway: '',
      loadingSessions: ''
    },
    errors: {
      gatewayConnectionLost: '',
      gatewayConnectionLostDetail: '',
      gatewaySignInRequired: ''
    },
    failure: {
      description: 'Hermes ',
      remoteTitle: '',
      remoteDescription: '',
      useLocalGateway: '',
      gatewaySettings: '',
      remoteSignInHint: signInLabel =>
        `${signInLabel}`,
      remoteFailureHint: ' URL ',
      cloudDownTitle: 'Nous Cloud ',
      cloudDownDescription:
        ' Nous ——',
      signedInMessage: '…',
      signInToRemoteGateway: ''
    }
  },
  notifications: {
    errors: {
      gatewayAuthFailed:
        ' Hermes '
    },
    voice: {
      couldNotStartSession: ''
    },
    native: {
      inputBody: '',
      turnDoneTitle: ''
    }
  },
  promptNotices: {
    desktopCommands: {
      agentsEmpty: '',
      subagentsHeader: (count: string) => `${count}`,
      subagentFallback: '',
      configFooter: ' `hermes config edit`  config.yaml',
      saveLegacyRefused:
        ' JSON  Hermes /save JSON',
      savedOnHost: (path: string) => `${path}`,
      exportRemote:
        '/export  `hermes profile export`',
      importRemote:
        '/import  `hermes profile import <archive>`',
      historyHermes: '',
      checkpointsDisabled: ' config.yaml  checkpoints.enabled',
      backupUsage: '/backup export [agent] | /backup import — /backup snapshot '
    },
    sessionCommands: {
      busy: (command: string) =>
        ` — Stop  Ctrl+C /${command}`,
      busyCompressing: (command: string) => ` —  /compress /${command}`,
      titleSet: (title, queued) => `${title}${queued ? '' : ''}`,
      titleCleared: ''
    }
  },
  sendDiagnostics: {
    privacyNotice:
      ' Nous  API  — Hermes  512 KB Nous  Discord 14 '
  },
  settings: {
    subpages: {
      modelMoa: '',
      advancedRuntime: '',
      advancedDelegation: '',
      gatewayConnection: '',
      appearanceChatDisplay: ''
    },
    pluginPages: {
      agentSettings: ''
    },
    nav: {
      gateway: '',
      sessions: ''
    },
    plugins: {
      installModal: {
        partialInstall: sha =>
          sha
            ? ` ${sha}`
            : '',
        nextChat: ''
      }
    },
    vault: {
      blurb:
        ' GitHub——',
      emptyDesc: '',
      addDescription: '',
      sources: {
        blurb:
          '',
        lockedDesc: '',
        unlockDescription: ''
      },
      otpHint: ''
    },
    notifications: {
      completionSoundDesc: '',
      kinds: {
        input: {
          description: ''
        },
        inbox: {
          label: '',
          description: ''
        }
      }
    },
    searchPlaceholder: {
      gateway: '…',
      sessions: '…'
    },
    appearance: {
      themeProfileNote: profile => `${profile}——`,
      chatTextScaleTitle: '',
      intro: '',
      sessionDensityTitle: '',
      sessionDensityDesc: '',
      tabStripDesc: '',
      chatFontTitle: '',
      chatFontDesc: ' OpenDyslexic ',
      backdropTitle: '',
      textDirectionDesc:
        '',
      reactionsDesc: 'iMessage  — ',
      tipsDesc:
        '30',
      toursDesc: '30',
      fileBrowserDesc: '',
      resumeLastSessionDesc: '',
      pet: {
        intro:
          ' petdex ——'
      }
    },
    uninstallSection: {
      options: {
        gui: {
          description: 'Hermes ',
          title: ' GUI',
          consequence: ' GUI'
        },
        lite: {
          title: ' GUI ',
          description: ' Hermes ',
          consequence: ' GUI  Hermes '
        },
        full: {
          description: '——',
          consequence: '—— GUIHermes '
        }
      }
    },
    about: {
      channel: {
        backendTitle: '',
        heldBody: (v: string) =>
          ` ${v}  ${v}  Hermes Hermes `
      }
    },
    gateway: {
      loading: '...',
      unavailableTitle: '',
      unavailableDesc: ' IPC ',
      webappHostDesc:
        'Webapp  Hermes Desktop ',
      webappOauthPaste: {
        description: ''
      },
      webAccess: {
        pendingOn: 'Hermes ',
        pendingOff: ' Hermes ',
        unavailableDetail: reason => `Hermes ${reason}`,
        restartBusy: ' Hermes  Hermes',
        restartFailed: ' Hermes  Hermes',
        restartFailedBecause: reason => `Hermes ${reason}`,
        startTimedOut: 'Hermes  90 ',
        stopTimedOut: 'Hermes  90 ',
        startStages: {
          restarting: ' Hermes '
        },
        restartGateway: ' Hermes'
      },
      title: '',
      intro: ' Hermes',
      localTitle: '',
      localDesc: ' Hermes',
      cloudDesc: '',
      remoteDesc: ' Hermes',
      sshDesc: ' SSH ',
      remoteTitle: '',
      probing: '…',
      probeError: ' URL',
      authSignedInPassword: '',
      authSignedInOauth: ' OAuth',
      authNeedsPassword: '',
      authNeedsOauth: provider => ` OAuth ${provider} `,
      plainTextConfirmTitle: ' Token',
      keychainEncryptionDesc:
        ' Token Keychain AccessGNOME Keyring  Windows DPAPI——',
      diagnosticsDesc: ' desktop.logHermes ',
      incompleteTitle: '',
      restartingTitle: '',
      savedTitle: '',
      reachableTitle: '',
      signedOutMessage: '',
      failedLoad: '',
      testFailed: '',
      applyFailed: '',
      saveFailed: '',
      webappHostTitle: 'Hermes ',
      envOverrideTitle: ' Hermes ',
      plainTextConfirmDesc:
        ' Token Linux  GNOME Keyring  KWallet',
      plainTextStoredDesc:
        ' Token Linux  GNOME Keyring  KWallet'
    },
    profileScope: {
      editsProfile: profile => `${profile}`
    },
    model: {
      moaTitle: 'Mixture of Agents',
      moaDescription:
        '——',
      tasks: {
        review: {
          hint: '/review '
        },
        profile_describer: {
          label: '',
          hint: ''
        },
        title_generation: {
          hint: ''
        },
        voice_chat: {
          label: ''
        }
      },
      subagents: {
        inherit: '',
        modelOnly: '',
        providerLabel: '',
        modelLabel: '',
        customProviderLabel: '',
        parentModel: '',
        parentModelWarning:
          '',
        routing: {
          settingsTitle: '',
          intro: '',
          modes: {
            default: {
              description: ''
            },
            model_map: {
              description: ''
            },
            profile_routes: {
              label: '',
              description: ''
            }
          },
          pluginMissing: ' Advanced Delegation ',
          pluginDisabled: 'Advanced Delegation ',
          modeFailed: '',
          loadFailed: '',
          blockedDetail: ' Hermes ',
          blockedMissing: ' Advanced Delegation ',
          blockedDisabled: ' Advanced Delegation ',
          blockedNotLoaded: 'Hermes  Advanced Delegation  Hermes ',
          blockedUnavailable: label => `${label} `,
          blockedUnregistered: name => `${name}`,
          modelRoutesEmpty: '',
          deleteConfirmBody: '',
          dialogDesc: '',
          nameHint: '',
          descriptionHint: '',
          effortInherit: '',
          profileRoutesTitle: '',
          profileRoutesHint: '',
          profileEmpty: '',
          profileMissing: name => `${name}`,
          inactiveModelMap: route => `${route}`,
          inactiveProfiles: profile => `${profile}`,
          inactiveModelMapNoDefault: '',
          inactiveProfilesNoDefault: '',
          inactivePlugin: label => `${label} `
        }
      },
      appliesDesc: ''
    },
    billing: {
      errors: {
        remoteSpendingReconnect: who => `${who}  → `,
        sessionRevoked: {
          message: ' → '
        },
        transport: {
          message: ' Hermes '
        }
      }
    },
    toolsets: {
      browserRealProfile: {
        description:
          ' Cookie ',
        prompt: {
          body: ''
        },
        enabledMessage: '',
        disabledMessage: ''
      },
      terminalBackend: {
        selectedMessage: backend => ` ${backend} `,
        needsSetupConfirmDescription: detail => `${detail} `,
        needsSetupConfirmDescriptionGeneric:
          ''
      }
    },
    fieldLabels: {
      'agent.maxTurns': '',
      'delegation.model': '',
      'delegation.provider': '',
      'delegation.maxIterations': '',
      'delegation.maxConcurrentChildren': '',
      'delegation.childTimeoutSeconds': '',
      'delegation.reasoningEffort': '',
      'voice.voiceChatMode': ''
    },
    fieldDescriptions: {
      'browser.useRealProfile':
        'Hermes Cookie Chromium —— Chromium ChromeEdgeVendorayVendoray OriginChromium Chromium ',
      model: '',
      'display.personality': '',
      'memory.memoryEnabled': '',
      'stt.echoTranscripts': ' 🎙️ '
    },
    sections: {
      chat: ''
    },
    memoryLayers: {
      selectedDesc: current => ` ${current}`,
      noProviderDesc: '  ›  ',
      providerDesc: name => `${name} `,
      builtinDesc:
        'MEMORY.md  USER.md   ›  '
    },
    sessions: {
      loading: '…',
      archivedTitle: '',
      archivedIntro: ' Alt/⌥+Shift ',
      emptyArchivedDesc: '',
      defaultDirDesc: '',
      failedLoad: ''
    }
  },
  skills: {
    lockHint: '',
    unlockedHint: '',
    plugins: {
      halfAgentIn: (profile: string) => ` ${profile}`,
      pageBlurb: ' — ',
      autoUpdateTip: (hours: number) =>
        `Hermes  ${hours} `
    },
    remotePluginHint: '',
    openAgentSettings: '',
    appliesToNewSessions: name => `${name} `,
    bulkUpdated: count => ` ${count} `,
    changesApplyNewSessions: '',
    openToolLibrary: ''
  },
  gatewayGroupOpen: {
    lookupFailed: ''
  },
  agents: {
    close: '',
    subtitle: '',
    emptyTitle: '',
    emptyDesc: '',
    moreAgents: count => ` ${count} `,
    steerPlaceholder: '',
    requestRejected: '',
    agentsCount: count => `${count} `
  },
  commandCenter: {
    sectionEntries: {
      system: {
        detail: '/'
      },
      sessions: {
        title: '',
        detail: ''
      }
    },
    gatewayRunning: '',
    gatewayStopped: '',
    restartGateway: ' Hermes',
    gatewayRestartFailed: 'Hermes ',
    sharedGatewayRestartTitle: ' Hermes',
    sharedGatewayRestartDescription: bots => `${bots}`,
    sharedGatewayRestarted: count => ` Hermes ${count} `,
    searchPlaceholder: '',
    goToSession: '',
    archivedChats: '',
    sections: {
      sessions: ''
    },
    nav: {
      newChat: {
        title: '',
        detail: ''
      },
      artifacts: {
        title: ''
      }
    },
    providerSessions: '',
    pinSession: '',
    unpinSession: '',
    exportSession: '',
    deleteSession: '',
    noSessions: '',
    hermesActiveSessions: (version, count) => `Hermes ${version} ·  ${count}`,
    statSessions: ''
  },
  messaging: {
    states: {
      gateway_stopped: ''
    },
    hintPendingRestart: ' Hermes ',
    sharedListenerUrl: ' Hermes ',
    hintGatewayStopped: ' Hermes ',
    gatewayStopped: '',
    restartToApply: ' Hermes ',
    restartToReconnect: ' Hermes ',
    appliedLive: ' Hermes',
    connectingLive: ' Hermes ',
    restartNeeded: ' Hermes ',
    restartFailedManual: 'Hermes  —  Hermes ',
    relayLink: {
      intro: (platform: string) =>
        `${platform}  Hermes  ${platform} `,
      linked: (platform: string) => `${platform} `,
      managedNote: (platform: string) =>
        ` Team Gateway  Hermes  ${platform}  Hermes  GATEWAY_RELAY_ALLOW_DIRECT_PLATFORMS=true`,
      managedIntro: ' Nous Portal '
    },
    telegramQr: {
      savedRestarting: 'Telegram Hermes …',
      savedRestartFailed: detail => `Telegram Hermes ${detail}`
    },
    fieldCopy: {
      DISCORD_HOME_CHANNEL: {
        help: ''
      },
      VENDORBB_HOME_CHANNEL: {
        help: ''
      }
    }
  },
  profiles: {
    close: '',
    title: '',
    count: count => `${count} `,
    search: '…',
    loading: '…',
    newProfile: '',
    importProfile: '…',
    exportProfile: '…',
    imported: '',
    exported: '',
    failedImport: '',
    failedExport: '',
    exportNeedsHost: name => ` Hermes hermes profile export ${name}`,
    allProfiles: '',
    showAllProfiles: '',
    manageProfiles: '…',
    remoteOverride: {
      description: ' Hermes ',
      collisionWarning: (label: string) => `${label}`,
      confirmTitle: '',
      savedTitle: '',
      menuItem: '…',
      title: (profile: string) => ` ${profile} `,
      confirmNote: (profile: string, host: string) =>
        `${profile}  ${host} `,
      authFailedTitle: ''
    },
    defaultProfile: '',
    defaultDescription: ' Hermes ',
    failedSetDefault: '',
    noProfiles: '',
    selectPrompt: '',
    refresh: '',
    refreshing: '',
    soulDesc: '',
    soulMissing: ' SOUL.md config.yaml ',
    soulPlaceholder: mode => `\n${mode}`,
    deleteTitle: '',
    createDesc: '',
    cloneFromDesc: ' SOUL.md',
    cloneFromDefault: '',
    cloneFromDefaultDesc: ' SOUL.md',
    invalidName: hint => `${hint}`,
    createAction: '',
    renameTitle: '',
    renameDescPrefix: ' ',
    failedLoad: '',
    failedDelete: '',
    failedCreate: '',
    failedRename: '',
    fleet: {
      localDevice: '—— Hermes ',
      installDeviceDesc: ' Hermes'
    },
    created: '',
    renamed: '',
    deleted: ''
  },
  cron: {
    close: '',
    title: '',
    count: count => `${count} `,
    search: '…',
    loading: '…',
    newCron: '',
    emptyDescNew: '',
    emptyTitleNew: '',
    actionsTitle: '',
    edit: '',
    deleteTitle: '',
    resumed: '',
    paused: '',
    triggered: '',
    deleted: '',
    created: '',
    updated: '',
    failedLoad: '',
    failedUpdate: '',
    failedTrigger: '',
    failedDelete: '',
    failedSave: '',
    editTitle: '',
    createTitle: '',
    createDesc: ' cron  15 ',
    promptPlaceholder: '',
    scriptOnlyEditHint: ' AI  ID',
    createAction: '',
    tabs: {
      jobs: ''
    },
    blueprints: {
      dialogDesc: '',
      scheduled: ''
    },
    resume: '',
    pause: ''
  },
  sidebar: {
    filter: {
      profile: ''
    },
    gatewayGroups: {
      grouping: '',
      aliasHint: ''
    },
    hidePinnedDetails: '',
    showPinnedDetails: '',
    profileRail: '',
    nav: {
      cron: '',
      'new-session': '',
      artifacts: ''
    },
    cronJobs: '',
    projects: {
      createdInPreviousContext: 'IDEA.md ',
      showAllSessions: '',
      showAllCount: count => ` ${count} `
    },
    row: {
      ownedByProfile: profile => `${profile}`,
      copyIdFailed: ' ID',
      sessionActions: '',
      sessionRunning: '',
      renameTitle: '',
      untitledPlaceholder: '',
      deleteTitle: '',
      deleted: '',
      untitledChat: id => ` ${id}`
    },
    searchAria: '',
    searchPlaceholder: '…',
    noMatch: query => `${query}`,
    sessions: '',
    groupAriaGrouped: '',
    groupAriaUngrouped: '',
    showSessions: '',
    groupTitleGrouped: '',
    allPinned: '',
    shiftClickHint: 'Shift + ',
    projectEmpty: '',
    projectLoadFailed: '',
    noSessions: '',
    noFilterMatches: '',
    newSessionIn: label => ` ${label} `
  },
  composer: {
    commandDescs: {
      '/retry': '',
      '/export': '',
      '/import': '',
      '/agents': '',
      '/review': 'PR',
      '/profile': '',
      '/browser': ' [connect|disconnect|status]',
      '/platform': '',
      '/clear': '',
      '/resume': '',
      '/new': '',
      '/topic': ' Telegram ',
      '/title': '',
      '/handoff': '',
      '/branch': '',
      '/bg': '',
      '/goal': '',
      '/heartbeat': '',
      '/loop': '',
      '/status': '',
      '/learn': 'URL',
      '/model': ''
    },
    queueLostDiscardTip: 'Hermes ',
    newSessionPlaceholders: [
      '',
      '',
      '',
      '',
      '',
      '',
      ''
    ],
    attachUrlDesc: '',
    queueDroppedBody: '',
    dropSession: '',
    browseAllSessions: '…',
    sessionControls: ''
  },
  statusStack: {
    agents: '',
    subagents: count => `${count} `,
    control: {
      waitSession: target => ` ${target}`,
      loopDeferredNotice: '',
      continuationBusy: ' — Stop  Esc',
      controlUnavailable: msg => `: ${msg}`
    },
    coding: {
      agentShip: ' PR'
    }
  },
  updates: {
    bundleOutOfSyncDesc:
      'Hermes ,——,(),',
    bundleSwapPendingDesc: ' Hermes ',
    applyStatus: {
      noReturn: '—— Hermes '
    }
  },
  install: {
    setupChoiceDesc: ' Hermes  Hermes',
    remoteSetupDesc: ' URLHermes Desktop ',
    remoteUrlTitle: ' URL',
    remoteUrlDesc: ' Hermes  URL https://',
    probing: '...',
    probeError: ' Hermes ',
    authNeedsOauth: provider => ` ${provider} `,
    enterUrlFirst: ' URL',
    tokenDesc: ' .env ',
    incompleteSignInTest: ' OAuth ',
    incompleteTokenTest: '',
    connectExistingDesc: ''
  },
  shell: {
    gatewayMenu: {
      gateway: '',
      reconnectGateway: '',
      machineSettings: '',
      restartTitle: ' Hermes',
      switchToMachine: '',
      restartBody: ''
    },
    approvalMode: {
      perProfile: '',
      perProfileDescription: ''
    },
    statusbar: {
      gateway: '',
      messagingStopped: '',
      gatewayTitle: '',
      agents: '',
      closeAgents: '',
      openAgents: '',
      subagents: count => `${count} `,
      cron: '',
      openCron: '',
      contextUsagePanel: {
        categories: {
          subagent_definitions: ''
        }
      }
    }
  },
  rightSidebar: {
    terminalGatewayRemoved: '',
    terminalGatewayRemovedBody: '',
    terminalGatewayNoShellBody: ' Shell ',
    terminalGatewayTooOldBody:
      ' Hermes  Hermes',
    terminalGatewayUnresolvedBody: 'Desktop ',
    addToChat: ''
  },
  preview: {
    saveScopeChanged: '',
    web: {
      remoteLoopback:
        '',
      restarting: '...',
      askRestart: '',
      lookingRestart: taskId => ` (${taskId})`,
      restartingMessage: '',
      blankPageBody: '',
      finishedRestarting: message => `${message ? `${message}` : ''}`,
      restartFailedMessage: '',
      stillWorking: ''
    },
    console: {
      sendEntry: '',
      sendToChat: '',
      sentTitle: ''
    }
  },
  assistant: {
    thread: {
      errorCodes: {
        cron_session_read_only: {
          title: '',
          body: ''
        },
        no_reply: {
          body: ''
        },
        context_overflow: {
          title: ''
        },
        format_error: {
          body: provider => `${provider} `
        },
        loop_error: {
          title: ''
        },
        session_read_only: {
          title: '',
          body: ' Hermes '
        },
        workspace_unavailable: {
          title: '',
          body: 'Move to project'
        },
        launch_credentials_unavailable: {
          title: ' API ',
          body: ' API '
        },
        agent_init_failed: {
          title: '',
          body: provider => `Hermes  ${provider}`
        },
        SESSION_NOT_OWNED: {
          title: '',
          body: ' Hermes '
        },
        free_tier_disabled: {
          title: '',
          body: ' Nous '
        },
        free_tier_refused: {
          title: ''
        }
      },
      loadingSession: '',
      loadingResponse: '',
      branchNewChat: '',
      errorLayers: {
        generic: '',
        runtime: ''
      },
      errorLayerBodies: {
        generic: ''
      },
      errorStartNewChatLink: '',
      errorStartNewSession: '',
      errorOauthExpired: provider => ` ${provider} `
    },
    approval: {
      access: {
        alwaysDescription: 'Hermes '
      },
      network: {
        alwaysDescription: 'Hermes '
      },
      gatewayDisconnected: '',
      allowSession: '',
      alwaysDescription: pattern =>
        `${pattern}~/.hermes/config.yaml`
    },
    clarify: {
      gatewayDisconnected: '',
      notDelivered: ''
    },
    catalogInstall: {
      targetProfile: profile => ` ${profile}`
    },
    tool: {
      titles: {
        cronjob: {
          done: '',
          pending: '',
          pendingAction: ''
        },
        session_search_recall: {
          done: '',
          pending: ''
        }
      }
    },
    themePicker: {
      basicDetail: ''
    }
  },
  prompts: {
    gatewayDisconnected: '',
    sudoDesc: ' sudo ',
    sudoCommandUnavailable: '',
    sudoInstallDesc:
      ' sudo TigerVNC + Xfce',
    vaultUnlockDesc: name =>
      ` ${name} —— ${name}`,
    secretDesc: '',
    vaultSaveDesc: origin =>
      ` ${origin} `,
    vaultCodeDesc: site =>
      `${site} `,
    vaultCodeFootnote: ' → '
  },
  desktop: {
    profileStatus: current => `${current} /profile <name> `,
    unknownProfile: '',
    noProfileNamed: (target, available) => `${target}${available}`,
    newChatsProfile: name => ` ${name}`,
    setProfileFailed: '',
    resumeStrandedBody: ' Hermes ',
    poolSlotTimeoutBody:
      '→',
    handoff: {
      timedOut: ' Hermes `hermes gateway` '
    },
    sessionUnavailable: '',
    createSessionFailed: '',
    yoloArmed: ' YOLO',
    yoloSystem: active => ` YOLO ${active ? '' : ''}`,
    resumeStrandedTitle: '',
    branchNeedsChat: '',
    sessionBusy: '',
    branchStopCurrent: '',
    cwdStagedMessage: '',
    sessionExported: '',
    sessionExportFailed: '',
    sessionOpenFailed: '',
    sessionReconnectFailed: ''
  },
  tips: {
    items: {
      messaging: {
        text: ' TelegramDiscordSlack  — ',
        title: ''
      },
      cron: {
        title: '',
        text: ' cron '
      },
      profiles: {
        title: '',
        text: ''
      },
      skills: {
        text: ''
      },
      artifacts: {
        title: '',
        text: ''
      },
      'command-palette': {
        text: ''
      }
    }
  },
  keybinds: {
    actions: {
      'agents.new': ''
    }
  },
  firstRun: {
    guide: {
      upgradeRequired:
        ' Hermes  hermes update Hermes',
      intro: ''
    },
    intro: {
      greeting: ''
    }
  },
  catalog: {
    installDescription: '',
    installHint: ''
  },
  sessionImport: {
    action: '',
    search: '',
    scanError: '',
    emptyHelp: ' Vendorb Code  Respapi ',
    searchHelp: '',
    more: '',
    chooseHelp: ' Hermes '
  },
  titlebar: {
    searchTitle: '',
    unreadSessions: count => (count === 1 ? '1 ' : `${count} `)
  },
  skillDeepLink: {
    installDescription: ''
  },
  starmap: {
    emptyDesc: ''
  },
  artifacts: {
    search: '…',
    refresh: '',
    refreshing: '',
    indexing: '',
    noArtifactsTitle: '',
    noArtifactsDesc: '',
    failedLoad: '',
    colSession: '',
    chat: ''
  },
  artifactPreview: {
    missingTitle: '',
    missingBody: ''
  },
  onboarding: {
    headerTitle: '',
    headerDesc: '',
    flowSubtitles: {
      external: ''
    }
  },
  interfaceMode: {
    hint: '',
    simple: {
      description: ''
    }
  },
  zones: {
    newSessionTab: ''
  },
  errors: {
    boundaryDesc: ''
  }
}
