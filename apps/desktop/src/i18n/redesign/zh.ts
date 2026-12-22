import type { RedesignOverlay } from './types'

// Simplified Chinese wording for the redesigned shell: only the keys whose text differs from the base catalog.
export const zhRedesign: RedesignOverlay = {
  inbox: {
    emptyDesc: '“”',
    newResultsTitle: (count: number) => `${count} `
  },
  sharedMetrics: {
    collectedReliability:
      '',
    collectedMilestones: '',
    collectedUsage: '',
    sending:
      'Hermes  Nous  ID Hermes ',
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
      description: ' Hermes ',
      remoteTitle: '',
      remoteDescription: '',
      useLocalGateway: '',
      gatewaySettings: '',
      remoteSignInHint: signInLabel =>
        `${signInLabel}`,
      remoteFailureHint: '“” URL ',
      cloudDownTitle: 'Nous Cloud ',
      cloudDownDescription:
        ' Nous ——',
      signedInMessage: '…',
      signInToRemoteGateway: ''
    }
  },
  notifications: {
    errors: {
      gatewayAuthFailed: ' Hermes “”'
    },
    voice: {
      couldNotStartSession: '',
      liveEnded: '',
      liveEndedConnectionLost: '',
      liveEndedClosed: '',
      liveDelegationFailed: '',
      liveUnavailable: reason => `${reason}`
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
      configFooter: '“” Hermes  `hermes config edit`  config.yaml',
      saveLegacyRefused:
        ' JSON  Hermes /save JSON',
      savedOnHost: (path: string) => `${path}`,
      exportRemote:
        '/export  Hermes  `hermes profile export`',
      importRemote:
        '/import  Hermes  `hermes profile import <archive>`',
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
      ' Nous  API  — Hermes  512 KB Nous  Discord 14 ',
    doneDescription: ''
  },
  keybinds: {
    categories: {
      profiles: '',
      session: ''
    },
    actions: {
      'nav.profiles': '',
      'nav.cron': '',
      'view.toggleProfileRail': '',
      'profile.default': '',
      'profile.switch.1': ' 1',
      'profile.switch.2': ' 2',
      'profile.switch.3': ' 3',
      'profile.switch.4': ' 4',
      'profile.switch.5': ' 5',
      'profile.switch.6': ' 6',
      'profile.switch.7': ' 7',
      'profile.switch.8': ' 8',
      'profile.switch.9': ' 9',
      'profile.switch.10': ' 10',
      'profile.switch.11': ' 11',
      'profile.switch.12': ' 12',
      'profile.switch.13': ' 13',
      'profile.switch.14': ' 14',
      'profile.switch.15': ' 15',
      'profile.switch.16': ' 16',
      'profile.switch.17': ' 17',
      'profile.switch.18': ' 18',
      'profile.next': '',
      'profile.prev': '',
      'profile.toggleAll': '',
      'profile.create': '',
      'agents.new': '',
      'nav.artifacts': '',
      'session.new': '',
      'session.newTab': '',
      'session.next': '',
      'session.prev': '',
      'session.slot.1': ' 1',
      'session.slot.2': ' 2',
      'session.slot.3': ' 3',
      'session.slot.4': ' 4',
      'session.slot.5': ' 5',
      'session.slot.6': ' 6',
      'session.slot.7': ' 7',
      'session.slot.8': ' 8',
      'session.slot.9': ' 9',
      'session.focusSearch': '',
      'session.togglePin': '/',
      'session.archive': '',
      'conversation.scrollPageUp': '',
      'conversation.scrollPageDown': '',
      'view.toggleSidebar': ''
    }
  },
  settings: {
    subpages: {
      gatewayConnection: '',
      appearanceChatDisplay: ''
    },
    nav: {
      gateway: '',
      sessions: ''
    },
    plugins: {
      installModal: {
        partialInstall: sha =>
          sha
            ? ` ${sha}“”`
            : '“”',
        profileLabel: '',
        desktopTargetFromPackage: ' — ',
        nextChat: ''
      }
    },
    vault: {
      addDescription: '',
      otpHint: '“”'
    },
    searchPlaceholder: {
      gateway: '…',
      sessions: '…'
    },
    appearance: {
      themeProfileNote: profile => `${profile}——`,
      chatTextScaleTitle: '',
      sessionDensityTitle: '',
      sessionDensityDesc: '',
      tabStripDesc: '',
      chatFontTitle: '',
      chatFontDesc: ' OpenDyslexic ',
      backdropTitle: '',
      textDirectionDesc:
        '“”',
      reactionsDesc: 'iMessage  — ',
      tipsDesc: '30',
      toursDesc: '30',
      fileBrowserDesc: '',
      resumeLastSessionTitle: '',
      resumeLastSessionDesc: '',
      pet: {
        intro:
          ' petdex ——'
      }
    },
    uninstallSection: {
      options: {
        full: {
          description: '——',
          consequence: '——Hermes '
        },
        gui: {
          description: 'Hermes '
        },
        lite: {
          description: ' Hermes ',
          consequence: ' Hermes '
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
    connections: {
      title: '',
      intro: 'SSH  Hermes Cloud  Hermes ',
      stagedNote: '“”',
      launchModeTitle: '',
      launchModeDesc: '“”',
      searchPlaceholder: '…',
      noSearchResults: '',
      kindRemote: '',
      kindRemoteDesc: ' HTTP(S)  Hermes ——Tailscale ',
      urlTitle: ' URL',
      headersTitle: '',
      headersDesc:
        ' HTTP  WebSocket —— Qvendh Access CF-Access-Client-Id / CF-Access-Client-Secret Hermes AuthorizationCookieHost ',
      duplicateUrl: (label: string) => ` URL “${label}”`
    },
    managedUpdates: {
      intro:
        ' SSH ',
      progress: '…',
      scopesRestored: (profiles: string) => `${profiles}`,
      scopeNotRestored: (profile: string, error: string) => `“${profile}”${error}`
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
        restartBusy: ' Hermes “ Hermes”',
        restartFailed: ' Hermes “ Hermes”',
        restartFailedBecause: reason => `Hermes ${reason}`,
        startTimedOut: 'Hermes  90 ',
        stopTimedOut: 'Hermes  90 ',
        startStages: {
          restarting: ' Hermes '
        },
        restartGateway: ' Hermes'
      },
      title: '',
      intro: ' Hermes ',
      localTitle: '',
      localDesc: ' Hermes',
      cloudDesc: '',
      remoteDesc: ' Hermes',
      sshDesc: ' SSH ',
      remoteTitle: '',
      remoteAuthHint: ' OAuth  token',
      probing: '…',
      probeError: ' URL',
      authSignedInPassword: '',
      authSignedInOauth: ' OAuth',
      authNeedsPassword: '',
      authNeedsOauth: provider => ` OAuth ${provider} `,
      plainTextConfirmTitle: '',
      keychainEncryptionDesc:
        ' token Keychain AccessGNOME Keyring  Windows DPAPI——',
      diagnosticsDesc: ' desktop.log Hermes ',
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
      incompleteToken: ' URL  token',
      incompleteTokenTest: ' URL  token'
    },
    profileScope: {
      editsProfile: profile => `“${profile}”`
    },
    model: {
      tasks: {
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
        routing: {
          modes: {
            profile_routes: {
              label: '',
              description: ''
            }
          },
          pluginMissing: ' Advanced Delegation ',
          pluginDisabled: 'Advanced Delegation ',
          blockedDisabled: ' Advanced Delegation ',
          profileRoutesTitle: '',
          profileRoutesHint: '',
          profileEmpty: '',
          profileMissing: name => `${name}`,
          inactiveProfiles: profile => `“${profile}”`,
          inactiveProfilesNoDefault: ''
        }
      },
      appliesDesc: ''
    },
    billing: {
      errors: {
        remoteSpendingReconnect: who => `${who} “ → ”`,
        sessionRevoked: {
          message: '“ → ”'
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
      modelSelectedMessage: model => `${model} `,
      terminalBackend: {
        selectedMessage: backend => ` ${backend} `,
        needsSetupConfirmDescription: detail => `${detail} `,
        needsSetupConfirmDescriptionGeneric:
          ''
      }
    },
    notifications: {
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
    fieldLabels: {
      'voice.voiceChatMode': ''
    },
    fieldDescriptions: {
      'display.personality': '',
      'memory.memoryEnabled': '',
      'stt.echoTranscripts': ' 🎙️ '
    },
    memoryLayers: {
      selectedDesc: current => ` ${current}`,
      noProviderDesc: '  ›  ',
      providerDesc: name => `${name} `,
      builtinDesc:
        'MEMORY.md  USER.md  Hermes   ›  '
    },
    localModels: {
      quickstartDetail: (model, size) =>
        `${model} ${size}`,
      quickstartDetailReady: model => ` ${model} `,
      quickstartDoneToast: model => `${model} ——`
    },
    sessions: {
      loading: '…',
      archivedTitle: '',
      autoArchiveTitle: '',
      autoArchiveDesc:
        '——',
      defaultDirDesc: ' home ',
      failedLoad: ''
    }
  },
  skills: {
    plugins: {
      agentTitle: '',
      agentBlurb: ' Hermes ',
      pageBlurb: ' — ',
      halfDesktopHint: '',
      halfAgent: '',
      halfAgentIn: (profile: string) => ` ${profile}`,
      kindAgent: '',
      kindBoth: ' + ',
      installAgentHereTip: (profile: string) =>
        ` ${profile}`,
      installAgentHereNoOrigin:
        ' git  Git ',
      empty: '',
      loadFailed: '',
      alreadyInstalled: (name: string) => `${name} `,
      updated: (name: string) => `${name}  Hermes `,
      autoUpdateTip: (hours: number) =>
        `Hermes  ${hours} `,
      uninstallConfirmBody: (name: string, profile: string) =>
        ` ${profile}  Git `,
      uninstalled: (name: string) => `${name}  Hermes `,
      defaultProfile: ''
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
    sharedGatewayRestarted: count => `Hermes ${count} `,
    searchPlaceholder: '',
    goToSession: '',
    newSessionInProject: project => ` ${project} `,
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
    exportSession: '',
    deleteSession: '',
    noSessions: '',
    hermesActiveSessions: (version, count) => `Hermes ${version} ·  ${count}`,
    statSessions: '',
    maintenance: {
      backupDesc: ''
    }
  },
  messaging: {
    states: {
      gateway_stopped: ''
    },
    hintPendingRestart: ' Hermes ',
    sharedListenerUrl: '',
    hintGatewayStopped: ' Hermes ',
    gatewayStopped: '',
    restartToApply: ' Hermes ',
    restartToReconnect: ' Hermes ',
    appliedLive: ' Hermes',
    connectingLive: '',
    restartNeeded: ' Hermes ',
    restartFailedManual: 'Hermes  —  Hermes ',
    relayLink: {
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
        help: 'bot '
      },
      VENDORBB_HOME_CHANNEL: {
        help: ''
      }
    }
  },
  webhooks: {
    disabledBody:
      'Webhook  HTTP  TelegramDiscordSlack ',
    restarting: 'Hermes …',
    restartNeeded: 'Webhook  Hermes ',
    restartGateway: ' Hermes',
    restartFailed: (detail: string) => `Hermes ${detail}`,
    enabledRestarting: 'Webhook Hermes …'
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
    connectGateway: '…',
    fleet: {
      allOnGateway: '',
      gateway: gateway => `${gateway} `,
      localDevice: '—— Hermes ',
      installDeviceDesc: ' Hermes'
    },
    remoteOverride: {
      description: ' Hermes ',
      collisionWarning: (label: string) => `“${label}”`,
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
    soulPlaceholder: mode => ` / \n${mode}`,
    deleteTitle: '',
    createDesc: '',
    cloneFromDesc: ' SOUL.md',
    cloneFromDefault: '',
    cloneFromDefaultDesc: ' SOUL.md',
    createAction: '',
    renameTitle: '',
    renameDescPrefix: ' ',
    displayNameDesc: ' ID  "default"',
    created: '',
    renamed: '',
    deleted: '',
    failedLoad: '',
    failedDelete: '',
    failedCreate: '',
    failedRename: ''
  },
  cron: {
    close: '',
    title: '',
    count: count => `${count} `,
    search: '…',
    loading: '…',
    states: {
      scheduled: ''
    },
    newCron: '',
    emptyDescNew: '',
    emptyTitleNew: '',
    actionsTitle: '',
    resume: '',
    pause: '',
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
    editDesc: '',
    createDesc: ' Cron “ 15 ”',
    customScheduleLabel: '',
    promptScheduleRequired: '',
    scheduleRequired: '',
    scriptOnlyEditHint: ' AI  ID',
    createAction: '',
    tabs: {
      jobs: ''
    },
    blueprints: {
      subtitle: '',
      dialogDesc: '',
      scheduled: '',
      emptyDesc: ''
    }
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
      moveFailed: '',
      moveBusy: '',
      toggle: (label, open) => `${open ? '' : ''} ${label} `,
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
    noMatch: query => `"${query}"`,
    sessions: '',
    groupAriaGrouped: '',
    groupAriaUngrouped: '',
    showSessions: '',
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
      '/blueprint': ' blueprint ',
      '/platform': '',
      '/clear': '',
      '/resume': '',
      '/topic': ' Telegram ',
      '/title': '',
      '/handoff': '',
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
    voiceEngine: '',
    voiceEngineChained: ' + ',
    voiceEngineLive: 'GPT-Live',
    voiceEngineVendordLive: 'Vendord Live',
    voiceEngineVendoreLive: 'Vendore Voice',
    voiceEngineVendorzLive: 'Vendorz Realtime',
    voiceEngineChangeFailed: '',
    attachUrlDesc: '',
    queueDroppedBody: '',
    browseAllSessions: '…',
    sessionControls: ''
  },
  statusStack: {
    agents: '',
    subagents: count => `${count} `,
    control: {
      waitSession: target => ` ${target}`,
      loopDeferredNotice: '',
      dueWaitingForIdle: '',
      continuationBusy: ' — Stop  Esc',
      controlUnavailable: msg => `: ${msg}`
    },
    coding: {
      agentShip: ' PR',
      agentShipUnavailable: ''
    }
  },
  install: {
    setupChoiceDesc: ' Hermes  Hermes',
    setupChoiceDescLocal: ' Hermes Hermes ',
    remoteSetupDesc: ' URLHermes Desktop ',
    remoteUrlTitle: ' URL',
    remoteUrlDesc: ' Hermes  URL https://',
    probing: '...',
    probeError: ' Hermes ',
    authNeedsOauth: provider => ` ${provider} `,
    enterUrlFirst: ' URL',
    tokenDesc: ' .env ',
    incompleteSignInTest: ' OAuth ',
    incompleteTokenTest: ''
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
      },
      toggleSessionTimer: '',
      cacheHitRateTitle: ' —  token '
    }
  },
  rightSidebar: {
    terminalGatewayRemoved: '',
    terminalGatewayRemovedBody: '',
    terminalGatewayNoShellBody: ' Shell ',
    terminalGatewayTooOldBody: ' Hermes  Hermes',
    terminalGatewayUnresolvedBody: 'Desktop '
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
      finishedRestarting: message => `${message ? `: ${message}` : ''}`,
      restartFailedMessage: '',
      stillWorking: ''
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
          body: '“”'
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
        `“${pattern}” (~/.hermes/config.yaml)`
    },
    clarify: {
      gatewayDisconnected: '',
      notDelivered: ''
    },
    catalogInstall: {
      targetProfile: profile => ` ${profile}`
    },
    mcpSetup: {
      gatewayDisconnected: '',
      reloadFailed: ' MCP  — '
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
    secretDesc: '',
    vaultSaveDesc: origin =>
      ` ${origin} `,
    vaultCodeDesc: site =>
      `${site} `,
    vaultCodeFootnote: '“ → ”'
  },
  desktop: {
    profileStatus: current => `${current} /profile <name> “”`,
    unknownProfile: '',
    noProfileNamed: (target, available) => `“${target}”${available}`,
    newChatsProfile: name => ` ${name}`,
    setProfileFailed: '',
    resumeStrandedBody: ' Hermes ',
    poolSlotTimeoutBody:
      '“”→“”',
    handoff: {
      timedOut: ' Hermes `hermes gateway` '
    },
    sessionUnavailable: '',
    createSessionFailed: '',
    yoloSystem: active => ` YOLO ${active ? '' : ''}`,
    readOnlyTranscriptBody:
      '',
    readOnlyTranscriptSendBlocked: '——',
    resumeStrandedTitle: '',
    sessionBusy: '',
    cwdStagedMessage: '',
    sessionExported: '',
    sessionExportFailed: '',
    sessionOpenFailed: '',
    sessionReconnectFailed: ''
  },
  tips: {
    items: {
      cron: {
        title: '',
        text: ''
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
  intro: {
    stock: {
      none: [
        '',
        '',
        '',
        ' PR',
        ''
      ]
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
  connectors: {
    unavailable: '',
    disclaimer: '',
    namedAccount: (app, alias) => ` ${app}  ${alias}`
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
    colSession: ''
  },
  artifactPreview: {
    missingTitle: '',
    missingBody: ''
  },
  updates: {
    bundleSwapPendingDesc: ' Hermes ',
    applyStatus: {
      noReturn: '—— Hermes '
    }
  },
  onboarding: {
    headerTitle: ''
  },
  interfaceMode: {
    hint: '',
    simple: {
      description: ''
    }
  },
  zones: {
    closeRunningBody: '——',
    newSessionTab: ''
  }
}
