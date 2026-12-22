import type { RedesignOverlay } from './types'

// Japanese wording for the redesigned shell: only the keys whose text differs from the base catalog.
export const jaRedesign: RedesignOverlay = {
  inbox: {
    emptyDesc: 'このトレイにはこのエージェントのルーティンがここにったがされますルーティンのとのはルーティンでできます',
    newResultsTitle: (count: number) => `ルーティンのしいが ${count} あります`
  },
  sharedMetrics: {
    collectedReliability:
      'アプリのクラッシュとのさアップデートメッセージングのごとのマシンのそのサインインとのできたかどうか',
    collectedMilestones: 'セットアップしたステッププロバイダーのスキル・プラグイン・ルーティンの',
    sending:
      'するとHermes はこのエージェントのランダムな ID とともに 1  1  Nous にをしますHermes がインストールされたことをす 1 りのをきオプトインのがされることはありませんこのはいつでもでできます',
    sendDesc:
      'のみをこのエージェントのランダムな ID をけて 1  1 しますメッセージファイルパスエラーテキストはみません',
    consentBody:
      'Hermes はわれをできますチャットのさされたモデルとツールかがしたタイミングメッセージファイルパスエラーテキストはしません',
    collectedActivity: 'チャットさエラーの1 あたりのアクティブ'
  },
  common: {
    bots: 'エージェント'
  },
  boot: {
    steps: {
      connectingGateway: 'マシンに',
      loadingSessions: 'のチャットをみみ'
    },
    errors: {
      gatewayConnectionLost: 'マシンへのがされました',
      gatewayConnectionLostDetail:
        'バックグラウンドでをけていますやきはけられますがくはマシンをいてください',
      gatewaySignInRequired: 'マシンへのサインインがです'
    },
    failure: {
      description:
        'バックグラウンドの Hermes がしませんでしたのをおしくださいチャットやはされません',
      remoteTitle: 'リモートマシンへのサインインがです',
      remoteDescription:
        'リモートマシンのセッションがれですするにはもうサインインしてくださいチャットやはされません',
      useLocalGateway: 'ローカルマシンを',
      gatewaySettings: 'マシン',
      remoteSignInHint: signInLabel =>
        `みのリモートブラウザセッションからサインアウトし${signInLabel}をきますわりにバンドルされたバックエンドにりえるにはローカルマシンををしてください`,
      remoteFailureHint: 'マシンでマシンの URL とサインインをするかローカルマシンにりえてください',
      cloudDownDescription:
        'の Nous のクラウドエージェントがサーバーエラーをしていますここからすることはできませんステータスをするかローカルマシンにりえるかサポートにしてください',
      signedInMessage: 'リモートマシンに…',
      signInToRemoteGateway: 'リモートマシンにサインイン'
    }
  },
  notifications: {
    errors: {
      gatewayAuthFailed:
        'この Hermes はみのサインインをけけなくなりましたマシンをいてもうサインインするかまたはしいアクセストークンをりけてしてください'
    },
    voice: {
      couldNotStartSession: 'チャットをできませんでした'
    },
    native: {
      inputBody: 'エージェントがをっています',
      turnDoneTitle: 'エージェントがしました'
    }
  },
  promptNotices: {
    desktopCommands: {
      configFooter:
        'でするかのマシンで `hermes config edit` をって config.yaml をしてください',
      saveLegacyRefused:
        'されませんでした: このマシンは・ファイル・JSON のコピーをきせませんHermes をするかオプションなしで /save をしてのマシンにの JSON をきんでください',
      savedOnHost: (path: string) => `のマシンにしました: ${path}`,
      exportRemote:
        '/export はのマシンからエージェントをパッケージしますがそのマシンはこのコンピューターではありませんそのマシンで `hermes profile export` をしてください',
      importRemote:
        '/import はのマシンにエージェントをインストールしますがそのマシンはこのコンピューターではありませんそのマシンで `hermes profile import <archive>` をしてください',
      historyHermes: 'エージェント',
      checkpointsDisabled:
        'このチャットではチェックポイントがになっていませんconfig.yaml で checkpoints.enabled をしてください',
      backupUsage: 'い: /backup export [agent] | /backup import — /backup snapshot はターミナルでします'
    },
    sessionCommands: {
      busy: (command: string) =>
        `チャットがです — エージェントはまだですにのをしてからボタンまたはターミナルでは Ctrl+C/${command} をしてください`,
      busyCompressing: (command: string) =>
        `チャットがです — /compress をですしたら /${command} をしてください`,
      titleSet: (title, queued) =>
        `チャットのタイトルをしました: ${title}${queued ? 'チャットのに' : ''}`,
      titleCleared: 'チャットのタイトルをしました'
    }
  },
  sendDiagnostics: {
    privacyNotice:
      'デバッグバンドルを Nous ストレージにアップロードしますペーストではありませんシステムOSバージョンプロバイダーみ API キーの — キーはまれませんとエージェント/Hermes サービス/デスクトップのなログ 512 KBツールファイルパスをむがいがまれますシークレットはアップロードにマスクされますできるのは Nous スタッフとされた Discord モデレーターのみで14 にされます'
  },
  settings: {
    subpages: {
      gatewayConnection: 'プライマリマシン'
    },
    nav: {
      gateway: 'マシン',
      sessions: 'チャット'
    },
    searchPlaceholder: {
      gateway: 'マシン…',
      sessions: 'アーカイブみチャットを…'
    },
    appearance: {
      vibeHeartsDesc:
        'やをえるハートにしてかぶハートのメッセージリアクションとはです',
      themeProfileNote: profile =>
        `エージェント${profile}にされますエージェントごとにのテーマをします`,
      sessionDensityTitle: 'チャットリストの',
      sessionDensityDesc: 'サイドバーのチャットタイトルのにするをびます',
      reactionsDesc:
        'iMessageのタップバック — メッセージにリアクションできエージェントもあなたのメッセージにリアクションします',
      tipsDesc:
        'アプリやエージェントからのヒントをときどきしますヒントはだけされますから30にでオフになりますがびオンにできます',
      toursDesc:
        'ステップをしながらエージェントがアプリをしますから30にでオフになりますがびオンにできます',
      pet: {
        intro:
          'アプリにかぶ petdex のアニメーションマスコットをしましょうツールはりするとびエラーでしょんぼりとエージェントのにします'
      }
    },
    uninstallSection: {
      options: {
        full: {
          description:
            'アプリエージェントすべてのユーザーデータチャットルーティンシークレットログをします'
        }
      }
    },
    about: {
      channel: {
        backendTitle: 'マシンのアップデートチャンネル',
        heldBody: (v: string) =>
          `このビルドはリリース ${v} よりしくチャットはすでに ${v} ではけない Hermes ランタイムをっていますしいリリースがるまでHermes はこのビルドのままです`
      }
    },
    gateway: {
      loading: 'マシンをみみ...',
      unavailableTitle: 'マシンはできません',
      unavailableDesc: 'デスクトップ IPC ブリッジはマシンをしていません',
      webappHostDesc:
        'Webapp はにそれをする Hermes マシンでしますのみはこのマシンのでHermes Desktop アプリとされますのマシンにはこのマシンでします',
      webappOauthPaste: {
        description:
          'サインインのタブがみめないアドレスでまったこのブラウザがのマシンにないそのアドレスをここにりけてください'
      },
      webAccess: {
        pendingOn: 'しましたHermes のに Web アプリがされます',
        pendingOff: 'オフにしましたがHermes はするまで Web アプリをしけます',
        unavailableDetail: reason => `Hermes が Web アプリをできませんでした: ${reason}`,
        restartBusy:
          'しましたチャットがのためHermes はしませんでしたしたらHermes ををんでください',
        restartFailed:
          'しましたがHermes をできませんでしたHermes ををんでしてください',
        restartFailedBecause: reason => `Hermes をできませんでした: ${reason}`,
        startTimedOut: 'Hermes が 90 に Web アプリをしませんでした',
        stopTimedOut: 'Hermes が 90 に Web アプリのをしませんでした',
        startStages: {
          restarting: 'Web アプリをするために Hermes をしています'
        },
        restartGateway: 'Hermes を'
      },
      title: 'マシン',
      intro:
        'Hermes Desktop はデフォルトでこのマシンの Hermes にしますのマシンやできるプロキシのでする Hermes をするはリモートマシンにしてくださいマシンへのはこののとしてされエージェントはのマシンからされます',
      localTitle: 'ローカルマシン',
      localDesc: 'このコンピューターでく Hermes',
      cloudDesc: 'ホスティングみインストール',
      remoteDesc: 'ごでするサーバーの Hermes',
      sshDesc: 'SSH でマシンにします',
      remoteTitle: 'リモートマシン',
      probing: 'このマシンのを…',
      probeError: 'このマシンにまだできませんURL をしてくださいにがされます',
      authSignedInPassword:
        'このマシンはユーザーとパスワードをしますサインインみですセッションはにされます',
      authSignedInOauth: 'このマシンは OAuth をしますサインインみですセッションはにされます',
      authNeedsPassword:
        'このマシンはユーザーとパスワードをしますこのデスクトップアプリをするにはサインインしてください',
      authNeedsOauth: provider =>
        `このマシンは OAuth をしますこのデスクトップアプリをするには ${provider} でサインインしてください`,
      plainTextConfirmTitle: 'マシントークンをでしますか',
      keychainEncryptionDesc:
        'デフォルトはオフですオンにするとマシンのトークンとサインインがシステムのキーチェーンKeychain AccessGNOME KeyringWindows DPAPIでされますシステムからやパスワードをめられるがありますオフのはのユーザーのみがめるファイルとしてされます',
      diagnosticsDesc: 'ファイルマネージャーで desktop.log をしますHermes のにしたにちます',
      incompleteTitle: 'リモートマシンのがです',
      restartingTitle: 'マシンに',
      savedTitle: 'マシンをしました',
      reachableTitle: 'リモートマシンに',
      signedOutMessage: 'リモートマシンセッションをクリアしました',
      failedLoad: 'マシンのみみにしました',
      testFailed: 'リモートマシンのテストにしました',
      applyFailed: 'マシンをできませんでした',
      saveFailed: 'マシンをできませんでした',
      webappHostTitle: 'Hermes マシン',
      envOverrideTitle: 'このは Hermes のによってされています'
    },
    profileScope: {
      editsProfile: profile => `このページのはエージェント${profile}にされます`
    },
    model: {
      tasks: {
        profile_describer: {
          label: 'エージェントの',
          hint: 'エージェントのを'
        },
        title_generation: {
          hint: 'チャットタイトル'
        }
      },
      subagents: {
        routing: {
          modes: {
            profile_routes: {
              label: 'エージェントルート',
              description: 'サブエージェントがしたエージェントのモデルスキルキーをってします'
            }
          },
          pluginMissing: 'モデルルートとエージェントルートは Advanced Delegation プラグインがします',
          pluginDisabled: 'Advanced Delegation はインストールみですがこのエージェントではオフです',
          blockedDisabled: 'このエージェントで Advanced Delegation をオンにするまでサブエージェントはしません',
          profileRoutesTitle: 'サブエージェントとしてえるエージェント',
          profileRoutesHint: 'したエージェントのモデルスキルキーをいます',
          profileEmpty: 'ほかのエージェントはまだありませんエージェントバーからしてください',
          profileMissing: name => `${name}エージェントはしません`,
          inactiveProfiles: profile =>
            `エージェントルートがサブエージェントのをびますエージェントをばなかったサブエージェントは${profile}としてします`,
          inactiveProfilesNoDefault:
            'エージェントルートがサブエージェントのをびますエージェントをばなかったサブエージェントはメインエージェントのモデルをいます'
        }
      },
      appliesDesc:
        'しいチャットにされますコンポーザーのモデルピッカーをってアクティブなチャットをホットスワップできます'
    },
    vault: {
      otpHint:
        '2FA をにするときにサイトがするセットアップキーするとエージェントがコードをします'
    },
    notifications: {
      kinds: {
        input: {
          description: 'エージェントがしたかパスワードやシークレットをとしています'
        },
        inbox: {
          label: 'ルーティンの',
          description: 'ルーティンがしそのがトレイにきました'
        }
      }
    },
    fieldDescriptions: {
      'display.personality': 'しいチャットのデフォルトのアシスタントスタイルです',
      'memory.memoryEnabled': 'のチャットにつメモリをします'
    },
    memoryLayers: {
      selectedDesc: current =>
        `まだではありませんこのがされるまでチャットは ${current} をいけます`,
      noProviderDesc:
        'エージェントはのみみレイヤーのみをしますするには › メモリとコンテキストでプロバイダーをしてください',
      providerDesc: name => `${name} はみみレイヤーにえてすべてのチャットにのをします`,
      builtinDesc:
        'MEMORY.md と USER.md はプロバイダーとはのエージェントのメモリですどちらもでチャットにみまれ › メモリとコンテキストのメモリとユーザープロファイルのりえでそれぞれオフにできますプロバイダーはこのレイヤーにされるものできえることはありません'
    },
    sessions: {
      loading: 'アーカイブみチャットをみみ…',
      archivedTitle: 'アーカイブみチャット',
      defaultDirDesc:
        'のフォルダーをしないりしいチャットはこのフォルダーでしますのはホームディレクトリがされます',
      failedLoad: 'アーカイブみチャットをみめませんでした'
    },
    toolsets: {
      terminalBackend: {
        selectedMessage: backend => `ターミナルコマンドは ${backend} でされますしいチャットにされます`,
        needsSetupConfirmDescription: detail =>
          `${detail} このにされるチャットはセットアップがするまでターミナルとファイルツールをできません`,
        needsSetupConfirmDescriptionGeneric:
          'このバックエンドはまだセットアップされていませんこのにされるチャットはセットアップがするまでターミナルとファイルツールをできません'
      },
      browserRealProfile: {
        description:
          'ブラウザのログインと Cookie をされたスナップショットにコピーしエージェントはそれをってブラウジングしますアプリブラウザにもそれでログインしますのプロファイルがかれることはありませんしいチャットにされます',
        enabledMessage: 'しいチャットはブラウザプロファイルのスナップショットでブラウジングします',
        disabledMessage:
          'プロファイルのスナップショットはされアプリブラウザもそのログインかられますしいチャットはクリーンなブラウザをします',
        prompt: {
          body: 'エージェントがブラウザプロファイルのスナップショットでブラウジングできるようにするとエージェントでもアプリブラウザでもサイトはログインみのできます'
        }
      }
    }
  },
  skills: {
    plugins: {
      halfAgentIn: (profile: string) => `エージェント${profile}`,
      autoUpdateTip: (hours: number) =>
        `Hermes の${hours} ごとにプラグインのをでしますされたコードはしいチャットでみまれます`
    },
    remotePluginHint:
      'プラグインをするにはこのエージェントをそのマシンでいてくださいプラグインのインストールにはのマシンをします',
    openAgentSettings: 'エージェント',
    appliesToNewSessions: name => `${name} はしいチャットにされます`,
    bulkUpdated: count => `${count} をしいチャットけにしました`,
    changesApplyNewSessions: 'はしいチャットにされます',
    openToolLibrary: 'ツールカタログをる'
  },
  gatewayGroupOpen: {
    lookupFailed: 'マシンでこのグループをできませんでしたもうおしください'
  },
  commandCenter: {
    sectionEntries: {
      system: {
        detail: 'マシンのステータスログ/'
      },
      sessions: {
        title: 'チャットパネル',
        detail: 'チャットのピンめ'
      }
    },
    gatewayRunning: 'メッセージングが',
    gatewayStopped: 'メッセージングが',
    restartGateway: 'Hermes を',
    gatewayRestartFailed: 'Hermes のにしました',
    sharedGatewayRestartTitle: 'すべてのエージェントの Hermes をしますか',
    sharedGatewayRestartDescription: bots => `このデバイスのすべてのエージェントがします: ${bots}`,
    sharedGatewayRestarted: count => `Hermes をしましたエージェント ${count} `,
    searchPlaceholder: 'チャットビューアクションを',
    goToSession: 'チャットへ',
    sections: {
      sessions: 'チャット'
    },
    nav: {
      newChat: {
        title: 'しいチャット',
        detail: 'しいチャットを'
      },
      artifacts: {
        title: 'ライブラリ'
      }
    },
    providerSessions: 'チャット',
    pinSession: 'チャットをピンめ',
    unpinSession: 'チャットのピンめを',
    exportSession: 'チャットをエクスポート',
    deleteSession: 'チャットを',
    noSessions: 'チャットはまだありません',
    hermesActiveSessions: (version, count) => `Hermes ${version} · アクティブチャット ${count}`,
    statSessions: 'チャット'
  },
  messaging: {
    states: {
      gateway_stopped: 'メッセージングが'
    },
    hintPendingRestart: 'このをするにはステータスバーから Hermes をしてください',
    sharedListenerUrl: 'なアドレス:',
    hintGatewayStopped: 'ステータスバーから Hermes をしてしてください',
    gatewayStopped: 'メッセージングが',
    restartToApply: 'このは Hermes のにになります',
    restartToReconnect: 'しいは Hermes のにになります',
    appliedLive: 'Hermes をせずにしました',
    connectingLive: 'しいでしています',
    restartNeeded: 'しましたしいをするには Hermes をしてください',
    restartFailedManual: 'Hermes のにしましたでしHermes のログをしてください',
    relayLink: {
      managedNote: (platform: string) =>
        `このインスタンスではメッセージを Team Gateway がうためHermes はのたびに ${platform} のをオフにしますリレーとするにはHermes のに GATEWAY_RELAY_ALLOW_DIRECT_PLATFORMS=true をしてくださいがあるとインスタンスがゼロまでスケールダウンできずメッセージがにくことがあります`
    },
    telegramQr: {
      savedRestarting: 'Telegram をしましたHermes を…',
      savedRestartFailed: detail => `Telegram をしましたがHermes のにしました${detail}`
    },
    fieldCopy: {
      DISCORD_HOME_CHANNEL: {
        help: 'ボットがプロアクティブなメッセージをするチャンネルルーティンのリマインダー'
      },
      VENDORBB_HOME_CHANNEL: {
        help: 'ルーティンのをするデフォルトのチャンネルまたはグループ'
      }
    }
  },
  profiles: {
    close: 'エージェントをじる',
    title: 'エージェント',
    count: count => `エージェント ${count} `,
    search: 'エージェントを...',
    loading: 'エージェントをみみ...',
    newProfile: 'しいエージェント',
    importProfile: 'エージェントをインポート…',
    exportProfile: 'エージェントをエクスポート…',
    imported: 'エージェントをインポートしました',
    exported: 'エージェントをエクスポートしました',
    failedImport: 'エージェントのインポートにしました',
    failedExport: 'エージェントのエクスポートにしました',
    exportNeedsHost: name =>
      `ブラウザーではエージェントのアーカイブをできませんHermes をしているマシンでをしてください: hermes profile export ${name}`,
    allProfiles: 'すべてのエージェント',
    showAllProfiles: 'すべてのエージェントを',
    manageProfiles: 'エージェントを…',
    remoteOverride: {
      description: 'このエージェントのチャットはこのパソコンではなくしたリモートの Hermes でされます',
      collisionWarning: (label: string) =>
        `${label}というのマシンがににしますこのエージェントのはでありそれをしません`,
      confirmTitle: 'このエージェントをリモートマシンにしますか',
      savedTitle: 'エージェントをしました',
      menuItem: 'リモートマシンに…',
      title: (profile: string) => `${profile} をリモートマシンに`,
      confirmNote: (profile: string, host: string) =>
        `${profile} のしいチャットは ${host} でされますコマンドのやファイルのみりはこのパソコンではなくそのコンピュータでわれますできるマシンにのみしてください`,
      authFailedTitle: 'リモートマシンがみトークンをしました'
    },
    defaultProfile: 'デフォルトのエージェント',
    defaultDescription: 'Hermes のとしいチャットにしますのチャットのエージェントはわりません',
    failedSetDefault: 'デフォルトのエージェントをできませんでした',
    noProfiles: 'エージェントはまだありません',
    selectPrompt: 'をするにはエージェントをしてください',
    refresh: 'エージェントを',
    refreshing: 'エージェントを',
    soulDesc: 'このエージェントへのやるいをします',
    soulMissing:
      'このエージェントにはまだ SOUL.md がありませんにをしてするとできますconfig.yaml のペルソナはされます',
    soulPlaceholder: mode =>
      `このエージェントへのやるい\nのままにすると ${mode} のデフォルトをします`,
    deleteTitle: 'エージェントをしますか',
    createDesc: 'エージェントごとにのスキルチャットをちます',
    cloneFromDesc: 'したエージェントからスキルSOUL.md をコピーします',
    cloneFromDefault: 'デフォルトのエージェントからを',
    cloneFromDefaultDesc: 'デフォルトのエージェントからスキルSOUL.md をコピーします',
    invalidName: hint => `なエージェント${hint}`,
    createAction: 'エージェントを',
    renameTitle: 'エージェントのを',
    renameDescPrefix: 'をするとエージェントのディレクトリと ',
    failedLoad: 'エージェントのみみにしました',
    failedDelete: 'エージェントのにしました',
    failedCreate: 'エージェントのにしました',
    failedRename: 'エージェントのにしました',
    fleet: {
      localDevice:
        'このデバイスローカルバックエンド — Hermes がければインストールしあればしいチャットをきます',
      installDeviceDesc:
        'Hermes をローカルにインストールしてからこのコンピュータでしいチャットをきますするまでインストールはまりません'
    },
    created: 'エージェントをしました',
    renamed: 'エージェントのをしました',
    deleted: 'エージェントをしました'
  },
  cron: {
    control: {
      nothingToStop: 'のルーティンはありません'
    },
    close: 'ルーティンをじる',
    title: 'ルーティン',
    count: count => `ルーティン ${count} `,
    search: 'ルーティンを...',
    loading: 'ルーティンをみみ...',
    newCron: 'しいルーティン',
    emptyDescNew: 'ルーティンをするとエージェントがプロンプトをししたにをします',
    emptyTitleNew: 'ルーティンがまだありません',
    actionsTitle: 'ルーティンの',
    edit: 'ルーティンを',
    deleteTitle: 'ルーティンをしますか',
    resumed: 'ルーティンをしました',
    paused: 'ルーティンをしました',
    triggered: 'ルーティンをしました',
    deleted: 'ルーティンをしました',
    created: 'ルーティンをしました',
    updated: 'ルーティンをしました',
    failedLoad: 'ルーティンのみみにしました',
    failedUpdate: 'ルーティンのにしました',
    failedTrigger: 'ルーティンのにしました',
    failedDelete: 'ルーティンのにしました',
    failedSave: 'ルーティンのにしました',
    editTitle: 'ルーティンを',
    createTitle: 'しいルーティン',
    createDesc:
      'プロンプトをするルーティンをしますCron または15 ごとなどのフレーズをします',
    scriptOnlyEditHint: 'スクリプトのみをするルーティンAI プロンプトなしルーティン ID:',
    createAction: 'ルーティンを',
    tabs: {
      jobs: 'ルーティン'
    },
    blueprints: {
      subtitle: 'すぐにえるルーティン',
      dialogDesc: 'をしてタイミングをします',
      scheduled: 'ブループリントからルーティンをしました',
      emptyDesc: 'このバックエンドでできるルーティンのブループリントはありません'
    },
    resume: 'ルーティンを',
    pause: 'ルーティンを'
  },
  sidebar: {
    filter: {
      profile: 'エージェント'
    },
    gatewayGroups: {
      grouping: 'マシンとエージェント',
      aliasHint: 'のみしますマシンとエージェントはわりません'
    },
    hidePinnedDetails: 'エージェントとマシンをす',
    showPinnedDetails: 'エージェントとマシンを',
    profileRail: 'エージェントバー',
    nav: {
      cron: 'ルーティン',
      'new-session': 'しいチャット',
      artifacts: 'ライブラリ'
    },
    cronJobs: 'ルーティン',
    projects: {
      createdInPreviousContext:
        'プロジェクトはのまたはエージェントでされましたそこにってくださいIDEA.md はきまれていません',
      showAllSessions: 'すべてのチャットを',
      showAllCount: count => `${count} のチャットをすべて`
    },
    row: {
      ownedByProfile: profile => `エージェント: ${profile}`,
      copyIdFailed: 'チャット ID をコピーできませんでした',
      sessionActions: 'チャットの',
      sessionRunning: 'チャット',
      renameTitle: 'チャットのを',
      untitledPlaceholder: 'のチャット',
      deleteTitle: 'チャットをしますか',
      deleted: 'チャットをしました',
      untitledChat: id => `チャット ${id}`
    },
    searchAria: 'チャットを',
    searchPlaceholder: 'チャットを…',
    noMatch: query => `"${query}" にするチャットがありません`,
    sessions: 'チャット',
    groupAriaGrouped: 'チャットをリストとして',
    groupAriaUngrouped: 'ワークスペースごとにチャットをグループ',
    showSessions: 'チャットを',
    groupTitleGrouped: 'チャットのグループを',
    projectEmpty: 'チャットはまだありません',
    projectLoadFailed: 'チャットのみみにしました',
    noSessions: 'チャットはまだありません',
    noFilterMatches: 'このフィルターにするチャットはありません',
    newSessionIn: label => `${label} でしいチャット`
  },
  composer: {
    commandDescs: {
      '/export': 'エージェントのスキルテーマをアーカイブにきす',
      '/import': 'アーカイブをしいエージェントとしてみむ',
      '/profile': 'アクティブなエージェントをりえ',
      '/suggestions': 'されたルーティンをしまたは',
      '/blueprint': 'ブループリントからルーティンを',
      '/platform': 'のあるメッセージングプラットフォームを',
      '/clear': 'しいチャットを',
      '/resume': 'みのチャットを',
      '/title': 'のチャットを',
      '/handoff': 'このチャットをメッセージプラットフォームへきぐ',
      '/bg': 'のバックグラウンドチャットでプロンプトを',
      '/agents': 'アクティブなエージェントとのタスクを',
      '/goal': 'エージェントがするまでターンをまたいでりむを',
      '/heartbeat': 'アイドルにこのチャットでりすプロンプトを',
      '/loop': 'このチャットででプロンプトをりす',
      '/status': 'のチャットのを',
      '/personality': 'みのパーソナリティを',
      '/usage': 'トークンとレートを`reset` でみの Respapi リセットを',
      '/model': 'このチャットのモデルをりえ'
    },
    queueLostDiscardTip:
      'ターンに Hermes がしたためできませんするとのキューみターンがされます',
    newSessionPlaceholders: [
      'をりますか',
      'エージェントにタスクをえる',
      'かえていることはありますか',
      'なことをしてください',
      'にりみますか',
      'でもいてください',
      'からめる'
    ],
    attachUrlDesc: 'エージェントがページをしこのターンのコンテキストとしてめます',
    queueDroppedBody:
      'このバックグラウンドのエントリはチャットをりしできなかったためされましたキューののエントリにはしません',
    browseAllSessions: 'すべてのチャットを…',
    sessionControls: 'チャット'
  },
  updates: {
    bundleOutOfSyncDesc:
      'Hermes ランタイムはされましたがデスクトップアプリはいビルドのままですアプリをするまでしいインターフェースエージェントモードなどはされませんのをしてアプリをビルドしてくださいそれでもこのがえないはのデスクトップインストーラーからインストールしてください',
    applyStatus: {
      noReturn:
        'バックエンドがオンラインにりませんでしたがしていないがありますHermes をしているマシンをしてください'
    }
  },
  install: {
    setupChoiceDesc:
      'Hermes がすでにしているマシンにするかこのコンピューターに Hermes をローカルインストールします',
    remoteSetupDesc:
      'マシン URL をしてくださいHermes Desktop がトークンとブラウザーサインインのどちらがかをします',
    remoteUrlTitle: 'マシン URL',
    remoteUrlDesc: 'Hermes マシンのベース URL をしますリモートのは https:// をめてください',
    probing: 'マシンを...',
    probeError: 'その Hermes マシンにできませんでした',
    authNeedsOauth: provider => `このマシンをテストするに ${provider} でサインインしてください`,
    enterUrlFirst: 'にマシン URL をしてください',
    tokenDesc: 'リモートマシンの .env ファイルからセッショントークンをりけます',
    incompleteSignInTest: 'OAuth でされたこのマシンをテストするにサインインしてください',
    incompleteTokenTest: 'このマシンをテストするにセッショントークンをしてください',
    connectExistingDesc:
      'セッショントークンまたはブラウザーサインインでリモートマシンをしますローカルインストールはされません'
  },
  shell: {
    gatewayMenu: {
      gateway: 'マシン',
      reconnectGateway: 'マシンに',
      machineSettings: 'マシン',
      restartTitle: 'このマシンで Hermes をしますか',
      switchToMachine: 'このマシンにりえる',
      restartBody: 'このマシンでのはしますでしでします'
    },
    approvalMode: {
      perProfile: 'エージェントごと',
      perProfileDescription: 'モードはエージェントごとにされますするにはのエージェントをいてください'
    },
    statusbar: {
      gateway: 'マシン',
      gatewayTitle: 'マシン',
      cron: 'ルーティン',
      openCron: 'ルーティンをく'
    }
  },
  rightSidebar: {
    terminalGatewayRemoved: 'されたマシン',
    terminalGatewayRemovedBody:
      'このターミナルがしていたマシンはされたためけませんこのタブをじてください',
    terminalGatewayNoShellBody:
      'このマシンにはシェルアクセスがないためこのターミナルはけませんこのタブをじてください',
    terminalGatewayTooOldBody: 'このマシンの Hermes はリモートターミナルにしていないいバージョンですそちらの Hermes をしてからしいターミナルをいてください',
    terminalGatewayUnresolvedBody: 'Desktop がみのマシンをみめなかったためこのターミナルはまだけませんみまれるときます'
  },
  preview: {
    saveScopeChanged: 'このきをするにはのとエージェントにってください',
    web: {
      restarting: 'エージェントがサーバーを...',
      askRestart: 'エージェントにサーバーのを',
      lookingRestart: taskId => `エージェントはするプレビューサーバーをです (${taskId})`,
      restartingMessage: 'エージェントはバックグラウンドでですはプレビューコンソールでしてください',
      blankPageBody: 'のアドレスにするかエージェントにページをくようんでください',
      finishedRestarting: message =>
        `エージェントがプレビューサーバーのをしました${message ? `: ${message}` : ''}`,
      restartFailedMessage: 'エージェントがサーバーをできませんでした',
      stillWorking:
        'エージェントはまだですがのがまだいていませんサーバーコマンドがフォアグラウンドでされているがあります'
    }
  },
  assistant: {
    thread: {
      errorCodes: {
        cron_session_read_only: {
          title: 'このチャットはルーティンのです',
          body: 'このチャットはルーティンののためメッセージはされませんでしたするにはしいチャットをしてください'
        },
        no_reply: {
          body: 'エージェントはこのターンをしましたががこのウィンドウにきませんでしたしてもうしてください'
        },
        loop_error: {
          title: 'エージェントはこのステップをできませんでした'
        },
        launch_credentials_unavailable: {
          body: 'このチャットのの API キーがそのまたはされたためメッセージはされませんでしたいているチャットがでのキーにりわることはありませんしいチャットをでのキーをってください'
        }
      },
      loadingSession: 'チャットをみみ',
      loadingResponse: 'エージェントがをみみ',
      errorLayers: {
        generic: 'エージェントはこのをできませんでした',
        runtime: 'エージェントでがしました'
      },
      errorLayerBodies: {
        generic:
          'エージェントのにがしましたしてくださいがくはエラーをコピーしてください'
      },
      errorStartNewSession: 'しいチャットを'
    },
    approval: {
      access: {
        alwaysDescription:
          'フォルダーがこのエージェントのサンドボックスにされますHermes はどのチャットでもねません'
      },
      network: {
        alwaysDescription:
          'サイトがこのエージェントのみサイトにされますHermes はどのチャットでもねません'
      },
      gatewayDisconnected: 'マシンにされていません',
      allowSession: 'このチャットで',
      alwaysDescription: pattern =>
        `これにより "${pattern}" パターンがなリスト (~/.hermes/config.yaml) にされますエージェントはこのチャットやのチャットでこのようなコマンドについてねません`
    },
    clarify: {
      gatewayDisconnected: 'マシンにされていません'
    },
    catalogInstall: {
      targetProfile: profile => `エージェント${profile}にインストールします`
    },
    tool: {
      titles: {
        cronjob: {
          done: 'ルーティン',
          pending: 'ルーティンを',
          pendingAction: ''
        },
        session_search_recall: {
          done: 'チャットをしました',
          pending: 'チャットを'
        }
      }
    },
    themePicker: {
      basicDetail: 'エージェントとすために'
    }
  },
  prompts: {
    gatewayDisconnected: 'マシンにされていません',
    sudoInstallDesc:
      'エージェントのパッケージTigerVNC + Xfceをのマシンにインストールするためsudo パスワードがですそのマシンにのみされます',
    sudoDesc:
      'sudo パスワードをするにコマンドをしてくださいパスワードはするエージェントにされこのチャットキャッシュされます',
    secretDesc: 'エージェントはするためのがです',
    vaultSaveDesc: origin =>
      `エージェントは ${origin} のサインインページにしましたがされたログインがありませんここでするとこのマシンでしてされページにされますモデルはパスワードをません`,
    vaultCodeDesc: site =>
      `${site} がワンタイムコードSMSメールまたはアプリをめていますここにするとエージェントがページにしますモデルはコードをません`,
    vaultCodeFootnote:
      'ヒント → パスワードとログインでこのログインにキーをするとエージェントがコードをします'
  },
  desktop: {
    profileStatus: current =>
      `エージェント: ${current}/profile <name> またはしいチャットピッカーをってのエージェントでチャットをめてください`,
    unknownProfile: 'なエージェント',
    noProfileNamed: (target, available) => `"${target}" というのエージェントはありません: ${available}`,
    newChatsProfile: name => `しいチャットはエージェント${name}をします`,
    setProfileFailed: 'エージェントのにしました',
    resumeStrandedBody:
      'このチャットへのにしもしましたマシンで Hermes がかしてからもうおしください',
    poolSlotTimeoutBody:
      'すべてのローカルエージェントのバックエンドスロットがです→でにつエージェントのバックエンドをやすかアイドルのバックエンドがされたにしてください',
    handoff: {
      timedOut: 'Hermes のがタイムアウトしました`hermes gateway` はしていますか'
    },
    sessionUnavailable: 'チャットができません',
    createSessionFailed: 'しいチャットをできませんでした',
    yoloSystem: active => `このチャットの YOLO ${active ? 'オン' : 'オフ'}`,
    resumeStrandedTitle: 'このチャットをみめませんでした',
    sessionBusy: 'チャットが',
    cwdStagedMessage:
      'このアクティブなチャットへの cwd のをするにはデスクトップバックエンドをしてください',
    sessionExported: 'チャットをエクスポートしました',
    sessionExportFailed: 'チャットをエクスポートできませんでした',
    sessionOpenFailed: 'このチャットをけませんでした',
    sessionReconnectFailed: 'このチャットにできませんでした'
  },
  tips: {
    items: {
      cron: {
        title: 'ルーティンで',
        text: 'プロンプトを・などにできますCron でをすることもできます'
      },
      profiles: {
        title: 'エージェントごとに',
        text: 'それぞれのエージェントがのメモリチャットをちます'
      },
      skills: {
        text: 'スキルはのフォルダでなでエージェントがでみみます'
      },
      messaging: {
        title: 'デスクをれてもエージェントと'
      },
      artifacts: {
        title: 'エージェントがったものすべて',
        text: 'チャットの・ファイル・リンクをライブラリにめています'
      },
      'command-palette': {
        text: 'チャットスキルコマンドはすべてパレットからびせます'
      }
    }
  },
  keybinds: {
    actions: {
      'agents.new': 'しいエージェントエージェントページ'
    }
  },
  firstRun: {
    guide: {
      upgradeRequired:
        'チャットなしのセットアップにはこのマシンの Hermes のがですそのマシンで hermes update をしHermes をしてからしてくださいチャットはされません'
    },
    intro: {
      greeting: 'こんにちはあなたのエージェントです'
    }
  },
  catalog: {
    installDescription: 'このスキルはしいチャットでできますできるからのみインストールしてください',
    installHint: 'インストールにソースをしてくださいはしいチャットにされます'
  },
  sessionImport: {
    action: 'チャットをりむ',
    search: 'みみみのチャットを',
    scanError: 'チャットをできません',
    emptyHelp: 'このマシンの Vendorb Code と Respapi のチャットがここにされます',
    searchHelp: 'のタイトルやフォルダーをするかチャットをでみんでください',
    more: 'さらにチャットをみむ',
    chooseHelp: 'チャットをびりむにをできます'
  },
  titlebar: {
    searchTitle: 'チャットビューアクションを',
    unreadSessions: count => (count === 1 ? 'チャット 1 ' : `チャット ${count} `)
  },
  skillDeepLink: {
    installDescription: 'このスキルはしいチャットでできますできるからのみインストールしてください'
  },
  starmap: {
    emptyDesc: 'エージェントがスキルやメモリをするとここにされます'
  },
  artifacts: {
    search: 'ライブラリを...',
    refresh: 'ライブラリを',
    refreshing: 'ライブラリを',
    indexing: 'のチャットのをインデックス',
    noArtifactsTitle: 'ライブラリにはまだもありません',
    noArtifactsDesc: 'チャットでされたやファイルのがここにされます',
    failedLoad: 'ライブラリのみみにしました',
    colSession: 'チャット'
  },
  artifactPreview: {
    missingTitle: 'アイテムをできません',
    missingBody: 'このアイテムはライブラリにありません'
  },
  statusStack: {
    control: {
      waitSession: target => `チャット ${target} を`,
      loopDeferredNotice: 'アクティブなゴールがチャットをしています',
      continuationBusy:
        'ゴールをしました — チャットがですするにはまずのをしてくださいStop ボタンまたは Esc',
      controlUnavailable: msg => `チャットのをできません: ${msg}`
    },
    coding: {
      agentShip: 'エージェントにコミットと PR をせる'
    }
  },
  onboarding: {
    headerTitle: 'エージェントのセットアップをしましょう'
  },
  interfaceMode: {
    hint: 'されるがわるだけでエージェントにできることはわりません',
    simple: {
      description:
        'エージェントとすためのサイドバーとチャットのみターミナルファイルのペインはしません'
    }
  },
  zones: {
    newSessionTab: 'しいチャットタブ'
  }
}
