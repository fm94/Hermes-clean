// Notification settings copy used when the desktop locale loads.
export const jaNotifications = {
  title: '',
  intro: 'アプリトーストとはのネイティブのデスクトップですはごとにされます',
  enableAll: 'をにする',
  enableAllDesc: 'オフでのをすべてにします',
  focusedHint: 'は Hermes がバックグラウンドにあるときのみされます',
  kinds: {
    approval: {
      label: 'が',
      description: 'コマンドがまたはをっています'
    },
    input: {
      label: 'が',
      description: 'Hermes がしたかパスワードやシークレットをとしています'
    },
    turnDone: {
      label: '',
      description: 'Hermes がバックグラウンドのときにターンがしました'
    },
    turnError: {
      label: 'ターン',
      description: 'バックグラウンドのターンエラー'
    },
    backgroundDone: {
      label: 'バックグラウンドタスク',
      description: 'バックグラウンドのターミナルコマンドがしました'
    },
    inbox: {
      label: 'スケジュールみジョブの',
      description: 'スケジュールみジョブがしがトレイにきました'
    },
    credits: {
      label: 'クレジット',
      description: 'クレジットのがまたはしました'
    },
    plugin: {
      label: 'プラグイン',
      description: 'Hermes がバックグラウンドのにデスクトッププラグインがをしました'
    }
  },
  browserPermission: {
    title: 'ブラウザー',
    allow: '',
    states: {
      default:
        'タブがバックグラウンドにあるこのブラウザーでをしますするまではタブのタイトルだけがします',
      granted: 'みこのタブがバックグラウンドにあるにがされタブのタイトルもします',
      denied: 'このブラウザーのサイトでブロックされていますタブのタイトルはききします',
      insecure: 'HTTPS(Tailscale serve など)がですの HTTP ではタブのタイトルだけがします',
      unsupported: 'このブラウザーはをできませんタブのタイトルはききします'
    }
  },
  phonePresence: {
    title: 'スマートフォンでのこのコンピューター',
    description: 'このウィンドウがあなたのについて Hermes にえるですどううかはスマートフォンプラグインがめます',
    unsupported: 'このバックエンドではスマートフォンはアクティビティのをけません',
    disconnected: 'されていません',
    watchingComputer: (time: string) => `このウィンドウでをいているこのコンピューターをにったが Hermes にえられますのは${time}です`,
    watchingWindow: (time: string) => `このウィンドウでをいているこのウィンドウをにったが Hermes にえられますのは${time}です`,
    watchingWindowNoInput: 'このウィンドウでをいているこのウィンドウをにったが Hermes にえられますまだはありません'
  },
  test: 'テストを',
  testTitle: 'Hermes',
  testBody: 'はにしています',
  testSent: 'テストをしましたされないはOS のとモードおやすみモードをしてください',
  testUnsupported: 'このシステムはネイティブにしていません',
  muteSoundsTitle: 'インターフェースをミュート',
  muteSoundsDesc:
    '・ウェイクワード・のフィードバックOS のをにしますサウンドのプレビューとによるはききされます',
  completionSoundTitle: 'サウンド',
  completionSoundDesc: 'エージェントのターンにされますプリセットをんでここでできます',
  completionSoundPreview: '',
  completionSoundVolumeTitle: 'サウンドの',
  completionSoundVolumeDesc: 'ターンにされるサウンドのをします'
}
