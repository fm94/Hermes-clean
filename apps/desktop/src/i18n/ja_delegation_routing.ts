import type { DelegationRoutingTranslations } from './types_delegation_routing'

export const jaDelegationRouting: DelegationRoutingTranslations = {
  title: 'ルーティング',
  settingsTitle: 'サブエージェントの',
  intro: 'サブエージェントがどのモデルをうかをめます',
  modes: {
    default: { label: '', description: 'すべてのサブエージェントがのサブエージェントモデルでします' },
    model_map: {
      label: 'モデルルート',
      description: 'いくつかのモデルにをけますエージェントがサブエージェントごとに 1 つをびます'
    },
    profile_routes: {
      label: 'プロファイルルート',
      description: 'サブエージェントがいずれかのプロファイルとしてそのモデルスキルキーでします'
    }
  },
  inUse: '',
  plugin: 'プラグイン',
  pluginMissing: 'モデルルートとプロファイルルートは Advanced Delegation プラグインがします',
  pluginDisabled: 'Advanced Delegation はインストールみですがこのプロファイルではオフです',
  pluginNotLoaded:
    'Advanced Delegation はオンですがHermes がまだみんでいませんするには Hermes をしてください',
  installPlugin: 'プラグインをインストール',
  installUnavailable:
    'Advanced Delegation はまだプラグインカタログにありませんスキルとツール › プラグイン からインストールしてください',
  enablePlugin: 'オンにする',
  enableFailed: 'Advanced Delegation をオンにできませんでした',
  modeFailed: 'サブエージェントのルーティングをできませんでした',
  loadFailed: 'サブエージェントのルーティングをみめませんでした',
  blockedPill: 'していません',
  blockedDetail: 'このモードがされているためHermes はってをわずすべてのサブエージェントをします',
  blockedMissing: 'Advanced Delegation をインストールするまでサブエージェントはしません',
  blockedDisabled: 'このプロファイルで Advanced Delegation をオンにするまでサブエージェントはしません',
  blockedNotLoaded:
    'Hermes が Advanced Delegation をみむまでサブエージェントはしませんHermes をしてしてください',
  blockedUnavailable: label =>
    `${label} がここでできるようになるまでサブエージェントはしませんそのプラグインはできないとしています`,
  blockedUnregistered: name =>
    `${name}をするプラグインをインストールしてオンにするまでサブエージェントはしません`,
  thirdPartyDescription: 'プラグインがしますはそのプラグインにあります',

  modelRoutesTitle: 'モデルルート',
  modelRoutesEmpty: 'ルートはまだありませんするまでサブエージェントはメインエージェントのモデルをいます',
  addRoute: 'ルートを',
  editRoute: '',
  makeDefault: 'にする',
  deleteRoute: '',
  defaultBadge: '',
  routeActions: name => `${name} の`,
  deleteConfirmTitle: name => `ルート${name}をしますか`,
  deleteConfirmBody: 'サブエージェントはこのルートをべなくなります',
  deleteConfirmNextDefault: name => `のルートのため${name}がしいになります`,
  deleteConfirmAction: 'ルートを',
  saveFailed: 'ルートをできませんでした',
  baseUrlRoute: url => `エンドポイント ${url}`,

  dialogNew: 'しいモデルルート',
  dialogEdit: 'モデルルートを',
  dialogDesc: 'エージェントはとをんでサブエージェントがどのルートをうかをめます',
  nameLabel: '',
  namePlaceholder: ': fast',
  nameHint: 'くスペースなしでエージェントはこのでルートをびます',
  descriptionLabel: 'う',
  descriptionPlaceholder: ': くてい: べものな',
  descriptionHint: 'エージェントがぶにむ 1 のです',
  providerLabel: 'プロバイダー',
  providerPlaceholder: 'プロバイダーを',
  modelLabel: 'モデル',
  effortLabel: '',
  effortInherit: 'サブエージェントの',
  tierLabel: '',
  tierNormal: '',
  tierFast: '',
  tierUltrafast: '',
  tierHint: 'しているモデルのみ',
  daybreakLabel: 'Daybreak',
  daybreakOff: 'オフ',
  daybreakOn: 'オン',
  daybreakHint: 'ガードレールをした OpenAI のみアクセスこのルートのみ',
  daybreakUnlisted: 'このモデルはおいのアカウントで Daybreak のですオフにするかのモデルをんでください',
  daybreakNeedsPlugin:
    'おいの Advanced Delegation プラグインはまだ Daybreak ルートにしていませんするかオフにしてください',
  contextLabel: 'コンテキスト',
  contextStandard: '',
  contextExtended: (size: string) => ` (${size})`,
  contextHint: 'このルートだけできなコンテキストウィンドウをいます1ターンあたりのプランがえます',
  optional: '',
  errors: { required: '', spaces: 'スペースはえません', duplicate: 'このはのルートでわれています' },
  saveRoute: 'ルートを',
  createRoute: 'ルートを',

  profileRoutesTitle: 'サブエージェントがえるプロファイル',
  profileRoutesHint: 'チェックしたプロファイルはそれぞれのモデルスキルペルソナキーをちみます',
  profileDescriptionPlaceholder: 'う',
  profileDefault: '',
  profileEmpty: 'ほかのプロファイルはまだありませんプロファイルバーからしてください',
  profileMissing: name => `${name}プロファイルはしません`,

  inactiveTitle: 'このモードではわれません',
  inactiveModelMap: route =>
    `モデルルートがサブエージェントのモデルをびますルートをばなかったサブエージェントは${route}をいます`,
  inactiveProfiles: profile =>
    `プロファイルルートがサブエージェントのプロファイルをびますプロファイルをばなかったサブエージェントは${profile}としてします`,
  inactiveModelMapNoDefault:
    'モデルルートがサブエージェントのモデルをびますルートをばなかったサブエージェントはメインエージェントのモデルをいます',
  inactiveProfilesNoDefault:
    'プロファイルルートがサブエージェントのプロファイルをびますプロファイルをばなかったサブエージェントはメインエージェントのモデルをいます',
  inactivePlugin: label => `${label} がサブエージェントのモデルをめるためこのはされません`,
  useDefault: 'にりえ'
}
