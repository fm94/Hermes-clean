/**
 * Bot Mode's wording in the redesigned shell: ONLY the strings whose words differ from the base
 * bundles (`i18n.ts`), which keep `main`'s classic wording verbatim. Registered as the `redesign`
 * layer of `ctx.i18n.register`, so the redesign reads "agent", "machine" and "schedule" where
 * classic reads "bot", "profile", "gateway" and "job" (DESIGN.md, Terminology: classic vs redesign).
 * A key missing here reads the same in both shells; a locale missing a key falls back to English
 * in the same shell.
 */

import type { PluginLocaleBundles } from '@hermes/plugin-sdk'

import { russianNoun } from './group-chat-locales'
import type { BotsMessages } from './i18n-messages'

type BotsWording = { [Namespace in keyof BotsMessages]?: Partial<BotsMessages[Namespace]> }

function arabicAgents(count: number, dual = 'وكيلان'): string {
  return count === 0
    ? 'لا وكلاء'
    : count === 1
      ? 'وكيل واحد'
      : count === 2
        ? dual
        : `${count} ${count % 100 >= 3 && count % 100 <= 10 ? 'وكلاء' : count % 100 >= 11 ? 'وكيلًا' : 'وكيل'}`
}

const en: BotsWording = {
  avatar: {
    blobFromName: 'Blob face — drawn from the agent’s name',
    pickPet: 'Pick a pet as this agent’s picture.',
    tabBot: 'Agent',
    unlockFollowsName: 'Unlock — the face follows the agent’s name again'
  },
  bot: {
    attentionBlocked: 'Agent is blocked — see its last message',
    attentionProviderAuth: 'Sign in again for this agent',
    createFailed: 'Could not create the agent yet',
    createFirstHint: 'Open the Agents pane and hit “New agent”.',
    deleteTitle: 'Delete agent?',
    descriptionHint: 'Leave blank to generate from the agent’s name and description.',
    editTitle: 'Edit agent',
    groupsLoadFailed: 'Could not load agent groups',
    helpPromptPlaceholder: 'What should this agent help with?',
    hiddenToast: name => `${name} hidden — use the eye button in the Agents header to see hidden agents`,
    loadFailed: 'Could not load agent',
    metadataLoadFailed: 'Could not load agent metadata',
    newChatWith: 'New chat with this agent',
    newTitle: 'New agent',
    openAnotherChatUnsupported: 'Update Hermes Desktop to open another agent chat.',
    openBotChat: 'Open agent chat',
    openBotChatInNewTab: 'Open agent chat in new tab',
    openGateways: 'Open Machines',
    openNeedsUpdateTitle: 'This agent lives on an older Hermes',
    openUnreachableTitle: 'Hermes couldn’t reach the computer this agent runs on',
    remoteConnectionsUnsupported: 'Update Hermes Desktop to chat with agents on other connections.'
  },
  canonical: {
    roomDisbanded: 'Group chat deleted',
    disbandUnconfirmed:
      'We couldn’t confirm that the group chat was deleted. An agent’s computer may be asleep or offline. Try again once it’s back.',
    disbandPeerUnreachable:
      'Its work was stopped. A member’s computer isn’t answering. Reconnect that computer, then try deleting the group chat again.',
    disbandStopPending:
      'The agents in this group chat haven’t all confirmed they’ve stopped. Try deleting the group chat again once they have. For a waiting turn, use Retry or Discard if offered in the group chat.',
    disbandMemberHomeUnknown:
      'The group chat may still be working, but one of its agents is no longer configured on the computer running the group chat. Add that agent back to hosted_rooms.profiles so its Stop can be confirmed, then try deleting the group chat again.',
    disbandInProgress:
      'The group chat couldn’t be deleted yet. Wait a moment, check the group chat, then try deleting it again if needed.',
    disbandRevokeUnsupported:
      'Its work was stopped. A member cannot remove its access to this group chat. Update Hermes on that member’s computer, then try deleting the group chat again.',
    disbandServiceRequired:
      'Hermes must be running on the computer that runs this group chat to stop its agents and remove their access. Start or reconnect Hermes there, then try deleting the group chat again.',
    peerStartWithoutKept:
      'The new group chat was created and the original group chat has been kept. {reason} Delete the original group chat when you’re ready.',
    createDuplicateMember:
      'A group chat hosted on this machine needs distinct agents with unique handles; @all and @everyone are reserved.',
    createEnded:
      'Hermes refused this group chat, so it may have been changed or removed somewhere else. Try again to start a new one.',
    createGroupSize: 'A group chat hosted on this machine needs two to six agents.',
    createOtherConnection: 'A group chat hosted on this machine can only seat agents on this connection.',
    createRefused: 'Hermes couldn’t create this group chat.',
    createUncertain:
      'Hermes didn’t answer, so this group chat may already exist. Try again to open it. It won’t be created twice.',
    discardWarning:
      'Side effects may already have occurred. Discarding does not undo them. For an agent on another computer, Discard waits for that computer to confirm the turn has stopped or never started.',
    driverUnavailable:
      'This group chat isn’t available. Update Hermes on the machine that hosts it, or reconnect to that machine.',
    groupDriverStopped:
      'Group chats can’t open here right now: group chats aren’t running on this connection’s machine. Restart or update Hermes on that machine, then try again. Nothing is lost: earlier messages stay where they are.',
    groupsUnreachable:
      'Couldn’t reach this connection’s machine to open this group chat. Check that Hermes is running there and that you’re connected, then try again. Nothing is lost: earlier messages stay where they are.',
    legacyRoom:
      'Desktop ran this group chat itself, so it can’t continue on this machine. Start a new group with the same agents: it keeps working when Desktop is closed. Earlier messages aren’t copied into it.',
    legacyRoomBlocked:
      'Desktop ran this group chat itself, so it can’t continue on this machine, and these agents can’t form a group chat hosted on this machine as they are (the reason is below). Start a new group chat and choose its agents. Earlier messages aren’t copied into it.',
    legacyRoomElsewhere:
      'This group chat can’t continue here: it has agents on other computers, and a group chat hosted on this machine seats agents from one connection only. Switch to the connection where those agents run and start a group there, or start a new group chat with agents from this connection. Earlier messages aren’t copied into a new group.',
    otherConnections: 'Agents on other connections: {connections}',
    peerJoinChanged:
      '{name} can’t join this group chat: its computer’s agent settings changed since the group chat was created. Start a new group chat to include it.',
    peerStartWithoutConfirm:
      'A new group chat starts with the other agents. The original ends only after they all join and every original member confirms Stop and access revocation. If either step fails, both group chats stay. Earlier messages aren’t copied. Using this action again after creation makes another group chat.',
    peerStartWithoutRetry: 'Use Retry for these agents in the new group chat.',
    peerTargetSetup: '{connection} can’t host an agent for a group chat on another computer yet. {reason}',
    readTimedOut:
      'Hermes didn’t answer in time. It may be waiting for an agent’s computer. Choose Refresh to try again.',
    reasonAgentBlocked: 'The agent is blocked',
    reasonGatewayRestarted: 'Hermes on the agent’s machine restarted',
    reasonMemberUnavailable: 'The agent is unavailable',
    reasonPrepareFailed: 'The agents could not be started',
    reasonRuntimeOffline: 'The agent is offline',
    reasonSlotWait: 'Too many agents are running',
    reasonTargetBusy: 'The agent is busy',
    reasonTargetScope: 'The agent could not access its credentials',
    sendRefused: 'Hermes refused this message. Edit it and send again.',
    turnNoAnswer: 'the agent didn’t answer in time'
  },
  cron: {
    botChatTarget: bot => `${bot}’s chat (agent responds)`,
    detailDescription: 'What this schedule runs, and when it runs next.',
    filterHint:
      'Schedules exist for this agent but none have its tag. Name a schedule "[bot:<name>] …" to show it here, or see them in Schedules below.',
    instructionNul: 'Schedule instruction cannot contain NUL (U+0000).',
    legacyUnsafe: 'Paused for security: delete and recreate this legacy schedule before running it again.',
    nameNul: 'Schedule name cannot contain NUL (U+0000).',
    needsRosterFirst: 'This agent has to appear in the roster first.',
    staleNotice: 'Could not refresh schedules. Showing the last list we had.',
    untitled: 'Untitled schedule'
  },
  crossGateway: {
    gatewayPeer: (owner, local = false) =>
      `Runs on ${local ? 'this device' : owner}, including when this Desktop is closed. Only text is sent to agents on other computers.`,
    ownerCannotSeatPeers: place =>
      `Hermes on ${place} can’t seat agents from other computers yet. Update Hermes there and run its gateway (hermes gateway run), then retry.`,
    peerGatewayChanged: place =>
      `${place} now runs a different Hermes installation than this agent came from. Reconnect it, then retry.`,
    peerRouteMissing: 'A selected agent’s computer isn’t connected. Reconnect it, then retry.',
    pickBots: max => `Pick 2–${max} agents.`,
    selectionElsewhere: connection =>
      `These agents all live on ${connection}. Add an agent from this connection, or switch to ${connection} to start a group of its agents.`
  },
  editor: {
    cloneFrom: 'Clone from agent',
    cloneFromOn: target => `Clone from agent (on ${target})`,
    createBot: 'Create agent',
    created: name => `“${name}” added`,
    createdOn: (name, target) => `“${name}” added on ${target}`,
    freshProfile: 'Fresh agent (bundled skills)',
    fullConfigHint: 'Full configuration needs a newer Hermes version (update Hermes, then restart it).',
    gatewayDefault: 'machine default',
    inheritLaunch: 'Inherit (launch agent)',
    inheritedModel: 'inherited from launch agent',
    mcpHint:
      'Configured servers copy from the main agent. Add another server from Connections or with `hermes mcp add`.',
    nameFirstHint: 'Name the agent first — a draft agent is created when you open this tab (discarded if you cancel).',
    newerGateway: 'Capability catalog needs a newer Hermes version (update Hermes, then restart it).',
    noImageModel:
      'No image model available. If you just enabled one (or updated Hermes), restart Hermes: Ctrl+K → "Restart Hermes".',
    remoteHint: target =>
      `The agent is created on ${target} and appears in the roster as a Connections agent. Chat routes to that machine.`,
    shareKeys: 'Share keys & accounts with the main agent',
    shareKeysHint:
      'Logins stay shared with the main agent (not copied), so token refreshes never invalidate each other. If the new agent starts from another agent that has its own logins (the agent it clones, or, for a fresh agent, the named agent creating it), it gets a copy of those instead. API keys are copied either way. Uncheck for an isolated copy. Subscription logins that can’t be copied are read from the main agent instead, unless the copy has its own saved login for that provider.',
    shareKeysOn: target => `Share keys & accounts with the default agent on ${target}`
  },
  group: {
    disbandTitle: 'Delete group chat?',
    disbandHint: group => `Delete group chat “${group}”`,
    disbandLabel: group => `Delete group chat “${group}”`,
    disbandAction: 'Delete group chat',
    disbanding: 'Deleting…',
    disbandDone: 'Group chat deleted',
    disbanded: group => `Group chat “${group}” deleted`,
    disbandDescPrefix: 'This deletes “',
    disbandDescSuffix: () => '” and its shared chat history. Your agents and their individual chats are kept.',
    activityBot: 'An agent',
    activitySlotWait: "couldn't start — too many agents running",
    allHeldStatus: count => (count === 1 ? 'The agent is paused' : `All ${count} agents are paused`),
    attachHint: 'Attach files — every responding agent sees them',
    composerPlaceholder: 'Say something — every agent in this group chat sees your message.',
    createBotFirst: 'No agents yet — create one first.',
    noSeatableBots: 'None of your agents can join a group chat here yet:',
    cannotJoinHere: 'These agents can’t join a group chat here:',
    nonePicked: 'No agents picked yet',
    unseatableHere:
      'Hermes on this machine doesn’t seat it in group chats — it isn’t served here, or it’s being retired',
    createDesc: max =>
      `Pick 2–${max} agents. Local memberships sync through each agent; for agents on other computers, membership is saved in this group chat only.`,
    created: (group, count) => `“${group}” created with ${count} agent${count === 1 ? '' : 's'}`,
    deleteDesc: group =>
      `This removes “${group}” from its agents and clears the shared group chat history. The agents and their individual chats are kept.`,
    dropToRoom: 'Drop to attach — every responding agent sees it',
    everyoneMeta: 'Every agent in the group chat',
    holdReleaseHint: 'Mention a paused agent or send @all resume to release them.',
    manageDesc: 'An agent can join multiple group chats. Memberships sync to every machine.',
    manageMembersDesc: (max, group) =>
      `Pick 2–${max} agents for “${group}”. The group chat, its history and its member sessions stay as they are.`,
    memberCount: count => `${count} agent${count === 1 ? '' : 's'}`,
    memberSizeError: max => `A group chat needs between 2 and ${max} agents`,
    mentionBot: 'Agent in this group chat',
    needsYourInput: 'An agent in this group chat needs your input',
    noBots: 'No agents in this group chat',
    noBotsMatch: query => `No agents match “${query}”`,
    noMembersToSend: group =>
      `${group} has no members to send to — add an agent, or reopen the group chat if members are still loading.`,
    searchToAdd: 'Search agents to add',
    searchToAddPlaceholder: 'Search agents to add…',
    sendRouteRequired: 'Sending to this group chat requires its connection, agent and group chat ID',
    slashCommandsUnsupported:
      'Slash commands are not supported in group chats. Open an individual agent chat to use them.'
  },
  roster: {
    allGateways: 'All machines',
    allHidden: 'All agents are hidden',
    botsAndGroups: 'Agents and group chats',
    botsOnly: 'Agents only',
    currentGateway: 'Current machine',
    emptyDesc: 'Create your first agent.',
    emptyTitle: 'No agents yet',
    gatewayRemoved: 'Machine removed',
    loadingGatewayBots: 'Loading machine agents',
    newBotOrGroup: 'New agent or group chat',
    noHiddenMatch: 'No hidden agents match these filters.',
    noMatchFilters: 'No agents or group chats match these filters.',
    noMatchFiltersOn: gateway => `No agents or group chats match these filters on ${gateway}`,
    noMatchQuery: query => `No agents or group chats match “${query}”`,
    noMatchQueryOn: (query, gateway) => `No agents or group chats match “${query}” on ${gateway}`,
    rosterUnavailable: reason =>
      `Roster unavailable: ${reason}. If your Hermes version predates profiles.list, update Hermes and restart it.`,
    search: 'Search agents and group chats',
    searchPlaceholder: 'Search agents and group chats…',
    showHidden: 'Show hidden agents',
    title: 'Agents',
    waitingForGateway:
      'Waiting for the machine connection… (remote machines can take a few seconds; retries automatically)'
  },
  screen: {
    holderAgent: 'Agent',
    agentControls: 'Agent is in control',
    autoOpenMenu: 'Auto-open Screen',
    imageSwitchBody: (current, target) =>
      `Your sandbox still runs ${current}, which has no desktop. Switching to ${target} recreates the container the next time the agent uses its terminal: files in /root and /workspace stay on this machine, packages installed inside the container are reinstalled on demand.`,
    installHint: 'Runs on the machine as the user Hermes runs as; sudo is asked for once, through Hermes.',
    managedNotIncludedBody:
      'Hermes Cloud includes Screen on agents with 8 GB of memory or more. It can’t be installed on a smaller agent.',
    managedNotIncludedTitle: 'Screen isn’t included on this agent',
    needsHttps:
      'Agent screens need a secure connection. Open the Webapp over HTTPS, or through an SSH tunnel to 127.0.0.1, to view this one.',
    noPackageManager: 'No supported package manager (apt, dnf, pacman) was found on the machine.',
    notInstalledBody: 'The machine needs TigerVNC and the Xfce core to give this agent a screen. Run on the machine:',
    openNeedsUpdate: 'Update Hermes Desktop to open agent screens.',
    portalUnavailable: 'Update the agent’s Hermes to use Screen',
    portalWatching: 'Live · agent in control',
    stoppedBody: 'Start this agent’s desktop to watch what it does and take over when it needs you.',
    unsupportedBody: 'Agent screens run on Linux machines. This agent uses the machine’s own display.',
    unsupportedTitle: 'No agent screen on this host'
  },
  sections: {
    deleted: (name, count) =>
      count === 0
        ? `Deleted “${name}”`
        : `Deleted “${name}” — ${count} ${count === 1 ? 'agent' : 'agents'} moved to Unassigned`,
    emptyHint: 'Drag agents here',
    headingTip: 'Drop agents here · double-click to rename'
  }
}

const ja: BotsWording = {
  avatar: {
    blobFromName: 'ブロブ — エージェントのから',
    pickPet: 'このエージェントのプロフィールとしてペットをびます',
    tabBot: 'エージェント',
    unlockFollowsName: 'ロック — がエージェントのにびします'
  },
  bot: {
    attentionBlocked: 'エージェントがブロックされています — のメッセージをしてください',
    attentionProviderAuth: 'このエージェントでサインインしてください',
    createFailed: 'エージェントをまだできませんでした',
    createFirstHint: 'エージェントパネルをいてしいエージェントをしてください',
    deleteTitle: 'エージェントをしますか',
    descriptionHint: 'のままにするとエージェントのとからします',
    editTitle: 'エージェントを',
    groupsLoadFailed: 'エージェントのグループをみめませんでした',
    helpPromptPlaceholder: 'このエージェントはをいますか',
    hiddenToast: name =>
      `${name}をにしました — エージェントヘッダーののボタンでのエージェントをできます`,
    loadFailed: 'エージェントをみめませんでした',
    metadataLoadFailed: 'エージェントのメタデータをみめませんでした',
    newChatWith: 'このエージェントとしいチャット',
    newTitle: 'しいエージェント',
    openAnotherChatUnsupported: 'のエージェントチャットをくには Hermes Desktop をしてください',
    openBotChat: 'エージェントチャットをく',
    openBotChatInNewTab: 'エージェントチャットをしいタブでく',
    openGateways: 'マシンをく',
    openNeedsUpdateTitle: 'このエージェントはい Hermes でいています',
    openUnreachableTitle: 'このエージェントがいているコンピューターに Hermes ができませんでした',
    remoteConnectionsUnsupported: 'ののエージェントとチャットするには Hermes Desktop をしてください'
  },
  canonical: {
    roomDisbanded: 'グループチャットがされました',
    disbandUnconfirmed: 'グループチャットのをできませんでしたエージェントのコンピューターがスリープかオフラインのがありますしてからもうおしください',
    disbandPeerUnreachable: 'はしましたメンバーのコンピューターがしていませんそのコンピューターにしてからもうグループチャットをしてください',
    disbandStopPending:
      'このグループチャットのすべてのエージェントからのがれたわけではありませんのがれたらもうグループチャットをしてくださいのターンにはグループチャットにやがされていればそのをえます',
    disbandMemberHomeUnknown:
      'このグループチャットのはまだいているがありますがエージェントのつがグループチャットをしているコンピューターのかられていますそのエージェントを hosted_rooms.profiles にしてをできるようにしてからもうグループチャットをしてください',
    disbandInProgress: 'グループチャットをできませんでしたしってグループチャットをしであればもうしてください',
    disbandRevokeUnsupported:
      'はしましたメンバーがこのグループチャットへのアクセスをりせませんそのメンバーのコンピューターで Hermes をしてからもうグループチャットをしてください',
    disbandServiceRequired:
      'エージェントをしてアクセスをするにはこのグループチャットをするコンピューターで Hermes がしているがありますそこで Hermes をするかしてからもうグループチャットをしてください',
    peerStartWithoutKept: 'しいグループチャットをしましたのグループチャットもされています{reason} ができたらのグループチャットをしてください',
    createDuplicateMember:
      'このマシンでされるグループチャットにはそれぞれのハンドルをつのエージェントがです@all と @everyone はみです',
    createEnded:
      'Hermes がこのグループチャットをしましたのでまたはされたがありますもうすとしくします',
    createGroupSize: 'このマシンでされるグループチャットには 26 のエージェントがです',
    createOtherConnection:
      'このマシンでされるグループチャットにはこののエージェントだけをさせられます',
    createRefused: 'Hermes はこのグループチャットをできませんでした',
    createUncertain:
      'Hermes からがなかったためこのグループチャットはすでにされているがありますもうすときますにされることはありません',
    discardWarning:
      'すでにがじているがありますしてもにはりませんのコンピューターのエージェントではそのコンピューターがターンのまたはをするまでちます',
    driverUnavailable:
      'このグループチャットはできませんのマシンの Hermes をするかそのマシンにしてください',
    groupDriverStopped:
      'いまはここでグループチャットをけませんこののマシンでグループチャットがいていないためですそのマシンの Hermes をまたはしてからもうおしくださいもわれませんのメッセージはそのままります',
    groupsUnreachable:
      'このグループチャットをくためののマシンにできませんでしたそのマシンで Hermes がいていてされていることをしてからもうおしくださいもわれませんのメッセージはそのままります',
    legacyRoom:
      'このグループチャットは Desktop がかしていたためこのマシンではけられませんじエージェントでしいグループをめるとDesktop をじてもきけますのメッセージはしいグループにコピーされません',
    legacyRoomBlocked:
      'このグループチャットは Desktop がかしていたためこのマシンではけられませんまたこれらのエージェントはこのままではこのマシンでされるグループチャットをれませんはしいグループチャットをめてエージェントをんでくださいのメッセージはコピーされません',
    legacyRoomElsewhere:
      'このグループチャットはここではけられませんほかのコンピューターのエージェントがまれていてこのマシンでされるグループチャットには 1 つののエージェントしかさせられないためですそれらのエージェントがいているにりえてそこでグループをめるかこののエージェントでしいグループチャットをめてくださいのメッセージはしいグループにコピーされません',
    otherConnections: 'ほかののエージェント: {connections}',
    peerJoinChanged:
      '{name} はこのグループチャットにできませんグループチャットのにそのコンピューターのエージェントのがわりましためるにはしいグループチャットをめてください',
    peerStartWithoutConfirm:
      'ほかのエージェントでしいグループチャットをしますがしのメンバーのとアクセスりしがされてからのチャットをしますどちらかがしたはをしますのメッセージはコピーされません にこのをもううとのグループチャットがされます',
    peerStartWithoutRetry: 'しいグループチャットでこれらのエージェントのをってください',
    peerTargetSetup:
      '{connection} はまだほかのコンピューターのグループチャットにエージェントをさせられません{reason}',
    readTimedOut:
      'Hermes がにしませんでしたエージェントのコンピューターのをっているがありますをんでしてください',
    reasonAgentBlocked: 'エージェントはブロックされています',
    reasonGatewayRestarted: 'エージェントのマシンの Hermes がしました',
    reasonMemberUnavailable: 'エージェントをできません',
    reasonPrepareFailed: 'エージェントをできませんでした',
    reasonRuntimeOffline: 'エージェントはオフラインです',
    reasonSlotWait: 'のエージェントがすぎます',
    reasonTargetBusy: 'エージェントはです',
    reasonTargetScope: 'エージェントがにアクセスできませんでした',
    sendRefused: 'Hermes がこのメッセージをしましたしてからもうしてください',
    turnNoAnswer: 'エージェントがにしませんでした'
  },
  cron: {
    botChatTarget: bot => `${bot}のチャットエージェントが`,
    detailDescription: 'このスケジュールのとの',
    filterHint:
      'このエージェントにはスケジュールがありますがタグがいたものはありませんスケジュールを[bot:<>] …にするとここにされますのスケジュールでもできます',
    instructionNul: 'スケジュールのに NUL (U+0000) はできません',
    legacyUnsafe: 'のためですこののスケジュールをしてりしてからしてください',
    nameNul: 'スケジュールに NUL (U+0000) はできません',
    needsRosterFirst: 'このエージェントはににされるがあります',
    staleNotice: 'スケジュールをできませんでしたにしたリストをしています',
    untitled: 'のスケジュール'
  },
  crossGateway: {
    gatewayPeer: (owner, local = false) =>
      `このデスクトップをじていても ${local ? 'このデバイス' : owner} でしますほかのコンピューターのエージェントはテキストのみをけります`,
    ownerCannotSeatPeers: place =>
      `${place} の Hermes はまだほかのコンピューターのエージェントをさせられませんそこで Hermes をしゲートウェイhermes gateway runをしてからしてください`,
    peerGatewayChanged: place =>
      `${place} はこのエージェントとはの Hermes インストールでしていますしてからしてください`,
    peerRouteMissing: 'したエージェントのコンピューターがされていませんしてからしてください',
    pickBots: max => `2${max} のエージェントをしてください`,
    selectionElsewhere: connection =>
      `これらのエージェントはすべて ${connection} にありますこののエージェントをするか${connection} にりえてそのエージェントだけのグループをしてください`
  },
  editor: {
    cloneFrom: 'のエージェント',
    cloneFromOn: target => `のエージェント${target} `,
    createBot: 'エージェントを',
    createEmpty: 'のエージェントをスキルを',
    created: name => `${name}をしました`,
    createdOn: (name, target) => `${target} に${name}をしました`,
    emptySkillsHint: 'のエージェントをがされているためスキルはインストールされません',
    freshProfile: 'エージェントスキル',
    fullConfigHint:
      'すべてのをうにはしいバージョンの Hermes がですHermes をしてしてください',
    gatewayDefault: 'マシンの',
    inheritLaunch: 'エージェント',
    inheritedModel: 'のエージェントから',
    mcpHint:
      'みサーバーはメインエージェントからコピーされますのサーバーはまたは `hermes mcp add` からできます',
    nameFirstHint:
      'にエージェントにをけてくださいこのタブをくときエージェントがされますキャンセルするとされます',
    newerGateway: 'カタログにはしいバージョンの Hermes がですHermes をしてしてください',
    noImageModel:
      'モデルがありませんにしたや Hermes のはCtrl+K →Hermes をで Hermes をしてください',
    remoteHint: target =>
      `エージェントは ${target} にされのエージェントとしてにされますチャットはそのマシンにられます`,
    shareKeys: 'メインエージェントとキー・アカウントを',
    shareKeysHint:
      'ログインはメインエージェントとコピーせずするためトークンでいにになりませんのログインをつのエージェントのエージェントしないはのきエージェントからめるはわりにそのログインのコピーをいますAPI キーはどちらのもコピーされますチェックをすとしたコピーになりますコピーできないサブスクリプションのログインはわりにメインエージェントのものをいます',
    shareKeysOn: target => `${target} の default エージェントとキー・アカウントを`
  },
  group: {
    disbandTitle: 'グループチャットをしますか',
    disbandHint: group => `グループチャット${group}を`,
    disbandLabel: group => `グループチャット${group}を`,
    disbandAction: 'グループチャットを',
    disbanding: '…',
    disbandDone: 'グループチャットをしました',
    disbanded: group => `グループチャット${group}をしました`,
    disbandDescPrefix: '',
    disbandDescSuffix: () => 'とそのチャットをしますエージェントとそれぞれのチャットはされます',
    activityBot: 'エージェント',
    activitySlotWait: 'できませんでした — のエージェントがすぎます',
    allHeldStatus: count => `すべてのエージェント${count}が`,
    attachHint: 'ファイルを — するすべてのエージェントがます',
    composerPlaceholder: 'かいてください — このグループチャットのすべてのエージェントがメッセージをけります',
    createBotFirst: 'まだエージェントがいませんまずしてください',
    noSeatableBots: 'ここではまだどのエージェントもグループチャットにできません',
    cannotJoinHere: 'これらのエージェントはここではグループチャットにできません',
    nonePicked: 'まだエージェントがばれていません',
    unseatableHere:
      'このマシンの Hermes はこのエージェントをグループチャットにさせません — ここでされていないかです',
    createDesc: max =>
      `エージェントを2${max}んでくださいじコンピューターのメンバーはエージェントをじてされますほかのコンピューターのエージェントのはこのグループチャットだけでされます`,
    created: (group, count) => `エージェント${count}で${group}をしました`,
    deleteDesc: group =>
      `${group}からエージェントをしグループチャットのをしますエージェントとのチャットはされます`,
    dropToRoom: 'ドロップして — するすべてのエージェントがられます',
    everyoneMeta: 'グループチャットのすべてのエージェント',
    holdReleaseHint: 'のエージェントにメンションするか@all resume をしてします',
    manageDesc: 'エージェントはのグループチャットにできますメンバーシップはすべてのマシンにされます',
    manageMembersDesc: (max, group) =>
      `${group}のエージェントを2${max}んでくださいグループチャットメンバーのセッションはそのままされます`,
    memberCount: count => `エージェント${count}`,
    memberSizeError: max => `グループチャットには2${max}のエージェントがです`,
    mentionBot: 'このグループチャットのエージェント',
    needsYourInput: 'このグループチャットのエージェントがをっています',
    noBots: 'このグループチャットにはエージェントがいません',
    noBotsMatch: query => `${query}にするエージェントはありません`,
    noMembersToSend: group =>
      `${group} にのメンバーがいませんエージェントをするかメンバーのみみであればグループチャットをきしてください`,
    searchToAdd: 'するエージェントを',
    searchToAddPlaceholder: 'するエージェントを…',
    sendRouteRequired: 'このグループチャットへのにはエージェントグループチャットIDがです',
    slashCommandsUnsupported:
      'グループチャットではスラッシュコマンドをできませんのエージェントチャットをいてしてください'
  },
  roster: {
    allGateways: 'すべてのマシン',
    allHidden: 'すべてのエージェントがです',
    botsAndGroups: 'エージェントとグループチャット',
    botsOnly: 'エージェントのみ',
    currentGateway: 'のマシン',
    emptyDesc: 'のエージェントをしましょう',
    emptyTitle: 'エージェントはまだありません',
    gatewayRemoved: 'マシンがされました',
    loadingGatewayBots: 'マシンのエージェントをみみ',
    newBotOrGroup: 'しいエージェントまたはグループチャット',
    noHiddenMatch: 'これらのフィルタにするエージェントはありません',
    noMatchFilters: 'これらのフィルタにするエージェントやグループチャットはありません',
    noMatchFiltersOn: gateway => `${gateway} にこれらのフィルタにするエージェントやグループチャットはありません`,
    noMatchQuery: query => `${query}にするエージェントやグループチャットはありません`,
    noMatchQueryOn: (query, gateway) => `${gateway} に${query}にするエージェントやグループチャットはありません`,
    rosterUnavailable: reason =>
      `をできません: ${reason}Hermes のバージョンが profiles.list にしていないはHermes をしてしてください`,
    search: 'エージェントとグループチャットを',
    searchPlaceholder: 'エージェントとグループチャットを…',
    showHidden: 'のエージェントを',
    title: 'エージェント',
    waitingForGateway:
      'マシンへのをっています…リモートマシンへのにはかかることがありますでします'
  },
  screen: {
    holderAgent: 'エージェント',
    agentControls: 'エージェントが',
    autoOpenMenu: 'Screen をでく',
    imageSwitchBody: (current, target) =>
      `サンドボックスはまだ ${current} でしておりデスクトップがありません${target} にりえるとエージェントがにターミナルをうときにコンテナがされます/root と /workspace のファイルはこのマシンにりコンテナにインストールしたパッケージはにじてインストールされます`,
    installHint:
      'Hermes をしているユーザーとしてマシンでされますsudo は Hermes でだけめられます',
    managedNotIncludedBody:
      'Hermes Cloud ではメモリが 8 GB のエージェントに Screen がまれますこれよりさいエージェントにはインストールできません',
    managedNotIncludedTitle: 'このエージェントには Screen がまれていません',
    needsHttps:
      'エージェントのにはながですするにはWebapp を HTTPS か 127.0.0.1 への SSH トンネルでいてください',
    noPackageManager: 'マシンにするパッケージマネージャー (apt, dnf, pacman) がつかりません',
    notInstalledBody: 'このエージェントにをえるにはマシンに TigerVNC と Xfce コアがですマシンで:',
    openNeedsUpdate: 'エージェントのをくには Hermes Desktop をしてください',
    portalUnavailable: 'Screen をうにはエージェントの Hermes をしてください',
    portalWatching: 'ライブ · エージェントが',
    stoppedBody: 'このエージェントのデスクトップをするとをりなときにをきげます',
    unsupportedBody:
      'エージェントは Linux マシンでしますこのエージェントはマシンのディスプレイをいます',
    unsupportedTitle: 'このホストにはエージェントがありません'
  },
  sections: {
    deleted: (name, count) =>
      count === 0
        ? `${name}をしました`
        : `${name}をしました — ${count} のエージェントをにしました`,
    emptyHint: 'ここにエージェントをドラッグ',
    headingTip: 'ここにエージェントをドロップ · ダブルクリックでを'
  }
}

const zh: BotsWording = {
  avatar: {
    blobFromName: ' — ',
    pickPet: '',
    tabBot: '',
    unlockFollowsName: ' — '
  },
  bot: {
    attentionBlocked: ' — ',
    attentionProviderAuth: '',
    createFailed: '',
    createFirstHint: '“”',
    deleteTitle: '',
    descriptionHint: '',
    editTitle: '',
    groupsLoadFailed: '',
    helpPromptPlaceholder: '',
    hiddenToast: name => ` ${name} — `,
    loadFailed: '',
    metadataLoadFailed: '',
    newChatWith: '',
    newTitle: '',
    openAnotherChatUnsupported: ' Hermes Desktop ',
    openBotChat: '',
    openBotChatInNewTab: '',
    openGateways: '',
    openNeedsUpdateTitle: ' Hermes ',
    openUnreachableTitle: 'Hermes ',
    remoteConnectionsUnsupported: ' Hermes Desktop '
  },
  canonical: {
    roomDisbanded: '',
    disbandUnconfirmed: '',
    disbandPeerUnreachable: '',
    disbandStopPending: '',
    disbandMemberHomeUnknown: ' hosted_rooms.profiles',
    disbandInProgress: '',
    disbandRevokeUnsupported: ' Hermes',
    disbandServiceRequired: ' Hermes Hermes',
    peerStartWithoutKept: '{reason} ',
    createDuplicateMember: '@all  @everyone ',
    createEnded: 'Hermes ',
    createGroupSize: ' 2  6 ',
    createOtherConnection: '',
    createRefused: 'Hermes ',
    createUncertain: 'Hermes ',
    discardWarning:
      '',
    driverUnavailable: ' Hermes',
    groupDriverStopped:
      ' Hermes',
    groupsUnreachable:
      ' Hermes ',
    legacyRoom:
      ' Desktop  Desktop ',
    legacyRoomBlocked:
      ' Desktop ',
    legacyRoomElsewhere:
      '',
    otherConnections: '{connections}',
    peerJoinChanged:
      '{name} ',
    peerStartWithoutConfirm:
      ' ',
    peerStartWithoutRetry: '“”',
    peerTargetSetup: '{connection} {reason}',
    readTimedOut: 'Hermes “”',
    reasonAgentBlocked: '',
    reasonGatewayRestarted: ' Hermes ',
    reasonMemberUnavailable: '',
    reasonPrepareFailed: '',
    reasonRuntimeOffline: '',
    reasonSlotWait: '',
    reasonTargetBusy: '',
    reasonTargetScope: '',
    sendRefused: 'Hermes ',
    turnNoAnswer: ''
  },
  cron: {
    botChatTarget: bot => `${bot} `,
    detailDescription: '',
    filterHint:
      '“[bot:<>] …”',
    instructionNul: ' NUL (U+0000)',
    legacyUnsafe: '',
    nameNul: ' NUL (U+0000)',
    needsRosterFirst: '',
    staleNotice: '',
    untitled: ''
  },
  crossGateway: {
    gatewayPeer: (owner, local = false) =>
      ` ${local ? '' : owner} `,
    ownerCannotSeatPeers: place =>
      `${place}  Hermes  Hermes hermes gateway run`,
    peerGatewayChanged: place => `${place}  Hermes `,
    peerRouteMissing: '',
    pickBots: max => ` 2–${max} `,
    selectionElsewhere: connection =>
      ` ${connection}  ${connection} `
  },
  editor: {
    cloneFrom: '',
    cloneFromOn: target => ` ${target}`,
    createBot: '',
    created: name => `“${name}”`,
    createdOn: (name, target) => ` ${target} “${name}”`,
    freshProfile: '',
    fullConfigHint: ' Hermes Hermes Hermes',
    gatewayDefault: '',
    inheritLaunch: '',
    inheritedModel: '',
    mcpHint:
      '“” `hermes mcp add` ',
    nameFirstHint: '',
    newerGateway: ' Hermes Hermes Hermes',
    noImageModel: ' Hermes HermesCtrl+K →“ Hermes”',
    remoteHint: target => ` ${target} `,
    shareKeys: '',
    shareKeysHint:
      'API ',
    shareKeysOn: target => ` ${target}  default `
  },
  group: {
    disbandTitle: '',
    disbandHint: group => `“${group}”`,
    disbandLabel: group => `“${group}”`,
    disbandAction: '',
    disbanding: '…',
    disbandDone: '',
    disbanded: group => `“${group}”`,
    disbandDescPrefix: '“',
    disbandDescSuffix: () => '”',
    activityBot: '',
    activitySlotWait: ' — ',
    allHeldStatus: count => ` ${count} `,
    attachHint: ' — ',
    composerPlaceholder: ' — ',
    createBotFirst: '',
    noSeatableBots: '',
    cannotJoinHere: '',
    nonePicked: '',
    unseatableHere: ' Hermes ——',
    createDesc: max =>
      ` 2–${max} `,
    created: (group, count) => `“${group}” ${count} `,
    deleteDesc: group => `“${group}”`,
    dropToRoom: ' — ',
    everyoneMeta: '',
    holdReleaseHint: ' @all resume ',
    manageDesc: '',
    manageMembersDesc: (max, group) => `“${group}” 2–${max} `,
    memberCount: count => `${count} `,
    memberSizeError: max => ` 2  ${max} `,
    mentionBot: '',
    needsYourInput: '',
    noBots: '',
    noBotsMatch: query => `“${query}”`,
    noMembersToSend: group => `${group} ——`,
    searchToAdd: '',
    searchToAddPlaceholder: '…',
    slashCommandsUnsupported: ''
  },
  roster: {
    allGateways: '',
    allHidden: '',
    botsAndGroups: '',
    botsOnly: '',
    currentGateway: '',
    emptyDesc: '',
    emptyTitle: '',
    gatewayRemoved: '',
    loadingGatewayBots: '',
    newBotOrGroup: '',
    noHiddenMatch: '',
    noMatchFilters: '',
    noMatchFiltersOn: gateway => `${gateway} `,
    noMatchQuery: query => `“${query}”`,
    noMatchQueryOn: (query, gateway) => `${gateway} “${query}”`,
    rosterUnavailable: reason => `${reason} Hermes  profiles.list Hermes`,
    search: '',
    searchPlaceholder: '…',
    showHidden: '',
    title: '',
    waitingForGateway: '…'
  },
  screen: {
    holderAgent: '',
    agentControls: '',
    autoOpenMenu: '',
    imageSwitchBody: (current, target) =>
      ` ${current} ${target} /root  /workspace `,
    installHint: ' Hermes sudo  Hermes ',
    managedNotIncludedBody: 'Hermes Cloud  8 GB ',
    managedNotIncludedTitle: '',
    needsHttps: ' HTTPS  127.0.0.1  SSH  Webapp ',
    noPackageManager: 'aptdnfpacman',
    notInstalledBody: ' TigerVNC  Xfce :',
    openNeedsUpdate: ' Hermes Desktop ',
    portalUnavailable: ' Hermes ',
    portalWatching: ' · ',
    stoppedBody: '',
    unsupportedBody: ' Linux ',
    unsupportedTitle: ''
  },
  sections: {
    deleted: (name, count) => (count === 0 ? `“${name}”` : `“${name}” — ${count} `),
    emptyHint: '',
    headingTip: ' · '
  }
}

const zhHant: BotsWording = {
  avatar: {
    blobFromName: ' — ',
    pickPet: '',
    tabBot: '',
    unlockFollowsName: ' — '
  },
  bot: {
    attentionBlocked: ' — ',
    attentionProviderAuth: '',
    createFailed: '',
    createFirstHint: '',
    deleteTitle: '',
    descriptionHint: '',
    editTitle: '',
    groupsLoadFailed: '',
    helpPromptPlaceholder: '',
    hiddenToast: name => ` ${name} — `,
    loadFailed: '',
    metadataLoadFailed: '',
    newChatWith: '',
    newTitle: '',
    openAnotherChatUnsupported: ' Hermes Desktop ',
    openBotChat: '',
    openBotChatInNewTab: '',
    openGateways: '',
    openNeedsUpdateTitle: ' Hermes ',
    openUnreachableTitle: 'Hermes ',
    remoteConnectionsUnsupported: ' Hermes Desktop '
  },
  canonical: {
    roomDisbanded: '',
    disbandUnconfirmed: '',
    disbandPeerUnreachable: '',
    disbandStopPending: '',
    disbandMemberHomeUnknown:
      ' hosted_rooms.profiles',
    disbandInProgress: '',
    disbandRevokeUnsupported: ' Hermes',
    disbandServiceRequired: ' Hermes Hermes',
    peerStartWithoutKept: '{reason} ',
    createDuplicateMember: '@all  @everyone ',
    createEnded: 'Hermes ',
    createGroupSize: ' 2  6 ',
    createOtherConnection: '',
    createRefused: 'Hermes ',
    createUncertain: 'Hermes ',
    discardWarning:
      '',
    driverUnavailable: ' Hermes',
    groupDriverStopped:
      ' Hermes',
    groupsUnreachable:
      ' Hermes ',
    legacyRoom:
      ' Desktop  Desktop ',
    legacyRoomBlocked:
      ' Desktop ',
    legacyRoomElsewhere:
      '',
    otherConnections: '{connections}',
    peerJoinChanged:
      '{name} ',
    peerStartWithoutConfirm:
      ' ',
    peerStartWithoutRetry: '',
    peerTargetSetup: '{connection} {reason}',
    readTimedOut: 'Hermes ',
    reasonAgentBlocked: '',
    reasonGatewayRestarted: ' Hermes ',
    reasonMemberUnavailable: '',
    reasonPrepareFailed: '',
    reasonRuntimeOffline: '',
    reasonSlotWait: '',
    reasonTargetBusy: '',
    reasonTargetScope: '',
    sendRefused: 'Hermes ',
    turnNoAnswer: ''
  },
  cron: {
    botChatTarget: bot => `${bot} `,
    detailDescription: '',
    filterHint:
      '[bot:<>] …',
    instructionNul: ' NUL (U+0000)',
    legacyUnsafe: '',
    nameNul: ' NUL (U+0000)',
    needsRosterFirst: '',
    staleNotice: '',
    untitled: ''
  },
  crossGateway: {
    gatewayPeer: (owner, local = false) =>
      ` ${local ? '' : owner} `,
    ownerCannotSeatPeers: place =>
      `${place}  Hermes  Hermes hermes gateway run`,
    peerGatewayChanged: place => `${place}  Hermes `,
    peerRouteMissing: '',
    pickBots: max => ` 2–${max} `,
    selectionElsewhere: connection =>
      ` ${connection}  ${connection} `
  },
  editor: {
    cloneFrom: '',
    cloneFromOn: target => ` ${target}`,
    createBot: '',
    created: name => `${name}`,
    createdOn: (name, target) => ` ${target} ${name}`,
    editSoul: 'SOUL.md + ',
    freshProfile: '',
    fullConfigHint: ' Hermes Hermes Hermes',
    gatewayDefault: '',
    inheritLaunch: '',
    inheritedModel: '',
    mcpHint:
      ' `hermes mcp add` ',
    nameFirstHint: '',
    nameTaken: name => `${name}`,
    nameTakenOn: (name, target) => `${target} ${name}`,
    newDescription: '',
    newerGateway: ' Hermes Hermes Hermes',
    noImageModel: ' Hermes HermesCtrl+K → Hermes',
    remoteHint: target => ` ${target} `,
    shareKeys: '',
    shareKeysHint:
      'API ',
    shareKeysOn: target => ` ${target}  default `
  },
  group: {
    disbandTitle: '',
    disbandHint: group => `${group}`,
    disbandLabel: group => `${group}`,
    disbandAction: '',
    disbanding: '…',
    disbandDone: '',
    disbanded: group => `${group}`,
    disbandDescPrefix: '',
    disbandDescSuffix: () => '',
    activityBot: '',
    activitySlotWait: ' — ',
    allHeldStatus: count => ` ${count} `,
    attachHint: ' — ',
    composerPlaceholder: ' — ',
    createBotFirst: '',
    noSeatableBots: '',
    cannotJoinHere: '',
    nonePicked: '',
    unseatableHere: ' Hermes ——',
    createDesc: max =>
      ` 2–${max} `,
    created: (group, count) => `${group} ${count} `,
    deleteDesc: group => `${group}`,
    dropToRoom: ' — ',
    everyoneMeta: '',
    holdReleaseHint: ' @all resume ',
    manageDesc: '',
    manageMembersDesc: (max, group) =>
      `${group} 2–${max} `,
    memberCount: count => `${count} `,
    memberSizeError: max => ` 2  ${max} `,
    mentionBot: '',
    needsYourInput: '',
    noBots: '',
    noBotsMatch: query => `${query}`,
    noMembersToSend: group => `${group} ——`,
    searchToAdd: '',
    searchToAddPlaceholder: '…',
    sendRouteRequired: '',
    slashCommandsUnsupported: ''
  },
  roster: {
    allGateways: '',
    allHidden: '',
    botsAndGroups: '',
    botsOnly: '',
    currentGateway: '',
    emptyDesc: '',
    emptyTitle: '',
    gatewayRemoved: '',
    loadingGatewayBots: '',
    newBotOrGroup: '',
    noHiddenMatch: '',
    noMatchFilters: '',
    noMatchFiltersOn: gateway => `${gateway} `,
    noMatchQuery: query => `${query}`,
    noMatchQueryOn: (query, gateway) => `${gateway} ${query}`,
    rosterUnavailable: reason =>
      `${reason} Hermes  profiles.list Hermes`,
    search: '',
    searchPlaceholder: '…',
    showHidden: '',
    title: '',
    waitingForGateway: '…'
  },
  screen: {
    holderAgent: '',
    agentControls: '',
    autoOpenMenu: '',
    imageSwitchBody: (current, target) =>
      ` ${current} ${target} /root  /workspace `,
    installHint: ' Hermes sudo  Hermes ',
    managedNotIncludedBody: 'Hermes Cloud  8 GB ',
    managedNotIncludedTitle: '',
    needsHttps: ' HTTPS  127.0.0.1  SSH  Webapp ',
    noPackageManager: 'aptdnfpacman',
    notInstalledBody: ' TigerVNC  Xfce :',
    openNeedsUpdate: ' Hermes Desktop ',
    portalUnavailable: ' Hermes ',
    portalWatching: ' · ',
    stoppedBody: '',
    unsupportedBody: ' Linux ',
    unsupportedTitle: ''
  },
  sections: {
    deleted: (name, count) => (count === 0 ? `${name}` : `${name}— ${count} `),
    emptyHint: '',
    headingTip: ' · '
  }
}

const ar: BotsWording = {
  bot: {
    attentionBlocked: 'الوكيل محظور — راجع آخر رسالة له',
    groupsLoadFailed: 'تعذّر تحميل مجموعات الوكيل',
    hiddenToast: name => `تم إخفاء ${name} — استخدم زر العين أعلى قائمة الوكلاء لإظهاره`,
    loadFailed: 'تعذّر تحميل الوكيل',
    metadataLoadFailed: 'تعذّر تحميل بيانات الوكيل',
    newChatWith: 'محادثة جديدة مع هذا الوكيل',
    newTitle: 'وكيل جديد',
    openBotChat: 'فتح محادثة الوكيل',
    openBotChatInNewTab: 'فتح محادثة الوكيل في علامة تبويب جديدة'
  },
  canonical: {
    roomDisbanded: 'حُذفت محادثة المجموعة',
    disbandUnconfirmed:
      'لم نتمكن من تأكيد حذف محادثة المجموعة. قد يكون جهاز أحد الوكلاء في وضع السكون أو غير متصل. أعد المحاولة بعد عودته للاتصال.',
    disbandPeerUnreachable:
      'توقف العمل فيها. جهاز أحد الأعضاء لا يستجيب. أعد الاتصال بذلك الجهاز، ثم حاول حذف محادثة المجموعة مجددًا.',
    disbandStopPending:
      'لم تؤكد جميع الوكلاء في محادثة المجموعة هذه أنها توقفت. حاول حذف محادثة المجموعة مجددًا بعد تأكيدها جميعًا. للدور المنتظر، استخدم إعادة المحاولة أو التجاهل إذا كان الخيار متاحًا في محادثة المجموعة.',
    disbandMemberHomeUnknown:
      'قد يستمر العمل في محادثة المجموعة، لكن أحد الوكلاء لم يعد مضافًا إلى إعدادات الجهاز الذي يشغّل محادثة المجموعة. أعد إضافته إلى hosted_rooms.profiles حتى يمكن تأكيد توقفه، ثم حاول حذف محادثة المجموعة مجددًا.',
    disbandInProgress:
      'تعذّر حذف محادثة المجموعة حتى الآن. انتظر قليلًا وتحقّق منها، ثم حاول حذفها مجددًا إذا لزم الأمر.',
    disbandRevokeUnsupported:
      'توقف العمل فيها. لا يستطيع أحد الأعضاء إلغاء وصوله إلى محادثة المجموعة هذه. حدّث Hermes على جهاز ذلك العضو، ثم حاول حذف محادثة المجموعة مجددًا.',
    disbandServiceRequired:
      'يجب تشغيل Hermes على الجهاز الذي يشغّل محادثة المجموعة هذه لإيقاف وكلائها وإلغاء وصولها. شغّل Hermes هناك أو أعد الاتصال به، ثم حاول حذف محادثة المجموعة مجددًا.',
    peerStartWithoutKept:
      'تم إنشاء محادثة المجموعة الجديدة والاحتفاظ بمحادثة المجموعة الأصلية. {reason} يمكنك حذف محادثة المجموعة الأصلية عندما تكون مستعدًا.',
    composerPlaceholder: 'راسل المجموعة — اذكر @وكيلًا لتكليفه',
    createDuplicateMember:
      'تحتاج محادثة المجموعة المستضافة على هذا الجهاز إلى وكلاء مختلفين بمعرّفات فريدة؛ ‎@all و‎@everyone محجوزان.',
    createEnded:
      'رفض Hermes محادثة المجموعة هذه، فربما تم تغييرها أو إزالتها في مكان آخر. أعد المحاولة لبدء محادثة جديدة.',
    createGroupSize: 'تحتاج محادثة المجموعة المستضافة على هذا الجهاز إلى ما بين اثنين وستة وكلاء.',
    createOtherConnection:
      'لا يمكن لمحادثة المجموعة المستضافة على هذا الجهاز أن تضم إلا الوكلاء الموجودة على هذا الاتصال.',
    createRefused: 'تعذّر على Hermes إنشاء محادثة المجموعة هذه.',
    createUncertain:
      'لم يستجب Hermes، لذا ربما تكون محادثة المجموعة هذه قد أُنشئت بالفعل. أعد المحاولة لفتحها، ولن تُنشأ مرتين.',
    discardWarning:
      'ربما حدثت تغييرات بالفعل. لن يؤدي تجاهل الدور إلى التراجع عنها. بالنسبة لوكيل على جهاز آخر، ينتظر التجاهل تأكيد ذلك الجهاز أن الدور توقف أو لم يبدأ أصلًا.',
    driverUnavailable:
      'محادثة المجموعة هذه غير متاحة. حدّث Hermes على الجهاز الذي يستضيفها أو أعد الاتصال بذلك الجهاز.',
    groupDriverStopped:
      'لا يمكن فتح محادثات المجموعات هنا الآن: محادثات المجموعات لا تعمل على الجهاز المرتبط بهذا الاتصال. أعد تشغيل Hermes على ذلك الجهاز أو حدّثه، ثم حاول مرة أخرى. لن يضيع شيء: تبقى الرسائل السابقة في مكانها.',
    groupsUnreachable:
      'تعذّر الوصول إلى الجهاز المرتبط بهذا الاتصال لفتح محادثة المجموعة هذه. تأكد من أن Hermes يعمل هناك وأنك متصل، ثم حاول مرة أخرى. لن يضيع شيء: تبقى الرسائل السابقة في مكانها.',
    legacyRoom:
      'شغّل Desktop محادثة المجموعة هذه بنفسه، لذا لا يمكنها المتابعة على هذا الجهاز. ابدأ مجموعة جديدة بالوكلاء نفسها: ستستمر في العمل عند إغلاق Desktop. لن تُنسخ الرسائل السابقة إليها.',
    legacyRoomBlocked:
      'شغّل Desktop محادثة المجموعة هذه بنفسه، لذا لا يمكنها المتابعة على هذا الجهاز، ولا تستطيع هذه الوكلاء بدء محادثة مجموعة مستضافة على هذا الجهاز كما هي (السبب أدناه). ابدأ محادثة مجموعة جديدة واختر وكلائها. لن تُنسخ الرسائل السابقة إليها.',
    legacyRoomElsewhere:
      'لا يمكن متابعة محادثة المجموعة هذه هنا: فيها وكلاء تعمل على أجهزة كمبيوتر أخرى، ولا تضم محادثة المجموعة المستضافة على هذا الجهاز إلا وكلاء من اتصال واحد. انتقل إلى الاتصال الذي تعمل عليه تلك الوكلاء وابدأ مجموعة هناك، أو ابدأ محادثة مجموعة جديدة بوكلاء من هذا الاتصال. لن تُنسخ الرسائل السابقة إلى مجموعة جديدة.',
    otherConnections: 'وكلاء على اتصالات أخرى: {connections}',
    peerJoinChanged:
      'لا يمكن لـ {name} الانضمام إلى محادثة المجموعة هذه: تغيّرت إعدادات الوكيل على جهازه منذ إنشاء محادثة المجموعة. ابدأ محادثة مجموعة جديدة لتضمينه.',
    peerStartWithoutConfirm:
      'تبدأ دردشة جماعية جديدة بالوكلاء الأخرى. لا تنتهي الأصلية إلا بعد انضمامها جميعًا وتأكيد إيقاف كل عضو أصلي وإلغاء وصوله. إذا فشلت أي خطوة، تبقى الدردشتان. لن تُنسخ الرسائل السابقة. استخدام هذا الإجراء مجددًا بعد الإنشاء ينشئ دردشة جماعية أخرى.',
    peerStartWithoutRetry: 'استخدم إعادة المحاولة لهذه الوكلاء في محادثة المجموعة الجديدة.',
    peerTargetSetup: 'لا يستطيع {connection} بعد استضافة وكيل لمحادثة مجموعة على جهاز آخر. {reason}',
    readTimedOut: 'لم يستجب Hermes في الوقت المحدد. ربما ينتظر استجابة جهاز أحد الوكلاء. اختر «تحديث» لإعادة المحاولة.',
    reasonAgentBlocked: 'الوكيل محظور',
    reasonGatewayRestarted: 'أُعيد تشغيل Hermes على جهاز الوكيل',
    reasonMemberUnavailable: 'الوكيل غير متاح',
    reasonPrepareFailed: 'تعذّر بدء الوكلاء',
    reasonRuntimeOffline: 'الوكيل غير متصل',
    reasonSlotWait: 'هناك وكلاء كثيرة قيد التشغيل',
    reasonTargetBusy: 'الوكيل مشغول',
    reasonTargetScope: 'تعذّر على الوكيل الوصول إلى بيانات اعتماده',
    sendRefused: 'رفض Hermes هذه الرسالة. عدّلها ثم أرسلها مرة أخرى.',
    turnNoAnswer: 'لم يستجب الوكيل في الوقت المناسب'
  },
  crossGateway: {
    gatewayPeer: (owner, local = false) =>
      `تعمل على ${local ? 'هذا الجهاز' : owner} حتى عند إغلاق سطح المكتب هذا. تقبل الوكلاء على الأجهزة الأخرى النص فقط.`,
    ownerCannotSeatPeers: place =>
      `لا يستطيع Hermes على ${place} بعدُ ضمّ وكلاء من أجهزة أخرى. حدّث Hermes هناك وشغّل بوابته (hermes gateway run)، ثم أعد المحاولة.`,
    peerGatewayChanged: place =>
      `يعمل ${place} الآن بتثبيت Hermes مختلف عن الذي جاء منه هذا الوكيل. أعد الاتصال به، ثم أعد المحاولة.`,
    peerRouteMissing: 'جهاز أحد الوكلاء المحددة غير متصل. أعد الاتصال به، ثم أعد المحاولة.',
    selectionElsewhere: connection =>
      `كل هذه الوكلاء موجودة على ${connection}. أضف وكيلًا من هذا الاتصال، أو انتقل إلى ${connection} لبدء مجموعة من وكلاءه.`
  },
  group: {
    disbandTitle: 'حذف محادثة المجموعة؟',
    disbandHint: group => `حذف محادثة المجموعة «${group}»`,
    disbandLabel: group => `حذف محادثة المجموعة «${group}»`,
    disbandAction: 'حذف محادثة المجموعة',
    disbanding: 'جارٍ الحذف…',
    disbandDone: 'تم حذف محادثة المجموعة',
    disbanded: group => `تم حذف محادثة المجموعة «${group}»`,
    disbandDescPrefix: 'يؤدي هذا إلى حذف «',
    disbandDescSuffix: () => '» وسجل الدردشة المشترك الخاص بها. يبقى وكلاؤك ومحادثاتهم الفردية محفوظين.',
    activityBot: 'وكيل',
    activitySlotWait: 'تعذّر عليه البدء — هناك وكلاء كثيرة قيد التشغيل',
    allHeldStatus: count =>
      count === 0
        ? 'لا توجد وكلاء لإيقافها مؤقتًا'
        : count === 1
          ? 'الوكيل متوقف مؤقتًا'
          : count === 2
            ? 'الوكيلان متوقفان مؤقتًا'
            : `جميع الوكلاء متوقفة مؤقتًا (${count})`,
    attachHint: 'إرفاق ملفات — يراها كل وكيل يرد',
    composerPlaceholder: 'اكتب رسالة — سيراها كل وكيل في محادثة المجموعة هذه.',
    createBotFirst: 'لا توجد وكلاء بعد — أنشئ واحدًا أولًا.',
    noSeatableBots: 'لا يمكن لأي من وكلائك الانضمام إلى محادثة مجموعة هنا بعد:',
    cannotJoinHere: 'لا يمكن لهؤلاء الوكلاء الانضمام إلى محادثة مجموعة هنا:',
    nonePicked: 'لم يتم اختيار أي وكيل بعد',
    unseatableHere: 'لا يضمّه Hermes على هذا الجهاز إلى محادثات المجموعات — فهو غير مُقدَّم هنا أو قيد الإيقاف',
    createDesc: max =>
      `اختر ما بين وكيلين و${arabicAgents(max, 'وكيلين')}. تُزامَن العضويات المحلية عبر كل وكيل؛ أما عضوية الوكلاء على أجهزة أخرى فتُحفظ في محادثة المجموعة هذه فقط.`,
    created: (group, count) => `أُنشئت «${group}». عدد الوكلاء: ${count}`,
    deleteDesc: group =>
      `يؤدي هذا إلى إزالة «${group}» من وكلائها ومسح السجل المشترك لمحادثة المجموعة. يبقى الوكلاء ومحادثاتهم الفردية محفوظين.`,
    dropToRoom: 'أفلت للإرفاق — يراه كل وكيل يرد',
    everyoneMeta: 'كل وكيل في محادثة المجموعة',
    holdReleaseHint: 'أشر إلى وكيل متوقف مؤقتًا أو أرسل @all resume للاستئناف.',
    manageDesc: 'يمكن للوكيل الانضمام إلى عدة محادثات مجموعات. تُزامن العضويات على جميع أجهزة الكمبيوتر.',
    manageMembersDesc: (max, group) =>
      `اختر ما بين وكيلين و${arabicAgents(max, 'وكيلين')} لـ «${group}». تبقى محادثة المجموعة وسجلها وجلسات أعضائها كما هي.`,
    memberCount: count => arabicAgents(count),
    memberSizeError: max => `تحتاج محادثة المجموعة إلى ما بين وكيلين و${arabicAgents(max, 'وكيلين')}`,
    mentionBot: 'وكيل في محادثة المجموعة هذه',
    needsYourInput: 'يحتاج وكيل في محادثة المجموعة هذه إلى ردك',
    noBots: 'لا توجد وكلاء في محادثة المجموعة هذه',
    noBotsMatch: query => `لا توجد وكلاء تطابق «${query}»`,
    noMembersToSend: group =>
      `لا يوجد أعضاء لإرسال الرسالة إليهم في «${group}» — أضف وكيلًا أو أعد فتح محادثة المجموعة إذا كان تحميل الأعضاء مستمرًا.`,
    searchToAdd: 'البحث عن وكلاء لإضافتها',
    searchToAddPlaceholder: 'ابحث عن وكلاء لإضافتها…',
    slashCommandsUnsupported:
      'الأوامر التي تبدأ بشرطة مائلة غير متاحة في محادثات المجموعات. افتح محادثة فردية مع وكيل لاستخدامها.'
  },
  roster: {
    allGateways: 'كل الأجهزة',
    allHidden: 'جميع الوكلاء مخفية',
    botsAndGroups: 'الوكلاء ومحادثات المجموعات',
    botsOnly: 'الوكلاء فقط',
    currentGateway: 'الجهاز الحالي',
    emptyDesc: 'أنشئ وكيلك الأول.',
    emptyTitle: 'لا توجد وكلاء بعد',
    gatewayRemoved: 'أُزيل الجهاز',
    loadingGatewayBots: 'جارٍ تحميل وكلاء الجهاز',
    newBotOrGroup: 'وكيل أو محادثة مجموعة جديدة',
    noHiddenMatch: 'لا توجد وكلاء مخفية تطابق هذه المرشحات.',
    noMatchFilters: 'لا توجد وكلاء أو محادثات مجموعات تطابق هذه المرشحات.',
    noMatchFiltersOn: gateway => `لا توجد وكلاء أو محادثات مجموعات تطابق هذه المرشحات على ${gateway}`,
    noMatchQuery: query => `لا توجد وكلاء أو محادثات مجموعات تطابق «${query}»`,
    noMatchQueryOn: (query, gateway) => `لا توجد وكلاء أو محادثات مجموعات تطابق «${query}» على ${gateway}`,
    rosterUnavailable: reason =>
      `القائمة غير متاحة: ${reason}. إذا كان إصدار Hermes لا يدعم profiles.list، فحدّث Hermes وأعد تشغيله.`,
    search: 'البحث عن وكلاء ومحادثات مجموعات',
    searchPlaceholder: 'ابحث عن وكلاء ومحادثات مجموعات…',
    showHidden: 'إظهار الوكلاء المخفية',
    title: 'الوكلاء',
    waitingForGateway: 'في انتظار الاتصال بالجهاز… (قد تستغرق الأجهزة البعيدة بضع ثوانٍ؛ تُعاد المحاولة تلقائيًا)'
  },
  screen: {
    autoOpenMenu: 'فتح الشاشة عندما يستخدمها الوكيل',
    autoOpenOnToast: name => `تُفتح شاشة ${name} عندما يبدأ الوكيل باستخدام سطح مكتبه`
  },
  sections: {
    deleted: (name, count) => (count === 0 ? `تم حذف «${name}»` : `تم حذف «${name}» — عدد الوكلاء دون قسم: ${count}`),
    emptyHint: 'اسحب الوكلاء هنا',
    headingTip: 'أفلت الوكلاء هنا · انقر مرتين لتغيير الاسم'
  }
}

const ru: BotsWording = {
  bot: {
    attentionBlocked: 'Агент заблокирован — см. последнее сообщение',
    attentionProviderAuth: 'Войдите заново для этого агента',
    groupsLoadFailed: 'Не удалось загрузить группы агента',
    hiddenToast: name => `${name} скрыт — нажмите значок глаза над списком агентов, чтобы его увидеть`,
    loadFailed: 'Не удалось загрузить агента',
    metadataLoadFailed: 'Не удалось загрузить метаданные агента',
    newChatWith: 'Новый чат с этим агентом',
    newTitle: 'Новый агент',
    openBotChat: 'Открыть чат с агентом',
    openBotChatInNewTab: 'Открыть чат с агентом в новой вкладке'
  },
  canonical: {
    roomDisbanded: 'Групповой чат удалён',
    disbandUnconfirmed:
      'Не удалось подтвердить удаление группового чата. Компьютер одного из агентов может быть в спящем режиме или не в сети. Повторите попытку, когда он снова будет доступен.',
    disbandPeerUnreachable:
      'Работа в нём остановлена. Компьютер одного из участников не отвечает. Восстановите подключение к этому компьютеру и попробуйте удалить групповой чат снова.',
    disbandStopPending:
      'Не все агенты в этом групповом чате подтвердили остановку. Повторите удаление группового чата, когда все подтвердят её. Для ожидающего хода используйте повтор или отмену, если эти действия доступны в групповом чате.',
    disbandMemberHomeUnknown:
      'Работа в групповом чате может продолжаться, но один из агентов больше не настроен на компьютере, на котором работает групповой чат. Верните этого агента в hosted_rooms.profiles, чтобы подтвердить его остановку, затем повторите удаление группового чата.',
    disbandInProgress:
      'Пока не удалось удалить групповой чат. Немного подождите, проверьте групповой чат и при необходимости повторите удаление.',
    disbandRevokeUnsupported:
      'Работа в нём остановлена. Один из участников не может отозвать свой доступ к этому групповому чату. Обновите Hermes на компьютере этого участника и попробуйте удалить групповой чат снова.',
    disbandServiceRequired:
      'Чтобы остановить агентов и отозвать их доступ, Hermes должен работать на компьютере, который ведёт этот групповой чат. Запустите Hermes там или восстановите подключение к нему, затем повторите удаление группового чата.',
    peerStartWithoutKept:
      'Новый групповой чат создан, а исходный групповой чат сохранён. {reason} Когда будете готовы, удалите исходный групповой чат.',
    createDuplicateMember:
      'Для группового чата, размещённого на этом компьютере, нужны разные агенты с уникальными именами; @all и @everyone зарезервированы.',
    createEnded:
      'Hermes отклонил этот групповой чат: возможно, он был изменён или удалён в другом месте. Повторите попытку, чтобы создать новый.',
    createGroupSize: 'В групповом чате, размещённом на этом компьютере, должно быть от двух до шести агентов.',
    createOtherConnection:
      'В групповой чат, размещённый на этом компьютере, можно добавить только агентов этого подключения.',
    createRefused: 'Hermes не смог создать этот групповой чат.',
    createUncertain:
      'Hermes не ответил, поэтому этот групповой чат, возможно, уже создан. Повторите попытку, чтобы открыть его. Второй чат создан не будет.',
    discardWarning:
      'Изменения уже могли произойти. Отмена хода не отменяет их. Для агента на другом компьютере нужно дождаться подтверждения, что ход остановлен или не начинался.',
    driverUnavailable:
      'Этот групповой чат недоступен. Обновите Hermes на компьютере, на котором он работает, или подключитесь к этому компьютеру заново.',
    groupDriverStopped:
      'Сейчас групповые чаты здесь не открываются: на компьютере этого подключения не запущены групповые чаты. Перезапустите или обновите Hermes на том компьютере и повторите попытку. Ничего не потеряно: прежние сообщения остаются на месте.',
    groupsUnreachable:
      'Не удалось связаться с компьютером этого подключения, чтобы открыть этот групповой чат. Убедитесь, что Hermes там запущен и подключение есть, и повторите попытку. Ничего не потеряно: прежние сообщения остаются на месте.',
    legacyRoom:
      'Этим групповым чатом управлял сам Desktop, поэтому он не может продолжиться на этом компьютере. Начните новую группу с теми же агентами: она продолжит работать, когда Desktop закрыт. Прежние сообщения в неё не копируются.',
    legacyRoomBlocked:
      'Этим групповым чатом управлял сам Desktop, поэтому он не может продолжиться на этом компьютере, а из этих агентов в нынешнем составе нельзя создать групповой чат, размещённый на этом компьютере (причина ниже). Начните новый групповой чат и выберите для него агентов. Прежние сообщения в него не копируются.',
    legacyRoomElsewhere:
      'Этот групповой чат не может продолжиться здесь: в нём есть агенты на других компьютерах, а в групповой чат, размещённый на этом компьютере, можно добавить агентов только одного подключения. Переключитесь на подключение, где работают эти агенты, и начните группу там или начните новый групповой чат с агентами этого подключения. Прежние сообщения в новую группу не копируются.',
    otherConnections: 'Агенты на других подключениях: {connections}',
    peerJoinChanged:
      '{name} не может присоединиться к этому групповому чату: настройки агента на его компьютере изменились после создания группового чата. Чтобы добавить его, начните новый групповой чат.',
    peerStartWithoutConfirm:
      'Создаётся новый групповой чат с остальными агентами. Исходный завершится только после их присоединения и подтверждения остановки и отзыва доступа каждого исходного участника. При сбое любого шага оба чата сохраняются. Прежние сообщения не копируются. Повторное действие после создания создаст ещё один групповой чат.',
    peerStartWithoutRetry: 'Нажмите «Повторить» для этих агентов в новом групповом чате.',
    peerTargetSetup: '{connection} пока не может предоставить агента групповому чату на другом компьютере. {reason}',
    readTimedOut:
      'Hermes не ответил вовремя. Возможно, он ждёт, пока ответит компьютер агента. Нажмите «Обновить», чтобы повторить попытку.',
    reasonAgentBlocked: 'Агент заблокирован',
    reasonGatewayRestarted: 'Hermes на компьютере агента перезапущен',
    reasonMemberUnavailable: 'Агент недоступен',
    reasonPrepareFailed: 'Не удалось запустить агентов',
    reasonRuntimeOffline: 'Агент не в сети',
    reasonSlotWait: 'Работает слишком много агентов',
    reasonTargetBusy: 'Агент занят',
    reasonTargetScope: 'Агент не смог получить доступ к своим учётным данным',
    sendRefused: 'Hermes отклонил это сообщение. Измените его и отправьте снова.',
    turnNoAnswer: 'агент не ответил вовремя'
  },
  crossGateway: {
    gatewayPeer: (owner, local = false) =>
      `Работает на ${local ? 'этом устройстве' : owner}, даже когда этот Desktop закрыт. На других компьютерах агенты принимают только текст.`,
    ownerCannotSeatPeers: place =>
      `Hermes на ${place} пока не может принимать агентов с других компьютеров. Обновите там Hermes, запустите его шлюз (hermes gateway run) и повторите.`,
    peerGatewayChanged: place =>
      `На ${place} теперь работает другая установка Hermes, не та, из которой этот агент. Переподключите его и повторите.`,
    peerRouteMissing: 'Компьютер одного из выбранных агентов не подключён. Переподключите его и повторите.',
    pickBots: max => `Выберите от 2 до ${max} агентов.`,
    selectionElsewhere: connection =>
      `Все эти агенты находятся на ${connection}. Добавьте агента из этого подключения или переключитесь на ${connection}, чтобы создать группу из его агентов.`
  },
  group: {
    disbandTitle: 'Удалить групповой чат?',
    disbandHint: group => `Удалить групповой чат «${group}»`,
    disbandLabel: group => `Удалить групповой чат «${group}»`,
    disbandAction: 'Удалить групповой чат',
    disbanding: 'Удаление…',
    disbandDone: 'Групповой чат удалён',
    disbanded: group => `Групповой чат «${group}» удалён`,
    disbandDescPrefix: 'Групповой чат «',
    disbandDescSuffix: () => '» и его общая история будут удалены. Ваши агенты и их личные чаты сохранятся.',
    activityBot: 'Агент',
    activitySlotWait: 'не смог начать — работает слишком много агентов',
    allHeldStatus: count => (count === 1 ? 'Агент приостановлен' : `Все агенты приостановлены (${count})`),
    attachHint: 'Прикрепить файлы — все отвечающие агенты их увидят',
    composerPlaceholder: 'Напишите что-нибудь — все агенты в этом групповом чате увидят сообщение.',
    createBotFirst: 'Агентов пока нет — сначала создайте агента.',
    noSeatableBots: 'Пока ни один ваш агент не может присоединиться к групповому чату здесь:',
    cannotJoinHere: 'Эти агенты не могут присоединиться к групповому чату здесь:',
    nonePicked: 'Агенты ещё не выбраны',
    unseatableHere:
      'Hermes на этой машине не добавляет его в групповые чаты — он здесь не обслуживается или выводится из работы',
    createDesc: max =>
      `Выберите от 2 до ${max} агентов. Локальное членство синхронизируется через каждого агента; для агентов с других компьютеров сведения об участии хранятся только в этом групповом чате.`,
    created: (group, count) =>
      `Группа «${group}» создана. В ней ${count} ${russianNoun(count, 'агент', 'агента', 'агентов')}.`,
    deleteDesc: group =>
      `Группа «${group}» будет удалена из списка групп её агентов, а общая история группового чата будет очищена. Агенты и их личные чаты сохранятся.`,
    dropToRoom: 'Перетащите для прикрепления — все отвечающие агенты увидят файл',
    everyoneMeta: 'Все агенты в групповом чате',
    holdReleaseHint: 'Упомяните приостановленного агента или отправьте @all resume для продолжения.',
    manageDesc:
      'Агент может участвовать в нескольких групповых чатах. Состав групп синхронизируется на всех компьютерах.',
    manageMembersDesc: (max, group) =>
      `Выберите от 2 до ${max} агентов для «${group}». Групповой чат, его история и сеансы участников сохранятся.`,
    memberCount: count => `${count} ${russianNoun(count, 'агент', 'агента', 'агентов')}`,
    memberSizeError: max => `Для группового чата нужно от 2 до ${max} агентов`,
    mentionBot: 'Агент в этом групповом чате',
    needsYourInput: 'Агенту в этом групповом чате нужен ваш ответ',
    noBots: 'В этом групповом чате нет агентов',
    noBotsMatch: query => `Нет агентов по запросу «${query}»`,
    noMembersToSend: group =>
      `В группе «${group}» нет получателей — добавьте агента или откройте групповой чат заново, если участники ещё загружаются.`,
    searchToAdd: 'Поиск агентов для добавления',
    searchToAddPlaceholder: 'Найти агентов для добавления…',
    sendRouteRequired: 'Для отправки нужны подключение, агент и идентификатор группового чата',
    slashCommandsUnsupported:
      'Команды с косой чертой недоступны в групповых чатах. Используйте их в личном чате с агентом.'
  },
  roster: {
    allGateways: 'Все компьютеры',
    allHidden: 'Все агенты скрыты',
    botsAndGroups: 'Агенты и групповые чаты',
    botsOnly: 'Только агенты',
    currentGateway: 'Текущий компьютер',
    emptyDesc: 'Создайте первого агента.',
    emptyTitle: 'Агентов пока нет',
    gatewayRemoved: 'Компьютер удалён',
    loadingGatewayBots: 'Загрузка агентов компьютера',
    newBotOrGroup: 'Новый агент или групповой чат',
    noHiddenMatch: 'Нет скрытых агентов с такими фильтрами.',
    noMatchFilters: 'Нет агентов или групповых чатов с такими фильтрами.',
    noMatchFiltersOn: gateway => `Нет агентов или групповых чатов с такими фильтрами на ${gateway}`,
    noMatchQuery: query => `Нет агентов или групповых чатов по запросу «${query}»`,
    noMatchQueryOn: (query, gateway) => `Нет агентов или групповых чатов по запросу «${query}» на ${gateway}`,
    rosterUnavailable: reason =>
      `Список недоступен: ${reason}. Если ваша версия Hermes не поддерживает profiles.list, обновите и перезапустите Hermes.`,
    search: 'Поиск агентов и групповых чатов',
    searchPlaceholder: 'Поиск агентов и групповых чатов…',
    showHidden: 'Показать скрытых агентов',
    title: 'Агенты',
    waitingForGateway:
      'Ожидание подключения к компьютеру… (удалённые компьютеры могут отвечать несколько секунд; повторная попытка автоматически)'
  },
  screen: {
    autoOpenMenu: 'Открывать экран, когда агент его использует',
    autoOpenOnToast: name => `Экран ${name} открывается, когда агент начинает использовать рабочий стол`
  },
  sections: {
    deleted: (name, count) =>
      count === 0 ? `Раздел «${name}» удалён` : `Раздел «${name}» удалён — агентов без раздела: ${count}`,
    emptyHint: 'Перетащите сюда агентов',
    headingTip: 'Перетащите сюда агентов · двойной щелчок для переименования'
  }
}

const fr: BotsWording = {
  bot: {
    attentionBlocked: 'Agent bloqué — consultez son dernier message',
    attentionProviderAuth: 'Reconnectez-vous pour cet agent',
    groupsLoadFailed: 'Impossible de charger les groupes de l’agent',
    hiddenToast: name => `${name} masqué — utilisez le bouton en forme d’œil de la liste des agents pour le retrouver`,
    loadFailed: 'Impossible de charger l’agent',
    metadataLoadFailed: 'Impossible de charger les données de l’agent',
    newChatWith: 'Nouvelle discussion avec cet agent',
    newTitle: 'Nouvel agent',
    openBotChat: 'Ouvrir la discussion avec l’agent',
    openBotChatInNewTab: 'Ouvrir la discussion avec l’agent dans un nouvel onglet'
  },
  canonical: {
    roomDisbanded: 'Discussion de groupe supprimée',
    disbandUnconfirmed:
      'La suppression de la discussion de groupe n’a pas pu être confirmée. L’ordinateur d’un agent est peut-être en veille ou hors ligne. Réessayez lorsqu’il sera de nouveau disponible.',
    disbandPeerUnreachable:
      'Le travail a été arrêté. L’ordinateur d’un membre ne répond pas. Reconnectez cet ordinateur, puis réessayez de supprimer la discussion de groupe.',
    disbandStopPending:
      'Les agents de cette discussion de groupe n’ont pas tous confirmé leur arrêt. Réessayez de supprimer la discussion une fois que tous l’auront confirmé. Pour un tour en attente, utilisez Réessayer ou Ignorer si ces actions sont proposées dans la discussion de groupe.',
    disbandMemberHomeUnknown:
      'La discussion de groupe peut encore être en cours, mais un de ses agents n’est plus configuré sur l’ordinateur qui exécute la discussion de groupe. Ajoutez à nouveau cet agent à hosted_rooms.profiles pour pouvoir confirmer son arrêt, puis réessayez de supprimer la discussion de groupe.',
    disbandInProgress:
      'La discussion de groupe n’a pas encore pu être supprimée. Patientez un instant, vérifiez la discussion de groupe, puis réessayez si nécessaire.',
    disbandRevokeUnsupported:
      'Le travail a été arrêté. Un membre ne peut pas révoquer son accès à cette discussion de groupe. Mettez Hermes à jour sur son ordinateur, puis réessayez de supprimer la discussion de groupe.',
    disbandServiceRequired:
      'Hermes doit fonctionner sur l’ordinateur qui exécute cette discussion de groupe pour arrêter ses agents et révoquer leurs accès. Démarrez ou reconnectez Hermes sur cet ordinateur, puis réessayez de supprimer la discussion de groupe.',
    peerStartWithoutKept:
      'La nouvelle discussion de groupe a été créée et celle d’origine a été conservée. {reason} Vous pourrez supprimer la discussion d’origine quand vous serez prêt.',
    createDuplicateMember:
      'Une discussion de groupe hébergée sur cette machine nécessite des agents distincts avec des identifiants uniques ; @all et @everyone sont réservés.',
    createEnded:
      'Hermes a refusé cette discussion de groupe : elle a peut-être été modifiée ou supprimée ailleurs. Réessayez pour en créer une nouvelle.',
    createGroupSize: 'Une discussion de groupe hébergée sur cette machine nécessite de deux à six agents.',
    createOtherConnection:
      'Une discussion de groupe hébergée sur cette machine ne peut accueillir que des agents de cette connexion.',
    createRefused: 'Hermes n’a pas pu créer cette discussion de groupe.',
    createUncertain:
      'Hermes n’a pas répondu : cette discussion de groupe existe peut-être déjà. Réessayez pour l’ouvrir. Elle ne sera pas créée deux fois.',
    discardWarning:
      'Des changements ont peut-être déjà eu lieu. Abandonner le tour ne les annule pas. Pour un agent sur un autre ordinateur, il faut attendre que cet ordinateur confirme que le tour est arrêté ou n’a jamais démarré.',
    driverUnavailable:
      'Cette discussion de groupe est indisponible. Mettez à jour Hermes sur la machine qui l’héberge ou reconnectez-vous à cette machine.',
    groupDriverStopped:
      'Les discussions de groupe ne peuvent pas s’ouvrir ici pour le moment : les discussions de groupe ne s’exécutent pas sur la machine de cette connexion. Redémarrez ou mettez à jour Hermes sur cette machine, puis réessayez. Rien n’est perdu : les messages précédents restent où ils sont.',
    groupsUnreachable:
      'Impossible de joindre la machine de cette connexion pour ouvrir cette discussion de groupe. Vérifiez que Hermes y fonctionne et que vous êtes connecté, puis réessayez. Rien n’est perdu : les messages précédents restent où ils sont.',
    legacyRoom:
      'Desktop gérait lui-même cette discussion de groupe, elle ne peut donc pas continuer sur cette machine. Démarrez un nouveau groupe avec les mêmes agents : il continue de fonctionner quand Desktop est fermé. Les messages précédents n’y sont pas copiés.',
    legacyRoomBlocked:
      'Desktop gérait lui-même cette discussion de groupe, elle ne peut donc pas continuer sur cette machine, et ces agents ne peuvent pas former une discussion de groupe hébergée sur cette machine tels quels (la raison figure ci-dessous). Démarrez une nouvelle discussion de groupe et choisissez ses agents. Les messages précédents n’y sont pas copiés.',
    legacyRoomElsewhere:
      'Cette discussion de groupe ne peut pas continuer ici : elle comprend des agents sur d’autres ordinateurs, et une discussion de groupe hébergée sur cette machine n’accueille que les agents d’une seule connexion. Passez à la connexion où ces agents fonctionnent et démarrez-y un groupe, ou démarrez une nouvelle discussion de groupe avec des agents de cette connexion. Les messages précédents ne sont pas copiés dans un nouveau groupe.',
    otherConnections: 'Agents sur d’autres connexions : {connections}',
    peerJoinChanged:
      '{name} ne peut pas rejoindre cette discussion de groupe : les réglages de l’agent sur son ordinateur ont changé depuis la création de la discussion de groupe. Démarrez une nouvelle discussion de groupe pour l’inclure.',
    peerStartWithoutConfirm:
      'Une nouvelle discussion de groupe est créée avec les autres agents. L’originale ne se termine qu’après leur arrivée et la confirmation de l’arrêt et de la révocation des accès de chaque membre d’origine. Si une étape échoue, les deux discussions sont conservées. Les messages précédents ne sont pas copiés. Réutiliser cette action après la création crée une autre discussion de groupe.',
    peerStartWithoutRetry: 'Utilisez Réessayer pour ces agents dans la nouvelle discussion de groupe.',
    peerTargetSetup:
      '{connection} ne peut pas encore accueillir de agent pour une discussion de groupe sur un autre ordinateur. {reason}',
    readTimedOut:
      'Hermes n’a pas répondu à temps. Il attend peut-être l’ordinateur d’un agent. Choisissez Actualiser pour réessayer.',
    reasonAgentBlocked: 'L’agent est bloqué',
    reasonGatewayRestarted: 'Hermes a redémarré sur la machine de l’agent',
    reasonMemberUnavailable: 'L’agent est indisponible',
    reasonPrepareFailed: 'Les agents n’ont pas pu démarrer',
    reasonRuntimeOffline: 'L’agent est hors ligne',
    reasonSlotWait: 'Trop de agents sont en cours d’exécution',
    reasonTargetBusy: 'L’agent est occupé',
    reasonTargetScope: 'L’agent n’a pas pu accéder à ses identifiants',
    sendRefused: 'Hermes a refusé ce message. Modifiez-le puis renvoyez-le.',
    turnNoAnswer: 'l’agent n’a pas répondu à temps'
  },
  crossGateway: {
    gatewayPeer: (owner, local = false) =>
      `Fonctionne sur ${local ? 'cet appareil' : owner}, même lorsque ce Desktop est fermé. Les agents des autres ordinateurs acceptent uniquement du texte.`,
    ownerCannotSeatPeers: place =>
      `Hermes sur ${place} ne peut pas encore accueillir de agents d’autres ordinateurs. Mettez-y Hermes à jour et lancez sa passerelle (hermes gateway run), puis réessayez.`,
    peerGatewayChanged: place =>
      `${place} exécute maintenant une autre installation de Hermes que celle de cet agent. Reconnectez-le, puis réessayez.`,
    peerRouteMissing: 'L’ordinateur d’un agent sélectionné n’est pas connecté. Reconnectez-le, puis réessayez.',
    pickBots: max => `Choisissez de 2 à ${max} agents.`,
    selectionElsewhere: connection =>
      `Ces agents se trouvent tous sur ${connection}. Ajoutez un agent de cette connexion, ou passez sur ${connection} pour créer un groupe avec ses agents.`
  },
  group: {
    disbandTitle: 'Supprimer la discussion de groupe ?',
    disbandHint: group => `Supprimer la discussion de groupe « ${group} »`,
    disbandLabel: group => `Supprimer la discussion de groupe « ${group} »`,
    disbandAction: 'Supprimer la discussion de groupe',
    disbanding: 'Suppression…',
    disbandDone: 'Discussion de groupe supprimée',
    disbanded: group => `Discussion de groupe « ${group} » supprimée`,
    disbandDescPrefix: 'Ceci supprime « ',
    disbandDescSuffix:
      () => ' » et son historique de discussion partagé. Vos agents et leurs discussions individuelles sont conservés.',
    activityBot: 'Un agent',
    activitySlotWait: 'n’a pas pu démarrer — trop de agents en cours d’exécution',
    allHeldStatus: count => (count === 1 ? 'L’agent est en pause' : `Les ${count} agents sont tous en pause`),
    attachHint: 'Joindre des fichiers — tous les agents qui répondent les verront',
    composerPlaceholder: 'Écrivez un message — tous les agents de cette discussion de groupe le verront.',
    createBotFirst: 'Aucun agent pour le moment — créez-en un d’abord.',
    noSeatableBots: 'Aucun de vos agents ne peut encore rejoindre une discussion de groupe ici :',
    cannotJoinHere: 'Ces agents ne peuvent pas rejoindre une discussion de groupe ici :',
    nonePicked: 'Aucun agent choisi pour l’instant',
    unseatableHere:
      'Hermes sur cette machine ne l’accepte pas dans les discussions de groupe — il n’est pas servi ici ou il est en cours de retrait',
    createDesc: max =>
      `Choisissez de 2 à ${max} agents. Les appartenances locales se synchronisent via chaque agent ; pour les agents sur d’autres ordinateurs, l’appartenance n’est enregistrée que dans cette discussion de groupe.`,
    created: (group, count) => `« ${group} » créé avec ${count} agent${count > 1 ? 's' : ''}`,
    deleteDesc: group =>
      `Ceci retire « ${group} » des groupes de ses agents et efface l’historique partagé de la discussion de groupe. Les agents et leurs discussions individuelles sont conservés.`,
    dropToRoom: 'Déposer pour joindre — tous les agents qui répondent le verront',
    everyoneMeta: 'Tous les agents de la discussion de groupe',
    holdReleaseHint: 'Mentionnez un agent en pause ou envoyez @all resume pour reprendre.',
    manageDesc:
      'Un agent peut rejoindre plusieurs discussions de groupe. Les adhésions sont synchronisées sur chaque ordinateur.',
    manageMembersDesc: (max, group) =>
      `Choisissez de 2 à ${max} agents pour « ${group} ». La discussion de groupe, son historique et les sessions de ses membres sont conservés.`,
    memberCount: count => `${count} agent${count > 1 ? 's' : ''}`,
    memberSizeError: max => `Une discussion de groupe nécessite de 2 à ${max} agents`,
    mentionBot: 'Agent de cette discussion de groupe',
    needsYourInput: 'Un agent de cette discussion de groupe attend votre réponse',
    noBots: 'Aucun agent dans cette discussion de groupe',
    noBotsMatch: query => `Aucun agent ne correspond à « ${query} »`,
    noMembersToSend: group =>
      `${group} n’a aucun membre à qui envoyer le message — ajoutez un agent ou rouvrez la discussion de groupe si les membres sont encore en cours de chargement.`,
    searchToAdd: 'Rechercher des agents à ajouter',
    searchToAddPlaceholder: 'Rechercher des agents à ajouter…',
    sendRouteRequired: 'L’envoi dans cette discussion de groupe nécessite sa connexion, son agent et son identifiant',
    slashCommandsUnsupported:
      'Les commandes slash ne sont pas disponibles dans les discussions de groupe. Ouvrez une discussion individuelle avec un agent pour les utiliser.'
  },
  roster: {
    allGateways: 'Toutes les machines',
    allHidden: 'Tous les agents sont masqués',
    botsAndGroups: 'Agents et discussions de groupe',
    botsOnly: 'Agents uniquement',
    currentGateway: 'Machine actuelle',
    emptyDesc: 'Créez votre premier agent.',
    emptyTitle: 'Aucun agent pour le moment',
    gatewayRemoved: 'Machine supprimée',
    loadingGatewayBots: 'Chargement des agents de la machine',
    newBotOrGroup: 'Nouvel agent ou discussion de groupe',
    noHiddenMatch: 'Aucun agent masqué ne correspond à ces filtres.',
    noMatchFilters: 'Aucun agent ni discussion de groupe ne correspond à ces filtres.',
    noMatchFiltersOn: gateway => `Aucun agent ni discussion de groupe ne correspond à ces filtres sur ${gateway}`,
    noMatchQuery: query => `Aucun agent ni discussion de groupe ne correspond à « ${query} »`,
    noMatchQueryOn: (query, gateway) =>
      `Aucun agent ni discussion de groupe ne correspond à « ${query} » sur ${gateway}`,
    rosterUnavailable: reason =>
      `Liste indisponible : ${reason}. Si votre version de Hermes ne prend pas en charge profiles.list, mettez Hermes à jour et redémarrez-le.`,
    search: 'Rechercher des agents et des discussions de groupe',
    searchPlaceholder: 'Rechercher des agents et des discussions de groupe…',
    showHidden: 'Afficher les agents masqués',
    title: 'Agents',
    waitingForGateway:
      'En attente de la connexion à la machine… (les machines distantes peuvent prendre quelques secondes ; nouvelle tentative automatique)'
  },
  screen: {
    autoOpenMenu: 'Ouvrir l’écran lorsque l’agent l’utilise',
    autoOpenOnToast: name => `L’écran de ${name} s’ouvre lorsque l’agent commence à utiliser son bureau`
  },
  sections: {
    deleted: (name, count) =>
      count === 0
        ? `Section « ${name} » supprimée`
        : `Section « ${name} » supprimée — ${count} agent${count === 1 ? '' : 's'} sans section`,
    emptyHint: 'Glissez des agents ici',
    headingTip: 'Déposez des agents ici · double-cliquez pour renommer'
  }
}

const de: BotsWording = {
  bot: {
    attentionBlocked: 'Agent blockiert — letzte Nachricht ansehen',
    attentionProviderAuth: 'Für diesen Agenten erneut anmelden',
    groupsLoadFailed: 'Agent-Gruppen konnten nicht geladen werden',
    hiddenToast: name => `${name} ausgeblendet — das Augensymbol über der Agenten-Liste zeigt ausgeblendete Agenten`,
    loadFailed: 'Agent konnte nicht geladen werden',
    metadataLoadFailed: 'Agent-Metadaten konnten nicht geladen werden',
    newChatWith: 'Neuer Chat mit diesem Agenten',
    newTitle: 'Neuer Agent',
    openBotChat: 'Agenten-Chat öffnen',
    openBotChatInNewTab: 'Agenten-Chat in neuem Tab öffnen'
  },
  canonical: {
    roomDisbanded: 'Gruppenchat gelöscht',
    disbandUnconfirmed:
      'Das Löschen des Gruppenchats konnte nicht bestätigt werden. Der Computer eines Agenten ist möglicherweise im Ruhezustand oder offline. Versuchen Sie es erneut, sobald er wieder erreichbar ist.',
    disbandPeerUnreachable:
      'Die Arbeit darin wurde gestoppt. Der Computer eines Mitglieds antwortet nicht. Stellen Sie die Verbindung zu diesem Computer wieder her und versuchen Sie erneut, den Gruppenchat zu löschen.',
    disbandStopPending:
      'Die Agenten in diesem Gruppenchat haben noch nicht alle bestätigt, dass sie gestoppt wurden. Versuchen Sie erneut, den Gruppenchat zu löschen, sobald alle dies bestätigt haben. Nutzen Sie bei einem wartenden Turn „Erneut versuchen“ oder „Verwerfen“, wenn diese Aktionen im Gruppenchat angeboten werden.',
    disbandMemberHomeUnknown:
      'Der Gruppenchat arbeitet möglicherweise noch, aber einer seiner Agenten ist auf dem Computer, auf dem der Gruppenchat läuft, nicht mehr konfiguriert. Fügen Sie den Agenten wieder zu hosted_rooms.profiles hinzu, damit sein Stopp bestätigt werden kann. Versuchen Sie dann erneut, den Gruppenchat zu löschen.',
    disbandInProgress:
      'Der Gruppenchat konnte noch nicht gelöscht werden. Warten Sie kurz, prüfen Sie den Gruppenchat und versuchen Sie es bei Bedarf erneut.',
    disbandRevokeUnsupported:
      'Die Arbeit darin wurde gestoppt. Ein Mitglied kann seinen Zugriff auf diesen Gruppenchat nicht aufheben. Aktualisieren Sie Hermes auf dem Computer dieses Mitglieds und versuchen Sie dann erneut, den Gruppenchat zu löschen.',
    disbandServiceRequired:
      'Hermes muss auf dem Computer laufen, der diesen Gruppenchat ausführt, um die Agenten zu stoppen und ihren Zugriff aufzuheben. Starten Sie Hermes dort oder verbinden Sie es erneut und versuchen Sie dann erneut, den Gruppenchat zu löschen.',
    peerStartWithoutKept:
      'Der neue Gruppenchat wurde erstellt und der ursprüngliche Gruppenchat bleibt erhalten. {reason} Löschen Sie den ursprünglichen Gruppenchat, wenn Sie bereit sind.',
    createDuplicateMember:
      'Ein auf diesem Rechner gehosteter Gruppenchat braucht unterschiedliche Agenten mit eindeutigen Handles; @all und @everyone sind reserviert.',
    createEnded:
      'Hermes hat diesen Gruppenchat abgelehnt. Er wurde möglicherweise an anderer Stelle geändert oder entfernt. Versuchen Sie es erneut, um einen neuen zu erstellen.',
    createGroupSize: 'Ein auf diesem Rechner gehosteter Gruppenchat braucht zwei bis sechs Agenten.',
    createOtherConnection:
      'Ein auf diesem Rechner gehosteter Gruppenchat kann nur Agenten dieser Verbindung aufnehmen.',
    createRefused: 'Hermes konnte diesen Gruppenchat nicht erstellen.',
    createUncertain:
      'Hermes hat nicht geantwortet, daher gibt es diesen Gruppenchat möglicherweise schon. Versuchen Sie es erneut, um ihn zu öffnen. Er wird nicht doppelt erstellt.',
    discardWarning:
      'Es können bereits Änderungen erfolgt sein. Verwerfen macht sie nicht rückgängig. Bei einem Agent auf einem anderen Computer wird gewartet, bis dieser Computer bestätigt, dass der Turn gestoppt wurde oder nie begonnen hat.',
    driverUnavailable:
      'Dieser Gruppenchat ist nicht verfügbar. Aktualisieren Sie Hermes auf dem Rechner, auf dem er läuft, oder verbinden Sie sich erneut mit diesem Rechner.',
    groupDriverStopped:
      'Gruppenchats lassen sich hier gerade nicht öffnen: Auf dem Rechner dieser Verbindung laufen keine Gruppenchats. Starten Sie Hermes auf diesem Rechner neu oder aktualisieren Sie es, und versuchen Sie es dann erneut. Nichts geht verloren: Frühere Nachrichten bleiben, wo sie sind.',
    groupsUnreachable:
      'Der Rechner dieser Verbindung war nicht erreichbar, um diesen Gruppenchat zu öffnen. Prüfen Sie, ob Hermes dort läuft und Sie verbunden sind, und versuchen Sie es dann erneut. Nichts geht verloren: Frühere Nachrichten bleiben, wo sie sind.',
    legacyRoom:
      'Desktop hat diesen Gruppenchat selbst ausgeführt, daher kann er auf diesem Rechner nicht weiterlaufen. Starten Sie eine neue Gruppe mit denselben Agenten: Sie arbeitet weiter, wenn Desktop geschlossen ist. Frühere Nachrichten werden nicht in sie kopiert.',
    legacyRoomBlocked:
      'Desktop hat diesen Gruppenchat selbst ausgeführt, daher kann er auf diesem Rechner nicht weiterlaufen, und diese Agenten können so keinen auf diesem Rechner gehosteten Gruppenchat bilden (den Grund finden Sie unten). Starten Sie einen neuen Gruppenchat und wählen Sie seine Agenten. Frühere Nachrichten werden nicht in ihn kopiert.',
    legacyRoomElsewhere:
      'Dieser Gruppenchat kann hier nicht weiterlaufen: Er enthält Agenten auf anderen Computern, und ein auf diesem Rechner gehosteter Gruppenchat nimmt nur Agenten einer einzigen Verbindung auf. Wechseln Sie zu der Verbindung, auf der diese Agenten laufen, und starten Sie dort eine Gruppe, oder starten Sie einen neuen Gruppenchat mit Agenten dieser Verbindung. Frühere Nachrichten werden nicht in eine neue Gruppe kopiert.',
    otherConnections: 'Agenten auf anderen Verbindungen: {connections}',
    peerJoinChanged:
      '{name} kann diesem Gruppenchat nicht beitreten: Die Agent-Einstellungen auf seinem Computer haben sich seit dem Erstellen des Gruppenchats geändert. Starten Sie einen neuen Gruppenchat, um ihn aufzunehmen.',
    peerStartWithoutConfirm:
      'Ein neuer Gruppenchat wird mit den anderen Agenten erstellt. Der ursprüngliche endet erst, wenn alle beigetreten sind und Stopp und Zugriffsentzug aller ursprünglichen Mitglieder bestätigt wurden. Schlägt ein Schritt fehl, bleiben beide Gruppenchats erhalten. Frühere Nachrichten werden nicht kopiert. Nach der Erstellung legt diese Aktion beim nächsten Mal einen weiteren Gruppenchat an.',
    peerStartWithoutRetry: 'Verwenden Sie für diese Agenten im neuen Gruppenchat „Erneut versuchen“.',
    peerTargetSetup:
      '{connection} kann noch keinen Agenten für einen Gruppenchat auf einem anderen Computer bereitstellen. {reason}',
    readTimedOut:
      'Hermes hat nicht rechtzeitig geantwortet. Möglicherweise wartet es auf den Computer eines Agenten. Wählen Sie „Aktualisieren“, um es erneut zu versuchen.',
    reasonAgentBlocked: 'Der Agent ist blockiert',
    reasonGatewayRestarted: 'Hermes auf dem Rechner des Agenten wurde neu gestartet',
    reasonMemberUnavailable: 'Der Agent ist nicht verfügbar',
    reasonPrepareFailed: 'Die Agenten konnten nicht gestartet werden',
    reasonRuntimeOffline: 'Der Agent ist offline',
    reasonSlotWait: 'Es laufen zu viele Agenten',
    reasonTargetBusy: 'Der Agent ist beschäftigt',
    reasonTargetScope: 'Der Agent konnte nicht auf seine Zugangsdaten zugreifen',
    sendRefused: 'Hermes hat diese Nachricht abgelehnt. Bearbeiten Sie sie und senden Sie sie erneut.',
    turnNoAnswer: 'der Agent hat nicht rechtzeitig geantwortet'
  },
  crossGateway: {
    gatewayPeer: (owner, local = false) =>
      `Läuft auf ${local ? 'diesem Gerät' : owner}, auch wenn dieser Desktop geschlossen ist. Auf anderen Computern empfangen Agenten nur Text.`,
    ownerCannotSeatPeers: place =>
      `Hermes auf ${place} kann noch keine Agenten anderer Computer aufnehmen. Aktualisieren Sie Hermes dort, starten Sie sein Gateway (hermes gateway run) und versuchen Sie es erneut.`,
    peerGatewayChanged: place =>
      `Auf ${place} läuft jetzt eine andere Hermes-Installation als die, von der dieser Agent stammt. Verbinden Sie ihn neu und versuchen Sie es erneut.`,
    peerRouteMissing:
      'Der Computer eines ausgewählten Agenten ist nicht verbunden. Verbinden Sie ihn neu und versuchen Sie es erneut.',
    pickBots: max => `Wählen Sie 2–${max} Agenten.`,
    selectionElsewhere: connection =>
      `Diese Agenten liegen alle auf ${connection}. Füge einen Agenten dieser Verbindung hinzu oder wechsle zu ${connection}, um eine Gruppe mit dessen Agenten zu starten.`
  },
  group: {
    disbandTitle: 'Gruppenchat löschen?',
    disbandHint: group => `Gruppenchat „${group}“ löschen`,
    disbandLabel: group => `Gruppenchat „${group}“ löschen`,
    disbandAction: 'Gruppenchat löschen',
    disbanding: 'Wird gelöscht…',
    disbandDone: 'Gruppenchat gelöscht',
    disbanded: group => `Gruppenchat „${group}“ gelöscht`,
    disbandDescPrefix: 'Dies löscht „',
    disbandDescSuffix:
      () => '“ und den gemeinsamen Chatverlauf. Ihre Agenten und deren einzelne Chats bleiben erhalten.',
    activityBot: 'Ein Agent',
    activitySlotWait: 'konnte nicht starten — zu viele Agenten laufen',
    allHeldStatus: count => (count === 1 ? 'Der Agent ist pausiert' : `Alle ${count} Agenten sind pausiert`),
    attachHint: 'Dateien anhängen — jeder antwortende Agent sieht sie',
    composerPlaceholder: 'Schreibe etwas — jeder Agent in diesem Gruppenchat sieht deine Nachricht.',
    createBotFirst: 'Noch keine Agenten — erstellen Sie zuerst einen.',
    noSeatableBots: 'Noch keiner Ihrer Agenten kann hier einem Gruppenchat beitreten:',
    cannotJoinHere: 'Diese Agenten können hier keinem Gruppenchat beitreten:',
    nonePicked: 'Noch keine Agenten ausgewählt',
    unseatableHere:
      'Hermes auf dieser Maschine nimmt ihn nicht in Gruppenchats auf – er wird hier nicht bereitgestellt oder wird gerade stillgelegt',
    createDesc: max =>
      `Wählen Sie 2–${max} Agenten. Lokale Mitgliedschaften werden über den jeweiligen Agenten synchronisiert; für Agenten auf anderen Computern wird die Mitgliedschaft nur in diesem Gruppenchat gespeichert.`,
    created: (group, count) => `„${group}“ mit ${count} Agenten erstellt`,
    deleteDesc: group =>
      `Dies entfernt „${group}“ aus den Gruppen seiner Agenten und löscht den gemeinsamen Verlauf des Gruppenchats. Die Agenten und ihre einzelnen Chats bleiben erhalten.`,
    dropToRoom: 'Zum Anhängen ablegen — jeder antwortende Agent sieht es',
    everyoneMeta: 'Jeder Agent im Gruppenchat',
    holdReleaseHint: 'Erwähne einen pausierten Agenten oder sende @all resume, um fortzufahren.',
    manageDesc:
      'Ein Agent kann mehreren Gruppenchats beitreten. Mitgliedschaften werden auf allen Computern synchronisiert.',
    manageMembersDesc: (max, group) =>
      `Wählen Sie 2–${max} Agenten für „${group}“. Der Gruppenchat, sein Verlauf und die Sitzungen seiner Mitglieder bleiben erhalten.`,
    memberCount: count => `${count} Agent${count === 1 ? '' : 'en'}`,
    memberSizeError: max => `Ein Gruppenchat braucht 2 bis ${max} Agenten`,
    mentionBot: 'Agent in diesem Gruppenchat',
    needsYourInput: 'Ein Agent in diesem Gruppenchat benötigt deine Eingabe',
    noBots: 'Keine Agenten in diesem Gruppenchat',
    noBotsMatch: query => `Keine Agenten für „${query}“ gefunden`,
    noMembersToSend: group =>
      `${group} hat keine Empfänger — füge einen Agenten hinzu oder öffne den Gruppenchat erneut, falls die Mitglieder noch laden.`,
    searchToAdd: 'Agenten zum Hinzufügen suchen',
    searchToAddPlaceholder: 'Agenten zum Hinzufügen suchen…',
    sendRouteRequired: 'Zum Senden an diesen Gruppenchat werden Verbindung, Agent und Gruppenchat-ID benötigt',
    slashCommandsUnsupported:
      'Slash-Befehle sind in Gruppenchats nicht verfügbar. Öffne dafür einen einzelnen Agenten-Chat.'
  },
  roster: {
    allGateways: 'Alle Rechner',
    allHidden: 'Alle Agenten sind ausgeblendet',
    botsAndGroups: 'Agenten und Gruppenchats',
    botsOnly: 'Nur Agenten',
    currentGateway: 'Aktueller Rechner',
    emptyDesc: 'Erstelle deinen ersten Agenten.',
    emptyTitle: 'Noch keine Agenten',
    gatewayRemoved: 'Rechner entfernt',
    loadingGatewayBots: 'Rechner-Agenten werden geladen',
    newBotOrGroup: 'Neuer Agent oder Gruppenchat',
    noHiddenMatch: 'Keine ausgeblendeten Agenten entsprechen diesen Filtern.',
    noMatchFilters: 'Keine Agenten oder Gruppenchats entsprechen diesen Filtern.',
    noMatchFiltersOn: gateway => `Keine Agenten oder Gruppenchats entsprechen diesen Filtern auf ${gateway}`,
    noMatchQuery: query => `Keine Agenten oder Gruppenchats für „${query}“ gefunden`,
    noMatchQueryOn: (query, gateway) => `Keine Agenten oder Gruppenchats für „${query}“ auf ${gateway} gefunden`,
    rosterUnavailable: reason =>
      `Liste nicht verfügbar: ${reason}. Falls deine Hermes-Version profiles.list noch nicht unterstützt, aktualisiere Hermes und starte es neu.`,
    search: 'Agenten und Gruppenchats suchen',
    searchPlaceholder: 'Agenten und Gruppenchats suchen…',
    showHidden: 'Ausgeblendete Agenten anzeigen',
    title: 'Agenten',
    waitingForGateway:
      'Warte auf die Verbindung zum Rechner… (entfernte Rechner können einige Sekunden benötigen; automatischer neuer Versuch)'
  },
  screen: {
    autoOpenMenu: 'Bildschirm öffnen, wenn der Agent ihn verwendet',
    autoOpenOnToast: name => `Der Bildschirm von ${name} öffnet sich, sobald der Agent seinen Desktop verwendet`
  },
  sections: {
    deleted: (name, count) =>
      count === 0
        ? `„${name}“ gelöscht`
        : `„${name}“ gelöscht — ${count} Agent${count === 1 ? '' : 'en'} jetzt nicht zugeordnet`,
    emptyHint: 'Agenten hierher ziehen',
    headingTip: 'Agenten hier ablegen · zum Umbenennen doppelklicken'
  }
}

const es: BotsWording = {
  bot: {
    attentionBlocked: 'Agente bloqueado — consulta su último mensaje',
    attentionProviderAuth: 'Vuelve a iniciar sesión con este agente',
    groupsLoadFailed: 'No se pudieron cargar los grupos del agente',
    hiddenToast: name => `${name} oculto — usa el botón del ojo en la lista de agentes para verlo`,
    loadFailed: 'No se pudo cargar el agente',
    metadataLoadFailed: 'No se pudieron cargar los datos del agente',
    newChatWith: 'Nuevo chat con este agente',
    newTitle: 'Nuevo agente',
    openBotChat: 'Abrir chat con el agente',
    openBotChatInNewTab: 'Abrir chat con el agente en una pestaña nueva'
  },
  canonical: {
    roomDisbanded: 'Chat de grupo eliminado',
    disbandUnconfirmed:
      'No pudimos confirmar que el chat de grupo se haya eliminado. El equipo de un agente puede estar suspendido o sin conexión. Reinténtalo cuando vuelva a estar disponible.',
    disbandPeerUnreachable:
      'El trabajo se ha detenido. El equipo de un miembro no responde. Reconecta ese equipo y vuelve a intentar eliminar el chat de grupo.',
    disbandStopPending:
      'Los agentes de este chat de grupo aún no han confirmado todos que se hayan detenido. Vuelve a intentar eliminar el chat cuando todos lo confirmen. Para un turno pendiente, usa Reintentar o Descartar si esas acciones se ofrecen en el chat de grupo.',
    disbandMemberHomeUnknown:
      'El chat de grupo puede seguir trabajando, pero uno de sus agentes ya no está configurado en el equipo que ejecuta el chat de grupo. Vuelve a añadir ese agente a hosted_rooms.profiles para poder confirmar su parada y vuelve a intentar eliminar el chat de grupo.',
    disbandInProgress:
      'Aún no se pudo eliminar el chat de grupo. Espera un momento, comprueba el chat de grupo y vuelve a intentarlo si es necesario.',
    disbandRevokeUnsupported:
      'El trabajo se ha detenido. Un miembro no puede revocar su acceso a este chat de grupo. Actualiza Hermes en el equipo de ese miembro y vuelve a intentar eliminar el chat de grupo.',
    disbandServiceRequired:
      'Hermes debe estar en ejecución en el equipo que gestiona este chat de grupo para detener sus agentes y revocar sus accesos. Inicia o reconecta Hermes allí y vuelve a intentar eliminar el chat de grupo.',
    peerStartWithoutKept:
      'El nuevo chat de grupo se ha creado y el original se ha conservado. {reason} Elimina el chat original cuando estés listo.',
    createDuplicateMember:
      'Un chat de grupo alojado en esta máquina necesita agentes distintos con identificadores únicos; @all y @everyone están reservados.',
    createEnded:
      'Hermes rechazó este chat de grupo; puede que se haya cambiado o eliminado en otro lugar. Inténtalo de nuevo para crear uno nuevo.',
    createGroupSize: 'Un chat de grupo alojado en esta máquina necesita de dos a seis agentes.',
    createOtherConnection: 'Un chat de grupo alojado en esta máquina solo puede incluir agentes de esta conexión.',
    createRefused: 'Hermes no pudo crear este chat de grupo.',
    createUncertain:
      'Hermes no respondió, así que este chat de grupo puede que ya exista. Inténtalo de nuevo para abrirlo. No se creará dos veces.',
    discardWarning:
      'Es posible que ya se hayan producido cambios. Descartar no los deshace. Si el agente está en otro equipo, se espera a que ese equipo confirme que el turno se ha detenido o nunca llegó a empezar.',
    driverUnavailable:
      'Este chat de grupo no está disponible. Actualiza Hermes en la máquina que lo aloja o vuelve a conectarte a esa máquina.',
    groupDriverStopped:
      'Los chats de grupo no se pueden abrir aquí ahora mismo: los chats de grupo no se están ejecutando en la máquina de esta conexión. Reinicia o actualiza Hermes en esa máquina y vuelve a intentarlo. No se pierde nada: los mensajes anteriores siguen donde están.',
    groupsUnreachable:
      'No se pudo contactar con la máquina de esta conexión para abrir este chat de grupo. Comprueba que Hermes se esté ejecutando allí y que estés conectado, y vuelve a intentarlo. No se pierde nada: los mensajes anteriores siguen donde están.',
    legacyRoom:
      'Desktop ejecutaba este chat de grupo por sí mismo, así que no puede continuar en esta máquina. Inicia un grupo nuevo con los mismos agentes: seguirá funcionando cuando Desktop esté cerrado. Los mensajes anteriores no se copian en él.',
    legacyRoomBlocked:
      'Desktop ejecutaba este chat de grupo por sí mismo, así que no puede continuar en esta máquina, y estos agentes no pueden formar un chat de grupo alojado en esta máquina tal como están (el motivo está abajo). Inicia un chat de grupo nuevo y elige sus agentes. Los mensajes anteriores no se copian en él.',
    legacyRoomElsewhere:
      'Este chat de grupo no puede continuar aquí: tiene agentes en otros equipos, y un chat de grupo alojado en esta máquina solo incluye agentes de una conexión. Cambia a la conexión donde funcionan esos agentes e inicia un grupo allí, o inicia un chat de grupo nuevo con agentes de esta conexión. Los mensajes anteriores no se copian en un grupo nuevo.',
    otherConnections: 'Agentes en otras conexiones: {connections}',
    peerJoinChanged:
      '{name} no puede unirse a este chat de grupo: la configuración del agente en su equipo cambió desde que se creó el chat de grupo. Inicia un chat de grupo nuevo para incluirlo.',
    peerStartWithoutConfirm:
      'Se crea un nuevo chat de grupo con los demás agentes. El original solo termina cuando todos se unen y cada miembro original confirma la detención y la revocación de acceso. Si falla algún paso, se conservan ambos chats. Los mensajes anteriores no se copian. Usar esta acción de nuevo tras la creación genera otro chat de grupo.',
    peerStartWithoutRetry: 'Usa Reintentar para estos agentes en el nuevo chat de grupo.',
    peerTargetSetup: '{connection} todavía no puede aportar un agente a un chat de grupo de otro equipo. {reason}',
    readTimedOut:
      'Hermes no respondió a tiempo. Puede que esté esperando al equipo de un agente. Elige Actualizar para reintentarlo.',
    reasonAgentBlocked: 'El agente está bloqueado',
    reasonGatewayRestarted: 'Hermes se reinició en la máquina del agente',
    reasonMemberUnavailable: 'El agente no está disponible',
    reasonPrepareFailed: 'No se pudieron iniciar los agentes',
    reasonRuntimeOffline: 'El agente está desconectado',
    reasonSlotWait: 'Hay demasiados agentes en ejecución',
    reasonTargetBusy: 'El agente está ocupado',
    reasonTargetScope: 'El agente no pudo acceder a sus credenciales',
    sendRefused: 'Hermes rechazó este mensaje. Edítalo y envíalo de nuevo.',
    turnNoAnswer: 'el agente no respondió a tiempo'
  },
  crossGateway: {
    gatewayPeer: (owner, local = false) =>
      `Funciona en ${local ? 'este dispositivo' : owner}, incluso cuando este Desktop está cerrado. Los agentes de otros equipos solo reciben texto.`,
    ownerCannotSeatPeers: place =>
      `Hermes en ${place} todavía no puede incorporar agentes de otros equipos. Actualiza Hermes allí, ejecuta su pasarela (hermes gateway run) y vuelve a intentarlo.`,
    peerGatewayChanged: place =>
      `${place} ejecuta ahora otra instalación de Hermes distinta de la de este agente. Vuelve a conectarlo y vuelve a intentarlo.`,
    peerRouteMissing:
      'El equipo de un agente seleccionado no está conectado. Vuelve a conectarlo y vuelve a intentarlo.',
    pickBots: max => `Elige de 2 a ${max} agentes.`,
    selectionElsewhere: connection =>
      `Todos estos agentes están en ${connection}. Añade un agente de esta conexión o cambia a ${connection} para crear un grupo con sus agentes.`
  },
  group: {
    disbandTitle: '¿Eliminar el chat de grupo?',
    disbandHint: group => `Eliminar el chat de grupo «${group}»`,
    disbandLabel: group => `Eliminar el chat de grupo «${group}»`,
    disbandAction: 'Eliminar chat de grupo',
    disbanding: 'Eliminando…',
    disbandDone: 'Chat de grupo eliminado',
    disbanded: group => `Chat de grupo «${group}» eliminado`,
    disbandDescPrefix: 'Esto elimina «',
    disbandDescSuffix: () => '» y su historial de chat compartido. Tus agentes y sus chats individuales se conservan.',
    activityBot: 'Un agente',
    activitySlotWait: 'no pudo iniciar — hay demasiados agentes en ejecución',
    allHeldStatus: count => (count === 1 ? 'El agente está en pausa' : `Los ${count} agentes están en pausa`),
    attachHint: 'Adjuntar archivos — todos los agentes que respondan los verán',
    composerPlaceholder: 'Escribe algo — todos los agentes de este chat de grupo verán tu mensaje.',
    createBotFirst: 'Aún no hay agentes; crea uno primero.',
    noSeatableBots: 'Ninguno de tus agentes puede unirse todavía a un chat de grupo aquí:',
    cannotJoinHere: 'Estos agentes no pueden unirse a un chat de grupo aquí:',
    nonePicked: 'Aún no has elegido agentes',
    unseatableHere: 'Hermes en esta máquina no lo admite en chats de grupo: no se sirve aquí o se está retirando',
    createDesc: max =>
      `Elige de 2 a ${max} agentes. Las pertenencias locales se sincronizan a través de cada agente; para los agentes de otros equipos, la pertenencia solo se guarda en este chat de grupo.`,
    created: (group, count) => `«${group}» creado con ${count} agente${count === 1 ? '' : 's'}`,
    deleteDesc: group =>
      `Esto quita «${group}» de los grupos de sus agentes y borra el historial compartido del chat de grupo. Los agentes y sus chats individuales se conservan.`,
    dropToRoom: 'Suelta para adjuntar — todos los agentes que respondan lo verán',
    everyoneMeta: 'Todos los agentes del chat de grupo',
    holdReleaseHint: 'Menciona a un agente en pausa o envía @all resume para continuar.',
    manageDesc: 'Un agente puede unirse a varios chats de grupo. Las membresías se sincronizan en todos los equipos.',
    manageMembersDesc: (max, group) =>
      `Elige de 2 a ${max} agentes para «${group}». El chat de grupo, su historial y las sesiones de sus miembros se conservan.`,
    memberCount: count => `${count} agente${count === 1 ? '' : 's'}`,
    memberSizeError: max => `Un chat de grupo necesita entre 2 y ${max} agentes`,
    mentionBot: 'Agente de este chat de grupo',
    needsYourInput: 'Un agente de este chat de grupo necesita tu respuesta',
    noBots: 'No hay agentes en este chat de grupo',
    noBotsMatch: query => `Ningún agente coincide con «${query}»`,
    noMembersToSend: group =>
      `${group} no tiene destinatarios — añade un agente o vuelve a abrir el chat de grupo si aún se están cargando los miembros.`,
    searchToAdd: 'Buscar agentes para añadir',
    searchToAddPlaceholder: 'Buscar agentes para añadir…',
    sendRouteRequired: 'Para enviar a este chat de grupo se necesitan su conexión, agente e identificador',
    slashCommandsUnsupported:
      'Los comandos con barra no están disponibles en los chats de grupo. Abre un chat individual con un agente para usarlos.'
  },
  roster: {
    allGateways: 'Todas las máquinas',
    allHidden: 'Todos los agentes están ocultos',
    botsAndGroups: 'Agentes y chats de grupo',
    botsOnly: 'Solo agentes',
    currentGateway: 'Máquina actual',
    emptyDesc: 'Crea tu primer agente.',
    emptyTitle: 'Aún no hay agentes',
    gatewayRemoved: 'Máquina eliminada',
    loadingGatewayBots: 'Cargando agentes de la máquina',
    newBotOrGroup: 'Nuevo agente o chat de grupo',
    noHiddenMatch: 'Ningún agente oculto coincide con estos filtros.',
    noMatchFilters: 'Ningún agente ni chat de grupo coincide con estos filtros.',
    noMatchFiltersOn: gateway => `Ningún agente ni chat de grupo coincide con estos filtros en ${gateway}`,
    noMatchQuery: query => `Ningún agente ni chat de grupo coincide con «${query}»`,
    noMatchQueryOn: (query, gateway) => `Ningún agente ni chat de grupo coincide con «${query}» en ${gateway}`,
    rosterUnavailable: reason =>
      `Lista no disponible: ${reason}. Si tu versión de Hermes no admite profiles.list, actualiza y reinicia Hermes.`,
    search: 'Buscar agentes y chats de grupo',
    searchPlaceholder: 'Buscar agentes y chats de grupo…',
    showHidden: 'Mostrar agentes ocultos',
    title: 'Agentes',
    waitingForGateway:
      'Esperando la conexión con la máquina… (las máquinas remotas pueden tardar unos segundos; se reintenta automáticamente)'
  },
  screen: {
    autoOpenMenu: 'Abrir la pantalla cuando el agente la use',
    autoOpenOnToast: name => `La pantalla de ${name} se abre cuando el agente empieza a usar su escritorio`
  },
  sections: {
    deleted: (name, count) =>
      count === 0
        ? `Sección «${name}» eliminada`
        : `Sección «${name}» eliminada — ${count} agente${count === 1 ? '' : 's'} sin sección`,
    emptyHint: 'Arrastra agentes aquí',
    headingTip: 'Suelta agentes aquí · doble clic para renombrar'
  }
}

export const BOTS_REDESIGN_WORDING: PluginLocaleBundles = {
  en,
  ja,
  zh,
  'zh-hant': zhHant,
  ar,
  ru,
  fr,
  de,
  es
}
