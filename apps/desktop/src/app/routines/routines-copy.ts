import { useI18n } from '@/i18n'
import { redesignCopy } from '@/i18n/redesign-copy'
import type { BundledLocale } from '@/i18n/types'

/** The redesigned Routines page's own words (Figma "Routines final rev" 1081:29252). The redesign
 *  renders every one of them, so they hold the redesign terms directly; shared nouns (the page title,
 *  New routine, Pause routine, the missed-run choices) come from the catalog's redesign overlay. */
/** One run, said by its day: today's, yesterday's, a dated one, or (no date known) the last. */
export interface RunDayWords {
  today: (date: string) => string
  yesterday: (date: string) => string
  date: (date: string) => string
  last: string
}

export interface RoutinesCopy {
  groups: { attention: string; scheduled: string; paused: string; finished: string }
  search: string
  status: {
    failed: string
    delivery: string
    overdue: string
    running: string
    on: string
    paused: string
    finished: string
  }
  notRunYet: string
  runningNow: string
  noMatchesDescription: string
  emptyDescription: string
  banner: {
    failed: RunDayWords
    notDelivered: RunDayWords
    failedStreak: (runs: number) => string
    overdue: string
    overdueHint: string
    retryAt: (when: string) => string
    /** A run refused because the routine's agent has no gateway running here. */
    agentNotRunning: (agent: string) => string
    /** Discloses the backend's full error text under the plain sentence. */
    details: string
  }
  actions: {
    runNow: string
    retry: string
    change: string
    view: string
    delete: string
    /** Run now's label while the routine is paused. */
    runRoutine: string
    runNowHint: string
    viewError: string
    undo: string
  }
  sendResultsTo: string
  keptInRuns: string
  scriptRoutine: string
  model: string
  modelDefault: string
  runLimit: string
  runLimitHint: string
  stopAfter: string
  runsUnit: string
  rememberLastRun: string
  rememberHint: string
  routineId: string
  runs: string
  noRuns: string
  startingRun: string
  runChips: { running: string; failed: string; delivery: string; stopped: string; succeeded: string; missed: string }
  deleteRoutine: string
  agent: string
  name: string
  namePlaceholder: string
  instruction: string
  instructionPlaceholder: string
  frequencies: {
    once: string
    hourly: string
    daily: string
    weekdays: string
    weekly: string
    monthly: string
    custom: string
  }
  at: string
  onDay: string
  customPlaceholder: string
  customHint: string
  customHintDeveloper: string
  everyRunKept: string
  nothingSelected: string
  agentChat: (agent: string) => string
  needsHomeChannel: string
  noChannels: string
  instructionRequired: string
  scheduleRequired: string
  schedule: {
    once: (date: string, time: string) => string
    hourly: string
    hourlyAt: (minute: string) => string
    daily: (time: string) => string
    weekdays: (time: string) => string
    weekly: (day: string, time: string) => string
    monthly: (day: string, time: string) => string
    everyMinutes: (count: number) => string
    everyHours: (count: number) => string
    everyDays: (count: number) => string
    custom: string
  }
  askInChatPrompt: string
  railAttention: (count: number) => string
  frequency: string
  selectFrequency: string
  lastRan: string
  nextRunLabel: string
  notScheduled: string
  missedRunsHint: string
  /** The accessible name of a field's info button, whose tooltip holds its description. */
  aboutField: (label: string) => string
  runColumns: { when: string; duration: string; outcome: string }
  loadingMoreRuns: string
  newestRuns: (count: number) => string
  deleteConfirm: string
  deleteConfirmHint: string
  keepIt: string
  deleted: (name: string) => string
  deleteFailed: (name: string) => string
  undoFailed: (name: string) => string
  createTitle: string
  editTitle: (name: string) => string
  startFrom: string
  blank: string
  blankHint: string
  template: string
  templateHint: string
  searchTemplates: string
  noTemplates: string
  templatesFailed: string
  /** The catalog's own categories; a plugin's category shows as it names it. */
  templateCategories: { daily: string; weekly: string; email: string; general: string }
  fromTemplate: (title: string) => string
  agentLocked: string
  optional: string
  firstRun: (when: string) => string
  runsOnce: (when: string) => string
  createInChat: string
  /** Create a new routine already paused, in its one create request. */
  savePaused: string
  savePausedHint: string
  pauseUnconfirmed: string
  pausedTargetChanged: string
  /** The created toast's line for a routine saved paused. */
  savedPaused: string
  saveRoutine: string
  agentRoutinesHint: string
  openRoutines: string
}

const plural = (count: number, one: string, other: string) => (count === 1 ? one : other)

const en: RoutinesCopy = {
  groups: { attention: 'Needs attention', scheduled: 'Scheduled', paused: 'Paused', finished: 'Finished' },
  search: 'Search routines',
  status: {
    failed: 'Failed',
    delivery: 'Not delivered',
    overdue: 'Overdue',
    running: 'Running',
    on: 'On',
    paused: 'Paused',
    finished: 'Finished'
  },
  notRunYet: 'Not run yet',
  runningNow: 'Running now',
  noMatchesDescription: 'No routine matches this search.',
  emptyDescription: 'Let an agent do something on its own at the times you choose, and send you the results.',
  banner: {
    failed: {
      today: () => 'Today’s run failed',
      yesterday: () => 'Yesterday’s run failed',
      date: date => `The run on ${date} failed`,
      last: 'The last run failed'
    },
    notDelivered: {
      today: () => 'Today’s run wasn’t delivered',
      yesterday: () => 'Yesterday’s run wasn’t delivered',
      date: date => `The run on ${date} wasn’t delivered`,
      last: 'The last run wasn’t delivered'
    },
    failedStreak: runs => `The last ${runs} runs failed`,
    overdue: 'It hasn’t run since it was due',
    overdueHint: 'Hermes may not be running on this machine.',
    retryAt: when => `It will try again ${when}.`,
    agentNotRunning: agent => `${agent} isn’t running on this machine right now.`,
    details: 'Details'
  },
  actions: {
    runNow: 'Run now',
    retry: 'Retry',
    change: 'Change',
    view: 'View',
    delete: 'Delete',
    runRoutine: 'Run routine',
    runNowHint: 'Run once now. Your schedule stays the same.',
    viewError: 'View error',
    undo: 'Undo'
  },
  sendResultsTo: 'Send results to',
  keptInRuns: 'Kept in Runs only',
  scriptRoutine: 'Runs a script on its own, without the agent.',
  model: 'Model',
  modelDefault: 'Default model',
  runLimit: 'Run limit',
  runLimitHint: 'Stops the routine for good after this many runs in total, over its whole life — not retries within a single run.',
  stopAfter: 'Stop after',
  runsUnit: 'runs',
  rememberLastRun: 'Remember last run',
  rememberHint: 'Each run sees what the previous run reported. It can continue where it left off.',
  routineId: 'Routine ID',
  runs: 'Run history',
  noRuns: 'No runs yet',
  startingRun: 'Starting a run…',
  runChips: { running: 'Running', failed: 'Failed', delivery: 'Not delivered', stopped: 'Stopped', succeeded: 'Succeeded', missed: 'Missed' },
  deleteRoutine: 'Delete routine',
  agent: 'Agent',
  name: 'Name',
  namePlaceholder: 'Morning brief',
  instruction: 'Instruction',
  instructionPlaceholder: 'What should the agent do each time? For example: summarize my unread email and list anything urgent.',
  frequencies: {
    once: 'Once',
    hourly: 'Every hour',
    daily: 'Every day',
    weekdays: 'Weekdays',
    weekly: 'Every week',
    monthly: 'Every month',
    custom: 'Custom'
  },
  at: 'at',
  onDay: 'on day',
  customPlaceholder: 'every 2 hours',
  customHint: 'Say it in plain words, like “every 2 hours” or “every monday 9am”.',
  customHintDeveloper: 'Plain words like “every 2 hours”, or a cron expression like “0 9 * * 1-5”.',
  everyRunKept: 'Every run is also kept in Runs',
  nothingSelected: 'Nothing selected? Results are still saved in Runs.',
  agentChat: agent => `Chat with ${agent}`,
  needsHomeChannel: 'Set a home channel first',
  noChannels: 'No messaging channel is connected to this agent yet.',
  instructionRequired: 'Tell the agent what to do.',
  scheduleRequired: 'Choose when it runs.',
  schedule: {
    once: (date, time) => `Once, on ${date} at ${time}`,
    hourly: 'Every hour',
    hourlyAt: minute => `Every hour at :${minute}`,
    daily: time => `Every day at ${time}`,
    weekdays: time => `Monday to Friday at ${time}`,
    weekly: (day, time) => `Every ${day} at ${time}`,
    monthly: (day, time) => `Day ${day} of every month at ${time}`,
    everyMinutes: count => `Every ${count} ${plural(count, 'minute', 'minutes')}`,
    everyHours: count => `Every ${count} ${plural(count, 'hour', 'hours')}`,
    everyDays: count => `Every ${count} ${plural(count, 'day', 'days')}`,
    custom: 'On a custom schedule'
  },
  askInChatPrompt: 'Set up a routine that ',
  railAttention: count => `${count} ${plural(count, 'routine needs', 'routines need')} attention`,
  frequency: 'Frequency',
  selectFrequency: 'Select frequency',
  lastRan: 'Last ran',
  nextRunLabel: 'Next run',
  notScheduled: 'Not scheduled',
  missedRunsHint: 'What to do with runs missed while Hermes was not running.',
  aboutField: label => `About ${label}`,
  runColumns: { when: 'When', duration: 'Duration', outcome: 'Outcome' },
  loadingMoreRuns: 'Loading more runs…',
  newestRuns: count => `Showing the newest ${count} runs.`,
  deleteConfirm: 'Delete this routine?',
  deleteConfirmHint: 'Its run history will also be deleted.',
  keepIt: 'Keep it',
  deleted: name => `${name} deleted.`,
  deleteFailed: name => `Couldn’t delete ${name}. It’s paused and still listed.`,
  undoFailed: name => `${name} is back, but couldn’t be resumed. It’s paused.`,
  createTitle: 'Create a new routine',
  editTitle: name => `Edit “${name}”`,
  startFrom: 'Start from',
  blank: 'Blank',
  blankHint: 'Create your own routine',
  template: 'Template',
  templateHint: 'Pick from templates',
  searchTemplates: 'Search templates',
  noTemplates: 'No template matches.',
  templatesFailed: 'Templates couldn’t be loaded.',
  templateCategories: { daily: 'Daily', weekly: 'Weekly', email: 'Email', general: 'General' },
  fromTemplate: title => `From template: ${title}`,
  agentLocked: 'An agent can’t be changed after a routine is created.',
  optional: '(optional)',
  firstRun: when => `First run: ${when}`,
  runsOnce: when => `Runs once: ${when}`,
  createInChat: 'Create in chat',
  savePaused: 'Save paused',
  savePausedHint: 'Create it without arming it, then check it before it runs',
  pauseUnconfirmed: 'Could not confirm the paused save. Check Routines before making changes.',
  pausedTargetChanged: 'Switch back to the original machine to retry this save.',
  savedPaused: 'Paused until you resume it',
  saveRoutine: 'Save & update routine',
  agentRoutinesHint: 'Routines are created and changed on the Routines page.',
  openRoutines: 'Open Routines'
}

const fr: RoutinesCopy = {
  groups: { attention: 'À vérifier', scheduled: 'Planifiées', paused: 'En pause', finished: 'Terminées' },
  search: 'Rechercher des routines',
  status: {
    failed: 'Échec',
    delivery: 'Non envoyée',
    overdue: 'En retard',
    running: 'En cours',
    on: 'Active',
    paused: 'En pause',
    finished: 'Terminée'
  },
  notRunYet: 'Pas encore exécutée',
  runningNow: 'En cours',
  noMatchesDescription: 'Aucune routine ne correspond à cette recherche ou à ce filtre.',
  emptyDescription: 'Laissez un agent agir seul aux moments choisis et vous envoyer les résultats.',
  banner: {
    failed: {
      today: () => 'L’exécution d’aujourd’hui a échoué',
      yesterday: () => 'L’exécution d’hier a échoué',
      date: date => `L’exécution du ${date} a échoué`,
      last: 'La dernière exécution a échoué'
    },
    notDelivered: {
      today: () => 'L’exécution d’aujourd’hui n’a pas été envoyée',
      yesterday: () => 'L’exécution d’hier n’a pas été envoyée',
      date: date => `L’exécution du ${date} n’a pas été envoyée`,
      last: 'La dernière exécution n’a pas été envoyée'
    },
    failedStreak: runs => `Les ${runs} dernières exécutions ont échoué`,
    overdue: 'Elle ne s’est pas exécutée à l’heure prévue',
    overdueHint: 'Hermes n’est peut-être pas lancé sur cette machine.',
    retryAt: when => `Nouvel essai ${when}.`,
    agentNotRunning: agent => `${agent} n’est pas en cours d’exécution sur cet ordinateur pour le moment.`,
    details: 'Détails'
  },
  actions: {
    runNow: 'Exécuter maintenant',
    retry: 'Réessayer',
    change: 'Modifier',
    view: 'Voir',
    delete: 'Supprimer',
    runRoutine: 'Exécuter la routine',
    runNowHint: 'Exécuter une fois maintenant. L’horaire ne change pas.',
    viewError: 'Voir l’erreur',
    undo: 'Annuler'
  },
  sendResultsTo: 'Envoyer les résultats à',
  keptInRuns: 'Conservés dans les exécutions uniquement',
  scriptRoutine: 'Exécute un script seul, sans l’agent.',
  model: 'Modèle',
  modelDefault: 'Modèle par défaut',
  runLimit: 'Limite d’exécutions',
  runLimitHint: 'Arrête définitivement la routine après ce nombre total d’exécutions sur toute sa durée de vie — pas les nouvelles tentatives d’une même exécution.',
  stopAfter: 'Arrêter après',
  runsUnit: 'exécutions',
  rememberLastRun: 'Se souvenir de la dernière exécution',
  rememberHint: 'Chaque exécution voit ce que la précédente a rapporté et reprend là où elle s’était arrêtée.',
  routineId: 'ID de la routine',
  runs: 'Historique des exécutions',
  noRuns: 'Aucune exécution pour le moment',
  startingRun: 'Lancement d’une exécution…',
  runChips: { running: 'En cours', failed: 'Échec', delivery: 'Non envoyée', stopped: 'Arrêtée', succeeded: 'Réussie', missed: 'Manquée' },
  deleteRoutine: 'Supprimer la routine',
  agent: 'Agent',
  name: 'Nom',
  namePlaceholder: 'Point du matin',
  instruction: 'Instruction',
  instructionPlaceholder: 'Que doit faire l’agent à chaque fois ? Par exemple : résumer mes e-mails non lus et signaler ce qui est urgent.',
  frequencies: {
    once: 'Une fois',
    hourly: 'Toutes les heures',
    daily: 'Tous les jours',
    weekdays: 'En semaine',
    weekly: 'Chaque semaine',
    monthly: 'Chaque mois',
    custom: 'Personnalisé'
  },
  at: 'à',
  onDay: 'le',
  customPlaceholder: 'toutes les 2 heures',
  customHint: 'Dites-le simplement, par exemple « every 2 hours » ou « every monday 9am ».',
  customHintDeveloper: 'Des mots simples comme « every 2 hours », ou une expression cron comme « 0 9 * * 1-5 ».',
  everyRunKept: 'Chaque exécution est aussi conservée',
  nothingSelected: 'Rien de sélectionné ? Les résultats restent enregistrés dans les exécutions.',
  agentChat: agent => `Discussion avec ${agent}`,
  needsHomeChannel: 'Définissez d’abord un canal principal',
  noChannels: 'Aucune messagerie n’est encore connectée à cet agent.',
  instructionRequired: 'Dites à l’agent quoi faire.',
  scheduleRequired: 'Choisissez quand elle s’exécute.',
  schedule: {
    once: (date, time) => `Une fois, le ${date} à ${time}`,
    hourly: 'Toutes les heures',
    hourlyAt: minute => `Toutes les heures à :${minute}`,
    daily: time => `Tous les jours à ${time}`,
    weekdays: time => `Du lundi au vendredi à ${time}`,
    weekly: (day, time) => `Chaque ${day} à ${time}`,
    monthly: (day, time) => `Le ${day} de chaque mois à ${time}`,
    everyMinutes: count => `Toutes les ${count} minutes`,
    everyHours: count => (count === 1 ? 'Toutes les heures' : `Toutes les ${count} heures`),
    everyDays: count => (count === 1 ? 'Tous les jours' : `Tous les ${count} jours`),
    custom: 'Selon un horaire personnalisé'
  },
  askInChatPrompt: 'Crée une routine qui ',
  railAttention: count => `${count} ${plural(count, 'routine à vérifier', 'routines à vérifier')}`,
  frequency: 'Fréquence',
  selectFrequency: 'Choisir une fréquence',
  lastRan: 'Dernière exécution',
  nextRunLabel: 'Prochaine exécution',
  notScheduled: 'Non planifiée',
  missedRunsHint: 'Que faire des exécutions manquées pendant que Hermes ne tournait pas.',
  aboutField: label => `À propos : ${label}`,
  runColumns: { when: 'Quand', duration: 'Durée', outcome: 'Résultat' },
  loadingMoreRuns: 'Chargement d’autres exécutions…',
  newestRuns: count => `Les ${count} exécutions les plus récentes.`,
  deleteConfirm: 'Supprimer cette routine ?',
  deleteConfirmHint: 'Son historique d’exécutions sera aussi supprimé.',
  keepIt: 'La garder',
  deleted: name => `${name} supprimée.`,
  deleteFailed: name => `Impossible de supprimer ${name}. Elle est en pause et reste dans la liste.`,
  undoFailed: name => `${name} est revenue, mais n’a pas pu reprendre. Elle est en pause.`,
  createTitle: 'Créer une routine',
  editTitle: name => `Modifier « ${name} »`,
  startFrom: 'Partir de',
  blank: 'Vide',
  blankHint: 'Créez votre propre routine',
  template: 'Modèle',
  templateHint: 'Choisir parmi les modèles',
  searchTemplates: 'Rechercher des modèles',
  noTemplates: 'Aucun modèle ne correspond.',
  templatesFailed: 'Impossible de charger les modèles.',
  templateCategories: { daily: 'Quotidien', weekly: 'Hebdomadaire', email: 'E-mail', general: 'Général' },
  fromTemplate: title => `Modèle : ${title}`,
  agentLocked: 'L’agent ne peut plus être changé une fois la routine créée.',
  optional: '(facultatif)',
  firstRun: when => `Première exécution : ${when}`,
  runsOnce: when => `Une seule exécution : ${when}`,
  createInChat: 'Créer dans une discussion',
  savePaused: 'Enregistrer en pause',
  savePausedHint: 'La créer sans l’activer, pour la vérifier avant qu’elle ne s’exécute',
  pauseUnconfirmed: 'Enregistrement en pause non confirmé. Vérifiez les routines avant toute modification.',
  pausedTargetChanged: 'Revenez à la machine d’origine pour réessayer.',
  savedPaused: 'En pause jusqu’à ce que vous la repreniez',
  saveRoutine: 'Enregistrer la routine',
  agentRoutinesHint: 'Les routines se créent et se modifient sur la page Routines.',
  openRoutines: 'Ouvrir Routines'
}

const de: RoutinesCopy = {
  groups: { attention: 'Braucht Aufmerksamkeit', scheduled: 'Geplant', paused: 'Pausiert', finished: 'Beendet' },
  search: 'Routinen suchen',
  status: {
    failed: 'Fehlgeschlagen',
    delivery: 'Nicht zugestellt',
    overdue: 'Überfällig',
    running: 'Läuft',
    on: 'An',
    paused: 'Pausiert',
    finished: 'Beendet'
  },
  notRunYet: 'Noch nicht gelaufen',
  runningNow: 'Läuft gerade',
  noMatchesDescription: 'Keine Routine passt zu dieser Suche oder diesem Filter.',
  emptyDescription: 'Lass einen Agenten zu festen Zeiten selbst etwas erledigen und dir die Ergebnisse schicken.',
  banner: {
    failed: {
      today: () => 'Der heutige Lauf ist fehlgeschlagen',
      yesterday: () => 'Der gestrige Lauf ist fehlgeschlagen',
      date: date => `Der Lauf am ${date} ist fehlgeschlagen`,
      last: 'Der letzte Lauf ist fehlgeschlagen'
    },
    notDelivered: {
      today: () => 'Der heutige Lauf wurde nicht zugestellt',
      yesterday: () => 'Der gestrige Lauf wurde nicht zugestellt',
      date: date => `Der Lauf am ${date} wurde nicht zugestellt`,
      last: 'Der letzte Lauf wurde nicht zugestellt'
    },
    failedStreak: runs => `Die letzten ${runs} Läufe sind fehlgeschlagen`,
    overdue: 'Sie ist seit dem fälligen Termin nicht gelaufen',
    overdueHint: 'Hermes läuft auf diesem Rechner möglicherweise nicht.',
    retryAt: when => `Nächster Versuch ${when}.`,
    agentNotRunning: agent => `${agent} läuft gerade nicht auf diesem Computer.`,
    details: 'Details'
  },
  actions: {
    runNow: 'Jetzt ausführen',
    retry: 'Erneut versuchen',
    change: 'Ändern',
    view: 'Ansehen',
    delete: 'Löschen',
    runRoutine: 'Routine ausführen',
    runNowHint: 'Jetzt einmal ausführen. Der Zeitplan bleibt gleich.',
    viewError: 'Fehler ansehen',
    undo: 'Rückgängig'
  },
  sendResultsTo: 'Ergebnisse senden an',
  keptInRuns: 'Nur in den Läufen gespeichert',
  scriptRoutine: 'Führt ein Skript allein aus, ohne den Agenten.',
  model: 'Modell',
  modelDefault: 'Standardmodell',
  runLimit: 'Laufgrenze',
  runLimitHint: 'Beendet die Routine endgültig nach dieser Gesamtzahl von Läufen über ihre gesamte Lebensdauer – nicht die Wiederholungen innerhalb eines Laufs.',
  stopAfter: 'Beenden nach',
  runsUnit: 'Läufen',
  rememberLastRun: 'Letzten Lauf merken',
  rememberHint: 'Jeder Lauf sieht, was der vorige berichtet hat, und macht dort weiter.',
  routineId: 'Routinen-ID',
  runs: 'Laufverlauf',
  noRuns: 'Noch keine Läufe',
  startingRun: 'Lauf wird gestartet…',
  runChips: { running: 'Läuft', failed: 'Fehlgeschlagen', delivery: 'Nicht zugestellt', stopped: 'Gestoppt', succeeded: 'Erfolgreich', missed: 'Verpasst' },
  deleteRoutine: 'Routine löschen',
  agent: 'Agent',
  name: 'Name',
  namePlaceholder: 'Morgenbriefing',
  instruction: 'Anweisung',
  instructionPlaceholder: 'Was soll der Agent jedes Mal tun? Zum Beispiel: meine ungelesenen E-Mails zusammenfassen und Dringendes auflisten.',
  frequencies: {
    once: 'Einmal',
    hourly: 'Stündlich',
    daily: 'Täglich',
    weekdays: 'Werktags',
    weekly: 'Wöchentlich',
    monthly: 'Monatlich',
    custom: 'Benutzerdefiniert'
  },
  at: 'um',
  onDay: 'am Tag',
  customPlaceholder: 'every 2 hours',
  customHint: 'Beschreibe es in einfachen Worten, etwa „every 2 hours“ oder „every monday 9am“.',
  customHintDeveloper: 'Einfache Worte wie „every 2 hours“ oder ein Cron-Ausdruck wie „0 9 * * 1-5“.',
  everyRunKept: 'Jeder Lauf wird auch gespeichert',
  nothingSelected: 'Nichts ausgewählt? Die Ergebnisse bleiben in den Läufen gespeichert.',
  agentChat: agent => `Chat mit ${agent}`,
  needsHomeChannel: 'Lege zuerst einen Heimkanal fest',
  noChannels: 'Mit diesem Agenten ist noch kein Messaging-Kanal verbunden.',
  instructionRequired: 'Sag dem Agenten, was er tun soll.',
  scheduleRequired: 'Wähle, wann sie läuft.',
  schedule: {
    once: (date, time) => `Einmal, am ${date} um ${time}`,
    hourly: 'Jede Stunde',
    hourlyAt: minute => `Jede Stunde um :${minute}`,
    daily: time => `Jeden Tag um ${time}`,
    weekdays: time => `Montag bis Freitag um ${time}`,
    weekly: (day, time) => `Jeden ${day} um ${time}`,
    monthly: (day, time) => `Am ${day}. jedes Monats um ${time}`,
    everyMinutes: count => `Alle ${count} ${plural(count, 'Minute', 'Minuten')}`,
    everyHours: count => `Alle ${count} ${plural(count, 'Stunde', 'Stunden')}`,
    everyDays: count => `Alle ${count} ${plural(count, 'Tag', 'Tage')}`,
    custom: 'Nach eigenem Zeitplan'
  },
  askInChatPrompt: 'Richte eine Routine ein, die ',
  railAttention: count => `${count} ${plural(count, 'Routine braucht', 'Routinen brauchen')} Aufmerksamkeit`,
  frequency: 'Häufigkeit',
  selectFrequency: 'Häufigkeit wählen',
  lastRan: 'Zuletzt gelaufen',
  nextRunLabel: 'Nächster Lauf',
  notScheduled: 'Nicht geplant',
  missedRunsHint: 'Was mit Läufen geschieht, die verpasst wurden, während Hermes nicht lief.',
  aboutField: label => `Über „${label}“`,
  runColumns: { when: 'Wann', duration: 'Dauer', outcome: 'Ergebnis' },
  loadingMoreRuns: 'Weitere Läufe werden geladen…',
  newestRuns: count => `Die neuesten ${count} Läufe.`,
  deleteConfirm: 'Diese Routine löschen?',
  deleteConfirmHint: 'Ihr Laufverlauf wird ebenfalls gelöscht.',
  keepIt: 'Behalten',
  deleted: name => `${name} gelöscht.`,
  deleteFailed: name => `${name} konnte nicht gelöscht werden. Sie ist pausiert und bleibt in der Liste.`,
  undoFailed: name => `${name} ist zurück, konnte aber nicht fortgesetzt werden. Sie ist pausiert.`,
  createTitle: 'Neue Routine erstellen',
  editTitle: name => `„${name}“ bearbeiten`,
  startFrom: 'Beginnen mit',
  blank: 'Leer',
  blankHint: 'Eigene Routine erstellen',
  template: 'Vorlage',
  templateHint: 'Aus Vorlagen wählen',
  searchTemplates: 'Vorlagen durchsuchen',
  noTemplates: 'Keine Vorlage passt.',
  templatesFailed: 'Vorlagen konnten nicht geladen werden.',
  templateCategories: { daily: 'Täglich', weekly: 'Wöchentlich', email: 'E-Mail', general: 'Allgemein' },
  fromTemplate: title => `Aus Vorlage: ${title}`,
  agentLocked: 'Der Agent kann nach dem Erstellen einer Routine nicht mehr geändert werden.',
  optional: '(optional)',
  firstRun: when => `Erster Lauf: ${when}`,
  runsOnce: when => `Läuft einmal: ${when}`,
  createInChat: 'Im Chat erstellen',
  savePaused: 'Pausiert speichern',
  savePausedHint: 'Erstellen, ohne sie zu aktivieren, und vor dem ersten Lauf prüfen',
  pauseUnconfirmed: 'Speichern als pausiert nicht bestätigt. Prüfe vor Änderungen die Routinen.',
  pausedTargetChanged: 'Wechsle zum ursprünglichen Rechner zurück, um es erneut zu versuchen.',
  savedPaused: 'Pausiert, bis du sie fortsetzt',
  saveRoutine: 'Routine speichern',
  agentRoutinesHint: 'Routinen werden auf der Seite Routinen erstellt und geändert.',
  openRoutines: 'Routinen öffnen'
}

const es: RoutinesCopy = {
  groups: { attention: 'Requieren atención', scheduled: 'Programadas', paused: 'En pausa', finished: 'Terminadas' },
  search: 'Buscar rutinas',
  status: {
    failed: 'Falló',
    delivery: 'No entregada',
    overdue: 'Atrasada',
    running: 'En curso',
    on: 'Activa',
    paused: 'En pausa',
    finished: 'Terminada'
  },
  notRunYet: 'Aún no se ha ejecutado',
  runningNow: 'Ejecutándose ahora',
  noMatchesDescription: 'Ninguna rutina coincide con esta búsqueda o filtro.',
  emptyDescription: 'Deja que un agente haga algo por su cuenta a las horas que elijas y te envíe los resultados.',
  banner: {
    failed: {
      today: () => 'La ejecución de hoy falló',
      yesterday: () => 'La ejecución de ayer falló',
      date: date => `La ejecución del ${date} falló`,
      last: 'La última ejecución falló'
    },
    notDelivered: {
      today: () => 'La ejecución de hoy no se entregó',
      yesterday: () => 'La ejecución de ayer no se entregó',
      date: date => `La ejecución del ${date} no se entregó`,
      last: 'La última ejecución no se entregó'
    },
    failedStreak: runs => `Las últimas ${runs} ejecuciones fallaron`,
    overdue: 'No se ha ejecutado desde la hora prevista',
    overdueHint: 'Puede que Hermes no esté en marcha en esta máquina.',
    retryAt: when => `Volverá a intentarlo ${when}.`,
    agentNotRunning: agent => `${agent} no se está ejecutando en este equipo ahora mismo.`,
    details: 'Detalles'
  },
  actions: {
    runNow: 'Ejecutar ahora',
    retry: 'Reintentar',
    change: 'Cambiar',
    view: 'Ver',
    delete: 'Eliminar',
    runRoutine: 'Ejecutar rutina',
    runNowHint: 'Ejecutar una vez ahora. Tu horario no cambia.',
    viewError: 'Ver error',
    undo: 'Deshacer'
  },
  sendResultsTo: 'Enviar resultados a',
  keptInRuns: 'Solo se guardan en Ejecuciones',
  scriptRoutine: 'Ejecuta un script por su cuenta, sin el agente.',
  model: 'Modelo',
  modelDefault: 'Modelo predeterminado',
  runLimit: 'Límite de ejecuciones',
  runLimitHint: 'Detiene la rutina definitivamente tras este número total de ejecuciones a lo largo de su vida, no los reintentos dentro de una misma ejecución.',
  stopAfter: 'Detener tras',
  runsUnit: 'ejecuciones',
  rememberLastRun: 'Recordar la última ejecución',
  rememberHint: 'Cada ejecución ve lo que informó la anterior y continúa donde lo dejó.',
  routineId: 'ID de la rutina',
  runs: 'Historial de ejecuciones',
  noRuns: 'Aún no hay ejecuciones',
  startingRun: 'Iniciando una ejecución…',
  runChips: { running: 'En curso', failed: 'Falló', delivery: 'No entregada', stopped: 'Detenida', succeeded: 'Correcta', missed: 'Perdida' },
  deleteRoutine: 'Eliminar rutina',
  agent: 'Agente',
  name: 'Nombre',
  namePlaceholder: 'Resumen matutino',
  instruction: 'Instrucción',
  instructionPlaceholder: '¿Qué debe hacer el agente cada vez? Por ejemplo: resumir mi correo sin leer y destacar lo urgente.',
  frequencies: {
    once: 'Una vez',
    hourly: 'Cada hora',
    daily: 'Cada día',
    weekdays: 'Entre semana',
    weekly: 'Cada semana',
    monthly: 'Cada mes',
    custom: 'Personalizado'
  },
  at: 'a las',
  onDay: 'el día',
  customPlaceholder: 'every 2 hours',
  customHint: 'Dilo con palabras sencillas, como «every 2 hours» o «every monday 9am».',
  customHintDeveloper: 'Palabras sencillas como «every 2 hours» o una expresión cron como «0 9 * * 1-5».',
  everyRunKept: 'Cada ejecución también se guarda',
  nothingSelected: '¿Nada seleccionado? Los resultados se siguen guardando en Ejecuciones.',
  agentChat: agent => `Chat con ${agent}`,
  needsHomeChannel: 'Configura primero un canal principal',
  noChannels: 'Este agente aún no tiene ningún canal de mensajería conectado.',
  instructionRequired: 'Dile al agente qué hacer.',
  scheduleRequired: 'Elige cuándo se ejecuta.',
  schedule: {
    once: (date, time) => `Una vez, el ${date} a las ${time}`,
    hourly: 'Cada hora',
    hourlyAt: minute => `Cada hora en el minuto ${minute}`,
    daily: time => `Cada día a las ${time}`,
    weekdays: time => `De lunes a viernes a las ${time}`,
    weekly: (day, time) => `Cada ${day} a las ${time}`,
    monthly: (day, time) => `El día ${day} de cada mes a las ${time}`,
    everyMinutes: count => `Cada ${count} ${plural(count, 'minuto', 'minutos')}`,
    everyHours: count => `Cada ${count} ${plural(count, 'hora', 'horas')}`,
    everyDays: count => `Cada ${count} ${plural(count, 'día', 'días')}`,
    custom: 'Con un horario personalizado'
  },
  askInChatPrompt: 'Configura una rutina que ',
  railAttention: count => `${count} ${plural(count, 'rutina requiere', 'rutinas requieren')} atención`,
  frequency: 'Frecuencia',
  selectFrequency: 'Elegir frecuencia',
  lastRan: 'Última ejecución',
  nextRunLabel: 'Próxima ejecución',
  notScheduled: 'Sin programar',
  missedRunsHint: 'Qué hacer con las ejecuciones perdidas mientras Hermes no estaba en marcha.',
  aboutField: label => `Acerca de «${label}»`,
  runColumns: { when: 'Cuándo', duration: 'Duración', outcome: 'Resultado' },
  loadingMoreRuns: 'Cargando más ejecuciones…',
  newestRuns: count => `Las ${count} ejecuciones más recientes.`,
  deleteConfirm: '¿Eliminar esta rutina?',
  deleteConfirmHint: 'Su historial de ejecuciones también se eliminará.',
  keepIt: 'Conservarla',
  deleted: name => `${name} eliminada.`,
  deleteFailed: name => `No se pudo eliminar ${name}. Está en pausa y sigue en la lista.`,
  undoFailed: name => `${name} ha vuelto, pero no se pudo reanudar. Está en pausa.`,
  createTitle: 'Crear una rutina',
  editTitle: name => `Editar «${name}»`,
  startFrom: 'Empezar desde',
  blank: 'En blanco',
  blankHint: 'Crea tu propia rutina',
  template: 'Plantilla',
  templateHint: 'Elige entre plantillas',
  searchTemplates: 'Buscar plantillas',
  noTemplates: 'Ninguna plantilla coincide.',
  templatesFailed: 'No se pudieron cargar las plantillas.',
  templateCategories: { daily: 'Diarias', weekly: 'Semanales', email: 'Correo', general: 'Generales' },
  fromTemplate: title => `Desde la plantilla: ${title}`,
  agentLocked: 'El agente no se puede cambiar una vez creada la rutina.',
  optional: '(opcional)',
  firstRun: when => `Primera ejecución: ${when}`,
  runsOnce: when => `Se ejecuta una vez: ${when}`,
  createInChat: 'Crear en un chat',
  savePaused: 'Guardar en pausa',
  savePausedHint: 'Crearla sin activarla y revisarla antes de que se ejecute',
  pauseUnconfirmed: 'No se pudo confirmar el guardado en pausa. Revisa las rutinas antes de hacer cambios.',
  pausedTargetChanged: 'Vuelve al equipo original para volver a intentarlo.',
  savedPaused: 'En pausa hasta que la reanudes',
  saveRoutine: 'Guardar rutina',
  agentRoutinesHint: 'Las rutinas se crean y se cambian en la página Rutinas.',
  openRoutines: 'Abrir Rutinas'
}

const ja: RoutinesCopy = {
  groups: { attention: '', scheduled: 'スケジュールみ', paused: '', finished: '' },
  search: 'ルーティンを',
  status: {
    failed: '',
    delivery: '',
    overdue: '',
    running: '',
    on: 'オン',
    paused: '',
    finished: ''
  },
  notRunYet: 'まだされていません',
  runningNow: '',
  noMatchesDescription: 'この・フィルターにするルーティンはありません',
  emptyDescription: 'めたにエージェントがでしをけます',
  banner: {
    failed: {
      today: () => 'のがしました',
      yesterday: () => 'のがしました',
      date: date => `${date} のがしました`,
      last: 'のがしました'
    },
    notDelivered: {
      today: () => 'のがされませんでした',
      yesterday: () => 'のがされませんでした',
      date: date => `${date} のがされませんでした`,
      last: 'のがされませんでした'
    },
    failedStreak: runs => ` ${runs} でしました`,
    overdue: 'をぎてもされていません',
    overdueHint: 'このマシンで Hermes がいていないがあります',
    retryAt: when => `は ${when} にします`,
    agentNotRunning: agent => `${agent} はこのコンピューターでされていません`,
    details: ''
  },
  actions: {
    runNow: 'すぐ',
    retry: '',
    change: '',
    view: '',
    delete: '',
    runRoutine: 'ルーティンを',
    runNowHint: 'すぐ1しますスケジュールはわりません',
    viewError: 'エラーを',
    undo: 'にす'
  },
  sendResultsTo: 'の',
  keptInRuns: 'にのみ',
  scriptRoutine: 'エージェントをわずにスクリプトだけをします',
  model: 'モデル',
  modelDefault: 'デフォルトのモデル',
  runLimit: 'の',
  runLimitHint: 'ルーティンのをじたにするとにします1のののではありません',
  stopAfter: '',
  runsUnit: 'で',
  rememberLastRun: 'のをえる',
  rememberHint: 'のをまえてきからめます',
  routineId: 'ルーティン ID',
  runs: '',
  noRuns: 'まだされていません',
  startingRun: 'をしています…',
  runChips: { running: '', failed: '', delivery: '', stopped: '', succeeded: '', missed: '' },
  deleteRoutine: 'ルーティンを',
  agent: 'エージェント',
  name: '',
  namePlaceholder: 'のブリーフィング',
  instruction: '',
  instructionPlaceholder: 'エージェントにをさせますかメールをしてぎのをげる',
  frequencies: {
    once: '1 だけ',
    hourly: '',
    daily: '',
    weekdays: '',
    weekly: '',
    monthly: '',
    custom: 'カスタム'
  },
  at: '',
  onDay: '',
  customPlaceholder: 'every 2 hours',
  customHint: 'every 2 hoursevery monday 9amのようにふつうのでいてください',
  customHintDeveloper: 'every 2 hoursのようなか0 9 * * 1-5のような cron でします',
  everyRunKept: 'はにもされます',
  nothingSelected: 'もばなくてもはにされます',
  agentChat: agent => `${agent} とのチャット`,
  needsHomeChannel: 'にホームチャンネルをしてください',
  noChannels: 'このエージェントにはまだメッセージチャンネルがされていません',
  instructionRequired: 'エージェントにしてほしいことをいてください',
  scheduleRequired: 'タイミングをんでください',
  schedule: {
    once: (date, time) => `1 だけ${date} ${time}`,
    hourly: '',
    hourlyAt: minute => ` ${minute} `,
    daily: time => ` ${time}`,
    weekdays: time => ` ${time}`,
    weekly: (day, time) => `${day} ${time}`,
    monthly: (day, time) => ` ${day}  ${time}`,
    everyMinutes: count => `${count} ごと`,
    everyHours: count => `${count} ごと`,
    everyDays: count => `${count} ごと`,
    custom: 'カスタムスケジュール'
  },
  askInChatPrompt: 'のことをするルーティンをって',
  railAttention: count => `のルーティンが ${count} あります`,
  frequency: '',
  selectFrequency: 'を',
  lastRan: 'の',
  nextRunLabel: 'の',
  notScheduled: 'なし',
  missedRunsHint: 'Hermes がしていなかったにできなかったのいです',
  aboutField: label => `${label} について`,
  runColumns: { when: '', duration: '', outcome: '' },
  loadingMoreRuns: 'さらにみんでいます…',
  newestRuns: count => `の ${count} をしています`,
  deleteConfirm: 'このルーティンをしますか',
  deleteConfirmHint: 'もされます',
  keepIt: 'す',
  deleted: name => `${name} をしました`,
  deleteFailed: name => `${name} をできませんでしたしたままリストにっています`,
  undoFailed: name => `${name} をにしましたができませんでしたです`,
  createTitle: 'しいルーティンを',
  editTitle: name => `${name}を`,
  startFrom: '',
  blank: '',
  blankHint: 'でルーティンを',
  template: 'テンプレート',
  templateHint: 'テンプレートからぶ',
  searchTemplates: 'テンプレートを',
  noTemplates: 'するテンプレートはありません',
  templatesFailed: 'テンプレートをみめませんでした',
  templateCategories: { daily: '', weekly: '', email: 'メール', general: '' },
  fromTemplate: title => `テンプレート: ${title}`,
  agentLocked: 'ルーティンのはエージェントをできません',
  optional: '',
  firstRun: when => `の: ${when}`,
  runsOnce: when => `1だけ: ${when}`,
  createInChat: 'チャットで',
  savePaused: 'で',
  savePausedHint: 'にせずにしにします',
  pauseUnconfirmed: 'でのをできませんでしたするにルーティンをしてください',
  pausedTargetChanged: 'のマシンにってをしてください',
  savedPaused: 'するまで',
  saveRoutine: 'ルーティンを',
  agentRoutinesHint: 'ルーティンのとはルーティンページでいます',
  openRoutines: 'ルーティンをく'
}

const zh: RoutinesCopy = {
  groups: { attention: '', scheduled: '', paused: '', finished: '' },
  search: '',
  status: {
    failed: '',
    delivery: '',
    overdue: '',
    running: '',
    on: '',
    paused: '',
    finished: ''
  },
  notRunYet: '',
  runningNow: '',
  noMatchesDescription: '',
  emptyDescription: '',
  banner: {
    failed: {
      today: () => '',
      yesterday: () => '',
      date: date => `${date} `,
      last: ''
    },
    notDelivered: {
      today: () => '',
      yesterday: () => '',
      date: date => `${date} `,
      last: ''
    },
    failedStreak: runs => ` ${runs} `,
    overdue: '',
    overdueHint: ' Hermes ',
    retryAt: when => `${when}`,
    agentNotRunning: agent => `${agent} `,
    details: ''
  },
  actions: {
    runNow: '',
    retry: '',
    change: '',
    view: '',
    delete: '',
    runRoutine: '',
    runNowHint: '',
    viewError: '',
    undo: ''
  },
  sendResultsTo: '',
  keptInRuns: '',
  scriptRoutine: '',
  model: '',
  modelDefault: '',
  runLimit: '',
  runLimitHint: '',
  stopAfter: '',
  runsUnit: '',
  rememberLastRun: '',
  rememberHint: '',
  routineId: ' ID',
  runs: '',
  noRuns: '',
  startingRun: '…',
  runChips: { running: '', failed: '', delivery: '', stopped: '', succeeded: '', missed: '' },
  deleteRoutine: '',
  agent: '',
  name: '',
  namePlaceholder: '',
  instruction: '',
  instructionPlaceholder: '',
  frequencies: {
    once: '',
    hourly: '',
    daily: '',
    weekdays: '',
    weekly: '',
    monthly: '',
    custom: ''
  },
  at: '',
  onDay: '',
  customPlaceholder: 'every 2 hours',
  customHint: ' “every 2 hours”  “every monday 9am”',
  customHintDeveloper: ' “every 2 hours” cron  “0 9 * * 1-5”',
  everyRunKept: '',
  nothingSelected: '',
  agentChat: agent => ` ${agent} `,
  needsHomeChannel: '',
  noChannels: '',
  instructionRequired: '',
  scheduleRequired: '',
  schedule: {
    once: (date, time) => `${date} ${time}`,
    hourly: '',
    hourlyAt: minute => ` ${minute} `,
    daily: time => ` ${time}`,
    weekdays: time => ` ${time}`,
    weekly: (day, time) => `${day} ${time}`,
    monthly: (day, time) => ` ${day}  ${time}`,
    everyMinutes: count => ` ${count} `,
    everyHours: count => ` ${count} `,
    everyDays: count => ` ${count} `,
    custom: ''
  },
  askInChatPrompt: '',
  railAttention: count => `${count} `,
  frequency: '',
  selectFrequency: '',
  lastRan: '',
  nextRunLabel: '',
  notScheduled: '',
  missedRunsHint: 'Hermes ',
  aboutField: label => `“${label}”`,
  runColumns: { when: '', duration: '', outcome: '' },
  loadingMoreRuns: '…',
  newestRuns: count => ` ${count} `,
  deleteConfirm: '',
  deleteConfirmHint: '',
  keepIt: '',
  deleted: name => ` ${name}`,
  deleteFailed: name => ` ${name}`,
  undoFailed: name => `${name} `,
  createTitle: '',
  editTitle: name => `“${name}”`,
  startFrom: '',
  blank: '',
  blankHint: '',
  template: '',
  templateHint: '',
  searchTemplates: '',
  noTemplates: '',
  templatesFailed: '',
  templateCategories: { daily: '', weekly: '', email: '', general: '' },
  fromTemplate: title => `${title}`,
  agentLocked: '',
  optional: '',
  firstRun: when => `${when}`,
  runsOnce: when => `${when}`,
  createInChat: '',
  savePaused: '',
  savePausedHint: '',
  pauseUnconfirmed: '',
  pausedTargetChanged: '',
  savedPaused: '',
  saveRoutine: '',
  agentRoutinesHint: '“”',
  openRoutines: ''
}

const zhHant: RoutinesCopy = {
  groups: { attention: '', scheduled: '', paused: '', finished: '' },
  search: '',
  status: {
    failed: '',
    delivery: '',
    overdue: '',
    running: '',
    on: '',
    paused: '',
    finished: ''
  },
  notRunYet: '',
  runningNow: '',
  noMatchesDescription: '',
  emptyDescription: '',
  banner: {
    failed: {
      today: () => '',
      yesterday: () => '',
      date: date => `${date} `,
      last: ''
    },
    notDelivered: {
      today: () => '',
      yesterday: () => '',
      date: date => `${date} `,
      last: ''
    },
    failedStreak: runs => ` ${runs} `,
    overdue: '',
    overdueHint: ' Hermes ',
    retryAt: when => `${when}`,
    agentNotRunning: agent => `${agent} `,
    details: ''
  },
  actions: {
    runNow: '',
    retry: '',
    change: '',
    view: '',
    delete: '',
    runRoutine: '',
    runNowHint: '',
    viewError: '',
    undo: ''
  },
  sendResultsTo: '',
  keptInRuns: '',
  scriptRoutine: '',
  model: '',
  modelDefault: '',
  runLimit: '',
  runLimitHint: '',
  stopAfter: '',
  runsUnit: '',
  rememberLastRun: '',
  rememberHint: '',
  routineId: ' ID',
  runs: '',
  noRuns: '',
  startingRun: '…',
  runChips: { running: '', failed: '', delivery: '', stopped: '', succeeded: '', missed: '' },
  deleteRoutine: '',
  agent: '',
  name: '',
  namePlaceholder: '',
  instruction: '',
  instructionPlaceholder: '',
  frequencies: {
    once: '',
    hourly: '',
    daily: '',
    weekdays: '',
    weekly: '',
    monthly: '',
    custom: ''
  },
  at: '',
  onDay: '',
  customPlaceholder: 'every 2 hours',
  customHint: 'every 2 hoursevery monday 9am',
  customHintDeveloper: 'every 2 hours cron 0 9 * * 1-5',
  everyRunKept: '',
  nothingSelected: '',
  agentChat: agent => ` ${agent} `,
  needsHomeChannel: '',
  noChannels: '',
  instructionRequired: '',
  scheduleRequired: '',
  schedule: {
    once: (date, time) => `${date} ${time}`,
    hourly: '',
    hourlyAt: minute => ` ${minute} `,
    daily: time => ` ${time}`,
    weekdays: time => ` ${time}`,
    weekly: (day, time) => `${day} ${time}`,
    monthly: (day, time) => ` ${day}  ${time}`,
    everyMinutes: count => ` ${count} `,
    everyHours: count => ` ${count} `,
    everyDays: count => ` ${count} `,
    custom: ''
  },
  askInChatPrompt: '',
  railAttention: count => `${count} `,
  frequency: '',
  selectFrequency: '',
  lastRan: '',
  nextRunLabel: '',
  notScheduled: '',
  missedRunsHint: 'Hermes ',
  aboutField: label => `${label}`,
  runColumns: { when: '', duration: '', outcome: '' },
  loadingMoreRuns: '…',
  newestRuns: count => ` ${count} `,
  deleteConfirm: '',
  deleteConfirmHint: '',
  keepIt: '',
  deleted: name => ` ${name}`,
  deleteFailed: name => ` ${name}`,
  undoFailed: name => `${name} `,
  createTitle: '',
  editTitle: name => `${name}`,
  startFrom: '',
  blank: '',
  blankHint: '',
  template: '',
  templateHint: '',
  searchTemplates: '',
  noTemplates: '',
  templatesFailed: '',
  templateCategories: { daily: '', weekly: '', email: '', general: '' },
  fromTemplate: title => `${title}`,
  agentLocked: '',
  optional: '',
  firstRun: when => `${when}`,
  runsOnce: when => `${when}`,
  createInChat: '',
  savePaused: '',
  savePausedHint: '',
  pauseUnconfirmed: '',
  pausedTargetChanged: '',
  savedPaused: '',
  saveRoutine: '',
  agentRoutinesHint: '',
  openRoutines: ''
}

const RU_PLURAL = (count: number, one: string, few: string, many: string) => {
  const mod10 = count % 10
  const mod100 = count % 100

  if (mod10 === 1 && mod100 !== 11) {
    return one
  }

  return mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14) ? few : many
}

const ru: RoutinesCopy = {
  groups: {
    attention: 'Требуют внимания',
    scheduled: 'По расписанию',
    paused: 'Приостановлены',
    finished: 'Завершены'
  },
  search: 'Поиск регулярных задач',
  status: {
    failed: 'Ошибка',
    delivery: 'Не доставлено',
    overdue: 'Просрочено',
    running: 'Выполняется',
    on: 'Включена',
    paused: 'Приостановлена',
    finished: 'Завершена'
  },
  notRunYet: 'Ещё не запускалась',
  runningNow: 'Выполняется сейчас',
  noMatchesDescription: 'Ни одна регулярная задача не подходит под этот поиск или фильтр.',
  emptyDescription: 'Пусть агент сам выполняет работу в выбранное время и присылает вам результаты.',
  banner: {
    failed: {
      today: () => 'Сегодняшний запуск завершился ошибкой',
      yesterday: () => 'Вчерашний запуск завершился ошибкой',
      date: date => `Запуск ${date} завершился ошибкой`,
      last: 'Последний запуск завершился ошибкой'
    },
    notDelivered: {
      today: () => 'Результат сегодняшнего запуска не доставлен',
      yesterday: () => 'Результат вчерашнего запуска не доставлен',
      date: date => `Результат запуска ${date} не доставлен`,
      last: 'Результат последнего запуска не доставлен'
    },
    failedStreak: runs => `Последние запуски (${runs}) завершились ошибкой`,
    overdue: 'Задача не запустилась в назначенное время',
    overdueHint: 'Возможно, Hermes не запущен на этом компьютере.',
    retryAt: when => `Следующая попытка — ${when}.`,
    agentNotRunning: agent => `${agent} сейчас не запущен на этом компьютере.`,
    details: 'Подробнее'
  },
  actions: {
    runNow: 'Запустить сейчас',
    retry: 'Повторить',
    change: 'Изменить',
    view: 'Открыть',
    delete: 'Удалить',
    runRoutine: 'Запустить задачу',
    runNowHint: 'Запустить один раз сейчас. Расписание не изменится.',
    viewError: 'Открыть ошибку',
    undo: 'Отменить'
  },
  sendResultsTo: 'Куда отправлять результаты',
  keptInRuns: 'Только в истории запусков',
  scriptRoutine: 'Выполняет скрипт сам по себе, без агента.',
  model: 'Модель',
  modelDefault: 'Модель по умолчанию',
  runLimit: 'Лимит запусков',
  runLimitHint: 'Полностью останавливает регулярную задачу после такого общего числа запусков за всё время её работы — это не ограничение повторов внутри одного запуска.',
  stopAfter: 'Остановить после',
  runsUnit: 'запусков',
  rememberLastRun: 'Помнить прошлый запуск',
  rememberHint: 'Каждый запуск видит отчёт предыдущего и продолжает с того же места.',
  routineId: 'ID регулярной задачи',
  runs: 'История запусков',
  noRuns: 'Запусков пока не было',
  startingRun: 'Запуск начинается…',
  runChips: { running: 'Выполняется', failed: 'Ошибка', delivery: 'Не доставлено', stopped: 'Остановлен', succeeded: 'Успешно', missed: 'Пропущен' },
  deleteRoutine: 'Удалить регулярную задачу',
  agent: 'Агент',
  name: 'Название',
  namePlaceholder: 'Утренняя сводка',
  instruction: 'Инструкция',
  instructionPlaceholder: 'Что агенту делать каждый раз? Например: кратко пересказать непрочитанную почту и перечислить срочное.',
  frequencies: {
    once: 'Один раз',
    hourly: 'Каждый час',
    daily: 'Каждый день',
    weekdays: 'По будням',
    weekly: 'Каждую неделю',
    monthly: 'Каждый месяц',
    custom: 'Своё'
  },
  at: 'в',
  onDay: 'число',
  customPlaceholder: 'every 2 hours',
  customHint: 'Опишите простыми словами, например «every 2 hours» или «every monday 9am».',
  customHintDeveloper: 'Простые слова, например «every 2 hours», или cron-выражение, например «0 9 * * 1-5».',
  everyRunKept: 'Каждый запуск сохраняется в истории',
  nothingSelected: 'Ничего не выбрано? Результаты всё равно сохранятся в истории запусков.',
  agentChat: agent => `Чат с ${agent}`,
  needsHomeChannel: 'Сначала задайте основной канал',
  noChannels: 'К этому агенту пока не подключён ни один мессенджер.',
  instructionRequired: 'Напишите, что должен сделать агент.',
  scheduleRequired: 'Выберите, когда запускать.',
  schedule: {
    once: (date, time) => `Один раз, ${date} в ${time}`,
    hourly: 'Каждый час',
    hourlyAt: minute => `Каждый час в :${minute}`,
    daily: time => `Каждый день в ${time}`,
    weekdays: time => `С понедельника по пятницу в ${time}`,
    weekly: (day, time) => `Еженедельно: ${day}, ${time}`,
    monthly: (day, time) => `${day}-го числа каждого месяца в ${time}`,
    everyMinutes: count => `Каждые ${count} ${RU_PLURAL(count, 'минуту', 'минуты', 'минут')}`,
    everyHours: count => `Каждые ${count} ${RU_PLURAL(count, 'час', 'часа', 'часов')}`,
    everyDays: count => `Каждые ${count} ${RU_PLURAL(count, 'день', 'дня', 'дней')}`,
    custom: 'По своему расписанию'
  },
  askInChatPrompt: 'Настрой регулярную задачу, которая ',
  railAttention: count =>
    `${count} ${RU_PLURAL(count, 'регулярная задача требует', 'регулярные задачи требуют', 'регулярных задач требуют')} внимания`,
  frequency: 'Частота',
  selectFrequency: 'Выберите частоту',
  lastRan: 'Последний запуск',
  nextRunLabel: 'Следующий запуск',
  notScheduled: 'Не запланирован',
  missedRunsHint: 'Что делать с запусками, пропущенными, пока Hermes не работал.',
  aboutField: label => `Подробнее: ${label}`,
  runColumns: { when: 'Когда', duration: 'Длительность', outcome: 'Результат' },
  loadingMoreRuns: 'Загрузка других запусков…',
  newestRuns: count => `Показаны последние запуски: ${count}.`,
  deleteConfirm: 'Удалить эту регулярную задачу?',
  deleteConfirmHint: 'Её история запусков тоже будет удалена.',
  keepIt: 'Оставить',
  deleted: name => `${name}: удалено.`,
  deleteFailed: name => `Не удалось удалить ${name}. Задача приостановлена и осталась в списке.`,
  undoFailed: name => `${name}: задача восстановлена, но не возобновлена. Она приостановлена.`,
  createTitle: 'Новая регулярная задача',
  editTitle: name => `Изменить «${name}»`,
  startFrom: 'Начать с',
  blank: 'С нуля',
  blankHint: 'Создайте свою задачу',
  template: 'Шаблон',
  templateHint: 'Выберите из шаблонов',
  searchTemplates: 'Поиск шаблонов',
  noTemplates: 'Подходящих шаблонов нет.',
  templatesFailed: 'Не удалось загрузить шаблоны.',
  templateCategories: { daily: 'Ежедневные', weekly: 'Еженедельные', email: 'Почта', general: 'Общие' },
  fromTemplate: title => `По шаблону: ${title}`,
  agentLocked: 'После создания задачи агента изменить нельзя.',
  optional: '(необязательно)',
  firstRun: when => `Первый запуск: ${when}`,
  runsOnce: when => `Один запуск: ${when}`,
  createInChat: 'Создать в чате',
  savePaused: 'Сохранить на паузе',
  savePausedHint: 'Создать, не включая, и проверить перед первым запуском',
  pauseUnconfirmed: 'Не удалось подтвердить сохранение на паузе. Проверьте задачи перед изменением.',
  pausedTargetChanged: 'Чтобы повторить сохранение, вернитесь на исходную машину.',
  savedPaused: 'На паузе, пока вы её не возобновите',
  saveRoutine: 'Сохранить задачу',
  agentRoutinesHint: 'Регулярные задачи создаются и меняются на странице «Регулярные задачи».',
  openRoutines: 'Открыть регулярные задачи'
}

const ar: RoutinesCopy = {
  groups: { attention: 'تحتاج إلى انتباه', scheduled: 'مجدولة', paused: 'متوقفة مؤقتًا', finished: 'منتهية' },
  search: 'البحث في المهام الروتينية',
  status: {
    failed: 'فشلت',
    delivery: 'لم تُرسل',
    overdue: 'متأخرة',
    running: 'قيد التشغيل',
    on: 'مفعّلة',
    paused: 'متوقفة مؤقتًا',
    finished: 'منتهية'
  },
  notRunYet: 'لم تُشغَّل بعد',
  runningNow: 'قيد التشغيل الآن',
  noMatchesDescription: 'لا توجد مهمة روتينية تطابق هذا البحث أو عامل التصفية.',
  emptyDescription: 'دع وكيلًا ينجز عملًا بنفسه في الأوقات التي تختارها ويرسل إليك النتائج.',
  banner: {
    failed: {
      today: () => 'فشل تشغيل اليوم',
      yesterday: () => 'فشل تشغيل الأمس',
      date: date => `فشل تشغيل ${date}`,
      last: 'فشل آخر تشغيل'
    },
    notDelivered: {
      today: () => 'لم تُرسل نتائج تشغيل اليوم',
      yesterday: () => 'لم تُرسل نتائج تشغيل الأمس',
      date: date => `لم تُرسل نتائج تشغيل ${date}`,
      last: 'لم تُرسل نتائج آخر تشغيل'
    },
    failedStreak: runs => `فشلت آخر ${runs} مرات تشغيل`,
    overdue: 'لم تُشغَّل منذ موعدها',
    overdueHint: 'ربما لا يعمل Hermes على هذا الجهاز.',
    retryAt: when => `ستُعاد المحاولة ${when}.`,
    agentNotRunning: agent => `${agent} لا يعمل على هذا الجهاز الآن.`,
    details: 'التفاصيل'
  },
  actions: {
    runNow: 'تشغيل الآن',
    retry: 'إعادة المحاولة',
    change: 'تغيير',
    view: 'عرض',
    delete: 'حذف',
    runRoutine: 'تشغيل المهمة الروتينية',
    runNowHint: 'تشغيل مرة واحدة الآن. يبقى جدولك كما هو.',
    viewError: 'عرض الخطأ',
    undo: 'تراجع'
  },
  sendResultsTo: 'إرسال النتائج إلى',
  keptInRuns: 'تُحفظ في سجل التشغيل فقط',
  scriptRoutine: 'تشغّل نصًا برمجيًا وحده، دون الوكيل.',
  model: 'النموذج',
  modelDefault: 'النموذج الافتراضي',
  runLimit: 'حد التشغيل',
  runLimitHint: 'يوقف المهمة الروتينية نهائيًا بعد هذا العدد الإجمالي من مرات التشغيل طوال عمرها، وليس حدًّا لإعادة المحاولة داخل التشغيل الواحد.',
  stopAfter: 'الإيقاف بعد',
  runsUnit: 'مرات تشغيل',
  rememberLastRun: 'تذكّر آخر تشغيل',
  rememberHint: 'يرى كل تشغيل ما أبلغ عنه التشغيل السابق ويكمل من حيث توقف.',
  routineId: 'معرّف المهمة الروتينية',
  runs: 'سجل التشغيل',
  noRuns: 'لا توجد مرات تشغيل بعد',
  startingRun: 'جارٍ بدء التشغيل…',
  runChips: { running: 'قيد التشغيل', failed: 'فشل', delivery: 'لم يُرسل', stopped: 'أُوقف', succeeded: 'نجح', missed: 'فات' },
  deleteRoutine: 'حذف المهمة الروتينية',
  agent: 'الوكيل',
  name: 'الاسم',
  namePlaceholder: 'موجز الصباح',
  instruction: 'التعليمات',
  instructionPlaceholder: 'ماذا يفعل الوكيل في كل مرة؟ مثلًا: لخّص بريدي غير المقروء واذكر ما هو عاجل.',
  frequencies: {
    once: 'مرة واحدة',
    hourly: 'كل ساعة',
    daily: 'كل يوم',
    weekdays: 'أيام العمل',
    weekly: 'كل أسبوع',
    monthly: 'كل شهر',
    custom: 'مخصص'
  },
  at: 'في',
  onDay: 'في اليوم',
  customPlaceholder: 'every 2 hours',
  customHint: 'اكتبه بكلمات بسيطة، مثل «every 2 hours» أو «every monday 9am».',
  customHintDeveloper: 'كلمات بسيطة مثل «every 2 hours»، أو تعبير cron مثل «0 9 * * 1-5».',
  everyRunKept: 'يُحفظ كل تشغيل في السجل أيضًا',
  nothingSelected: 'لم تختر شيئًا؟ تبقى النتائج محفوظة في سجل التشغيل.',
  agentChat: agent => `المحادثة مع ${agent}`,
  needsHomeChannel: 'عيّن قناة رئيسية أولًا',
  noChannels: 'لا توجد قناة مراسلة متصلة بهذا الوكيل بعد.',
  instructionRequired: 'أخبر الوكيل بما يفعله.',
  scheduleRequired: 'اختر وقت التشغيل.',
  schedule: {
    once: (date, time) => `مرة واحدة، ${date} في ${time}`,
    hourly: 'كل ساعة',
    hourlyAt: minute => `كل ساعة عند الدقيقة ${minute}`,
    daily: time => `كل يوم في ${time}`,
    weekdays: time => `من الاثنين إلى الجمعة في ${time}`,
    weekly: (day, time) => `كل ${day} في ${time}`,
    monthly: (day, time) => `اليوم ${day} من كل شهر في ${time}`,
    everyMinutes: count => `كل ${count} دقيقة`,
    everyHours: count => `كل ${count} ساعة`,
    everyDays: count => `كل ${count} يوم`,
    custom: 'وفق جدول مخصص'
  },
  askInChatPrompt: 'أعدّ لي مهمة روتينية ',
  railAttention: count => `مهام روتينية تحتاج إلى انتباه: ${count}`,
  frequency: 'التكرار',
  selectFrequency: 'اختر التكرار',
  lastRan: 'آخر تشغيل',
  nextRunLabel: 'التشغيل التالي',
  notScheduled: 'غير مجدول',
  missedRunsHint: 'ما يحدث لمرات التشغيل الفائتة أثناء توقف Hermes.',
  aboutField: label => `حول ${label}`,
  runColumns: { when: 'الوقت', duration: 'المدة', outcome: 'النتيجة' },
  loadingMoreRuns: 'جارٍ تحميل المزيد…',
  newestRuns: count => `يُعرض أحدث ${count} مرات تشغيل.`,
  deleteConfirm: 'حذف هذه المهمة الروتينية؟',
  deleteConfirmHint: 'سيُحذف سجل تشغيلها أيضًا.',
  keepIt: 'الإبقاء عليها',
  deleted: name => `حُذفت ${name}.`,
  deleteFailed: name => `تعذّر حذف ${name}. إنها متوقفة مؤقتًا وما زالت في القائمة.`,
  undoFailed: name => `عادت ${name}، لكن تعذّر استئنافها. إنها متوقفة مؤقتًا.`,
  createTitle: 'إنشاء مهمة روتينية',
  editTitle: name => `تعديل «${name}»`,
  startFrom: 'البدء من',
  blank: 'فارغة',
  blankHint: 'أنشئ مهمتك الروتينية',
  template: 'قالب',
  templateHint: 'اختر من القوالب',
  searchTemplates: 'البحث في القوالب',
  noTemplates: 'لا يوجد قالب مطابق.',
  templatesFailed: 'تعذّر تحميل القوالب.',
  templateCategories: { daily: 'يومية', weekly: 'أسبوعية', email: 'البريد', general: 'عامة' },
  fromTemplate: title => `من القالب: ${title}`,
  agentLocked: 'لا يمكن تغيير الوكيل بعد إنشاء المهمة الروتينية.',
  optional: '(اختياري)',
  firstRun: when => `أول تشغيل: ${when}`,
  runsOnce: when => `تشغيل مرة واحدة: ${when}`,
  createInChat: 'الإنشاء في محادثة',
  savePaused: 'حفظ متوقفًا مؤقتًا',
  savePausedHint: 'أنشئها دون تفعيلها، وراجعها قبل أن تعمل',
  pauseUnconfirmed: 'تعذّر تأكيد الحفظ في وضع الإيقاف المؤقت. راجع المهام الروتينية قبل إجراء تغييرات.',
  pausedTargetChanged: 'عُد إلى الجهاز الأصلي لإعادة محاولة الحفظ.',
  savedPaused: 'متوقفة مؤقتًا حتى تستأنفها',
  saveRoutine: 'حفظ المهمة الروتينية',
  agentRoutinesHint: 'تُنشأ المهام الروتينية وتُعدَّل في صفحة المهام الروتينية.',
  openRoutines: 'فتح المهام الروتينية'
}

const COPY: Record<BundledLocale, RoutinesCopy> = { en, fr, de, es, ja, zh, 'zh-hant': zhHant, ru, ar }

export const routinesCopy = redesignCopy('routines', COPY)

export function useRoutinesCopy(): RoutinesCopy {
  return routinesCopy(useI18n().locale)
}
