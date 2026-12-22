import { defineFieldCopy } from '@/app/settings/field-copy'

import type { TranslationOverrides } from './define-locale'
import { zhHantDelegationRouting } from './zh-hant_delegation_routing'
import { zhHantMemoryLayers } from './zh-hant_memory_layers'
import { zhHantPersonalities } from './zh-hant_personalities'
import { zhHantUpdateChannel } from './zh-hant_update_channel'

export const zhHantSettings = {
  language: {
    label: '',
    description: '',
    saving: '…',
    saveError: '',
    switchTo: '',
    searchPlaceholder: '…',
    noResults: ''
  },

  settings: {
    connections: {
      updateAllConfirmTitle: ' Hermes ',
      updateAllConfirmDesc: 'Hermes ',
      updateSkippedTargetChanged: '',
      updateUpToDate: '',
      updateAvailableShort: '',
      updateAllNothing: '',
      updateAllUnknown: ''
    },
    memoryLayers: zhHantMemoryLayers,
    personalities: zhHantPersonalities,
    subpages: {
      appearanceTheme: '',
      appearanceTypography: '',
      appearanceWindowLayout: '',
      appearanceChatDisplay: '',
      appearancePet: '',
      appearanceGeneral: '',
      modelMain: '',
      modelAuxiliary: '',
      modelMoa: '',
      modelFallbacks: '',
      chatBehavior: '',
      chatAttachments: '',
      workspaceProjects: '',
      workspaceShell: 'Shell ',
      workspaceFiles: '',
      safetyApprovals: '',
      safetyPrivacy: '',
      safetyCheckpoints: '',
      browserProfile: '',
      browserNetwork: '',
      memoryPersistent: '',
      memoryContext: '',
      voiceConversation: '',
      voiceTranscription: '',
      voiceSpeech: '',
      advancedRuntime: '',
      advancedTools: '',
      advancedTerminal: '',
      advancedOutput: '',
      advancedDelegation: '',
      advancedDesktop: '',
      gatewayConnection: '',
      gatewayDevices: '',
      gatewayManagedUpdates: '',
      gatewayManagedUpdatesUnavailable: ' SSH ',
      gatewayManagedUpdatesEmpty: ' SSH ',
      keyboardShortcuts: '',
      hudGesture: 'HUD ',
      screenCapture: '',
      notificationAlerts: '',
      notificationSounds: '',
      archivedSessions: '',
      defaultDirectory: '',
      vaultCredentials: '',
      vaultSources: '',
      appUpdates: '',
      uninstall: '',
      billingOverview: '',
      billingPlans: ''
    },
    plugins: {
      openFolder: '',
      installModal: {
        runInBackground: '',
        installUncertain:
          'Hermes ',
        installFromGit: ' Git ',
        reviewRepository: '',
        repoPlaceholder: 'https://github.com/owner/repo',
        toolsConnected: n => ` ${n} `,
        skillsReady: names => (names.length === 1 ? ` ${names[0]} ` : `${names.length} `),
        nextChat: '',
        serverNotConnected: (server, reason) => `MCP  ${server} ${reason ? `${reason}` : ''}`,
        verified: '',
        unverified: '',
        reviewedByNous: ' Nous ',
        installsAndEnables: profile => ` ${profile}`,
        installsOnly: profile => ` ${profile}`,
        advanced: '',
        versionLabel: '',
        reviewedPin: sha => (sha ? ` ${sha}` : ''),
        latestCommit: '',
        sourceMoved: sha =>
          sha
            ? ` ${sha}`
            : '…',
        legacyBackendConfirm:
          '',
        installAnyway: '',
        partialInstall: sha =>
          sha
            ? ` ${sha}`
            : '',
        nothingToInstall: ''
      }
    },
    closeSettings: '',
    exportConfig: '',
    importConfig: '',
    resetToDefaults: '',
    resetConfirm: ' Hermes ',
    exportFailed: '',
    resetFailed: '',
    pluginPages: {
      blurb: '',
      empty: '',
      manage: '',
      agentSettings: '',
      pageCount: (n: number) => `${n} `,
      missing: ''
    },
    nav: {
      providers: '',
      providerAccounts: '',
      providerApiKeys: 'API ',
      providerCustomEndpoints: '',
      providerLocalModels: '',
      gateway: '',
      apiKeys: '',
      keybinds: '',
      keysTools: '',
      keysSettings: '',
      keysCustom: '',
      mcp: 'MCP',
      archivedChats: '',
      sessions: '',
      usage: '',
      system: '',
      backup: '',
      backupOnly: '',
      about: '',
      billing: '',
      notifications: '',
      vault: '',
      plugins: ''
    },
    vault: {
      title: '',
      blurb:
        ' GitHub——',
      count: n => ` ${n} `,
      loadFailed: '',
      empty: '',
      emptyDesc: '',
      add: '',
      addTitle: '',
      addDescription: '',
      added: '',
      adding: '…',
      addConfirm: '',
      kindField: '',
      kinds: { login: '', payment: '', address: '' },
      labelField: '',
      labelPlaceholder: 'GitHub ',
      labelRequired: '',
      originField: '',
      originPlaceholder: 'https://github.com',
      originPlaceholderCheckout: 'https://shop.example.com',
      originInvalid: ' URL https://example.com',
      identifierTypeField: '',
      identifierTypes: { email: '', phone: '', username: '' },
      identifierField: '',
      identifierShown: identifier => identifier,
      passwordField: '',
      loginFieldsRequired: '',
      cardNumberField: '',
      cardNameField: '',
      expMonthField: '',
      expYearField: '',
      cvcField: 'CVC',
      postalField: '',
      addressLine1Field: ' 1 ',
      addressLine2Field: ' 2 ',
      cityField: '',
      stateField: ' / ',
      countryField: '/',
      optional: '',
      createdOn: date => ` ${date}`,
      deleteAction: '',
      editAction: '',
      editTitle: '',
      editDescription: '',
      editConfirm: '',
      saving: '…',
      updated: '',
      keepSecretPlaceholder: '',
      editOutdated: '',
      editUnsupported: ' Hermes  Hermes',
      otpField: '',
      otpPlaceholder: 'Base32  otpauth:// ',
      otpHint: ' Hermes ',
      twoFactorBadge: ' 2FA',
      deleteTitle: '',
      deleteDescription: label => `${label}`,
      deleteConfirm: '',
      sources: {
        title: '',
        blurb:
          '',
        toggleFailed: '',
        notInstalled: name => ` ${name} Hermes `,
        disabledDesc: ' Hermes ',
        lockedDesc: '',
        unlockedDesc:
          ' Hermes 1Password ',
        statusLocked: '',
        statusNotDetected: '',
        statusOff: '',
        statusUnlocked: '',
        unlock: '',
        unlocking: '…',
        lock: '',
        unlocked: name => `${name} `,
        unlockTitle: name => ` ${name}`,
        unlockDescription: '',
        masterPasswordPlaceholder: ''
      }
    },
    notifications: {
      title: '',
      intro: '',
      enableAll: '',
      enableAllDesc: '',
      focusedHint: ' Hermes ',
      kinds: {
        approval: {
          label: '',
          description: ''
        },
        input: {
          label: '',
          description: 'Hermes '
        },
        turnDone: {
          label: '',
          description: 'Hermes '
        },
        turnError: {
          label: '',
          description: ''
        },
        backgroundDone: {
          label: '',
          description: ''
        },
        inbox: {
          label: '',
          description: ''
        },
        credits: {
          label: '',
          description: ''
        },
        plugin: {
          label: '',
          description: 'Hermes '
        }
      },
      browserPermission: {
        title: '',
        allow: '',
        states: {
          default: '',
          granted: '',
          denied: '',
          insecure: ' HTTPS Tailscale serve HTTP ',
          unsupported: ''
        }
      },
      phonePresence: {
        title: '',
        description: ' Hermes ',
        unsupported: '',
        disconnected: '',
        watchingComputer: (time: string) => `Hermes  ${time} `,
        watchingWindow: (time: string) => `Hermes  ${time} `,
        watchingWindowNoInput: 'Hermes '
      },
      test: '',
      testTitle: 'Hermes',
      testBody: '',
      testSent: '',
      testUnsupported: '',
      muteSoundsTitle: '',
      muteSoundsDesc: '',
      completionSoundTitle: '',
      completionSoundDesc: '',
      completionSoundPreview: '',
      completionSoundVolumeTitle: '',
      completionSoundVolumeDesc: ''
    },
    sections: {
      model: '',
      chat: '',
      appearance: '',
      workspace: '',
      safety: '',
      memory: '',
      voice: '',
      advanced: ''
    },
    searchPlaceholder: {
      about: ' Hermes Desktop',
      config: '…',
      gateway: '…',
      keys: ' API …',
      mcp: ' MCP …',
      sessions: '…'
    },
    modeOptions: {
      light: { label: '', description: '' },
      dark: { label: '', description: '' },
      system: { label: '', description: '' }
    },
    appearance: {
      redesign: {
        toolViewTitle: '',
        toolViewDesc: '/',
        product: '',
        introSplashTitle: '',
        embedsTitle: ''
      },
      chatTextScaleTitle: '',
      chatTextScaleDesc: '',
      title: '',
      intro: '',
      colorMode: '',
      colorModeDesc: ' Hermes ',
      toolViewTitle: '',
      toolViewDesc: ' payload/',
      hideCodeDiffsTitle: '',
      hideCodeDiffsDesc: '',
      hideThreadTimelineTitle: '',
      hideThreadTimelineDesc: '',
      reasoningCollapsedTitle: '',
      reasoningCollapsedDesc: '',
      uiScaleTitle: '',
      uiScaleDesc: (percent: number) =>
        ` Cmd/Ctrl  +-  0 ${percent}%`,
      sessionDensityTitle: '',
      sessionDensityDesc: '',
      sessionDensityCompact: '',
      sessionDensityComfortable: '',
      sessionDensityDetailed: '',
      tabStripTitle: '',
      tabStripDesc: '',
      tabStripAuto: '',
      tabStripAlways: '',
      tabStripNever: '',
      appActionsTitle: '',
      appActionsDesc: ' HUD ',
      appActionsLeft: '',
      appActionsRight: '',
      terminalFontTitle: '',
      terminalFontDesc:
        'Nerd Font  Powerlevel10k  Shell  JetBrains Mono',
      terminalFontPlaceholder: 'MesloLGS NF  CSS ',
      terminalFontPreview: '',
      terminalFontReset: '',
      chatFontTitle: '',
      chatFontDesc: ' OpenDyslexic ',
      chatFontPlaceholder: 'OpenDyslexic  CSS ',
      chatFontPreview: '',
      chatFontSample: '0123456789',
      chatFontReset: '',
      translucencyTitle: '',
      translucencyDesc: '',
      translucencyGlassDesc: '',
      translucencyModeClear: '',
      translucencyModeGlass: '',
      translucencyTintTitle: '',
      translucencyFadeTitle: '',
      translucencyFrostTitle: '',
      translucencyFrost: {
        'under-window': '',
        popover: '',
        titlebar: '',
        header: ''
      },
      translucencyScopeTitle: '',
      translucencyScope: {
        window: '',
        sidebar: ''
      },
      backdropTitle: '',
      backdropDesc: '',
      edgeHoverRevealTitle: '',
      edgeHoverRevealDesc: '',
      composerAutopredictTitle: '',
      composerAutopredictDesc: '',
      userBubbleTitle: '',
      userBubbleDesc: '0 100 ',
      textDirectionTitle: '',
      textDirectionDesc:
        '',
      textDirection: { auto: '', rtl: '', ltr: '' },
      introSplashTitle: '',
      introSplashDesc: '',
      modelPricingTitle: '',
      modelPricingDesc: ' token ',
      reactionsTitle: '',
      reactionsDesc: 'iMessage  — Hermes ',
      tipsTitle: '',
      tipsDesc: ' Hermes 30',
      tipsReset: (count: number) => ` ${count} `,
      toursTitle: '',
      toursDesc: ' Hermes 30',
      composerPopoutTitle: '',
      composerPopoutDesc: '',
      fileBrowserTitle: '',
      fileBrowserDesc: '',
      vibeHeartsTitle: '',
      vibeHeartsDesc: 'good bot ',
      embedsTitle: '',
      embedsDesc:
        'YouTubeX ',
      embedsAsk: '',
      embedsAlways: '',
      embedsOff: '',
      embedsReset: (count: number) => ` ${count} `,
      resumeLastSessionTitle: '',
      resumeLastSessionDesc: '',
      product: '',
      productDesc: '',
      technical: '',
      technicalDesc: '',
      themeTitle: '',
      themeDesc: '',
      themeSearchPlaceholder: ' VS Code Marketplace…',
      themeProfileNote: profile => `${profile}——`,
      installTitle: ' VS Code ',
      installDesc: ' Marketplace  ID dracula-theme.theme-dracula',
      installPlaceholder: 'publisher.extension',
      installButton: '',
      installing: '…',
      installError: '',
      installed: name => `${name}`,
      removeTheme: '',
      importedBadge: '',
      pet: {
        title: '',
        intro:
          ' petdex  Hermes ——',
        restartHint: '—— Hermes',
        scaleTitle: '',
        scaleDesc: '',
        roamTitle: '',
        roamDesc: '',
        chooseTitle: '',
        chooseDesc: '',
        searchPlaceholder: '…',
        unreachable: ' petdex ',
        noMatch: query => `${query}`,
        installedTag: '',
        generatedTag: '',
        countCapped: (cap, total) => ` ${total}  ${cap} ——`,
        count: n => `${n} `,
        uninstall: name => ` ${name}`,
        delete: name => ` ${name}`,
        deleteTitle: name => ` ${name}`,
        deleteBody: '',
        deleteConfirm: '',
        rename: name => ` ${name}`,
        renameTitle: '',
        renamePlaceholder: '',
        renameSave: '',
        exportPet: name => ` ${name}`,
        adoptFailed: slug => ` ${slug}`,
        uninstallFailed: slug => ` ${slug}`,
        renameFailed: slug => ` ${slug}`,
        exportFailed: slug => ` ${slug}`,
        noneAvailable: '',
        turnOnFailed: '',
        turnOffFailed: ''
      }
    },
    fieldLabels: defineFieldCopy({
      'voice.clientDirect': '',
      'stt.streaming': '',
      'stt.openai.streamingModel': 'OpenAI ',
      'stt.vendorf.model': 'vendorf STT ',
      'stt.vendorl.model': 'Vendorl STT ',
      model: '',
      modelContextLength:
        ' token  0 /MoA ',
      fallbackProviders: '',
      toolsets: '',
      timezone: '',
      display: {
        personality: '',
        showReasoning: ''
      },
      desktop: {
        repoScanEnabled: '',
        repoScanRoots: '',
        repoScanExcludePaths: ''
      },
      agent: {
        maxTurns: '',
        imageInputMode: '',
        apiMaxRetries: 'API ',
        serviceTier: '',
        toolUseEnforcement: ''
      },
      terminal: {
        cwd: '',
        backend: '',
        timeout: '',
        persistentShell: ' Shell',
        envPassthrough: '',
        dockerImage: 'Docker ',
        singularityImage: 'Singularity ',
        modalImage: 'Modal ',
        qvendgImage: 'Qvendg '
      },
      fileReadMaxChars: '',
      toolOutput: {
        maxBytes: '',
        maxLines: '',
        maxLineLength: ''
      },
      codeExecution: {
        mode: ''
      },
      approvals: {
        mode: '',
        timeout: '',
        mcpReloadConfirm: ' MCP '
      },
      commandAllowlist: '',
      security: {
        redactSecrets: '',
        allowPrivateUrls: ' URL'
      },
      browser: {
        allowPrivateUrls: ' URL',
        autoLocalForPrivateUrls: ' URL ',
        useRealProfile: ''
      },
      checkpoints: {
        enabled: '',
        maxSnapshots: ''
      },
      voice: {
        instructions: '',
        conciseResponses: '',
        maxRecordingSeconds: '',
        autoTts: '',
        voiceChatMode: '',
        gptLive: {
          model: 'GPT-Live ',
          voice: 'GPT-Live ',
          instructions: 'GPT-Live '
        },
        greeting: '',
        vendoreLive: {
          model: 'Vendore Voice ',
          voice: 'Vendore Voice ',
          instructions: 'Vendore Voice '
        },
        vendorzLive: {
          model: 'Vendorz Realtime ',
          voice: 'Vendorz Realtime ',
          instructions: 'Vendorz Realtime '
        },
        vendordLive: {
          model: 'Vendord Live ',
          voice: 'Vendord Live ',
          instructions: 'Vendord Live ',
          googleSearch: 'Vendord Live Google ',
          turnDetection: 'Vendord Live '
        }
      },
      stt: {
        language: '',
        enabled: '',
        provider: '',
        echoTranscripts: '',
        local: {
          model: '',
          language: ''
        },
        openai: {
          model: 'OpenAI STT '
        },
        vendorh: {
          model: 'Vendorh STT '
        },
        vendorg: {
          model: 'Vendorg STT '
        },
        vendorz: {
          modelId: 'Vendorz STT ',
          languageCode: 'Vendorz ',
          tagAudioEvents: '',
          diarize: ''
        }
      },
      tts: {
        provider: '',
        edge: {
          voice: 'Edge '
        },
        openai: {
          model: 'OpenAI TTS ',
          voice: 'OpenAI '
        },
        vendorz: {
          voiceId: 'Vendorz ',
          modelId: 'Vendorz '
        },
        vendorl: {
          model: 'Vendorl TTS ',
          voice: 'Vendorl '
        },
        vendorf: {
          voiceId: 'vendorf (Vendore) ',
          language: 'vendorf ',
          speed: '',
          autoSpeechTags: '',
          optimizeStreamingLatency: '',
          sampleRate: '',
          bitRate: ''
        },
        vendorak: {
          model: 'Vendorak TTS ',
          voiceId: 'Vendorak '
        },
        vendorg: {
          model: 'Vendorg TTS ',
          voiceId: 'Vendorg '
        },
        vendord: {
          model: 'Vendord TTS ',
          voice: 'Vendord '
        },
        neutts: {
          model: 'NeuTTS ',
          device: 'NeuTTS '
        },
        kittentts: {
          model: 'KittenTTS ',
          voice: 'KittenTTS '
        },
        piper: {
          voice: 'Piper '
        }
      },
      memory: {
        memoryEnabled: '',
        userProfileEnabled: '',
        memoryCharLimit: '',
        userCharLimit: '',
        provider: ''
      },
      context: {
        engine: ''
      },
      compression: {
        enabled: '',
        threshold: '',
        respapiGpt55Autoraise: 'Respapi ',
        targetRatio: '',
        protectLastN: ''
      },
      auxiliary: {
        compression: {
          timeout: ''
        }
      },
      delegation: {
        model: '',
        provider: '',
        maxIterations: '',
        maxConcurrentChildren: '',
        childTimeoutSeconds: '',
        reasoningEffort: ''
      },
      updates: {
        nonInteractiveLocalChanges: ''
      }
    }),
    fieldDescriptions: defineFieldCopy({
      'voice.clientDirect':
        '',
      'stt.streaming': 'OpenAIvendorfVendorz',
      model: '',
      modelContextLength: ' 0 ',
      fallbackProviders: ' provider:model ',
      display: {
        personality: '',
        showReasoning: ''
      },
      desktop: {
        repoScanEnabled: ' Git ',
        repoScanRoots: '',
        repoScanExcludePaths: ''
      },
      timezone: 'Hermes ',
      agent: {
        imageInputMode: '',
        maxTurns: 'Hermes '
      },
      terminal: {
        cwd: '',
        persistentShell: ' Shell ',
        envPassthrough: '',
        dockerImage: ' Docker ',
        singularityImage: ' Singularity ',
        modalImage: ' Modal ',
        qvendgImage: ' Qvendg '
      },
      codeExecution: {
        mode: ''
      },
      fileReadMaxChars: 'Hermes ',
      approvals: {
        mode: 'Hermes ',
        timeout: ''
      },
      security: {
        redactSecrets: ''
      },
      checkpoints: {
        enabled: ''
      },
      memory: {
        memoryEnabled: '',
        userProfileEnabled: ''
      },
      context: {
        engine: ''
      },
      compression: {
        enabled: '',
        respapiGpt55Autoraise: ' Qvendda Respapi OAuth  85%'
      },
      auxiliary: {
        compression: {
          timeout: ' 120'
        }
      },
      browser: {
        useRealProfile:
          'Hermes Cookie Chromium —— Chromium ChromeEdgeVendorayVendoray OriginChromium Chromium '
      },
      voice: {
        instructions: ' Hermes  GPT-Live ',
        conciseResponses: '',
        autoTts: '',
        voiceChatMode:
          'chained → Hermes → gpt-live OpenAI  Hermes—— Qvendda  OpenAI API  $0.05 Auto  gpt-live  Nous  Nous ',
        gptLive: {
          model:
            'OpenAI  Nous  gpt-live-1.2 OpenAI API  gpt-live-1.1ChatGPT gpt-live-1 ',
          voice: 'GPT-Live  ID',
          instructions: 'Hermes '
        },
        greeting: '',
        vendoreLive: {
          model: ' vendorf ',
          voice: 'Vendore Voice ',
          instructions: 'Vendore Voice Hermes '
        },
        vendorzLive: {
          model: 'Vendorz Realtime Mini Max ',
          voice: 'Vendorz Realtime Vendorz Realtime ',
          instructions: ' Vendorz Hermes '
        },
        vendordLive: {
          model: ' Vendord Live ',
          voice: 'Vendord Live ',
          instructions: ' Vendord Live Hermes ',
          googleSearch: ' Vendord Live  Google ',
          turnDetection: 'Vendord Live '
        }
      },
      stt: {
        language: 'enes……',
        enabled: '',
        echoTranscripts: ' 🎙️ ',
        vendorz: {
          languageCode: ' ISO-639-3  Vendorz '
        }
      },
      tts: {
        vendorf: {
          voiceId: 'vendorf  ID eve ID',
          language: ' enpt-BR "auto" ',
          speed: '0.7 = 1.0 = 1.5 = ',
          autoSpeechTags: ' LLM  [laughing][sighs]',
          optimizeStreamingLatency: '0 = 2 = ',
          sampleRate: 'Hz',
          bitRate: 'MP3 bps mp3 '
        },
        neutts: {
          device: 'NeuTTS '
        }
      },
      updates: {
        nonInteractiveLocalChanges:
          'Hermes stashdiscard'
      }
    }),
    uninstallSection: {
      dangerZone: '',
      checkingInstalled: '…',
      uninstallHermes: ' Hermes',
      chooseHowMuch: '',
      confirmUninstall: '',
      confirmBody: what => `${what}`,
      appLabel: '',
      couldNotStart: '',
      uninstalling: '…',
      yesUninstall: '',
      options: {
        gui: {
          title: ' GUI',
          description: 'Hermes ',
          consequence: ' GUI'
        },
        lite: {
          title: ' GUI ',
          description: ' Hermes ',
          consequence: ' GUI  Hermes '
        },
        full: {
          title: '',
          description: '——',
          consequence: '—— GUIHermes '
        }
      }
    },
    customEndpoints: {
      active: '',
      apiKeySet: ' API ',
      use: '',
      editTitle: '',
      addTitle: '',
      fields: {
        name: '',
        providerId: ' ID',
        endpointUrl: ' URL',
        defaultModel: '',
        context: '',
        apiKey: 'API ',
        apiKeyNewPlaceholder: '',
        apiKeyPlaceholder: '',
        useNewChats: '',
        discoverModels: ''
      },
      test: '',
      save: '',
      newEndpoint: '',
      apiMode: 'API ',
      autoDetect: '',
      couldNotLoad: '',
      endpointSaved: '',
      saveFailed: '',
      endpointReachable: '',
      endpointReachableTransport: transport => `${transport} `,
      endpointReachableModels: (reachable, count) => `${reachable}  ${count} `,
      endpointValidationFailed: '',
      validationFailed: '',
      activationFailed: '',
      deleteConfirm: name => ` ${name}`,
      deleteFailed: '',
      title: '',
      deleteEndpoint: '',
      emptyDescription: ' OpenAI ',
      emptyTitle: '',
      namePlaceholder: '',
      contextPlaceholder: ''
    },
    computerUse: {
      accessibility: '',
      screenRecording: '',
      driverHealth: ''
    },
    about: {
      updates: '',
      channel: zhHantUpdateChannel,
      prestageTitle: '',
      prestageDesc: ' Hermes ',
      prestageFailed: ''
    },
    config: {
      minimizeToTrayTitle: '',
      minimizeToTrayDesc:
        'macOS  Hermes  Hermes Cmd+Q ',
      minimizeToTrayUnavailable: '',
      none: '',
      noneParen: '()',
      builtinEngine: '',
      builtinOnly: '',
      notSet: '',
      commaSeparated: '',
      searchPlaceholder: '…',
      noResults: '',
      systemDefault: '',
      loading: ' Hermes ...',
      emptyTitle: '',
      emptyDesc: '',
      failedLoad: '',
      autosaveFailed: '',
      imported: '',
      invalidJson: ' JSON ',
      keepAwakeTitle: '',
      keepAwakeDesc:
        '',
      keepAwakeOff: '',
      keepAwakeWhileWorking: '',
      keepAwakeAlways: '',
      voiceShortcutHintTitle: '',
      voiceShortcutHintDesc:
        ' → Start / stop voice conversationvoice.record_key  CLI  TUI',
      desktopReadAloudTitle: '',
      desktopReadAloudDesc:
        ' Desktop  CLI',
      showOptions: ''
    },
    hudModifier: {
      title: ' HUD',
      description:
        ' Mac  ⌘ + Option Windows/Linux  Ctrl + Alt HUD ',
      permission: ' →  →  Hermes',
      unavailable: 'HUD  HermesHermes  HUD ',
      missingHelper: ' Hermes  HUD  Hermes',
      unsupportedSession: 'Linux  X11 Wayland'
    },
    screenshot: {
      enabledTitle: '',
      enabledDesc:
        ' Command  Hermes  Mac',
      statusTitle: '',
      checking: '…',
      disabled: '',
      starting: '',
      ready: '',
      inputPermission:
        ' Hermes  Command  →  →  Hermes',
      screenPermission:
        ' Hermes  →  →  Hermes macOS  Hermes',
      openSettings: '',
      retry: '',
      unavailable: '',
      errorTitle: '',
      loadFailed: '',
      saveFailed: '',
      permissionFailed: '',
      captureFailed: '',
      contextChanged: ''
    },
    quickEntry: {
      enabledTitle: '',
      enabledDesc: ' Hermes ',
      shortcutTitle: '',
      shortcutDesc: ' CommandOrControl+Shift+Space',
      active: '',
      takenBy: '',
      invalidShortcut: '',
      ask: ' Hermes…',
      disconnected: ' Hermes ',
      sendTo: '',
      targetSession: '',
      currentChat: '',
      newSession: '',
      captureExpired: '',
      unconfirmed: ' Esc ',
      sendFailed: '',
      wrongChat: '',
      attachWindow: '…',
      windowSearch: '',
      windowNone: '',
      windowRemove: '',
      windowCaptureFailed: '',
      windowExpired: '',
      windowPermission: ' Hermes  App ',
      windowOwnerUnavailable: '',
      windowX11FrameUnavailable: ' X11 ',
      windowX11Unavailable: ' X11  XWayland  xprop  xwininfo',
      windowListFailed: '',
      windowReattach: ''
    },
    credentials: {
      pasteKey: '',
      pasteLabelKey: label => ` ${label} `,
      optional: '',
      enterValueFirst: '',
      couldNotSave: '',
      remove: '',
      getKey: '',
      saving: ''
    },
    envActions: {
      actions: '',
      manageInKeys: ' API ',
      docs: '',
      hideValue: '',
      revealValue: '',
      replace: '',
      set: '',
      clear: ''
    },
    gateway: {
      loading: '...',
      unavailableTitle: '',
      unavailableDesc: ' IPC ',
      webappHostTitle: 'Hermes ',
      webappHostDesc:
        'Webapp  Hermes  Hermes Desktop ',
      webappOauthPaste: {
        title: '',
        description: '',
        placeholder: 'http://127.0.0.1:…/webapp/gateway-connections/oauth/callback?…',
        finish: '',
        failed: ''
      },
      title: '',
      envOverride: '',
      intro:
        'Hermes Desktop  Hermes ',
      envOverrideTitle: '',
      envOverrideDesc: ' HERMES_DESKTOP_REMOTE_URL  HERMES_DESKTOP_REMOTE_TOKEN ',
      localTitle: '',
      localDesc: ' localhost  Hermes ',
      remoteTitle: '',
      remoteDesc:
        ' Hermes  OAuth  Token',
      remoteUrlTitle: ' URL',
      remoteUrlDesc: ' URL /hermes',
      probing: '…',
      probeError: ' URL',
      signedIn: '',
      signIn: '',
      signOut: '',
      signInWith: provider => ` ${provider} `,
      authTitle: '',
      authSignedInPassword: '',
      authSignedInOauth: ' OAuth',
      authNeedsPassword: '',
      authNeedsOauth: provider => ` OAuth ${provider} `,
      tokenTitle: ' Token',
      tokenDesc: ' REST  WebSocket  Token Token',
      existingToken: value => ` Token ${value}`,
      savedToken: '',
      pasteSessionToken: ' Token',
      plainTextConfirmTitle: ' Token',
      plainTextConfirmDesc:
        ' Token Linux  GNOME Keyring  KWallet',
      plainTextConfirmAction: '',
      plainTextStoredTitle: 'Token ',
      plainTextStoredDesc:
        ' Token Linux  GNOME Keyring  KWallet',
      keychainEncryptionTitle: '',
      keychainEncryptionDesc:
        ' Token Keychain AccessGNOME Keyring  Windows DPAPI——',
      keychainEncryptionFailed: '',
      testRemote: '',
      saveForRestart: '',
      saveAndReconnect: '',
      diagnostics: '',
      diagnosticsDesc: ' desktop.log',
      openLogs: '',
      incompleteTitle: '',
      incompleteSignIn: ' URL ',
      incompleteToken: ' URL  Token',
      incompleteSignInTest: ' URL ',
      incompleteTokenTest: ' URL  Token',
      enterUrlFirst: ' URL',
      restartingTitle: '',
      savedTitle: '',
      restartingMessage: 'Hermes Desktop ',
      savedMessage: '',
      connectedTo: (baseUrl, version) => ` ${baseUrl}${version ? ` · Hermes ${version}` : ''}`,
      reachableTitle: '',
      signedOutTitle: '',
      signedOutMessage: '',
      failedLoad: '',
      signInFailed: '',
      signOutFailed: '',
      testFailed: '',
      applyFailed: '',
      saveFailed: '',
      sshTitle: ' SSH ',
      sshDesc:
        'Hermes  SSH —— SSH ',
      sshTrustHint: '',
      sshHostTitle: '',
      sshHostDesc: 'user@host ~/.ssh/config  Host ',
      sshHostPick: '…',
      sshHostPickTitle: '',
      sshHostPickDesc: '~/.ssh/config  Host ',
      sshHostCustom: '…',
      sshUserTitle: '',
      sshUserDesc: ' = ~/.ssh/config ',
      sshUserPlaceholder: ' ~/.ssh/config',
      sshPortTitle: '',
      sshPortDesc: ' = 22  ~/.ssh/config ',
      sshKeyTitle: '',
      sshKeyDesc: ' = ssh-agent  ~/.ssh/config',
      sshHermesPathTitle: 'Hermes ',
      sshHermesPathDesc: ' hermes  = ',
      sshHermesPathPlaceholder: '',
      sshTestConnection: ' SSH',
      sshConnect: '',
      sshButtonsHint: '',
      sshReachable: (host, platform) => `${host}${platform}—— Hermes`,
      sshIncompleteHost: ' SSH ',
      sshErrUnreachable: ' SSH ',
      sshErrAuth:
        'SSH  ssh-agentssh-add ~/.ssh/config  IdentityFile——Hermes  ssh',
      sshErrHostKey: ' ssh-keygen -R <host> ',
      sshErrNotInstalled:
        ' Hermescurl -fsSL https://hermes-agent.nousresearch.com/install.sh | sh Hermes ',
      sshErrPlatform: 'Hermes Desktop  SSH  LinuxmacOS  Windows ',
      sshRetryPaused: (seconds: number) => ` ${seconds} `,
      sshErrTimeout: 'SSH ',
      sshErrUpdateRequired: ' Desktop SSH  Hermes',
      sshErrInteractiveAuth:
        'Tailscale SSH  `ssh <host> true` ——Hermes  SSH',
      sshErrUnknown: 'SSH ',
      webAccess: {
        title: '',
        intro: ' Nous  Hermes',
        failed: '',
        running: '',
        stopped: '',
        starting: '',
        stopping: '',
        restartNeeded: '',
        unavailable: '',
        notRunningDetail: ' Hermes',
        needsNous: ' Nous ',
        runningLan: '',
        runningPublic: '',
        runningLocal: '',
        pendingOn: '',
        pendingOff: '',
        unavailableDetail: reason => `${reason}`,
        restartBusy: '',
        restartFailed: '',
        restartFailedBecause: reason => `${reason}`,
        startTimedOut: ' 90 ',
        stopTimedOut: ' 90 ',
        startStages: {
          preparing: '',
          building: '',
          registering: ' Nous ',
          restarting: ''
        },
        startElapsed: time => ` ${time}`,
        start: '',
        stop: '',
        restartGateway: '',
        modeLan: '',
        modeLanDetail: url => ` Wi-Fi  ${url}`,
        lanUnencrypted: '',
        noLan: '',
        modePublic: '',
        modePublicDetail: port =>
          ` HTTPS  Tailscale Serve  http://127.0.0.1:${port}`,
        multiAccount: providers =>
          ` ${providers}  Hermes `,
        multiAccountDocs: ' Hermes '
      },
      userDevice: {
        section: '',
        title: '',
        description:
          'Hermes ',
        overviewDescription: '',
        status: (os, shell) => `${os} · ${shell}`,
        noGitBash:
          ' Git for Windows  git-scm.com  Hermes',
        computerUseOn: '',
        computerUseOff: '',
        failed: '',
        notAsked: 'Hermes '
      }
    },
    keys: {
      loading: ' API ...',
      failedLoad: 'API ',
      empty: '',
      customTitle: '',
      customHint:
        '.env Hermes MCP ',
      addCustomKey: '',
      customKeyName: '',
      customKeyNamePlaceholder: ' MY_SERVICE_API_KEY',
      customKeyExists: '',
      invalidKeyName: '',
      add: ''
    },
    search: {
      placeholder: '...',
      pill: '',
      menuPlaceholder: '...',
      menuLabel: '',
      appearancePlaceholder: '...',
      advancedPlaceholder: '...',
      noResults: query => `${query}`,
      searchAll: '',
      agentPrefix: ''
    },
    profileScope: {
      appliesTo: '',
      editsProfile: profile => `${profile}`
    },
    mcp: {
      loading: ' MCP ...',
      invalidJson: 'MCP JSON ',
      saveFailed: '',
      removeFailed: '',
      reloadFailed: 'MCP ',
      savedTitle: 'MCP ',
      savedMessage: name => `${name}  MCP `,
      disabled: '',
      name: '',
      serverJson: ' JSON',
      remove: '',
      capabilitySummary: (tools, prompts, resources) =>
        ` ${[`${tools} `, ...(prompts ? [`${prompts} `] : []), ...(resources ? [`${resources} `] : [])].join('')}`,
      costTokens: tokens => ` ${tokens} token`,
      usage30d: uses => `30  ${uses} `,
      statusConnecting: '…',
      statusNeedsAuth: '',
      statusError: '',
      statusOff: '',
      allServers: '',
      authenticatedTitle: '',
      authenticatedMessage: (server, count) => `${server}${count} `,
      authenticate: '',
      noOutput: '',
      deepLinkTitle: ' MCP ',
      deepLinkDescription: ' MCP  Hermes—— Hermes',
      deepLinkStdioWarning: '',
      deepLinkConfirm: '',
      deepLinkNameInvalid: ' 1-64 ',
      deepLinkNameConflict: name => ` ${name} ——`,
      deepLinkErrorTitle: ' MCP ',
      deepLinkErrorName: '',
      deepLinkErrorConfig: ' base64  JSON',
      deepLinkErrorShape: ' `url`  `command`  JSON ',
      deepLinkErrorUrl: ' http://  https:// ',
      deepLinkErrorTooLarge: ' 32KB '
    },
    model: {
      setupProviderFallback: '',
      setUpProvider: name => ` ${name}`,
      staleAuxBefore: (count, names) => `${count} ${names} `,
      staleAuxAfter: ' ',
      staleAuxOtherProviders: '',
      moaEnabled: '',
      moaSetDefault: '',
      moaNewPresetPlaceholder: '',
      moaAddPreset: '',
      customModel: '…',
      customModelPlaceholder: ' ID',
      chooseFromList: '',
      moaDefault: '',
      moaReferenceToggle: (enabled, index) => `${enabled ? '' : ''} ${index}`,
      moaReferenceTitle: index => ` ${index}`,
      moaAddReference: '',
      loading: '...',
      appliesDesc: '',
      provider: '',
      model: '',
      applying: '...',
      loadFailed: '',
      restartRequired: '',
      restartBackend: '',
      restartingBackend: '...',
      restartFailed: '',
      auxiliaryTitle: '',
      resetAllToMain: '',
      staleAuxDismiss: '',
      auxiliaryDesc: '',
      setToMain: '',
      change: '',
      autoUseMain: ' · ',
      inheritMainEffort: ' · ',
      inheritsFrom: task => ` ${task}`,
      followTask: task => ` ${task}`,
      providerDefault: '()',
      moaTitle: 'Mixture of Agents',
      moaPreset: '',
      moaDescription:
        '——',
      moaAggregator: '',
      moaAggregatorBilled: ' · ',
      moaReferenceHint: '',
      moaNotConnected: '',
      moaOpenProviders: '',
      tasks: {
        vision: { label: '', hint: '' },
        compression: { label: '', hint: '' },
        approval: { label: '', hint: '' },
        mcp: { label: 'MCP', hint: 'MCP ' },
        title_generation: { label: '', hint: '' },
        review: { label: '', hint: '/review ' },
        voice_chat: { label: '', hint: '' },
        triage_specifier: { label: '', hint: '' },
        kanban_decomposer: { label: '', hint: '' },
        profile_describer: { label: '', hint: '' },
        curator: { label: '', hint: '' }
      },
      subagents: {
        inherit: '',
        modelOnly: '',
        providerLabel: '',
        modelLabel: '',
        direct: '',
        customProvider: '...',
        customProviderLabel: '',
        parentModel: '',
        parentModelWarning:
          '',
        directActive: '',
        directClear: '',
        catalogFailed: '',
        draftHint: '',
        routing: zhHantDelegationRouting
      }
    },
    localModels: {
      connectionChanged: '',
      title: '',
      runtimeTitle: '',
      runtimeReady: backend => ` · ${backend}`,
      serverRunning: '',
      runtimeInstalled: ' vendorao.cpp ',
      runtimeInstalledDetail: (tag, backend) => ` ${tag}${backend} Hermes `,
      installTitle: '',
      installDetail: ' vendorao.cpp  MB——',
      installAction: '',
      installing: '…',
      installFailed: '',
      hardwareTitle: '',
      hardwareLoading: '…',
      vram: label => `${label} `,
      ram: label => `${label} `,
      unifiedMemory: '',
      modelsTitle: '',
      recommended: '',
      recommendedReason: {
        'product-default': '',
        'best-quality-resident': ' GPU ',
        'speed-gated-quality':
          '——'
      } as Record<string, string>,
      noRecommendationTitle: '',
      noRecommendationDetail:
        ' GPU ',
      noRecommendationAction: '',
      quickstartConfigure: '',
      downloaded: '',
      downloadAction: size => ` · ${size}`,
      downloadProgress: (done, total) => `${done} / ${total}`,
      downloadStatusRunning: '',
      downloadSpeed: rate => `${rate}`,
      downloadEta: time => ` ${time}`,
      downloadPausedLabel: '',
      downloadPauseAction: '',
      downloadResumeAction: '',
      downloadDoneToast: model => `${model} `,
      installDoneToast: '',
      useAction: '',
      activePill: '',
      updateTitle: '',
      updateDetail: (next, current) =>
        ` vendorao.cpp ${next}—— ${current}`,
      updateSameBuildDetail: tag =>
        `Hermes  vendorao.cpp ${tag} `,
      updateAction: '',
      updating: '…',
      upToDateTitle: '',
      upToDateDetail: (tag, backend) => ` vendorao.cpp ${tag}${backend})`,
      activeDetail: '——',
      activeNotLoaded: '',
      loadedPill: '',
      placementResident: ' GPU',
      placementSpilled: '',
      placementResidentTip: ' GPU ——',
      placementSpilledTip:
        '——',
      loadingPill: '…',
      ejectTip: '',
      ejected: '——',
      ejectFailed: '',
      stopServer: '',
      startServer: '',
      runtimeRunningDetail: '',
      serverStopped: '——',
      serverStarted: '',
      serverStopFailed: '',
      serverStartFailed: '',
      activating: '…',
      activateFailed: model => ` ${model}`,
      activateDoneToast: model => ` ${model}`,
      downloadFailed: model => `${model} `,
      pillFitsGpu: ' GPU ',
      pillUsesRam: '',
      pillTooBig: '',
      browseTitle: '',
      browseHint: ' Vendorm',
      browsePlaceholder: '…',
      browseSearching: ' Vendorm',
      browseListing: '',
      browseShowFiles: '',
      browseRefresh: '',
      browseDownloads: '',
      browseLikes: '',
      browseGated: ' Vendorm',
      browseNoGguf: '',
      browseFitUnknown: '',
      browseAlreadyDownloaded: '',
      addedByYou: '',
      browseDownloadStarted: ' {name}',
      browseDownloadAria: ' {name}',
      sideloadButton: '',
      sideloadTitle: ' GGUF ',
      sideloadDone: ' {name}',
      sideloadAlreadyPresent: '',
      pillFullContext: max => ` ${max} `,
      pillFullContextTip: '',
      pillUpTo: max => ` ${max} `,
      pillGrowsTip: '',
      pillVision: '',
      deleteAction: '',
      deleteConfirm: model => ` ${model}`,
      deleted: model => ` ${model}`,
      deleteFailed: ''
    },
    billing: {
      perMonth: amount => `${amount}/`,
      creditsPerMonth: amount => `${amount} /`,
      usageLabel: label => `${label}`,
      freeTier: {
        signIn: '',
        title: ' Nous ',
        message: ' Nous ',
        caption: ' nous/welcome',
        name: 'Nous · ',
        footnote: ' Nous ',
        plan: '',
        model: '',
        connectors: '',
        included: ''
      },
      amountValidation: {
        reloadTo: '',
        greaterThanThreshold: '',
        decimal: label => `${label}`,
        positive: label => `${label} $0`,
        minimum: (label, amount) => `${label} ${amount}`,
        maximum: (label, amount) => `${label} ${amount}`
      },
      stepUp: {
        openVerification: '',
        dismiss: '',
        waiting: '…',
        verify: '',
        deniedTitle: '',
        deniedBody: '',
        successTitle: '',
        successBody: ''
      },
      charge: {
        added: amount => (amount ? ` $${amount}` : ''),
        failedTitle: '',
        unconfirmedTitle: '',
        unconfirmedBody: message => `${message} `,
        checkTitle: '',
        checkBody: '',
        untrackedTitle: '',
        untrackedBody: '',
        timeoutTitle: '5 ',
        timeoutBody: '',
        authenticationRequired: '3DS',
        expired: '',
        declined: '',
        failedBody: reason => `${reason}`
      },
      title: '',
      preview: '',
      summary: { balance: '', plan: '', autoRefill: '' },
      sections: {
        invoices: '',
        plan: '',
        paymentAndCredits: '',
        usage: ''
      },
      usage: { title: '' },
      buyCredits: {
        customAmount: '',
        title: '',
        buyButton: '',
        processing: '…',
        added: amount => ` ${amount}`,
        retry: '',
        openPortal: ''
      },
      plan: {
        title: '',
        changePlan: '',
        viewPlans: '',
        backAria: '',
        current: '',
        scheduled: '',
        empty: '',
        undo: '',
        undoing: '…',
        downgrade: '',
        confirmDowngrade: '',
        tryAgain: '',
        checkingChange: '…',
        cannotChange: '',
        alreadyOn: name => ` ${name}`,
        notScheduleable: '',
        scheduling: '…',
        cancel: '',
        effectScheduled: (targetName, effectiveAt, creditsDelta) =>
          ` ${targetName} ${effectiveAt} ${creditsDelta ? `${creditsDelta}` : ''}`
      },
      keepGoingOnCredits: {
        title: '',
        description: 'Hermes ',
        approveInBrowser: ' Remote Spending ',
        openAgain: '',
        cancel: '',
        approvedRetry: 'Remote Spending ',
        tryAgain: ''
      },
      autoReload: {
        threshold: '',
        thresholdAria: '',
        reloadTo: '',
        reloadToAria: '',
        turnOffConfirm: '',
        turnOff: '',
        disable: '',
        updated: '',
        turnedOff: '',
        manage: '',
        save: '',
        saving: '…',
        cancel: ''
      },
      state: {
        notice: {
          loggedOut: {
            title: ' Nous ',
            message: ' Nous ',
            action: ''
          },
          openPortal: ' ↗',
          noCard: {
            title: '',
            message: '',
            action: ' ↗'
          }
        },
        paymentMethod: {
          title: '',
          description: '',
          addAction: '',
          updateAction: '',
          provenance: {
            autoRefill: '',
            customerDefault: '',
            subPin: '',
            suffix: label => ` - ${label}`
          }
        },
        buyCredits: { description: '' },
        autoRefill: {
          title: '',
          genericDescription: '',
          offPill: '',
          enabledPill: '',
          notAvailablePill: '—',
          manageCaption: '',
          turnOnCaption: '',
          chargesDescription: (reloadTo, threshold) => ` ${threshold}  ${reloadTo}`,
          distinctCardCaption: cardLabel => ` ${cardLabel} `,
          distinctCardFallback: '',
          reconcileAction: ' ↗'
        },
        usage: {
          subscriptionCredits: {
            title: '',
            barLabel: '',
            captionResets: date => ` ${date} `,
            valueOf: (remaining, monthly) => `${monthly}  ${remaining}`,
            valueOver: (remaining, monthly, over) => `${monthly}  ${remaining} ·  ${over}`
          },
          topupCredits: { title: '', caption: '' },
          monthlyCap: {
            title: '',
            barLabel: '',
            captionDefault: '',
            captionSpending: '',
            valueUsed: (spent, limit) => `${limit}  ${spent}`
          },
          window: {
            today: '',
            week: '',
            month: '',
            topTier: '',
            barLabel: title => `${title}`,
            captionPaused: '',
            captionPausedOther: ' Portal ',
            captionTopTierUsedUp: '',
            captionTopTierUsedUpKeepGoingOff: '',
            captionResetsIn: duration => `${duration}`,
            captionIncluded: '',
            valueUsed: percent => ` ${percent}`
          }
        },
        planCard: {
          freeTier: '',
          chooseAction: ' ↗',
          adjustPlanAction: ' ↗',
          unavailableCaption: '',
          downgradeCaption: (tierName, when) => ` ${when}  ${tierName}`,
          cancellationCaption: when => ` ${when} `,
          renewsCaption: date => ` ${date} `,
          noSubscriptionCaption: ''
        }
      },
      errors: {
        consentRequired: { title: '', message: '' },
        insufficientScope: {
          title: '',
          message: ''
        },
        remoteSpendingRevoked: {
          title: '',
          messageByAdmin: '',
          messageBySelf: ''
        },
        remoteSpendingReconnect: who => `${who}  → `,
        sessionRevoked: { title: '', message: ' → ' },
        cliBillingDisabled: {
          title: '',
          message: ' Hermes Agent '
        },
        roleRequired: {
          title: '',
          message: ''
        },
        idempotencyConflict: { title: '', message: '🔴 ' },
        noPaymentMethod: {
          title: '',
          message: '💳 '
        },
        orgAccessDenied: { title: '', message: '' },
        monthlyCapExceeded: {
          title: '',
          messageReached: '🔴 ',
          messageHeadroom: remaining => `🔴  $${remaining}`
        },
        rateLimited: {
          title: '',
          message: mins => `🟡 ${mins > 0 ? ` ${mins} ` : ''}`
        },
        stripeUnavailable: {
          title: 'Stripe ',
          message: mins => (mins > 0 ? `Stripe  ${mins} ` : 'Stripe ')
        },
        upgradeCapExceeded: { title: '', message: '' },
        endpointUnavailable: {
          title: '',
          message: ' JSON '
        },
        timeout: { title: '', message: '' },
        transport: { title: '', message: '' },
        default: { title: '', message: '' }
      }
    },
    providers: {
      connectAccount: '',
      haveApiKey: ' API ',
      intro: ' API Hermes ',
      connected: '',
      collapse: '',
      connectAnother: '',
      otherProviders: '',
      removeConfirm: provider => ` ${provider}`,
      removeKeyManaged: provider => `${provider}  API  API Keys `,
      removedTitle: '',
      removedMessage: provider => `${provider} `,
      revokeFailedTitle: ' — ',
      revokeFailedMessage: provider => ` ${provider} `,
      revokeFailedMessageWithUrl: (provider, url) => ` ${provider}  ${url} `,
      manageConnections: '',
      signOutLocal: '',
      disconnectAccount: '',
      signOutConfirm: '',
      disconnectConfirm: ' Hermes ',
      failedRemove: provider => ` ${provider}`,
      noProviderKeys: ' API ',
      searchKeys: '…',
      noKeysMatch: '',
      localEndpoint: {
        title: ' / ',
        description: ' Hermes  OpenAI Zyphraqvendivendorao.cppVendorx '
      },
      loading: '...'
    },
    sessions: {
      loading: '…',
      archivedTitle: '',
      archivedIntro: ' Alt/⌥+Shift ',
      emptyArchivedTitle: '',
      emptyArchivedDesc: '',
      unarchive: '',
      deletePermanently: '',
      messages: count => `${count} `,
      restored: '',
      deleteConfirm: title => `${title}`,
      autoArchiveTitle: '',
      autoArchiveDesc:
        '——',
      autoArchiveDaysLabel: '',
      autoArchiveDaysUnit: '',
      autoArchiveFailed: '',
      defaultDirTitle: '',
      defaultDirDesc: '',
      defaultDirUpdated: () => '',
      defaultsTo: label => ` ${label}`,
      change: '',
      choose: '',
      clear: '',
      notSet: '',
      failedLoad: '',
      unarchiveFailed: '',
      deleteFailed: '',
      updateDirFailed: '',
      clearDirFailed: ''
    },
    backup: {
      sourceChanged: '',
      allowAccessTitle: ' Hermes Cloud ',
      allowAccessHelp: ' Nous Portal Hermes  Hermes Cloud ',
      allowAccess: ' Hermes Cloud ',
      machinesNotListed: '',
      newAgentTitle: '',
      pitchTitle: ' Hermes Cloud',
      pitchPoints: [
        '',
        ' App ',
        '',
        ''
      ],
      agentsTitle: '',
      collision: (cloud, name) => `${cloud}  ${name} `,
      invalidName: '-  _default',
      duplicateName: '',
      renameLabel: agent => `${agent} `,
      copyAgents: (count, cloud) => ` ${count}  ${cloud}`,
      doneAgents: (count, cloud) => `${count}  ${cloud} `,
      signInsAgain: (providers, cloud) => ` ${cloud}  ${providers}`,
      notAdded: (name, error) => `${name}${error}`,
      unavailableHere:
        ''
    },
    toolsets: {
      loadingConfig: '',
      savedTitle: '',
      savedMessage: key => `${key} `,
      removedTitle: '',
      removedMessage: key => `${key} `,
      failedSave: key => ` ${key} `,
      failedRemove: key => ` ${key} `,
      failedReveal: key => ` ${key} `,
      removeConfirm: key => ` .env  ${key}`,
      set: '',
      notSet: '',
      selectedTitle: '',
      selectedMessage: provider => `${provider} `,
      failedSelect: provider => ` ${provider} `,
      failedLoad: '',
      noProviderOptions: '',
      noProviders: '',
      ready: '',
      needsSignIn: '',
      needsSetup: '',
      activeBackend: '',
      activeBackendHint: '',
      useBackend: '',
      nousIncluded: ' Nous  Nous Portal ',
      nousAuthNeededTitle: ' Nous Portal',
      nousAuthNeededMessage: provider => ` ${provider} Nous Portal `,
      nousAuthSignIn: '',
      nousAuthDoneTitle: ' Nous Portal',
      nousAuthDoneMessage: '',
      nousAuthFailed: 'Nous Portal ',
      oauthAuthDoneTitle: provider => ` ${provider}`,
      oauthAuthDoneMessage: '',
      oauthAuthFailed: provider => `${provider} `,
      noApiKeyRequired: ' API ',
      postSetupHint: step => ` (${step})`,
      postSetupInstalledHint: '',
      postSetupRun: '',
      postSetupRerun: '',
      postSetupInstalled: '',
      postSetupRunning: '…',
      postSetupStarting: '…',
      postSetupCompleteTitle: '',
      postSetupCompleteMessage: step => ` ${step}`,
      postSetupErrorTitle: '',
      postSetupErrorMessage: step => ` ${step} `,
      postSetupFailed: step => ` ${step} `,
      webSearchActive: backend => `${backend}`,
      webExtractActive: backend => `${backend}`,
      webCapabilityUnset: '',
      webUseForSearch: '',
      webUseForExtract: '',
      webUsedForSearch: '',
      webUsedForExtract: '',
      webCapabilitySelectedMessage: (provider, capability) =>
        `${provider} ${capability === 'search' ? '' : ''}`,
      failedSelectCapability: provider => ` ${provider}`,
      terminalBackend: {
        sectionTitle: '',
        loading: '…',
        failedLoad: '',
        ready: '',
        needsSetup: '',
        unavailable: '',
        inUse: '',
        selectedTitle: '',
        selectedMessage: backend => ` ${backend} `,
        failedSelect: backend => ` ${backend} `,
        needsSetupHint: '——',
        needsSetupConfirmTitle: backend => ` ${backend} `,
        needsSetupConfirmDescription: detail =>
          `${detail} `,
        needsSetupConfirmDescriptionGeneric:
          '',
        needsSetupConfirmAction: ''
      },
      browserRealProfile: {
        unavailable:
          ' Hermes  ChromeEdgeVendoray  Chromium ',
        unavailableNoProfile:
          ' Hermes ',
        label: '',
        description:
          ' Cookie ',
        enabledTitle: '',
        enabledMessage: '',
        disabledTitle: '',
        disabledMessage: '',
        failedSave: '',
        reimportSignins: '',
        signinsImportedTitle: '',
        signinsImported: count => ` ${count}  Cookie `,
        signinsRemote: '',
        signinsFailed: '',
        prompt: {
          title: '',
          body: ' Hermes ',
          bulletSnapshot: 'Cookie ',
          bulletLiveProfile: '',
          bulletLocal: '',
          dontShowAgain: '',
          notNow: '',
          enable: ''
        }
      }
    }
  },

  modelPicker: {
    title: '',
    current: '',
    unknown: '',
    search: '...',
    noModels: '',
    addProvider: '',
    loadFailed: '',
    downloading: '',
    localDownloadsHeading: '',
    noAuthenticatedProviders: '',
    pro: 'Pro',
    proNeedsSubscription: 'Pro  Nous ',
    free: '',
    freeTier: '',
    priceTitle: ' Token /',
    wasPrice: '',
    customModel: '',
    addCustomModelAction: '…',
    customModelPlaceholder: ' ID openai/gpt-5',
    customModelUse: (model, provider) => `${model} ${provider} `,
    today: '',
    week: '',
    month: '',
    topTier: '',
    included: '',
    pausedRenewal: '',
    pausedOther: '',
    includedUsedUp: '',
    limitReached: name => `${name}`,
    limitNames: { day: '', month: '', top_tier: '', week: '' },
    limitThenCredits: '',
    limitThenCreditsLarge: '',
    limitThenWait: '',
    limitThenWaitLarge: '',
    percentUsed: percent => ` ${percent}`,
    resetsIn: duration => `${duration}`,
    usageFree: '',
    usageBasis: model => `1× = ${model} `,
    usageMultiplierTip: (multiplier, model) => ` ${model}  ${multiplier}×`,
    usageLessTip: model => ` ${model}`,
    sectionRecommended: '',
    sectionOther: ''
  },

  modelVisibility: {
    title: '',
    search: '',
    noAuthenticatedProviders: '',
    addProvider: '…',
    addCustomModel: '',
    removeCustomModel: '',
    resetToDefaults: '',
    resetConfirm: '',
    resetDescription: '',
    resetAction: ''
  }
} satisfies Pick<TranslationOverrides, 'language' | 'settings' | 'modelPicker' | 'modelVisibility'>
