import type { TranslationOverrides } from './define-locale'

export const jaConnectors = {
  connectors: {
    directory: {
      suggested: 'おすすめ',
      allApps: 'すべてのアプリ',
      receiptConnected: apps => `み: ${apps}`,
      receiptNone: 'しくしたアプリはありません',
      receiptTimedOut: '10 にじました',
      finishInBrowser: 'ブラウザーでしてください',
      signInFailed: 'できませんでしたクリックして'
    }
  },
  sessionImport: {
    title: 'のアプリからける',
    subtitle: 'をHermesにりみきをめましょう',
    action: 'セッションをりむ',
    readingFrom: 'みみ',
    connectedComputer: 'のコンピューター',
    destination: 'りみ',
    all: 'すべて',
    search: 'みみみのセッションを',
    scanning: 'を',
    scanError: 'セッションをできません',
    scanHelp: 'バックエンドのをしてしてくださいいバックエンドはがながあります',
    empty: 'がつかりません',
    emptyHelp: 'このバックエンドのVendorb CodeとRespapiのセッションがここにされます',
    noMatches: 'するがありません',
    searchHelp: 'のタイトルやフォルダーをするかセッションをでみんでください',
    skipped: 'みみまたはきすぎるログをスキップしました',
    more: 'さらにみむ',
    messages: 'メッセージ',
    choose: 'のきをめましょう',
    chooseHelp: 'セッションをびりむにをできます',
    previewLoading: 'プレビューをいています',
    previewError: 'プレビューできません',
    previewHelp: 'のファイルがまたはされたがありますをしてください',
    previewLimit: 'みやすいようにプレビューをしていますりみはをコピーします',
    you: 'あなた',
    snapshot: 'このはりみみですのコピーをいてけられます',
    copyNotice: 'のテキストをコピーしますのファイルはされませんツールとはまれません',
    importing: 'りみ…',
    open: 'Hermesでく',
    continue: 'Hermesでける',
    importError: 'をりめませんでした'
  }
} satisfies Pick<TranslationOverrides, 'connectors' | 'sessionImport'>
