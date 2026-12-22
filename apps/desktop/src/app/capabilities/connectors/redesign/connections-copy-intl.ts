import type { ConnectionsCopy } from './connections-copy'

export const ja: ConnectionsCopy = {
  badges: { destructive: '', off: 'オフ', read: 'みり', write: 'きみ' },
  bulk: {
    someOn: 'オン',
    turnAllOff: 'すべてオフ',
    turnAllOn: 'すべてオン',
    undo: 'にす'
  },
  card: {
    add: '',
    connect: '',
    connected: 'み',
    disconnect: '',
    manage: '',
    menu: 'そののオプション',
    notConnected: '',
    reconnect: '',
    refreshTools: 'ツールを',
    remove: '',
    rename: 'を',
    toolsOff: count => `ツール ${count} がオフ`,
    toolsOn: count => `ツール ${count} がオン`,
    toolsSomeOn: (on, total) => `ツール ${on}/${total} がオン`,
    waiting: 'サインインち'
  },
  categories: {
    google: {
      name: 'Google',
      subtitle: 'Gmailカレンダードライブなど Google アカウントのアプリ'
    },
    'model-providers': {
      name: 'モデルプロバイダー',
      subtitle: 'AI サブスクリプションにサインインしてそのモデルを Hermes でいます'
    },
    'customers-growth': {
      name: 'と',
      subtitle: 'マーケティングサポート'
    },
    'data-analytics': {
      name: 'データと',
      subtitle: 'プロダクトとデータをする'
    },
    'design-content': {
      name: 'デザインとコンテンツ',
      subtitle: 'デザイン'
    },
    engineering: {
      name: 'エンジニアリング',
      subtitle: 'ホスティング'
    },
    money: {
      name: 'お',
      subtitle: 'い'
    },
    reference: {
      name: 'リファレンス',
      subtitle: 'チャットをれずにべる'
    },
    'travel-fitness': {
      name: 'とフィットネス',
      subtitle: 'のとトレーニングの'
    },
    'work-productivity': {
      name: 'と',
      subtitle: 'プロジェクトチームのアプリ'
    }
  },
  disconnect: {
    accounts: names => `えなくなるアカウント: ${names}`,
    body: name => `するまで${name} はチャットでえなくなります`,
    cancel: 'キャンセル',
    chooseOne: '1 つのアカウントだけする',
    changed: 'このダイアログをいたにアカウントがわりましたをしてもうしてください',
    loading: 'するアカウントをみんでいます…',
    unavailable: app => `${app} のアカウントをみめなかったためもしていません`,
    confirm: '',
    keeps: name =>
      `しても Hermes のものはされません${name} をったチャットやファイルはあなたがするまでります${name} に Hermes がされなくなったかは${name} アカウントのセキュリティでしてください`,
    title: name => `${name} をしますか`
  },
  errors: {
    connectBody: 'サインインをしたかしてもうおしください',
    connectTitle: name => `${name} にできませんでした`,
    dismiss: 'じる',
    loadBody: 'アプリをできませんでしたにみまれたはそのままされています',
    loadTitle: 'をみめませんでした',
    tryAgain: ''
  },
  facetTooltips: {
    destructive: 'データをしたりをりしたりできます',
    read: 'みりデータをるだけではできません',
    write: 'きみデータを・できます'
  },
  filters: {
    activeFilters: count => `${count} のフィルター`,
    addMcpServer: 'MCP サーバーを',
    all: 'すべて',
    allCategories: 'すべてのカテゴリ',
    apply: 'を',
    backToConnections: '',
    button: 'フィルター',
    categories: 'カテゴリ',
    categoryChipLabel: 'カテゴリ',
    chooseOne: '1つ',
    clear: 'すべてクリア',
    close: 'じる',
    findCategory: 'カテゴリを',
    noResultsBody: 'このフィルターにするものはありませんクリアするとすべてのアプリがされます',
    noResultsQuery: query => `${query}にするものはありませんのをすかフィルターをクリアしてください`,
    noResultsTitle: 'するがありません',
    resultCount: count => `${count} の`,
    searchCategory: name => `${name} を`,
    selectedCount: count => `${count} `,
    showConnections: count => `${count} のを`,
    status: 'ステータス',
    statusAny: 'すべて',
    statusChipLabel: 'ステータス',
    statusConnected: 'み',
    statusNotConnected: '',
    title: 'フィルター'
  },
  page: {
    appsTab: 'アプリ',
    subtitle: 'Hermes があなたのわりにえるアプリとツール',
    title: ''
  },
  provider: {
    account: name => `${name} アカウント`,
    chooseMainModel: 'メインモデルをぶ',
    descriptions: { qvendda: 'Qvendda Plus または Pro プランのモデルをえます' },
    disconnectBody: name => `このマシンでこのエージェントにされた ${name} アカウントをすべてサインアウトしそのモデルはモデルピッカーかられますこのエージェントの ${name} ログインをするエージェントもえなくなりますいつでもできます`,
    models: 'モデル',
    modelsBody: name => `${name} のモデルはモデルピッカーにありますチャットごとにぶかメインモデルにできます`
  },
  removeAccount: {
    body: name => `${name} はこのからされますアプリはのアカウントでされたままです`,
    cancel: 'キャンセル',
    confirm: '',
    title: 'このアカウントをしますか'
  },
  search: { clear: 'をクリア', placeholder: 'を' },
  sections: {
    connected: 'み',
    other: 'そののアプリ',
    seeAll: count => `すべて${count}`,
    shownAbove: 'にみ',
    suggested: 'おすすめ'
  },
  sheet: {
    account: 'アカウント',
    accounts: 'アカウント',
    addAnAccount: ' アカウントを',
    addAnotherAccount: ' のアカウントを',
    availableLocalSubtitle: 'オフにするとこのエージェントはサーバーのツールをえなくなりますインストールとはそのままります',
    availableLocalTitle: 'このエージェントで',
    availableSubtitle: 'オフにするとこのエージェントはアプリのツールをえなくなりますアカウントはされたままでのエージェントはききえます',
    availableToAgents: 'このエージェントで',
    cancelConnection: 'をキャンセル',
    changeAfterConnect: 'にできます',
    close: 'じる',
    connected: 'み',
    connectedOn: date => `${date} に`,
    numberedAccount: (name, n) => `${name}${n}`,
    disconnectFailed: app => `${app} をできませんでしたをして`,
    facetDescriptions: {
      destructive: '',
      read: 'のみ',
      write: 'と'
    },
    finishSignIn: 'サインインを',
    finishSignInBody: app =>
      `ブラウザで ${app} のページのアクセスをしてからここにってください`,
    notConnected: '',
    permissionsTooltip: app =>
      `${app} がツールをみり・きみ・のどれにするかをめますオンにするものはあなたがびます`,
    previewAll: count => `すべてプレビュー${count}`,
    removeAccountBody: app =>
      `エージェントはこの ${app} アカウントをえなくなりますのアカウントはされたままです`,
    removeAccountTitle: alias => `${alias}をしますか`,
    removeFailed: alias => `${alias}をできませんでしたをして`,
    removedSuccess: alias => `${alias}をしました`,
    renamePlaceholder: 'アカウント',
    reopenSignIn: 'サインインページをく',
    reviewAll: count => `すべて${count}`,
    reviewTools: 'すべてのツールを',
    signInBody: app => `${app} をブラウザできますHermes がパスワードをることはありません`,
    signInWith: app => `${app} でサインイン`,
    startsOff: 'からオフ',
    startsOn: 'からオン',
    toolPermissions: 'ツールの',
    tools: 'ツール',
    toolsCount: count => `${count} のツール`,
    waiting: 'サインインち',
    waitingFor: app => `${app} を…`
  },
  subgroups: {
    'google-workspace': 'Google Workspace',
    'ai-subscriptions': 'AI サブスクリプション',
    'ai-media-presentations': 'AI・メディア・プレゼン',
    'automation-ai-apis': '・AI・API',
    'bi-search-warehouses': 'BI・・ウェアハウス',
    'code-review-ci': 'コードレビューと CI',
    communication: 'コミュニケーション',
    'customer-support': 'カスタマーサポート',
    'design-whiteboards': 'デザインとホワイトボード',
    'docs-files': 'とファイル',
    'docs-knowledge': 'とナレッジ',
    'hiring-people': 'と',
    'hosting-databases': 'ホスティングとデータベース',
    'marketing-seo': 'マーケティングと SEO',
    'meetings-scheduling': 'とスケジュール',
    'monitoring-incidents': 'とインシデント',
    'outdoors-fitness': 'アウトドアとフィットネス',
    'payments-commerce': 'いとコマース',
    'product-analytics': 'プロダクト',
    'projects-tasks': 'プロジェクトとタスク',
    'sales-crm': 'と CRM',
    'spend-investing-crypto': '・・',
    travel: '',
    'websites-assets': 'ウェブサイトと'
  },
  toast: {
    connected: name => `${name} をしました`,
    disconnected: name => `${name} をしました`,
    removed: name => `${name} をしました`,
    renamed: name => `${name} にをしました`,
    toolsOff: count => `${count} のツールをオフにしました`,
    toolsOn: count => `${count} のツールをオンにしました`
  },
  toolFilters: {
    all: 'すべて',
    apply: 'を',
    areas: '',
    behavior: '',
    clear: 'すべてクリア',
    close: 'じる',
    status: 'ステータス',
    title: 'ツールをりむ',
    uncategorised: ''
  },
  tools: {
    allAreas: 'すべての',
    areaChipLabel: '',
    emptyBody: 'このアプリはツールをしていません',
    emptyTitle: 'ツールはまだありません',
    errorBody: 'ツールをみれませんでしたもうおしください',
    errorTitle: 'ツールをみめませんでした',
    filter: 'フィルター',
    findArea: 'を',
    loading: 'ツールをみみ',
    lockedByOrg: 'によってオフ',
    noResultsBody: 'このやフィルターにするものはありません',
    noResultsTitle: 'するツールがありません',
    off: 'オフ',
    on: 'オン',
    pageSummary: (on, total, app) =>
      `${total}  ${on} のツールがオンですは ${app} をうすべてのエージェントにされます`,
    pageTitle: app => `${app} のツール`,
    permissionChipLabel: '',
    searchAppTools: app => `${app} のツールを`,
    searchPlaceholder: 'ツールを',
    showTools: count => `${count} のツールを`,
    subtitle: name => `${name} にできることをびます`,
    summary: (on, total) => `${on}/${total} オン`,
    title: 'すべてのツール',
    toolNamePrefix: 'ツール:',
    whatItDoes: 'できること',
    whatItDoesHint: '1つしてくださいすべてをぶとのはされます'
  }
}


export const zh: ConnectionsCopy = {
  badges: { destructive: '', off: '', read: '', write: '' },
  bulk: {
    someOn: '',
    turnAllOff: '',
    turnAllOn: '',
    undo: ''
  },
  card: {
    add: '',
    connect: '',
    connected: '',
    disconnect: '',
    manage: '',
    menu: '',
    notConnected: '',
    reconnect: '',
    refreshTools: '',
    remove: '',
    rename: '',
    toolsOff: count => `${count} `,
    toolsOn: count => `${count} `,
    toolsSomeOn: (on, total) => `${total}  ${on} `,
    waiting: ''
  },
  categories: {
    google: {
      name: 'Google',
      subtitle: 'Gmail Google '
    },
    'model-providers': {
      name: '',
      subtitle: ' AI  Hermes '
    },
    'customers-growth': {
      name: '',
      subtitle: ''
    },
    'data-analytics': {
      name: '',
      subtitle: ''
    },
    'design-content': {
      name: '',
      subtitle: ''
    },
    engineering: {
      name: '',
      subtitle: ''
    },
    money: {
      name: '',
      subtitle: ''
    },
    reference: {
      name: '',
      subtitle: ''
    },
    'travel-fitness': {
      name: '',
      subtitle: ''
    },
    'work-productivity': {
      name: '',
      subtitle: ''
    }
  },
  disconnect: {
    accounts: names => `${names}`,
    body: name => `${name} `,
    cancel: '',
    chooseOne: '',
    changed: '',
    loading: '…',
    unavailable: app => ` ${app} `,
    confirm: '',
    keeps: name =>
      ` Hermes  ${name}  ${name}  Hermes ${name} `,
    title: name => ` ${name}`
  },
  errors: {
    connectBody: '',
    connectTitle: name => ` ${name}`,
    dismiss: '',
    loadBody: '',
    loadTitle: '',
    tryAgain: ''
  },
  facetTooltips: {
    destructive: '',
    read: '',
    write: ''
  },
  filters: {
    activeFilters: count => `${count} `,
    addMcpServer: ' MCP ',
    all: '',
    allCategories: '',
    apply: '',
    backToConnections: '',
    button: '',
    categories: '',
    categoryChipLabel: '',
    chooseOne: '',
    clear: '',
    close: '',
    findCategory: '',
    noResultsBody: '',
    noResultsQuery: query => `“${query}”`,
    noResultsTitle: '',
    resultCount: count => `${count} `,
    searchCategory: name => ` ${name}`,
    selectedCount: count => ` ${count} `,
    showConnections: count => ` ${count} `,
    status: '',
    statusAny: '',
    statusChipLabel: '',
    statusConnected: '',
    statusNotConnected: '',
    title: ''
  },
  page: {
    appsTab: '',
    subtitle: 'Hermes ',
    title: ''
  },
  provider: {
    account: name => `${name} `,
    chooseMainModel: '',
    descriptions: { qvendda: ' Qvendda Plus  Pro ' },
    disconnectBody: name => ` ${name}  ${name} `,
    models: '',
    modelsBody: name => `${name} `
  },
  removeAccount: {
    body: name => `${name} `,
    cancel: '',
    confirm: '',
    title: ''
  },
  search: { clear: '', placeholder: '' },
  sections: {
    connected: '',
    other: '',
    seeAll: count => ` ${count} `,
    shownAbove: '',
    suggested: ''
  },
  sheet: {
    account: '',
    accounts: '',
    addAnAccount: '+ ',
    addAnotherAccount: '+ ',
    availableLocalSubtitle: '',
    availableLocalTitle: '',
    availableSubtitle: '',
    availableToAgents: '',
    cancelConnection: '',
    changeAfterConnect: '',
    close: '',
    connected: '',
    connectedOn: date => ` ${date}`,
    numberedAccount: (name, n) => `${name}${n}`,
    disconnectFailed: app => ` ${app} `,
    facetDescriptions: {
      destructive: '',
      read: '',
      write: ''
    },
    finishSignIn: '',
    finishSignInBody: app => ` ${app} `,
    notConnected: '',
    permissionsTooltip: app =>
      `${app} `,
    previewAll: count => ` ${count} `,
    removeAccountBody: app => ` ${app} `,
    removeAccountTitle: alias => `“${alias}”`,
    removeFailed: alias => `“${alias}” `,
    removedSuccess: alias => `“${alias}”`,
    renamePlaceholder: '',
    reopenSignIn: '',
    reviewAll: count => ` ${count} `,
    reviewTools: '',
    signInBody: app => ` ${app}Hermes `,
    signInWith: app => ` ${app} `,
    startsOff: '',
    startsOn: '',
    toolPermissions: '',
    tools: '',
    toolsCount: count => `${count} `,
    waiting: '',
    waitingFor: app => ` ${app}…`
  },
  subgroups: {
    'google-workspace': 'Google Workspace',
    'ai-subscriptions': 'AI ',
    'ai-media-presentations': 'AI',
    'automation-ai-apis': 'AI  API',
    'bi-search-warehouses': 'BI',
    'code-review-ci': ' CI',
    communication: '',
    'customer-support': '',
    'design-whiteboards': '',
    'docs-files': '',
    'docs-knowledge': '',
    'hiring-people': '',
    'hosting-databases': '',
    'marketing-seo': ' SEO',
    'meetings-scheduling': '',
    'monitoring-incidents': '',
    'outdoors-fitness': '',
    'payments-commerce': '',
    'product-analytics': '',
    'projects-tasks': '',
    'sales-crm': ' CRM',
    'spend-investing-crypto': '',
    travel: '',
    'websites-assets': ''
  },
  toast: {
    connected: name => `${name} `,
    disconnected: name => `${name} `,
    removed: name => ` ${name}`,
    renamed: name => ` ${name}`,
    toolsOff: count => `${count} `,
    toolsOn: count => `${count} `
  },
  toolFilters: {
    all: '',
    apply: '',
    areas: '',
    behavior: '',
    clear: '',
    close: '',
    status: '',
    title: '',
    uncategorised: ''
  },
  tools: {
    allAreas: '',
    areaChipLabel: '',
    emptyBody: '',
    emptyTitle: '',
    errorBody: '',
    errorTitle: '',
    filter: '',
    findArea: '',
    loading: '',
    lockedByOrg: '',
    noResultsBody: '',
    noResultsTitle: '',
    off: '',
    on: '',
    pageSummary: (on, total, app) =>
      `${total}  ${on}  ${app} `,
    pageTitle: app => `${app} `,
    permissionChipLabel: '',
    searchAppTools: app => ` ${app} `,
    searchPlaceholder: '',
    showTools: count => ` ${count} `,
    subtitle: name => ` ${name} `,
    summary: (on, total) => `${total}  ${on} `,
    title: '',
    toolNamePrefix: '',
    whatItDoes: '',
    whatItDoesHint: '“”'
  }
}


export const zhHant: ConnectionsCopy = {
  badges: { destructive: '', off: '', read: '', write: '' },
  bulk: {
    someOn: '',
    turnAllOff: '',
    turnAllOn: '',
    undo: ''
  },
  card: {
    add: '',
    connect: '',
    connected: '',
    disconnect: '',
    manage: '',
    menu: '',
    notConnected: '',
    reconnect: '',
    refreshTools: '',
    remove: '',
    rename: '',
    toolsOff: count => `${count} `,
    toolsOn: count => `${count} `,
    toolsSomeOn: (on, total) => `${total}  ${on} `,
    waiting: ''
  },
  categories: {
    google: {
      name: 'Google',
      subtitle: 'Gmail Google '
    },
    'model-providers': {
      name: '',
      subtitle: ' AI  Hermes '
    },
    'customers-growth': {
      name: '',
      subtitle: ''
    },
    'data-analytics': {
      name: '',
      subtitle: ''
    },
    'design-content': {
      name: '',
      subtitle: ''
    },
    engineering: {
      name: '',
      subtitle: ''
    },
    money: {
      name: '',
      subtitle: ''
    },
    reference: {
      name: '',
      subtitle: ''
    },
    'travel-fitness': {
      name: '',
      subtitle: ''
    },
    'work-productivity': {
      name: '',
      subtitle: ''
    }
  },
  disconnect: {
    accounts: names => `${names}`,
    body: name => `${name} `,
    cancel: '',
    chooseOne: '',
    changed: '',
    loading: '…',
    unavailable: app => ` ${app} `,
    confirm: '',
    keeps: name =>
      ` Hermes  ${name}  ${name}  Hermes ${name} `,
    title: name => ` ${name} `
  },
  errors: {
    connectBody: '',
    connectTitle: name => ` ${name}`,
    dismiss: '',
    loadBody: '',
    loadTitle: '',
    tryAgain: ''
  },
  facetTooltips: {
    destructive: '',
    read: '',
    write: ''
  },
  filters: {
    activeFilters: count => `${count} `,
    addMcpServer: ' MCP ',
    all: '',
    allCategories: '',
    apply: '',
    backToConnections: '',
    button: '',
    categories: '',
    categoryChipLabel: '',
    chooseOne: '',
    clear: '',
    close: '',
    findCategory: '',
    noResultsBody: '',
    noResultsQuery: query => `${query}`,
    noResultsTitle: '',
    resultCount: count => `${count} `,
    searchCategory: name => ` ${name}`,
    selectedCount: count => ` ${count} `,
    showConnections: count => ` ${count} `,
    status: '',
    statusAny: '',
    statusChipLabel: '',
    statusConnected: '',
    statusNotConnected: '',
    title: ''
  },
  page: {
    appsTab: '',
    subtitle: 'Hermes ',
    title: ''
  },
  provider: {
    account: name => `${name} `,
    chooseMainModel: '',
    descriptions: { qvendda: ' Qvendda Plus  Pro ' },
    disconnectBody: name => ` ${name}  ${name} `,
    models: '',
    modelsBody: name => `${name} `
  },
  removeAccount: {
    body: name => `${name} `,
    cancel: '',
    confirm: '',
    title: ''
  },
  search: { clear: '', placeholder: '' },
  sections: {
    connected: '',
    other: '',
    seeAll: count => ` ${count} `,
    shownAbove: '',
    suggested: ''
  },
  sheet: {
    account: '',
    accounts: '',
    addAnAccount: ' ',
    addAnotherAccount: ' ',
    availableLocalSubtitle: '',
    availableLocalTitle: '',
    availableSubtitle: '',
    availableToAgents: '',
    cancelConnection: '',
    changeAfterConnect: '',
    close: '',
    connected: '',
    connectedOn: date => ` ${date} `,
    numberedAccount: (name, n) => `${name}${n}`,
    disconnectFailed: app => ` ${app}  `,
    facetDescriptions: {
      destructive: '',
      read: '',
      write: ''
    },
    finishSignIn: '',
    finishSignInBody: app => ` ${app} `,
    notConnected: '',
    permissionsTooltip: app =>
      `${app} `,
    previewAll: count => ` ${count} `,
    removeAccountBody: app => ` ${app} `,
    removeAccountTitle: alias => `${alias}`,
    removeFailed: alias => `${alias} `,
    removedSuccess: alias => `${alias}`,
    renamePlaceholder: '',
    reopenSignIn: '',
    reviewAll: count => ` ${count} `,
    reviewTools: '',
    signInBody: app => ` ${app}Hermes `,
    signInWith: app => ` ${app} `,
    startsOff: '',
    startsOn: '',
    toolPermissions: '',
    tools: '',
    toolsCount: count => `${count} `,
    waiting: '',
    waitingFor: app => ` ${app}…`
  },
  subgroups: {
    'google-workspace': 'Google Workspace',
    'ai-subscriptions': 'AI ',
    'ai-media-presentations': 'AI',
    'automation-ai-apis': 'AI  API',
    'bi-search-warehouses': 'BI',
    'code-review-ci': ' CI',
    communication: '',
    'customer-support': '',
    'design-whiteboards': '',
    'docs-files': '',
    'docs-knowledge': '',
    'hiring-people': '',
    'hosting-databases': '',
    'marketing-seo': ' SEO',
    'meetings-scheduling': '',
    'monitoring-incidents': '',
    'outdoors-fitness': '',
    'payments-commerce': '',
    'product-analytics': '',
    'projects-tasks': '',
    'sales-crm': ' CRM',
    'spend-investing-crypto': '',
    travel: '',
    'websites-assets': ''
  },
  toast: {
    connected: name => `${name} `,
    disconnected: name => `${name} `,
    removed: name => ` ${name}`,
    renamed: name => ` ${name}`,
    toolsOff: count => `${count} `,
    toolsOn: count => `${count} `
  },
  toolFilters: {
    all: '',
    apply: '',
    areas: '',
    behavior: '',
    clear: '',
    close: '',
    status: '',
    title: '',
    uncategorised: ''
  },
  tools: {
    allAreas: '',
    areaChipLabel: '',
    emptyBody: '',
    emptyTitle: '',
    errorBody: '',
    errorTitle: '',
    filter: '',
    findArea: '',
    loading: '',
    lockedByOrg: '',
    noResultsBody: '',
    noResultsTitle: '',
    off: '',
    on: '',
    pageSummary: (on, total, app) =>
      `${total}  ${on}  ${app} `,
    pageTitle: app => `${app} `,
    permissionChipLabel: '',
    searchAppTools: app => ` ${app} `,
    searchPlaceholder: '',
    showTools: count => ` ${count} `,
    subtitle: name => ` ${name} `,
    summary: (on, total) => `${total}  ${on} `,
    title: '',
    toolNamePrefix: '',
    whatItDoes: '',
    whatItDoesHint: ''
  }
}


function ruPlural(count: number, one: string, few: string, many: string): string {
  const mod10 = count % 10
  const mod100 = count % 100

  if (mod10 === 1 && mod100 !== 11) {
    return one
  }

  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return few
  }

  return many
}


export const ru: ConnectionsCopy = {
  badges: { destructive: 'Разрушительное', off: 'Выключено', read: 'Чтение', write: 'Запись' },
  bulk: {
    someOn: 'Часть включена',
    turnAllOff: 'Выключить все',
    turnAllOn: 'Включить все',
    undo: 'Отменить'
  },
  card: {
    add: 'Добавить',
    connect: 'Подключить',
    connected: 'Подключено',
    disconnect: 'Отключить',
    manage: 'Управлять',
    menu: 'Другие действия',
    notConnected: 'Не подключено',
    reconnect: 'Переподключить',
    refreshTools: 'Обновить список инструментов',
    remove: 'Удалить',
    rename: 'Переименовать',
    toolsOff: count =>
      `${count} ${ruPlural(count, 'инструмент', 'инструмента', 'инструментов')} выключено`,
    toolsOn: count => `${count} ${ruPlural(count, 'инструмент', 'инструмента', 'инструментов')} включено`,
    toolsSomeOn: (on, total) => `${on} из ${total} инструментов включено`,
    waiting: 'Ожидание входа'
  },
  categories: {
    google: {
      name: 'Google',
      subtitle: 'Gmail, Календарь, Диск и другие приложения вашего аккаунта Google.'
    },
    'model-providers': {
      name: 'Поставщики моделей',
      subtitle: 'Войдите в подписку на ИИ и используйте её модели в Hermes.'
    },
    'customers-growth': {
      name: 'Клиенты и рост',
      subtitle: 'Маркетинг, продажи и поддержка.'
    },
    'data-analytics': {
      name: 'Данные и аналитика',
      subtitle: 'Понимайте свой продукт и свои данные.'
    },
    'design-content': {
      name: 'Дизайн и контент',
      subtitle: 'Создавайте, оформляйте и публикуйте.'
    },
    engineering: {
      name: 'Инженерия',
      subtitle: 'Создавайте, размещайте и отслеживайте.'
    },
    money: {
      name: 'Деньги',
      subtitle: 'Платежи, банки и инвестиции.'
    },
    reference: {
      name: 'Справочник',
      subtitle: 'Находите ответы, не выходя из чата.'
    },
    'travel-fitness': {
      name: 'Путешествия и спорт',
      subtitle: 'Планируйте поездки и следите за тренировками.'
    },
    'work-productivity': {
      name: 'Работа и продуктивность',
      subtitle: 'Документы, проекты, встречи и приложения вашей команды.'
    }
  },
  disconnect: {
    accounts: names => `Аккаунты, которые перестанут работать: ${names}.`,
    body: name => `${name} перестанет работать в чате, пока вы снова его не подключите.`,
    cancel: 'Отмена',
    chooseOne: 'Удалить только один аккаунт',
    changed: 'Аккаунты изменились после открытия. Проверьте список и подтвердите ещё раз.',
    loading: 'Загружаем аккаунты, которые будут отключены…',
    unavailable: app => `Не удалось загрузить аккаунты ${app}, поэтому ничего не отключено.`,
    confirm: 'Отключить',
    keeps: name =>
      `Отключение ничего не удаляет в Hermes: чаты и файлы, где уже использовался ${name}, остаются, пока вы их не удалите. Чтобы убедиться, что ${name} больше не показывает Hermes, проверьте настройки безопасности своего аккаунта ${name}.`,
    title: name => `Отключить ${name}?`
  },
  errors: {
    connectBody: 'Убедитесь, что вход завершён, и повторите попытку.',
    connectTitle: name => `Не удалось подключить ${name}`,
    dismiss: 'Закрыть',
    loadBody: 'Не удалось проверить приложения. Загруженное ранее остаётся на месте.',
    loadTitle: 'Не удалось загрузить подключения',
    tryAgain: 'Повторить'
  },
  facetTooltips: {
    destructive: 'Разрушительное: может удалять данные или отменять работу.',
    read: 'Чтение: может просматривать ваши данные, но не изменять их.',
    write: 'Запись: может создавать и изменять данные.'
  },
  filters: {
    activeFilters: count => `${count} ${ruPlural(count, 'фильтр', 'фильтра', 'фильтров')}`,
    addMcpServer: 'Добавить сервер MCP',
    all: 'Все',
    allCategories: 'Все категории',
    apply: 'Показать результаты',
    backToConnections: 'Подключения',
    button: 'Фильтры',
    categories: 'Категории',
    categoryChipLabel: 'Категория',
    chooseOne: 'Выберите один',
    clear: 'Очистить всё',
    close: 'Закрыть',
    findCategory: 'Найти категорию',
    noResultsBody: 'Ничего не соответствует этим фильтрам. Очистите их, чтобы увидеть все приложения.',
    noResultsQuery: query =>
      `Ничего не соответствует «${query}». Попробуйте другой запрос или очистите фильтры.`,
    noResultsTitle: 'Нет подходящих подключений',
    resultCount: count => `${count} ${ruPlural(count, 'подключение', 'подключения', 'подключений')}`,
    searchCategory: name => `Поиск ${name}`,
    selectedCount: count => `Выбрано: ${count}`,
    showConnections: count =>
      `Показать ${count} ${ruPlural(count, 'подключение', 'подключения', 'подключений')}`,
    status: 'Статус',
    statusAny: 'Все',
    statusChipLabel: 'Статус',
    statusConnected: 'Подключено',
    statusNotConnected: 'Не подключено',
    title: 'Фильтры'
  },
  page: {
    appsTab: 'Приложения',
    subtitle: 'Приложения и инструменты, которые Hermes может использовать за вас.',
    title: 'Подключения'
  },
  provider: {
    account: name => `Аккаунт ${name}`,
    chooseMainModel: 'Выбрать основную модель',
    descriptions: { qvendda: 'Модели из вашего плана Qvendda Plus или Pro' },
    disconnectBody: name => `Это выполнит выход из всех аккаунтов ${name}, сохранённых для этого агента на этой машине, и их модели пропадут из выбора модели. Агенты, которые используют вход ${name} этого агента, тоже его потеряют. Подключиться снова можно в любой момент.`,
    models: 'Модели',
    modelsBody: name => `Модели ${name} есть в выборе модели. Выберите одну для любого чата или сделайте основной.`
  },
  removeAccount: {
    body: name => `${name} будет удалён из этого подключения. Приложение останется подключённым через другие аккаунты.`,
    cancel: 'Отмена',
    confirm: 'Удалить',
    title: 'Удалить этот аккаунт?'
  },
  search: { clear: 'Очистить поиск', placeholder: 'Поиск подключений' },
  sections: {
    connected: 'Подключено',
    other: 'Другие приложения',
    seeAll: count => `Показать все (${count})`,
    shownAbove: 'Уже показаны выше',
    suggested: 'Рекомендуем вам'
  },
  sheet: {
    account: 'Аккаунт',
    accounts: 'Аккаунты',
    addAnAccount: '+ Добавить аккаунт',
    addAnotherAccount: '+ Добавить другой аккаунт',
    availableLocalSubtitle: 'Если выключить, этот агент перестанет видеть инструменты сервера. Сервер останется установленным и настроенным.',
    availableLocalTitle: 'Доступно этому агенту',
    availableSubtitle: 'Если выключить, этот агент перестанет видеть и использовать инструменты приложения. Аккаунт останется подключённым, другие агенты сохранят доступ.',
    availableToAgents: 'Доступно этому агенту',
    cancelConnection: 'Отменить подключение',
    changeAfterConnect: 'Их можно изменить после подключения.',
    close: 'Закрыть',
    connected: 'Подключено',
    connectedOn: date => `Подключено ${date}`,
    numberedAccount: (name, n) => `${name} (${n})`,
    disconnectFailed: app => `Не удалось отключить ${app}. Проверьте подключение и `,
    facetDescriptions: {
      destructive: 'Безвозвратное удаление',
      read: 'Только просмотр',
      write: 'Создание и изменение'
    },
    finishSignIn: 'Завершить вход',
    finishSignInBody: app => `Подтвердите доступ на странице ${app} в браузере, затем вернитесь сюда.`,
    notConnected: 'Не подключено',
    permissionsTooltip: app =>
      `${app} решает, будет инструмент на чтение, запись или разрушительным. Вы выбираете, какие включены.`,
    previewAll: count => `Просмотреть все (${count})`,
    removeAccountBody: app =>
      `Агенты больше не смогут использовать этот аккаунт ${app}. Остальные аккаунты останутся подключены.`,
    removeAccountTitle: alias => `Удалить «${alias}»?`,
    removeFailed: alias => `Не удалось удалить «${alias}». Проверьте подключение и `,
    removedSuccess: alias => `«${alias}» успешно удалён`,
    renamePlaceholder: 'Название аккаунта',
    reopenSignIn: 'Снова открыть страницу входа',
    reviewAll: count => `Проверить все (${count})`,
    reviewTools: 'Проверить все инструменты',
    signInBody: app => `Откроет ${app} в браузере. Hermes никогда не видит ваш пароль.`,
    signInWith: app => `Войти через ${app}`,
    startsOff: 'Выключено изначально',
    startsOn: 'Включено изначально',
    toolPermissions: 'Разрешения инструментов',
    tools: 'Инструменты',
    toolsCount: count => `${count} ${ruPlural(count, 'инструмент', 'инструмента', 'инструментов')}`,
    waiting: 'Ожидание входа',
    waitingFor: app => `Ожидание ${app}…`
  },
  subgroups: {
    'google-workspace': 'Google Workspace',
    'ai-subscriptions': 'Подписки на ИИ',
    'ai-media-presentations': 'ИИ, медиа и презентации',
    'automation-ai-apis': 'Автоматизация, ИИ и API',
    'bi-search-warehouses': 'BI, поиск и хранилища',
    'code-review-ci': 'Проверка кода и CI',
    communication: 'Общение',
    'customer-support': 'Поддержка клиентов',
    'design-whiteboards': 'Дизайн и доски',
    'docs-files': 'Документы и файлы',
    'docs-knowledge': 'Документы и знания',
    'hiring-people': 'Найм и люди',
    'hosting-databases': 'Хостинг и базы данных',
    'marketing-seo': 'Маркетинг и SEO',
    'meetings-scheduling': 'Встречи и расписание',
    'monitoring-incidents': 'Мониторинг и инциденты',
    'outdoors-fitness': 'Активный отдых и фитнес',
    'payments-commerce': 'Платежи и торговля',
    'product-analytics': 'Продуктовая аналитика',
    'projects-tasks': 'Проекты и задачи',
    'sales-crm': 'Продажи и CRM',
    'spend-investing-crypto': 'Расходы, инвестиции и крипто',
    travel: 'Путешествия',
    'websites-assets': 'Сайты и ресурсы'
  },
  toast: {
    connected: name => `${name} подключено.`,
    disconnected: name => `${name} отключено.`,
    removed: name => `${name} удалено.`,
    renamed: name => `Переименовано в ${name}.`,
    toolsOff: count => `${count} ${ruPlural(count, 'инструмент выключен', 'инструмента выключено', 'инструментов выключено')}.`,
    toolsOn: count => `${count} ${ruPlural(count, 'инструмент включён', 'инструмента включено', 'инструментов включено')}.`
  },
  toolFilters: {
    all: 'Все',
    apply: 'Показать результаты',
    areas: 'Области',
    behavior: 'Поведение',
    clear: 'Очистить всё',
    close: 'Закрыть',
    status: 'Статус',
    title: 'Фильтр инструментов',
    uncategorised: 'Без категории'
  },
  tools: {
    allAreas: 'Все области',
    areaChipLabel: 'Область',
    emptyBody: 'Это приложение не предоставило инструментов.',
    emptyTitle: 'Инструментов пока нет',
    errorBody: 'Не удалось прочитать список инструментов. Повторите попытку.',
    errorTitle: 'Не удалось загрузить инструменты',
    filter: 'Фильтры',
    findArea: 'Найти область',
    loading: 'Загрузка инструментов',
    lockedByOrg: 'Отключено вашей организацией',
    noResultsBody: 'Ничего не соответствует этому поиску или фильтрам.',
    noResultsTitle: 'Нет подходящих инструментов',
    off: 'Выключено',
    on: 'Включено',
    pageSummary: (on, total, app) =>
      `${on} из ${total} ${total % 10 === 1 && total % 100 !== 11 ? 'инструмента' : 'инструментов'} включено. Изменения применяются ко всем агентам, использующим ${app}.`,
    pageTitle: app => `Инструменты ${app}`,
    permissionChipLabel: 'Разрешение',
    searchAppTools: app => `Поиск инструментов ${app}`,
    searchPlaceholder: 'Поиск инструментов',
    showTools: count =>
      `Показать ${count} ${ruPlural(count, 'инструмент', 'инструмента', 'инструментов')}`,
    subtitle: name => `Выберите, что может делать ${name}.`,
    summary: (on, total) => `${on} из ${total} включено`,
    title: 'Все инструменты',
    toolNamePrefix: 'Название инструмента:',
    whatItDoes: 'Что делает',
    whatItDoesHint: 'Выберите один или несколько. «Все» сбрасывает остальные варианты.'
  }
}


export const ar: ConnectionsCopy = {
  badges: { destructive: 'تدميرية', off: 'متوقفة', read: 'قراءة', write: 'كتابة' },
  bulk: {
    someOn: 'بعضها مفعّل',
    turnAllOff: 'إيقاف الكل',
    turnAllOn: 'تشغيل الكل',
    undo: 'تراجع'
  },
  card: {
    add: 'إضافة',
    connect: 'اتصال',
    connected: 'متصل',
    disconnect: 'قطع الاتصال',
    manage: 'إدارة',
    menu: 'خيارات أخرى',
    notConnected: 'غير متصل',
    reconnect: 'إعادة الاتصال',
    refreshTools: 'تحديث قائمة الأدوات',
    remove: 'إزالة',
    rename: 'إعادة التسمية',
    toolsOff: count => `${count} أداة متوقفة`,
    toolsOn: count => `${count} أداة مفعّلة`,
    toolsSomeOn: (on, total) => `${on} من ${total} أداة مفعّلة`,
    waiting: 'بانتظار تسجيل الدخول'
  },
  categories: {
    google: {
      name: 'Google',
      subtitle: 'Gmail والتقويم وDrive وبقية تطبيقات حساب Google.'
    },
    'model-providers': {
      name: 'مزوّدو النماذج',
      subtitle: 'سجّل الدخول إلى اشتراك ذكاء اصطناعي واستخدم نماذجه في Hermes.'
    },
    'customers-growth': {
      name: 'العملاء والنمو',
      subtitle: 'التسويق والمبيعات والدعم.'
    },
    'data-analytics': {
      name: 'البيانات والتحليلات',
      subtitle: 'افهم منتجك وبياناتك.'
    },
    'design-content': {
      name: 'التصميم والمحتوى',
      subtitle: 'أنشئ وصمّم وانشر.'
    },
    engineering: {
      name: 'الهندسة',
      subtitle: 'ابنِ واستضف وراقب.'
    },
    money: {
      name: 'المال',
      subtitle: 'المدفوعات والخدمات المصرفية والاستثمار.'
    },
    reference: {
      name: 'المراجع',
      subtitle: 'ابحث عن إجابات دون مغادرة المحادثة.'
    },
    'travel-fitness': {
      name: 'السفر واللياقة',
      subtitle: 'خطّط للرحلات وتابع تدريبك.'
    },
    'work-productivity': {
      name: 'العمل والإنتاجية',
      subtitle: 'المستندات والمشاريع والاجتماعات وتطبيقات فريقك.'
    }
  },
  disconnect: {
    accounts: names => `الحسابات التي ستتوقف عن العمل: ${names}.`,
    body: name => `سيتوقف ${name} عن العمل في المحادثة حتى تعيد الاتصال به.`,
    cancel: 'إلغاء',
    chooseOne: 'إزالة حساب واحد بدلًا من ذلك',
    changed: 'تغيّرت الحسابات منذ فتح هذه النافذة. راجع القائمة ثم أكّد مرة أخرى.',
    loading: 'جارٍ تحميل الحسابات التي سيُقطع اتصالها…',
    unavailable: app => `تعذّر تحميل حسابات ${app}، لذا لم يُقطع أي اتصال.`,
    confirm: 'قطع الاتصال',
    keeps: name =>
      `قطع الاتصال لا يحذف شيئًا في Hermes: تبقى المحادثات والملفات التي استخدمت ${name} حتى تحذفها. للتأكد من أن ${name} لم يعد يعرض Hermes، راجع إعدادات الأمان في حسابك على ${name}.`,
    title: name => `قطع اتصال ${name}؟`
  },
  errors: {
    connectBody: 'تأكد من إكمال تسجيل الدخول ثم أعد المحاولة.',
    connectTitle: name => `تعذّر اتصال ${name}`,
    dismiss: 'إغلاق',
    loadBody: 'تعذّر فحص تطبيقاتك. ما حُمّل سابقًا ما زال هنا.',
    loadTitle: 'تعذّر تحميل الاتصالات',
    tryAgain: 'إعادة المحاولة'
  },
  facetTooltips: {
    destructive: 'تدميرية: يمكنها حذف البيانات أو التراجع عن العمل.',
    read: 'قراءة: يمكنها الاطلاع على بياناتك دون تغييرها.',
    write: 'كتابة: يمكنها إنشاء البيانات وتغييرها.'
  },
  filters: {
    activeFilters: count => `${count} عامل تصفية`,
    addMcpServer: 'إضافة خادم MCP',
    all: 'الكل',
    allCategories: 'كل الفئات',
    apply: 'عرض النتائج',
    backToConnections: 'الاتصالات',
    button: 'عوامل التصفية',
    categories: 'الفئات',
    categoryChipLabel: 'الفئة',
    chooseOne: 'اختر واحدًا',
    clear: 'مسح الكل',
    close: 'إغلاق',
    findCategory: 'ابحث عن فئة',
    noResultsBody: 'لا شيء يطابق عوامل التصفية هذه. امسحها لعرض كل التطبيقات.',
    noResultsQuery: query => `لا شيء يطابق «${query}». جرّب بحثًا آخر أو امسح عوامل التصفية.`,
    noResultsTitle: 'لا توجد اتصالات مطابقة',
    resultCount: count => `${count} ${count === 1 ? 'اتصال' : 'اتصالات'}`,
    searchCategory: name => `ابحث في ${name}`,
    selectedCount: count => `تم تحديد ${count}`,
    showConnections: count => `عرض ${count} ${count === 1 ? 'اتصال' : 'اتصالات'}`,
    status: 'الحالة',
    statusAny: 'الكل',
    statusChipLabel: 'الحالة',
    statusConnected: 'متصل',
    statusNotConnected: 'غير متصل',
    title: 'عوامل التصفية'
  },
  page: {
    appsTab: 'التطبيقات',
    subtitle: 'التطبيقات والأدوات التي يمكن لـ Hermes استخدامها نيابةً عنك.',
    title: 'الاتصالات'
  },
  provider: {
    account: name => `حساب ${name}`,
    chooseMainModel: 'اختيار النموذج الرئيسي',
    descriptions: { qvendda: 'استخدم النماذج المتاحة في خطة Qvendda Plus أو Pro لديك' },
    disconnectBody: name => `سيؤدي هذا إلى تسجيل الخروج من كل حسابات ${name} المحفوظة لهذا الوكيل على هذا الجهاز، وستُزال نماذجها من منتقي النماذج. الوكلاء الذين يشاركون تسجيل دخول ${name} لهذا الوكيل سيفقدونه أيضًا. يمكنك الاتصال مجددًا في أي وقت.`,
    models: 'النماذج',
    modelsBody: name => `نماذج ${name} متاحة في منتقي النماذج. اختر واحدًا لأي محادثة أو اجعله نموذجك الرئيسي.`
  },
  removeAccount: {
    body: name => `ستُزال ${name} من هذا الاتصال. سيبقى التطبيق متصلًا بحساباتك الأخرى.`,
    cancel: 'إلغاء',
    confirm: 'إزالة',
    title: 'إزالة هذا الحساب؟'
  },
  search: { clear: 'مسح البحث', placeholder: 'ابحث في الاتصالات' },
  sections: {
    connected: 'متصل',
    other: 'تطبيقات أخرى',
    seeAll: count => `عرض الكل (${count})`,
    shownAbove: 'معروضة بالفعل أعلاه',
    suggested: 'مقترح لك'
  },
  sheet: {
    account: 'الحساب',
    accounts: 'الحسابات',
    addAnAccount: '+ إضافة حساب',
    addAnotherAccount: '+ إضافة حساب آخر',
    availableLocalSubtitle: 'عند الإيقاف، لن يرى هذا الوكيل أدوات الخادم. يبقى مثبتًا ومُعدًّا.',
    availableLocalTitle: 'متاح لهذا الوكيل',
    availableSubtitle: 'عند الإيقاف، لن يرى هذا الوكيل أدوات التطبيق ولن يستخدمها. يبقى الحساب متصلًا ويحتفظ به الوكلاء الآخرون.',
    availableToAgents: 'متاح لهذا الوكيل',
    cancelConnection: 'إلغاء الاتصال',
    changeAfterConnect: 'يمكنك تغييرها بعد الاتصال.',
    close: 'إغلاق',
    connected: 'متصل',
    connectedOn: date => `متصل في ${date}`,
    numberedAccount: (name, n) => `${name} (${n})`,
    disconnectFailed: app => `تعذّر قطع اتصال ${app}. تحقق من اتصالك و`,
    facetDescriptions: {
      destructive: 'حذف دائم',
      read: 'عرض فقط',
      write: 'إنشاء وتحرير'
    },
    finishSignIn: 'إكمال تسجيل الدخول',
    finishSignInBody: app => `وافق على الوصول في صفحة ${app} في متصفحك، ثم عد إلى هنا.`,
    notConnected: 'غير متصل',
    permissionsTooltip: app =>
      `${app} يحدد ما إذا كانت كل أداة للقراءة أو الكتابة أو تدميرية. أنت تختار أيها مفعّل.`,
    previewAll: count => `معاينة الكل (${count})`,
    removeAccountBody: app =>
      `لن يتمكن الوكلاء من استخدام حساب ${app} هذا بعد الآن. تبقى الحسابات الأخرى متصلة.`,
    removeAccountTitle: alias => `إزالة «${alias}»؟`,
    removeFailed: alias => `تعذّرت إزالة «${alias}». تحقق من اتصالك و`,
    removedSuccess: alias => `تمت إزالة «${alias}» بنجاح`,
    renamePlaceholder: 'اسم الحساب',
    reopenSignIn: 'إعادة فتح صفحة تسجيل الدخول',
    reviewAll: count => `مراجعة الكل (${count})`,
    reviewTools: 'مراجعة كل الأدوات',
    signInBody: app => `يفتح ${app} في متصفحك. لا يرى Hermes كلمة مرورك أبدًا.`,
    signInWith: app => `تسجيل الدخول باستخدام ${app}`,
    startsOff: 'يبدأ متوقفًا',
    startsOn: 'يبدأ مفعّلًا',
    toolPermissions: 'أذونات الأدوات',
    tools: 'الأدوات',
    toolsCount: count => `${count} أداة`,
    waiting: 'بانتظار تسجيل الدخول',
    waitingFor: app => `بانتظار ${app}…`
  },
  subgroups: {
    'google-workspace': 'Google Workspace',
    'ai-subscriptions': 'اشتراكات الذكاء الاصطناعي',
    'ai-media-presentations': 'الذكاء الاصطناعي والوسائط والعروض',
    'automation-ai-apis': 'الأتمتة والذكاء الاصطناعي وواجهات API',
    'bi-search-warehouses': 'ذكاء الأعمال والبحث والمستودعات',
    'code-review-ci': 'مراجعة الشيفرة والتكامل المستمر',
    communication: 'التواصل',
    'customer-support': 'دعم العملاء',
    'design-whiteboards': 'التصميم والسبورات',
    'docs-files': 'المستندات والملفات',
    'docs-knowledge': 'المستندات والمعرفة',
    'hiring-people': 'التوظيف والأفراد',
    'hosting-databases': 'الاستضافة وقواعد البيانات',
    'marketing-seo': 'التسويق وتحسين محركات البحث',
    'meetings-scheduling': 'الاجتماعات والجدولة',
    'monitoring-incidents': 'المراقبة والحوادث',
    'outdoors-fitness': 'الهواء الطلق واللياقة',
    'payments-commerce': 'المدفوعات والتجارة',
    'product-analytics': 'تحليلات المنتج',
    'projects-tasks': 'المشاريع والمهام',
    'sales-crm': 'المبيعات وإدارة العملاء',
    'spend-investing-crypto': 'الإنفاق والاستثمار والعملات الرقمية',
    travel: 'السفر',
    'websites-assets': 'المواقع والأصول'
  },
  toast: {
    connected: name => `تم اتصال ${name}.`,
    disconnected: name => `تم قطع اتصال ${name}.`,
    removed: name => `تمت إزالة ${name}.`,
    renamed: name => `أُعيدت التسمية إلى ${name}.`,
    toolsOff: count => `${count} أداة أُوقفت.`,
    toolsOn: count => `${count} أداة شُغّلت.`
  },
  toolFilters: {
    all: 'الكل',
    apply: 'عرض النتائج',
    areas: 'المجالات',
    behavior: 'السلوك',
    clear: 'مسح الكل',
    close: 'إغلاق',
    status: 'الحالة',
    title: 'تصفية الأدوات',
    uncategorised: 'غير مصنّفة'
  },
  tools: {
    allAreas: 'كل المجالات',
    areaChipLabel: 'المجال',
    emptyBody: 'لم يشارك هذا التطبيق أي أدوات.',
    emptyTitle: 'لا أدوات بعد',
    errorBody: 'تعذّرت قراءة قائمة الأدوات. أعد المحاولة.',
    errorTitle: 'تعذّر تحميل الأدوات',
    filter: 'عوامل التصفية',
    findArea: 'ابحث عن مجال',
    loading: 'جارٍ تحميل الأدوات',
    lockedByOrg: 'أوقفتها مؤسستك',
    noResultsBody: 'لا شيء يطابق هذا البحث أو عوامل التصفية.',
    noResultsTitle: 'لا أدوات مطابقة',
    off: 'متوقفة',
    on: 'مفعّلة',
    pageSummary: (on, total, app) =>
      `${on} من ${total} أداة مفعّلة. تُطبّق التغييرات على كل وكيل يستخدم ${app}.`,
    pageTitle: app => `أدوات ${app}`,
    permissionChipLabel: 'الإذن',
    searchAppTools: app => `ابحث في أدوات ${app}`,
    searchPlaceholder: 'ابحث في الأدوات',
    showTools: count => `عرض ${count} أداة`,
    subtitle: name => `اختر ما يمكن لـ ${name} فعله.`,
    summary: (on, total) => `${on} من ${total} مفعّلة`,
    title: 'كل الأدوات',
    toolNamePrefix: 'اسم الأداة:',
    whatItDoes: 'ما تفعله',
    whatItDoesHint: 'اختر واحدة أو أكثر. «الكل» يمسح الخيارات الأخرى.'
  }
}

