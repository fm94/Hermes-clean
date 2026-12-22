import type { TranslationOverrides } from './define-locale'

type SettingsOverrides = NonNullable<TranslationOverrides['settings']>

/** Japanese copy for the plugin settings surfaces: Settings ▸ Plugins pages and
 *  the Desktop plugin install flow. */
export const jaPluginSettings = {
  pluginPages: {
    blurb:
      'インストールみプラグインがするオプションですプラグインにページがありサブページをつものもあります',
    empty: 'をつプラグインはまだありません',
    manage: 'プラグインを',
    agentSettings: 'エージェント',
    pageCount: (n: number) => `${n} ページ`,
    missing: 'このプラグインにはページがありませんまたはアンインストールされたがあります'
  },
  plugins: {
    openFolder: 'デスクトッププラグインフォルダーをく',
    installModal: {
      runInBackground: 'バックグラウンドで',
      installUncertain:
        'Hermes はインストールのをしましたがプラグインのインストールはまだのがありますこのをじインストールするにプラグインをスキャンしてください',
      installFromGit: 'Git からインストール',
      reviewRepository: 'リポジトリを',
      repoPlaceholder: 'https://github.com/owner/repo',
      toolsConnected: n => `${n} のツールをしました`,
      skillsReady: names =>
        names.length === 1 ? `スキル ${names[0]} のができました` : `${names.length} のスキルのができました`,
      nextChat: 'ほかのツールはのチャットでえます',
      serverNotConnected: (server, reason) =>
        `MCP サーバー ${server} はされていません${reason ? `: ${reason}` : ''}`,
      verified: 'み',
      unverified: '',
      reviewedByNous: 'Nous がレビューみ',
      installsAndEnables: profile => `${profile} にインストールしすぐにになります`,
      installsOnly: profile => `${profile} にインストールします`,
      advanced: '',
      versionLabel: 'バージョン',
      reviewedPin: sha => (sha ? `レビューみのピン ${sha}` : 'レビューみのピン'),
      latestCommit: 'のコミット',
      sourceMoved: sha =>
        sha
          ? `レビューにリポジトリがされましたインストールするにしいバージョンコミット ${sha}をしてください`
          : 'レビューにリポジトリがされましたしいバージョンをみんでいます…',
      legacyBackendConfirm:
        'このバックエンドはこのアプリよりいためレビューしたバージョンがそのままインストールされることをできませんそのリポジトリがされていればしいバージョンがインストールされますこのをるにはバックエンドをしてください',
      installAnyway: 'このままインストール',
      partialInstall: sha =>
        sha
          ? `プラグインはだけインストールされましたエージェントはコミット ${sha} でインストールみですがレビューにリポジトリがされたためデスクトップはけてインストールできませんでしたでインストールをオンにするとをのバージョンにきえますキャンセルするとエージェントだけがります`
          : 'プラグインはだけインストールされましたエージェントはインストールみですがレビューにリポジトリがされたためデスクトップはけてインストールできませんでしたでインストールをオンにするとをのバージョンにきえますキャンセルするとエージェントだけがります',
      nothingToInstall: 'このパッケージにはここでインストールするものがありません'
    }
  }
} satisfies Pick<SettingsOverrides, 'pluginPages' | 'plugins'>

/** Japanese copy for the Capabilities ▸ Plugins tab: the page blurb and a plugin's folder access. */
export const jaPluginsTab = {
  capabilitiesTitle: 'ホストの',
  pinInspectionFailed: (pin, reason) => `コミット ${pin} をできませんでした: ${reason}`,
  pinInspectionMismatch: pin => `コミット ${pin} はですインストールにしてください`,
  pageBlurb:
    'プラグインはこのアプリエージェントまたはをできますそれぞれにしたスイッチがあります',
  restartRequired: 'が',
  restartRequiredTip: 'このプラグインをにするには Hermes をしてください',
  restartRequiredToast: (name: string) => `${name} をオンにしましたするには Hermes をしてください`,
  restartRequiredBanner: (count: number, names: string) =>
    count === 1
      ? `${names} をするには Hermes のがです`
      : `${count} のプラグインをするには Hermes のがです${names}`,
  folderAccess: {
    title: 'フォルダーへのアクセス',
    hint: (name: string) =>
      `${name} はこれらのフォルダーのファイルをみりできますりしはすぐにされます`,
    revoke: 'りす',
    revokeLabel: (path: string) => `${path} へのアクセスをりす`,
    revoked: (name: string, path: string) => `${name} は ${path} をできなくなりました`,
    revokeFailed: (name: string) => `${name} のフォルダーアクセスをりせませんでした`,
    pickerTitle: (name: string) => `${name} のフォルダーを`,
    pickerButton: 'アクセスを',
    refusedProtected: (name: string) =>
      `${name} はこのフォルダーをできませんHermes のキーまたはプラグインデータがまれていますそれらをまないフォルダーをしてください`,
    loadFailed: (name: string) => `${name} としているフォルダーをみめませんでした`
  }
} satisfies NonNullable<NonNullable<TranslationOverrides['skills']>['plugins']>
