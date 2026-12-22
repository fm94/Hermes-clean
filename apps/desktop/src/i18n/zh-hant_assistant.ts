import type { TranslationOverrides } from './define-locale'
import { zhHantThemePicker } from './zh-hant_theme_picker'

export const zhHantAssistant = {
  assistant: {
    mcpSetup: {
      launchCommand: target => `${target}`,
      launchRemote: target => `${target}`,
      updateTitle: ' MCP ',
      updated: server => ` ${server}`,
      disableTitle: ' MCP ',
      removeTitle: ' MCP ',
      updateAction: '',
      disableAction: '',
      removeAction: '',
      disabled: server => ` ${server}`,
      removed: server => ` ${server}`,
      launchPrevious: target => `${target}`,
      launchEnv: keys => `${keys}`,
      launchCwd: dir => `${dir}`
    },
    catalogInstall: {
      preparing: '…',
      install: '',
      advanced: '',
      skip: '',
      installing: '…',
      installed: '',
      notInstalled: '',
      failed: '',
      showNames: '',
      hideNames: '',
      skill: name => ` ${name}`,
      kind: { plugin: '', skill: '' },
      tier: { official: '', verified: '', community: '' },
      targetProfile: profile => ` ${profile} `,
      sendFailed: '',
      commitLabel: '',
      subdirLabel: '',
      securityHeading: '',
      scan: { passed: '', warnings: '', failed: '' },
      requirementsLabel: '',
      credentialsHeading: ''
    },
    thread: {
      loadingSession: '',
      showEarlier: '',
      showNewer: '',
      loadingResponse: 'Hermes ',
      waitingForModel: model => ` ${model}`,
      waitingForResponse: '',
      waitingFirstToken: model => ` ${model} · `,
      waitingSlowModel: model => ` ${model} · `,
      waitingSlowResponse: '',
      stillThinking: '',
      reviewingToolOutput: '',
      continuingWithModel: model => ` ${model} `,
      resumeWhenBackgroundDone: count =>
        count === 1 ? '' : `${count} `,
      thinking: '',
      thought: '',
      thoughtBriefly: '',
      thoughtFor: duration => ` ${duration}`,
      worked: '',
      workedFor: duration => ` ${duration}`,
      turnDuration: duration => ` ${duration}`,
      reviewGroup: count => `${count} `,
      today: time => `${time}`,
      yesterday: time => `${time}`,
      copy: '',
      refresh: '',
      moreActions: '',
      branchNewChat: '',
      react: '',
      reply: '',
      replyingTo: author => ` ${author}`,
      replyTargetUser: '',
      replyTargetAgent: 'Hermes',
      cancelReply: '',
      dismissError: '',
      errorGenericProvider: 'AI ',
      errorAuthKinds: {
        api_key: {
          title: provider => `${provider}  API `,
          body: () => ''
        },
        oauth: {
          title: provider => ` ${provider}`
        }
      },
      errorDetails: '',
      errorHideDetails: '',
      errorDetailsCopy: '',
      errorCopyRaw: '',
      errorContinue: '',
      errorOpenProviderSettings: provider => ` ${provider} `,
      errorOpenSetupGuide: '',
      errorSetupGuideLink: '',
      errorOpenModelSettings: '',
      errorStartNewChatLink: '',
      errorChooseModelLink: '',
      errorRetryAtResetShort: time => `${time} `,
      errorRateLimitResetBody: (provider, time) => ` ${provider}  ${time} `,
      errorRateLimitQuotaTitle: provider => ` ${provider} `,
      errorRateLimitQuotaResetBody: provider =>
        ` ${provider} `,
      errorResolvedNote: title => `${title} · `,
      errorLayerBodies: {
        generic: 'Hermes ',
        provider: 'AI ',
        endpoint: 'Hermes ',
        streaming: ''
      },
      errorCodes: {
        auth: {
          title: provider => `${provider}  API `,
          body: () => ''
        },
        auth_permanent: {
          title: provider => `${provider}  API `,
          body: () => ''
        },
        billing: {
          title: provider => `${provider} `,
          body: provider => ` ${provider} `
        },
        rate_limit: {
          title: provider => `${provider} `,
          body: provider => ` ${provider} `
        },
        upstream_rate_limit: {
          title: (_provider, model) => `${model || ''}`,
          body: (provider, model) =>
            `${model || ''} ${provider} `
        },
        overloaded: {
          title: provider => `${provider} `,
          body: provider => `${provider} `
        },
        server_error: {
          title: provider => `${provider} `,
          body: provider => `${provider} `
        },
        timeout: {
          title: provider => ` ${provider}`,
          body: provider => `Hermes  ${provider}`
        },
        stream_drop: {
          title: '',
          body: ''
        },
        no_reply: {
          title: '',
          body: 'Hermes '
        },
        upstream_blocked: {
          title: provider => `${provider} `,
          body: provider =>
            `${provider}  User-Agent`
        },
        ssl_cert_verification: {
          title: provider => ` ${provider} `,
          body: provider => ` ${provider} `
        },
        context_overflow: {
          title: '',
          body: (_provider, model) => `${model ? ` ${model} ` : ''}`
        },
        payload_too_large: {
          title: '',
          body: provider => ` ${provider} `
        },
        model_not_found: {
          title: (_provider, model) => `${model || ''}`,
          body: (provider, model) => `${provider} ${model ? ` ${model}` : ''}`
        },
        data_policy_denied: {
          title: '',
          body: (provider, model) =>
            `${provider} ${model ? ` ${model}` : ''} Hermes `
        },
        provider_policy_blocked: {
          title: (provider, model) => `${provider} ${model ? ` ${model}` : ''}`,
          body: provider =>
            ` ${provider}  ${provider} `
        },
        content_policy_blocked: {
          title: provider => `${provider} `,
          body: provider => `${provider} `
        },
        format_error: {
          title: provider => `${provider} `,
          body: provider => `${provider} `
        },
        truncated: {
          title: '',
          body: (_provider, model) =>
            `${model || ''}`
        },
        invalid_response: {
          title: '',
          body: provider => `${provider} `
        },
        empty_response: {
          title: '',
          body: provider => `${provider} `
        },
        loop_error: {
          title: 'Hermes ',
          body: ''
        },
        agent_init_failed: {
          title: '',
          body: provider => `Hermes  ${provider}`
        },
        SESSION_NOT_OWNED: {
          title: '',
          body: ' Hermes '
        },
        disk_full: {
          title: '',
          body: 'Hermes '
        },
        free_tier_disabled: {
          title: '',
          body: ' Nous '
        },
        free_tier_rate_limited: {
          title: '',
          body: ' Nous Portal '
        },
        free_tier_at_capacity: {
          title: '',
          body: ''
        },
        free_tier_model_not_free: {
          title: '',
          body: 'Hermes  Nous '
        },
        free_tier_route: {
          title: '',
          body: ' Nous  NOUS_INFERENCE_BASE_URL '
        },
        free_tier_outage: {
          title: '',
          body: ''
        },
        free_tier_refused: {
          title: '',
          body: ' Nous '
        },
        cron_session_read_only: {
          title: '',
          body: ''
        },
        session_read_only: {
          title: '',
          body: ' Hermes '
        },
        usage_window: {
          title: '',
          body: ' /billing topup '
        },
        workspace_unavailable: {
          title: '',
          body: 'Move to project'
        },
        launch_credentials_unavailable: {
          title: ' API ',
          body: ' API '
        },
        local_runtime_unavailable: {
          title: '',
          body: '',
          bodyNoRetry:
            ' Hermes  `hermes model` '
        }
      },
      errorLayers: {
        auth: '',
        billing: '',
        disk: '',
        endpoint: '',
        gateway: '',
        generic: '',
        provider: '',
        runtime: '',
        streaming: ''
      },
      errorRetry: '',
      errorSwitchToModel: (model, note) => (note ? ` ${model}${note}` : ` ${model}`),
      errorSwitchModelFailed: '',
      errorUseCredits: '',
      errorUseCreditsFailed: '',
      errorAddCredits: '',
      errorOpenBillingSettings: '',
      errorRetryScheduled: (time, wait) => ` ${time}  —  ${wait}`,
      errorRetryScheduledCancel: '',
      errorStartNewSession: '',
      errorSwitchProvider: '',
      errorUpgradePlan: '',
      errorChooseCompressionModel: '',
      errorDataPolicyFreeModel: {
        title: '',
        body: ''
      },
      errorConnectProvider: '',
      errorSignInAgain: provider => ` ${provider}`,
      errorOauthExpired: provider => ` ${provider} `,
      errorOpenLogs: '',
      errorOpenLogsFailed: '',
      errorOpenDesktopLogs: '',
      errorSendDiagnostics: '',
      filesChanged: count => `${count} `,
      reviewChanges: '',
      readAloudFailed: '',
      saidAloud: '',
      youSaid: '',
      preparingAudio: '...',
      stopReading: '',
      readAloud: '',
      copyFullResponse: '',
      readAloudFullResponseHint: ' Shift ',
      contentRefusedNotice: ' — ',
      failedTurnRetry: {
        before: '',
        action: '',
        after: ''
      },
      editMessage: '',
      pinPrompts: '',
      unpinPrompts: '',
      stop: '',
      restorePrevious: '',
      restoreCheckpoint: '',
      restoreFromHere: ' — ',
      restoreTitle: '',
      restoreBody: '',
      restoreConfirm: '',
      restoreNext: '',
      goForward: '',
      sendEdited: '',
      attachingFile: '…'
    },
    approval: {
      gatewayDisconnected: 'Hermes ',
      sendFailed: '',
      run: '',
      command: '',
      moreOptions: '',
      allowSession: '',
      alwaysAllowMenu: '…',
      jumpToApproval: '',
      reject: '',
      alwaysTitle: '',
      alwaysDescription: pattern =>
        `${pattern}~/.hermes/config.yamlHermes `,
      alwaysAllow: '',
      deny: '',
      allow: '',
      allowHint: '',
      denyReason: '',
      denyReasonPlaceholder: ' Hermes ',
      access: {
        title: '',
        readOnly: '',
        readWrite: '',
        timedOut: folder => ` —  ${folder}  Hermes `,
        alwaysTitle: '',
        alwaysDescription: 'Hermes '
      },
      network: {
        title: '',
        timedOut: site => ` —  ${site}  Hermes `,
        alwaysTitle: '',
        alwaysDescription: 'Hermes '
      },
      device: {
        badge: '',
        badgeHint: '',
        askTitle: (agent, machine) => ` ${machine}  ${agent} `,
        askBody:
          '',
        allow: '',
        deny: '',
        askFailed: ''
      },
      runsOn: {
        device: '',
        deviceHint: '',
        ssh: ' SSH ',
        docker: ' Docker ',
        sandbox: '',
        other: name => ` ${name} `,
        agentHint: ''
      },
      boundary: {
        hostLabel: '',
        toolHost: '',
        device: '',
        availabilityLabel: '',
        availability: { verified: '', configured: '', unavailable: '', unknown: '' },
        unavailableNotice: 'Hermes ',
        filesLabel: '',
        files: { host: '', device: '', unknown: '' },
        filesNone: '',
        filesMore: count => ` ${count} `,
        hostAccess: '',
        networkLabel: '',
        network: { unrestricted: '', on: '', off: '', unknown: '' },
        source: { verified: '', configured: '', unknown: '' }
      }
    },
    clarify: {
      notReady: '',
      gatewayDisconnected: 'Hermes ',
      sendFailed: '',
      loadingQuestion: '…',
      other: '',
      placeholder: '…',
      skip: '',
      skipped: '',
      noAnswer: '',
      confirmAndContinueLabel: '',
      singleSelectHint: '',
      oneQuestion: '1 ',
      multiSelectHint: '',
      questionProgress: (answered, total) => ` ${answered}/${total}`,
      notDelivered: ''
    },
    themePicker: zhHantThemePicker,
    tool: {
      copyCode: '',
      renderingImage: '',
      copyOutput: '',
      copyCommand: '',
      copyContent: '',
      copyUrl: ' URL',
      copyResults: '',
      copyQuery: '',
      copyFile: '',
      copyPath: '',
      failedCalls: (count: number) => `${count} `,
      notRecordedCalls: (count: number) => ` ${count} `,
      skillActivity: {
        loading: '',
        loaded: '',
        loadFailed: '',
        readingResource: '',
        readResource: '',
        resourceFailed: '',
        listing: '',
        listed: '',
        listFailed: '',
        unavailable: ''
      },
      outputAlt: '',
      rawResponse: '',
      copyActivity: '',
      recoveredOne: ' 1 ',
      recoveredMany: count => ` ${count} `,
      failedOne: '1 ',
      failedMany: count => `${count} `,
      statusRunning: '',
      statusError: '',
      statusRecovered: '',
      statusDone: '',
      resultUnavailable: '',
      resultInterrupted: '',
      memoryWriteNoted: '',
      previewSummary: size => ` ${size}`,
      previewSummaryUnknown: '',
      showAllOutput: '',
      loadingFullOutput: '…',
      loadFullOutputFailed: '',
      retryLoadFullOutput: '',
      actions: {
        read: '',
        reading: '',
        opened: '',
        opening: '',
        failedToOpen: '',
        searched: '',
        searching: '',
        ran: '',
        running: '',
        ranCode: '',
        runningCode: ''
      },
      prefixes: {
        browser: '',
        web: ''
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action}${value}`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix}${action}`,
        runningPrefixedTool: (prefix, action) => `${prefix}${action}`,
        runningTool: action => ` ${action}`
      },
      titles: {
        browser_click: { done: '', pending: '', pendingAction: '' },
        browser_fill: { done: '', pending: '', pendingAction: '' },
        browser_navigate: { done: '', pending: '', pendingAction: '' },
        browser_snapshot: { done: '', pending: '', pendingAction: '' },
        browser_take_screenshot: { done: '', pending: '', pendingAction: '' },
        browser_type: { done: '', pending: '', pendingAction: '' },
        clarify: { done: '', pending: '', pendingAction: '' },
        cronjob: { done: 'Cron ', pending: ' Cron ', pendingAction: '' },
        edit_file: { done: '', pending: '', pendingAction: '' },
        execute_code: { done: '', pending: '', pendingAction: '' },
        image_generate: { done: '', pending: '', pendingAction: '' },
        list_files: { done: '', pending: '', pendingAction: '' },
        memory: { done: '', pending: '', pendingAction: '' },
        patch: { done: '', pending: '', pendingAction: '' },
        read_file: { done: '', pending: '', pendingAction: '' },
        search_files: { done: '', pending: '', pendingAction: '' },
        session_search_recall: {
          done: '',
          pending: '',
          pendingAction: ''
        },
        terminal: { done: '', pending: '', pendingAction: '' },
        todo: { done: '', pending: '', pendingAction: '' },
        vision_analyze: { done: '', pending: '', pendingAction: '' },
        web_extract: { done: '', pending: '', pendingAction: '' },
        web_search: { done: '', pending: '', pendingAction: '' },
        write_file: { done: '', pending: '', pendingAction: '' }
      }
    }
  }
} satisfies Pick<TranslationOverrides, 'assistant'>
