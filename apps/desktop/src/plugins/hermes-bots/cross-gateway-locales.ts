/** Creating group chats whose bots may run on other computers: every new one is run by a gateway. Every Bot Mode locale. */
export interface CrossGatewayGroupMessages {
  gatewayPeer: (owner: string, local?: boolean) => string
  pickBots: (max: number) => string
  gatewayMembership: string
  checkingPeers: string
  peerCheckFailed: (connection: string, local?: boolean) => string
  /** The owner's Hermes cannot run group chats at all. */
  ownerUpdateRequired: (place: string) => string
  /** The owner's gateway cannot seat bots from other computers. */
  ownerCannotSeatPeers: (place: string) => string
  /** A selected bot's own computer is not connected to this Desktop. */
  peerRouteMissing: string
  /** A bot's connection now reaches another Hermes installation than the bot came from. */
  peerGatewayChanged: (place: string) => string
  /** A bot's machine is offline: Manage groups cannot change its rooms. */
  groupsOffline: (connection: string, bot: string) => string
  /** A room member's machine is offline: Manage members cannot remove it. */
  memberOffline: (connection: string, bot: string) => string
  /** Save stopped because a member's machine did not take the change. */
  memberSaveFailed: (connection: string, bot: string) => string
  /** Save stopped, and putting back a change already made on a member's machine did not land. */
  memberRollbackFailed: (connection: string, bot: string) => string
  selectionElsewhere: (connection: string) => string
}

export const CROSS_GATEWAY_GROUP_LOCALES = {
  en: {
    gatewayPeer: (owner, local = false) => `Runs on ${local ? 'this device' : owner}, including when this Desktop is closed. Only text is sent to bots on other computers.`,
    pickBots: max => `Pick 2–${max} bots.`,
    gatewayMembership: 'Membership is saved with this group chat on its computer.',
    checkingPeers: 'Checking that every computer in this group chat is ready…',
    peerCheckFailed: (connection, local = false) => `Could not check ${local ? 'this device' : connection}. Make sure Hermes is running there, then retry.`,
    ownerUpdateRequired: place => `Hermes on ${place} is too old to run group chats. Update Hermes there, then retry.`,
    ownerCannotSeatPeers: place => `Hermes on ${place} can’t seat bots from other computers yet. Update Hermes there and run its gateway (hermes gateway run), then retry.`,
    peerRouteMissing: 'A selected bot’s computer isn’t connected. Reconnect it, then retry.',
    peerGatewayChanged: place => `${place} now runs a different Hermes installation than this bot came from. Reconnect it, then retry.`,
    groupsOffline: (connection, bot) => `${connection} is offline — reconnect to change ${bot}’s groups.`,
    memberOffline: (connection, bot) => `${connection} is offline — reconnect to remove ${bot}.`,
    memberSaveFailed: (connection, bot) => `Members not saved: ${connection} did not take the change for ${bot}. Nothing was changed; try again once it is reachable.`,
    memberRollbackFailed: (connection, bot) =>
      `Members not saved, and the change already made for ${bot} on ${connection} could not be undone: ${connection} may still have it. The group chat shows what ${connection} last reported; reconnect it and check the members.`,
    selectionElsewhere: connection => `These bots all live on ${connection}. Add a bot from this connection, or switch to ${connection} to start a group of its bots.`
  },
  ja: {
    gatewayPeer: (owner, local = false) => `このデスクトップをじていても ${local ? 'このデバイス' : owner} でしますほかのコンピューターのボットはテキストのみをけります`,
    pickBots: max => `2${max} のボットをしてください`,
    gatewayMembership: 'メンバーはこのグループチャットをするコンピューターにされます',
    checkingPeers: 'このグループチャットのすべてのコンピューターのができているかしています…',
    peerCheckFailed: (connection, local = false) => `${local ? 'このデバイス' : connection} をできませんでしたそこで Hermes がしていることをしてからしてください`,
    ownerUpdateRequired: place => `${place} の Hermes がいためグループチャットをできませんそこで Hermes をしてからしてください`,
    ownerCannotSeatPeers: place => `${place} の Hermes はまだほかのコンピューターのボットをさせられませんそこで Hermes をしゲートウェイhermes gateway runをしてからしてください`,
    peerRouteMissing: 'したボットのコンピューターがされていませんしてからしてください',
    peerGatewayChanged: place => `${place} はこのボットとはの Hermes インストールでしていますしてからしてください`,
    groupsOffline: (connection, bot) => `${connection} はオフラインです${bot} のグループをするにはしてください`,
    memberOffline: (connection, bot) => `${connection} はオフラインです${bot} をすにはしてください`,
    memberSaveFailed: (connection, bot) => `メンバーをできませんでした: ${connection} が ${bot} のをけけませんでしたもされていませんできるようになってからしてください`,
    memberRollbackFailed: (connection, bot) =>
      `メンバーをできませんでした${connection} の ${bot} にすでにえたをにせませんでした${connection} にはがっているがありますグループチャットには ${connection} がにしたをしていますしてメンバーをしてください`,
    selectionElsewhere: connection => `これらのボットはすべて ${connection} にありますこののボットをするか${connection} にりえてそのボットだけのグループをしてください`
  },
  zh: {
    gatewayPeer: (owner, local = false) => ` ${local ? '' : owner} `,
    pickBots: max => ` 2–${max} `,
    gatewayMembership: '',
    checkingPeers: '…',
    peerCheckFailed: (connection, local = false) => ` ${local ? '' : connection} Hermes `,
    ownerUpdateRequired: place => `${place}  Hermes  Hermes`,
    ownerCannotSeatPeers: place => `${place}  Hermes  Hermes hermes gateway run`,
    peerRouteMissing: '',
    peerGatewayChanged: place => `${place}  Hermes `,
    groupsOffline: (connection, bot) => `${connection} —— ${bot} `,
    memberOffline: (connection, bot) => `${connection} —— ${bot}`,
    memberSaveFailed: (connection, bot) => `${connection}  ${bot} `,
    memberRollbackFailed: (connection, bot) =>
      ` ${connection}  ${bot} ${connection}  ${connection} `,
    selectionElsewhere: connection => ` ${connection}  ${connection} `
  },
  'zh-hant': {
    gatewayPeer: (owner, local = false) => ` ${local ? '' : owner} `,
    pickBots: max => ` 2–${max} `,
    gatewayMembership: '',
    checkingPeers: '…',
    peerCheckFailed: (connection, local = false) => ` ${local ? '' : connection} Hermes `,
    ownerUpdateRequired: place => `${place}  Hermes  Hermes`,
    ownerCannotSeatPeers: place => `${place}  Hermes  Hermes hermes gateway run`,
    peerRouteMissing: '',
    peerGatewayChanged: place => `${place}  Hermes `,
    groupsOffline: (connection, bot) => `${connection} —— ${bot} `,
    memberOffline: (connection, bot) => `${connection} —— ${bot}`,
    memberSaveFailed: (connection, bot) => `${connection}  ${bot} `,
    memberRollbackFailed: (connection, bot) =>
      ` ${connection}  ${bot} ${connection}  ${connection} `,
    selectionElsewhere: connection => ` ${connection}  ${connection} `
  },
  ar: {
    gatewayPeer: (owner, local = false) => `تعمل على ${local ? 'هذا الجهاز' : owner} حتى عند إغلاق سطح المكتب هذا. تقبل الروبوتات على الأجهزة الأخرى النص فقط.`,
    pickBots: max => `اختر من 2 إلى ${max} بوتات.`,
    gatewayMembership: 'تُحفظ العضوية مع محادثة المجموعة هذه على الجهاز الذي يشغّلها.',
    checkingPeers: 'جارٍ التحقق من جاهزية كل جهاز في محادثة المجموعة هذه…',
    peerCheckFailed: (connection, local = false) => `تعذّر التحقق من ${local ? 'هذا الجهاز' : connection}. تأكد من أن Hermes يعمل هناك، ثم أعد المحاولة.`,
    ownerUpdateRequired: place => `إصدار Hermes على ${place} قديم جدًا لتشغيل محادثات المجموعة. حدّث Hermes هناك، ثم أعد المحاولة.`,
    ownerCannotSeatPeers: place => `لا يستطيع Hermes على ${place} بعدُ ضمّ روبوتات من أجهزة أخرى. حدّث Hermes هناك وشغّل بوابته (hermes gateway run)، ثم أعد المحاولة.`,
    peerRouteMissing: 'جهاز أحد الروبوتات المحددة غير متصل. أعد الاتصال به، ثم أعد المحاولة.',
    peerGatewayChanged: place => `يعمل ${place} الآن بتثبيت Hermes مختلف عن الذي جاء منه هذا الروبوت. أعد الاتصال به، ثم أعد المحاولة.`,
    groupsOffline: (connection, bot) => `${connection} غير متصل — أعد الاتصال لتغيير مجموعات ${bot}.`,
    memberOffline: (connection, bot) => `${connection} غير متصل — أعد الاتصال لإزالة ${bot}.`,
    memberSaveFailed: (connection, bot) => `لم تُحفظ قائمة الأعضاء: لم يقبل ${connection} التغيير الخاص بـ ${bot}. لم يتغيّر شيء؛ أعد المحاولة عندما يصبح متاحًا.`,
    memberRollbackFailed: (connection, bot) =>
      `لم تُحفظ قائمة الأعضاء، وتعذّر التراجع عن التغيير الذي أُجري بالفعل لـ ${bot} على ${connection}: قد يظل التغيير موجودًا على ${connection}. تعرض محادثة المجموعة آخر ما أبلغ عنه ${connection}؛ أعد الاتصال به وتحقق من الأعضاء.`,
    selectionElsewhere: connection => `كل هذه الروبوتات موجودة على ${connection}. أضف روبوتًا من هذا الاتصال، أو انتقل إلى ${connection} لبدء مجموعة من روبوتاته.`
  },
  ru: {
    gatewayPeer: (owner, local = false) => `Работает на ${local ? 'этом устройстве' : owner}, даже когда этот Desktop закрыт. На других компьютерах боты принимают только текст.`,
    pickBots: max => `Выберите от 2 до ${max} ботов.`,
    gatewayMembership: 'Участники сохраняются вместе с групповым чатом на компьютере, где он работает.',
    checkingPeers: 'Проверяем, готов ли каждый компьютер этого группового чата…',
    peerCheckFailed: (connection, local = false) => `Не удалось проверить ${local ? 'это устройство' : connection}. Убедитесь, что там запущен Hermes, и повторите.`,
    ownerUpdateRequired: place => `Hermes на ${place} слишком старый для групповых чатов. Обновите там Hermes и повторите.`,
    ownerCannotSeatPeers: place => `Hermes на ${place} пока не может принимать ботов с других компьютеров. Обновите там Hermes, запустите его шлюз (hermes gateway run) и повторите.`,
    peerRouteMissing: 'Компьютер одного из выбранных ботов не подключён. Переподключите его и повторите.',
    peerGatewayChanged: place => `На ${place} теперь работает другая установка Hermes, не та, из которой этот бот. Переподключите его и повторите.`,
    groupsOffline: (connection, bot) => `${connection} не в сети — переподключитесь, чтобы изменить группы ${bot}.`,
    memberOffline: (connection, bot) => `${connection} не в сети — переподключитесь, чтобы убрать ${bot}.`,
    memberSaveFailed: (connection, bot) => `Участники не сохранены: ${connection} не принял изменение для ${bot}. Ничего не изменено; повторите, когда он станет доступен.`,
    memberRollbackFailed: (connection, bot) =>
      `Участники не сохранены, и уже внесённое изменение для ${bot} на ${connection} не удалось отменить: на ${connection} оно может остаться. Групповой чат показывает последнее, что сообщил ${connection}; переподключитесь и проверьте участников.`,
    selectionElsewhere: connection => `Все эти боты находятся на ${connection}. Добавьте бота из этого подключения или переключитесь на ${connection}, чтобы создать группу из его ботов.`
  },
  fr: {
    gatewayPeer: (owner, local = false) => `Fonctionne sur ${local ? 'cet appareil' : owner}, même lorsque ce Desktop est fermé. Les bots des autres ordinateurs acceptent uniquement du texte.`,
    pickBots: max => `Choisissez de 2 à ${max} bots.`,
    gatewayMembership: 'Les membres sont enregistrés avec cette discussion de groupe sur son ordinateur.',
    checkingPeers: 'Vérification que chaque ordinateur de cette discussion de groupe est prêt…',
    peerCheckFailed: (connection, local = false) => `Impossible de vérifier ${local ? 'cet appareil' : connection}. Vérifiez que Hermes y fonctionne, puis réessayez.`,
    ownerUpdateRequired: place => `Hermes sur ${place} est trop ancien pour les discussions de groupe. Mettez-y Hermes à jour, puis réessayez.`,
    ownerCannotSeatPeers: place => `Hermes sur ${place} ne peut pas encore accueillir de bots d’autres ordinateurs. Mettez-y Hermes à jour et lancez sa passerelle (hermes gateway run), puis réessayez.`,
    peerRouteMissing: 'L’ordinateur d’un bot sélectionné n’est pas connecté. Reconnectez-le, puis réessayez.',
    peerGatewayChanged: place => `${place} exécute maintenant une autre installation de Hermes que celle de ce bot. Reconnectez-le, puis réessayez.`,
    groupsOffline: (connection, bot) => `${connection} est hors ligne — reconnectez-le pour modifier les groupes de ${bot}.`,
    memberOffline: (connection, bot) => `${connection} est hors ligne — reconnectez-le pour retirer ${bot}.`,
    memberSaveFailed: (connection, bot) => `Membres non enregistrés : ${connection} n’a pas pris la modification pour ${bot}. Rien n’a changé ; réessayez quand il sera joignable.`,
    memberRollbackFailed: (connection, bot) =>
      `Membres non enregistrés, et la modification déjà faite pour ${bot} sur ${connection} n’a pas pu être annulée : ${connection} l’a peut-être encore. La discussion de groupe affiche le dernier état signalé par ${connection} ; reconnectez-le et vérifiez les membres.`,
    selectionElsewhere: connection => `Ces bots se trouvent tous sur ${connection}. Ajoutez un bot de cette connexion, ou passez sur ${connection} pour créer un groupe avec ses bots.`
  },
  de: {
    gatewayPeer: (owner, local = false) => `Läuft auf ${local ? 'diesem Gerät' : owner}, auch wenn dieser Desktop geschlossen ist. Auf anderen Computern empfangen Bots nur Text.`,
    pickBots: max => `Wählen Sie 2–${max} Bots.`,
    gatewayMembership: 'Die Mitglieder werden mit diesem Gruppenchat auf seinem Computer gespeichert.',
    checkingPeers: 'Es wird geprüft, ob jeder Computer dieses Gruppenchats bereit ist…',
    peerCheckFailed: (connection, local = false) => `${local ? 'Dieses Gerät' : connection} konnte nicht geprüft werden. Prüfen Sie, ob Hermes dort läuft, und versuchen Sie es erneut.`,
    ownerUpdateRequired: place => `Hermes auf ${place} ist zu alt für Gruppenchats. Aktualisieren Sie Hermes dort und versuchen Sie es erneut.`,
    ownerCannotSeatPeers: place => `Hermes auf ${place} kann noch keine Bots anderer Computer aufnehmen. Aktualisieren Sie Hermes dort, starten Sie sein Gateway (hermes gateway run) und versuchen Sie es erneut.`,
    peerRouteMissing: 'Der Computer eines ausgewählten Bots ist nicht verbunden. Verbinden Sie ihn neu und versuchen Sie es erneut.',
    peerGatewayChanged: place => `Auf ${place} läuft jetzt eine andere Hermes-Installation als die, von der dieser Bot stammt. Verbinden Sie ihn neu und versuchen Sie es erneut.`,
    groupsOffline: (connection, bot) => `${connection} ist offline – verbinde es neu, um die Gruppen von ${bot} zu ändern.`,
    memberOffline: (connection, bot) => `${connection} ist offline – verbinde es neu, um ${bot} zu entfernen.`,
    memberSaveFailed: (connection, bot) => `Mitglieder nicht gespeichert: ${connection} hat die Änderung für ${bot} nicht übernommen. Nichts wurde geändert; versuche es erneut, sobald es erreichbar ist.`,
    memberRollbackFailed: (connection, bot) =>
      `Mitglieder nicht gespeichert, und die bereits vorgenommene Änderung für ${bot} auf ${connection} ließ sich nicht rückgängig machen: ${connection} hat sie möglicherweise noch. Der Gruppenchat zeigt den zuletzt von ${connection} gemeldeten Stand; verbinde es neu und prüfe die Mitglieder.`,
    selectionElsewhere: connection => `Diese Bots liegen alle auf ${connection}. Füge einen Bot dieser Verbindung hinzu oder wechsle zu ${connection}, um eine Gruppe mit dessen Bots zu starten.`
  },
  es: {
    gatewayPeer: (owner, local = false) => `Funciona en ${local ? 'este dispositivo' : owner}, incluso cuando este Desktop está cerrado. Los bots de otros equipos solo reciben texto.`,
    pickBots: max => `Elige de 2 a ${max} bots.`,
    gatewayMembership: 'Los miembros se guardan con este chat de grupo en el equipo que lo ejecuta.',
    checkingPeers: 'Comprobando que cada equipo de este chat de grupo está listo…',
    peerCheckFailed: (connection, local = false) => `No se pudo comprobar ${local ? 'este dispositivo' : connection}. Comprueba que Hermes se esté ejecutando allí y vuelve a intentarlo.`,
    ownerUpdateRequired: place => `Hermes en ${place} es demasiado antiguo para los chats de grupo. Actualiza Hermes allí y vuelve a intentarlo.`,
    ownerCannotSeatPeers: place => `Hermes en ${place} todavía no puede incorporar bots de otros equipos. Actualiza Hermes allí, ejecuta su pasarela (hermes gateway run) y vuelve a intentarlo.`,
    peerRouteMissing: 'El equipo de un bot seleccionado no está conectado. Vuelve a conectarlo y vuelve a intentarlo.',
    peerGatewayChanged: place => `${place} ejecuta ahora otra instalación de Hermes distinta de la de este bot. Vuelve a conectarlo y vuelve a intentarlo.`,
    groupsOffline: (connection, bot) => `${connection} está sin conexión: vuelve a conectarlo para cambiar los grupos de ${bot}.`,
    memberOffline: (connection, bot) => `${connection} está sin conexión: vuelve a conectarlo para quitar a ${bot}.`,
    memberSaveFailed: (connection, bot) => `Miembros no guardados: ${connection} no aceptó el cambio de ${bot}. No se cambió nada; inténtalo de nuevo cuando esté disponible.`,
    memberRollbackFailed: (connection, bot) =>
      `Miembros no guardados, y el cambio ya hecho para ${bot} en ${connection} no se pudo deshacer: puede que ${connection} todavía lo tenga. El chat de grupo muestra lo último que informó ${connection}; vuelve a conectarlo y revisa los miembros.`,
    selectionElsewhere: connection => `Todos estos bots están en ${connection}. Añade un bot de esta conexión o cambia a ${connection} para crear un grupo con sus bots.`
  }
} satisfies Record<string, CrossGatewayGroupMessages>
