import { useI18n } from '@/i18n'
import { redesignCopy } from '@/i18n/redesign-copy'
import type { BundledLocale } from '@/i18n/types'
import type { FirstTimeSplashPlace } from '@/store/first-time-splash'
import type { PortalAccent } from '@/store/portal-accent'

import type { Artwork } from '../redesign/artwork'

/** The redesign's first-run surfaces for someone new to Hermes (Figma "Prod - Desktop" › Onboarding,
 *  01 Discover & sign in): the first-time splash and its "Make it yours" step, its tray entries, the
 *  empty chat's heading, the sidebar's sign-up card, and the reply to a message held
 *  until sign up. Only the redesign renders them. The destinations' names (Chats, Agents, ...) are the
 *  rail's own labels (renamed-names.ts). */
export interface FirstTimeCopy {
  splash: {
    eyebrow: string
    title: string
    subtitle: string
    /** The rows' list, for assistive tech. */
    listLabel: string
    /** Connections is the redesign's word for the rail's Capabilities destination; the other three
     *  places are named by the rail itself (renamed-names.ts). */
    placeNames: { connections: string }
    lines: Record<FirstTimeSplashPlace, { line: string; example: string }>
    /** Under the rows: the way to the second step. */
    style: { title: string; line: string; action: string }
    /** The second step. */
    theme: {
      eyebrow: string
      title: string
      subtitle: string
      back: string
      color: string
      colors: Record<PortalAccent, string>
      artwork: { title: string; selected: string; names: Record<Artwork, string> }
    }
    ready: string
    footnote: string
    signUp: string
    lookAround: string
    start: string
    /** Under the first step's way on, only with a cloud machine connected: that machine's web app,
     *  opened in the person's own browser. */
    webApp: { title: string; body: string; open: string; dismiss: string }
  }
  tray: {
    signUp: { title: string; description: string; action: string }
    meet: { title: string; description: string; action: string }
    checkIn: { title: string; description: string; action: string }
  }
  landing: {
    /** Over a newcomer's empty chat: the agent's name in the one-line heading. */
    title: string
    /** The same heading where sign up is required: it names the hosted Portal instead. */
    titlePortal: string
    /** In the composer while sign up is required. */
    signUp: string
    /** The composer's resting text before a first task, and after. */
    placeholderIdeas: string
    placeholderRetired: string
    /** After a first finished task (C4, C5): the heading; the line every newcomer's heading carries. */
    back: string
    subtitleRetired: string
    /** Back after a long stay away (C8). */
    awayTitle: string
    awayLine: string
  }
  /** "How's Hermes going so far?" (Onboarding C7 18677:28705) on the new chat's landing. */
  checkIn: {
    eyebrow: string
    title: string
    subtitle: string
    /** The suggestions' list, for assistive tech. */
    listLabel: string
    video: string
    videoLine: string
    weekly: string
    weeklyLine: string
    tour: string
    tourLine: string
    try: string
    open: string
    goingWell: string
    couldBeBetter: string
    dismiss: string
  }
  /** "Want the developer view?" (Onboarding C6 18677:28595), offered in a chat about code. */
  developerView: {
    eyebrow: string
    title: string
    body: string
    preview: string
    previewLine: string
    turnOn: string
    notNow: string
    settingsNote: string
  }
  /** The card at the foot of the chat sidebar while sign up is required. */
  account: { title: string; body: string }
  held: {
    /** Who said what, for assistive tech. */
    you: string
    hermes: string
    /** When the held message was sent: it is always the moment before. */
    justNow: string
    title: string
    body: string
    signUp: string
  }
  /** "Let's try signing in again" (Onboarding 18732:33066, 18695:19224): sign up came back without
   *  signing the visitor in. */
  recovery: {
    eyebrow: string
    title: string
    /** With a message held, and without one. */
    subtitleHeld: string
    subtitle: string
    /** The rows' list, for assistive tech. */
    listLabel: string
    account: string
    accountLine: string
    unverified: string
    request: string
    saved: string
    opening: string
    openingLine: string
    waiting: string
    tryAgain: string
    otherEmail: string
    expired: string
    requestNew: string
  }
}

const en: FirstTimeCopy = {
  splash: {
    eyebrow: 'Hermes Agent',
    title: 'Welcome to Hermes',
    subtitle: 'Give it a task. It learns how you work and keeps going while you’re away.',
    listLabel: 'What Hermes does',
    placeNames: { connections: 'Connections' },
    lines: {
      chats: {
        line: 'Don’t just ask, assign.',
        example: 'e.g. “research my 5 biggest competitors, compare their pricing, cite sources”'
      },
      agents: {
        line: 'A team of experts. Each one gets smarter over time.',
        example: 'e.g. a research agent that knows your industry'
      },
      routines: {
        line: 'Set it once. Hermes keeps checking.',
        example: 'e.g. a table for 2 opening up, a sold-out item back in stock'
      },
      connections: {
        line: 'Connect your everyday apps.',
        example: 'e.g. “check my gmail, add the meeting to my calendar, post the notes in slack and create tasks in Linear”'
      }
    },
    style: {
      title: 'Select your style',
      line: 'Theme and choose your Hermes artwork.',
      action: 'Make it yours'
    },
    theme: {
      eyebrow: 'Your Hermes',
      title: 'Make it yours',
      subtitle: 'Give it a task. It learns how you work and keeps going while you’re away.',
      back: 'Back',
      color: 'Color',
      colors: {
        blue: 'Blue',
        violet: 'Violet',
        pink: 'Pink',
        red: 'Red',
        orange: 'Orange',
        yellow: 'Yellow',
        green: 'Green',
        cyan: 'Cyan'
      },
      artwork: {
        title: 'Make it beautiful',
        selected: 'Selected',
        names: {
          ascend: 'Ascend',
          cathedral: 'Cathedral',
          forest: 'Forest',
          angel: 'Angel',
          sword: 'Sword',
          throne: 'Throne',
          lattice: 'Lattice',
          wing: 'Wing',
          karborn: 'Karborn',
          vanilla: 'Vanilla'
        }
      }
    },
    ready: 'Ready to get started?',
    footnote: 'Click anywhere in the nav to close. Find this again in notifications.',
    signUp: 'Sign up',
    lookAround: 'Look around',
    start: 'Let’s get to work',
    webApp: {
      title: 'Hermes works in your browser too',
      body: 'Open your cloud machine’s agents from any browser, even your phone.',
      open: 'Open in browser',
      dismiss: 'Dismiss'
    }
  },
  tray: {
    signUp: {
      title: 'Ready to get started?',
      description: 'Your own Hermes, set up in about a minute.',
      action: 'Sign up to start'
    },
    meet: {
      title: 'Meet Hermes',
      description: 'See what your agent can do.',
      action: 'Open'
    },
    checkIn: {
      title: 'How’s Hermes going so far?',
      description: 'Keep going with what works, or try something new.',
      action: 'Open'
    }
  },
  landing: {
    title: 'Welcome to Hermes Agent',
    titlePortal: 'Welcome to Hermes Portal',
    signUp: 'Sign up to start',
    placeholderIdeas: 'Give Hermes a task',
    placeholderRetired: 'Give your agent a task',
    back: 'Welcome back.',
    subtitleRetired: 'What would you like your agent to work on?',
    awayTitle: 'Good to see you again.',
    awayLine: 'Your chats and Library are here whenever you need them.',
  },
  account: {
    title: 'Create an Account',
    body: 'Access 200+ cutting-edge models and built-in tools.'
  },
  held: {
    you: 'You',
    hermes: 'Hermes',
    justNow: 'Just now',
    title: 'I can do that',
    body: 'Sign up and I’ll start on it right away. Your own agent will be ready in about a minute.',
    signUp: 'Sign up to start'
  },
  recovery: {
    eyebrow: 'Sign in / Recovery',
    title: 'Let’s try signing in again',
    subtitleHeld: 'The sign-in window closed before we could finish. Your request is still saved.',
    subtitle: 'The sign-in window closed before we could finish.',
    listLabel: 'Where signing in stands',
    account: 'Your account',
    accountLine: 'One account for Hermes and Nous',
    unverified: 'Unverified',
    request: 'Your request',
    saved: 'Saved',
    opening: 'Opening Hermes',
    openingLine: 'This should only take a moment',
    waiting: 'Waiting',
    tryAgain: 'Try again',
    otherEmail: 'Use another email',
    expired: 'Email link expired?',
    requestNew: 'Request a new one.'
  },
  checkIn: {
    eyebrow: 'Return visit / Check in',
    title: 'How’s Hermes going so far?',
    subtitle: 'Keep going with what works, or try something new.',
    listLabel: 'Things to try',
    video: 'Turn a video into a page',
    videoLine: 'A useful way to save what you learn',
    weekly: 'Keep me updated weekly',
    weeklyLine: 'Let a routine follow a topic for you',
    tour: 'Show me around again',
    tourLine: 'Reopen the product introduction',
    try: 'Try',
    open: 'Open',
    goingWell: 'Going well',
    couldBeBetter: 'Could be better',
    dismiss: 'Dismiss'
  },
  developerView: {
    eyebrow: 'Contextual offer / Code detected',
    title: 'Want the developer view?',
    body: 'Watch your agent work: the terminal, files and diffs it uses, beside the conversation.',
    preview: 'See the work as it happens',
    previewLine: 'Terminal, files and diffs alongside the conversation',
    turnOn: 'Turn on developer view',
    notNow: 'Not now',
    settingsNote: 'Change this anytime in Settings.'
  }
}

const fr: FirstTimeCopy = {
  splash: {
    eyebrow: 'Hermes Agent',
    title: 'Bienvenue dans Hermes',
    subtitle: 'Confiez-lui une tâche. Il apprend votre façon de travailler et continue pendant votre absence.',
    listLabel: 'Ce que fait Hermes',
    placeNames: { connections: 'Connexions' },
    lines: {
      chats: {
        line: 'Ne demandez pas, confiez.',
        example: 'ex. « étudie mes 5 plus gros concurrents, compare leurs prix, cite tes sources »'
      },
      agents: {
        line: 'Une équipe d’experts. Chacun s’améliore avec le temps.',
        example: 'ex. un agent recherche qui connaît votre secteur'
      },
      routines: {
        line: 'Réglez-la une fois. Hermes continue de vérifier.',
        example: 'ex. une table pour 2 qui se libère, un article épuisé de nouveau en stock'
      },
      connections: {
        line: 'Connectez vos applications du quotidien.',
        example: 'ex. « consulte mes mails, ajoute la réunion à mon agenda, publie les notes sur Slack et crée les tâches dans Linear »'
      }
    },
    style: {
      title: 'Choisissez votre style',
      line: 'Thème et illustration de votre Hermes.',
      action: 'À votre image'
    },
    theme: {
      eyebrow: 'Votre Hermes',
      title: 'À votre image',
      subtitle: 'Confiez-lui une tâche. Il apprend votre façon de travailler et continue pendant votre absence.',
      back: 'Retour',
      color: 'Couleur',
      colors: {
        blue: 'Bleu',
        violet: 'Violet',
        pink: 'Rose',
        red: 'Rouge',
        orange: 'Orange',
        yellow: 'Jaune',
        green: 'Vert',
        cyan: 'Cyan'
      },
      artwork: {
        title: 'Rendez-le beau',
        selected: 'Choisi',
        names: {
          ascend: 'Ascend',
          cathedral: 'Cathedral',
          forest: 'Forest',
          angel: 'Angel',
          sword: 'Sword',
          throne: 'Throne',
          lattice: 'Lattice',
          wing: 'Wing',
          karborn: 'Karborn',
          vanilla: 'Vanilla'
        }
      }
    },
    ready: 'Prêt à commencer ?',
    footnote: 'Cliquez n’importe où dans la navigation pour fermer. Retrouvez cette page dans les notifications.',
    signUp: 'S’inscrire',
    lookAround: 'Jeter un œil',
    start: 'Au travail',
    webApp: {
      title: 'Hermes fonctionne aussi dans votre navigateur',
      body: 'Ouvrez les agents de votre machine cloud depuis n’importe quel navigateur, même sur votre téléphone.',
      open: 'Ouvrir dans le navigateur',
      dismiss: 'Fermer'
    }
  },
  tray: {
    signUp: {
      title: 'Prêt à commencer ?',
      description: 'Votre propre Hermes, prêt en une minute environ.',
      action: 'S’inscrire pour commencer'
    },
    meet: {
      title: 'Découvrir Hermes',
      description: 'Voyez ce que votre agent sait faire.',
      action: 'Ouvrir'
    },
    checkIn: {
      title: 'Comment se passe Hermes jusqu’ici ?',
      description: 'Continuez ce qui marche, ou essayez autre chose.',
      action: 'Ouvrir'
    }
  },
  landing: {
    title: 'Bienvenue dans Hermes Agent',
    titlePortal: 'Bienvenue dans Hermes Portal',
    signUp: 'S’inscrire pour commencer',
    placeholderIdeas: 'Confiez une tâche à Hermes',
    placeholderRetired: 'Confiez une tâche à votre agent',
    back: 'Bon retour.',
    subtitleRetired: 'Sur quoi votre agent doit-il travailler ?',
    awayTitle: 'Ravi de vous revoir.',
    awayLine: 'Vos discussions et votre Bibliothèque sont là quand vous en avez besoin.',
  },
  account: {
    title: 'Créer un compte',
    body: 'Plus de 200 modèles de pointe et des outils intégrés.'
  },
  held: {
    you: 'Vous',
    hermes: 'Hermes',
    justNow: 'À l’instant',
    title: 'Je peux m’en charger',
    body: 'Inscrivez-vous et je m’y mets tout de suite. Votre propre agent sera prêt en une minute environ.',
    signUp: 'S’inscrire pour commencer'
  },
  recovery: {
    eyebrow: 'Connexion / Reprise',
    title: 'Réessayons de vous connecter',
    subtitleHeld: 'La fenêtre de connexion s’est fermée avant la fin. Votre demande est toujours enregistrée.',
    subtitle: 'La fenêtre de connexion s’est fermée avant la fin.',
    listLabel: 'Où en est la connexion',
    account: 'Votre compte',
    accountLine: 'Un seul compte pour Hermes et Nous',
    unverified: 'Non vérifié',
    request: 'Votre demande',
    saved: 'Enregistrée',
    opening: 'Ouverture de Hermes',
    openingLine: 'Cela ne devrait prendre qu’un instant',
    waiting: 'En attente',
    tryAgain: 'Réessayer',
    otherEmail: 'Utiliser une autre adresse',
    expired: 'Lien e-mail expiré ?',
    requestNew: 'En demander un nouveau.'
  },
  checkIn: {
    eyebrow: 'Retour / Point d’étape',
    title: 'Comment se passe Hermes jusqu’ici ?',
    subtitle: 'Continuez ce qui marche, ou essayez autre chose.',
    listLabel: 'Idées à essayer',
    video: 'Transformer une vidéo en page',
    videoLine: 'Une façon utile de garder ce que vous apprenez',
    weekly: 'Me tenir au courant chaque semaine',
    weeklyLine: 'Une routine suit un sujet pour vous',
    tour: 'Refaire la visite',
    tourLine: 'Rouvrir la présentation du produit',
    try: 'Essayer',
    open: 'Ouvrir',
    goingWell: 'Ça se passe bien',
    couldBeBetter: 'Ça pourrait être mieux',
    dismiss: 'Fermer'
  },
  developerView: {
    eyebrow: 'Suggestion / Code détecté',
    title: 'Voir la vue développeur ?',
    body: 'Regardez votre agent travailler : le terminal, les fichiers et les diffs qu’il utilise, à côté de la discussion.',
    preview: 'Voir le travail en direct',
    previewLine: 'Terminal, fichiers et diffs à côté de la discussion',
    turnOn: 'Activer la vue développeur',
    notNow: 'Pas maintenant',
    settingsNote: 'Modifiable à tout moment dans les Réglages.'
  }
}

const de: FirstTimeCopy = {
  splash: {
    eyebrow: 'Hermes Agent',
    title: 'Willkommen bei Hermes',
    subtitle: 'Gib ihm eine Aufgabe. Er lernt, wie du arbeitest, und macht weiter, während du weg bist.',
    listLabel: 'Was Hermes kann',
    placeNames: { connections: 'Verbindungen' },
    lines: {
      chats: {
        line: 'Nicht nur fragen, beauftragen.',
        example: 'z. B. „recherchiere meine 5 größten Wettbewerber, vergleiche ihre Preise, nenne Quellen“'
      },
      agents: {
        line: 'Ein Team aus Profis. Jeder wird mit der Zeit klüger.',
        example: 'z. B. ein Rechercheagent, der deine Branche kennt'
      },
      routines: {
        line: 'Einmal einrichten. Hermes prüft weiter.',
        example: 'z. B. ein Tisch für 2, der frei wird, ein ausverkaufter Artikel wieder auf Lager'
      },
      connections: {
        line: 'Verbinde deine Alltags-Apps.',
        example: 'z. B. „prüf meine Gmail, trag den Termin in meinen Kalender ein, poste die Notizen in Slack und leg Aufgaben in Linear an“'
      }
    },
    style: {
      title: 'Wähle deinen Stil',
      line: 'Design und Hermes-Artwork auswählen.',
      action: 'Mach es zu deinem'
    },
    theme: {
      eyebrow: 'Dein Hermes',
      title: 'Mach es zu deinem',
      subtitle: 'Gib ihm eine Aufgabe. Er lernt, wie du arbeitest, und macht weiter, während du weg bist.',
      back: 'Zurück',
      color: 'Farbe',
      colors: {
        blue: 'Blau',
        violet: 'Violett',
        pink: 'Pink',
        red: 'Rot',
        orange: 'Orange',
        yellow: 'Gelb',
        green: 'Grün',
        cyan: 'Cyan'
      },
      artwork: {
        title: 'Mach es schön',
        selected: 'Ausgewählt',
        names: {
          ascend: 'Ascend',
          cathedral: 'Cathedral',
          forest: 'Forest',
          angel: 'Angel',
          sword: 'Sword',
          throne: 'Throne',
          lattice: 'Lattice',
          wing: 'Wing',
          karborn: 'Karborn',
          vanilla: 'Vanilla'
        }
      }
    },
    ready: 'Bereit loszulegen?',
    footnote: 'Klicke irgendwo in die Navigation, um zu schließen. Du findest das wieder unter Benachrichtigungen.',
    signUp: 'Registrieren',
    lookAround: 'Umschauen',
    start: 'An die Arbeit',
    webApp: {
      title: 'Hermes läuft auch in deinem Browser',
      body: 'Öffne die Agenten deiner Cloud-Maschine in jedem Browser, sogar auf deinem Handy.',
      open: 'Im Browser öffnen',
      dismiss: 'Schließen'
    }
  },
  tray: {
    signUp: {
      title: 'Bereit loszulegen?',
      description: 'Dein eigenes Hermes, in etwa einer Minute eingerichtet.',
      action: 'Registrieren und loslegen'
    },
    meet: {
      title: 'Hermes kennenlernen',
      description: 'Sieh dir an, was dein Agent kann.',
      action: 'Öffnen'
    },
    checkIn: {
      title: 'Wie läuft es bisher mit Hermes?',
      description: 'Mach weiter mit dem, was funktioniert, oder probier etwas Neues.',
      action: 'Öffnen'
    }
  },
  landing: {
    title: 'Willkommen bei Hermes Agent',
    titlePortal: 'Willkommen bei Hermes Portal',
    signUp: 'Registrieren und loslegen',
    placeholderIdeas: 'Gib Hermes eine Aufgabe',
    placeholderRetired: 'Gib deinem Agenten eine Aufgabe',
    back: 'Willkommen zurück.',
    subtitleRetired: 'Woran soll dein Agent arbeiten?',
    awayTitle: 'Schön, dich wiederzusehen.',
    awayLine: 'Deine Chats und deine Bibliothek sind da, wann immer du sie brauchst.',
  },
  account: {
    title: 'Konto erstellen',
    body: 'Über 200 aktuelle Modelle und integrierte Werkzeuge.'
  },
  held: {
    you: 'Du',
    hermes: 'Hermes',
    justNow: 'Gerade eben',
    title: 'Das kann ich erledigen',
    body: 'Registriere dich und ich lege sofort los. Dein eigener Agent ist in etwa einer Minute bereit.',
    signUp: 'Registrieren und loslegen'
  },
  recovery: {
    eyebrow: 'Anmelden / Wiederherstellen',
    title: 'Versuchen wir die Anmeldung noch einmal',
    subtitleHeld:
      'Das Anmeldefenster wurde geschlossen, bevor wir fertig waren. Deine Anfrage ist weiterhin gespeichert.',
    subtitle: 'Das Anmeldefenster wurde geschlossen, bevor wir fertig waren.',
    listLabel: 'Stand der Anmeldung',
    account: 'Dein Konto',
    accountLine: 'Ein Konto für Hermes und Nous',
    unverified: 'Nicht bestätigt',
    request: 'Deine Anfrage',
    saved: 'Gespeichert',
    opening: 'Hermes wird geöffnet',
    openingLine: 'Das dauert nur einen Moment',
    waiting: 'Wartet',
    tryAgain: 'Erneut versuchen',
    otherEmail: 'Andere E-Mail verwenden',
    expired: 'E-Mail-Link abgelaufen?',
    requestNew: 'Neuen anfordern.'
  },
  checkIn: {
    eyebrow: 'Wiederbesuch / Rückfrage',
    title: 'Wie läuft es bisher mit Hermes?',
    subtitle: 'Mach weiter mit dem, was funktioniert, oder probier etwas Neues.',
    listLabel: 'Zum Ausprobieren',
    video: 'Ein Video in eine Seite verwandeln',
    videoLine: 'Eine nützliche Art, Gelerntes festzuhalten',
    weekly: 'Halte mich wöchentlich auf dem Laufenden',
    weeklyLine: 'Eine Routine verfolgt ein Thema für dich',
    tour: 'Zeig mir alles noch einmal',
    tourLine: 'Die Produkteinführung erneut öffnen',
    try: 'Ausprobieren',
    open: 'Öffnen',
    goingWell: 'Läuft gut',
    couldBeBetter: 'Könnte besser sein',
    dismiss: 'Schließen'
  },
  developerView: {
    eyebrow: 'Vorschlag / Code erkannt',
    title: 'Entwickleransicht gefällig?',
    body: 'Sieh deinem Agenten bei der Arbeit zu: Terminal, Dateien und Diffs neben der Unterhaltung.',
    preview: 'Die Arbeit live sehen',
    previewLine: 'Terminal, Dateien und Diffs neben der Unterhaltung',
    turnOn: 'Entwickleransicht einschalten',
    notNow: 'Nicht jetzt',
    settingsNote: 'Jederzeit in den Einstellungen änderbar.'
  }
}

const es: FirstTimeCopy = {
  splash: {
    eyebrow: 'Hermes Agent',
    title: 'Te damos la bienvenida a Hermes',
    subtitle: 'Dale una tarea. Aprende cómo trabajas y sigue mientras no estás.',
    listLabel: 'Qué hace Hermes',
    placeNames: { connections: 'Conexiones' },
    lines: {
      chats: {
        line: 'No solo preguntes, encarga.',
        example: 'p. ej. «investiga a mis 5 mayores competidores, compara sus precios y cita las fuentes»'
      },
      agents: {
        line: 'Un equipo de expertos. Cada uno mejora con el tiempo.',
        example: 'p. ej. un agente de investigación que conoce tu sector'
      },
      routines: {
        line: 'Configúrala una vez. Hermes sigue comprobando.',
        example: 'p. ej. una mesa para 2 que se libera, un artículo agotado que vuelve a estar disponible'
      },
      connections: {
        line: 'Conecta tus aplicaciones del día a día.',
        example: 'p. ej. «revisa mi Gmail, añade la reunión a mi calendario, publica las notas en Slack y crea tareas en Linear»'
      }
    },
    style: {
      title: 'Elige tu estilo',
      line: 'Tema e ilustración de tu Hermes.',
      action: 'Hazlo tuyo'
    },
    theme: {
      eyebrow: 'Tu Hermes',
      title: 'Hazlo tuyo',
      subtitle: 'Dale una tarea. Aprende cómo trabajas y sigue mientras no estás.',
      back: 'Atrás',
      color: 'Color',
      colors: {
        blue: 'Azul',
        violet: 'Violeta',
        pink: 'Rosa',
        red: 'Rojo',
        orange: 'Naranja',
        yellow: 'Amarillo',
        green: 'Verde',
        cyan: 'Cian'
      },
      artwork: {
        title: 'Hazlo bonito',
        selected: 'Elegida',
        names: {
          ascend: 'Ascend',
          cathedral: 'Cathedral',
          forest: 'Forest',
          angel: 'Angel',
          sword: 'Sword',
          throne: 'Throne',
          lattice: 'Lattice',
          wing: 'Wing',
          karborn: 'Karborn',
          vanilla: 'Vanilla'
        }
      }
    },
    ready: '¿Listo para empezar?',
    footnote: 'Haz clic en cualquier parte de la navegación para cerrar. Encuéntralo de nuevo en las notificaciones.',
    signUp: 'Regístrate',
    lookAround: 'Echar un vistazo',
    start: 'Manos a la obra',
    webApp: {
      title: 'Hermes también funciona en tu navegador',
      body: 'Abre los agentes de tu máquina en la nube desde cualquier navegador, incluso desde tu teléfono.',
      open: 'Abrir en el navegador',
      dismiss: 'Descartar'
    }
  },
  tray: {
    signUp: {
      title: '¿Listo para empezar?',
      description: 'Tu propio Hermes, listo en un minuto aproximadamente.',
      action: 'Regístrate para empezar'
    },
    meet: {
      title: 'Conoce Hermes',
      description: 'Mira lo que puede hacer tu agente.',
      action: 'Abrir'
    },
    checkIn: {
      title: '¿Qué tal te va con Hermes?',
      description: 'Sigue con lo que funciona o prueba algo nuevo.',
      action: 'Abrir'
    }
  },
  landing: {
    title: 'Te damos la bienvenida a Hermes Agent',
    titlePortal: 'Te damos la bienvenida a Hermes Portal',
    signUp: 'Regístrate para empezar',
    placeholderIdeas: 'Dale una tarea a Hermes',
    placeholderRetired: 'Dale una tarea a tu agente',
    back: 'Hola de nuevo.',
    subtitleRetired: '¿En qué quieres que trabaje tu agente?',
    awayTitle: 'Qué bueno verte de nuevo.',
    awayLine: 'Tus chats y tu Biblioteca están aquí cuando los necesites.',
  },
  account: {
    title: 'Crear una cuenta',
    body: 'Más de 200 modelos punteros y herramientas integradas.'
  },
  held: {
    you: 'Tú',
    hermes: 'Hermes',
    justNow: 'Justo ahora',
    title: 'Puedo hacerlo',
    body: 'Regístrate y empiezo ahora mismo. Tu propio agente estará listo en un minuto aproximadamente.',
    signUp: 'Regístrate para empezar'
  },
  recovery: {
    eyebrow: 'Iniciar sesión / Recuperación',
    title: 'Intentemos iniciar sesión de nuevo',
    subtitleHeld: 'La ventana de inicio de sesión se cerró antes de terminar. Tu petición sigue guardada.',
    subtitle: 'La ventana de inicio de sesión se cerró antes de terminar.',
    listLabel: 'Estado del inicio de sesión',
    account: 'Tu cuenta',
    accountLine: 'Una cuenta para Hermes y Nous',
    unverified: 'Sin verificar',
    request: 'Tu petición',
    saved: 'Guardada',
    opening: 'Abriendo Hermes',
    openingLine: 'Solo tardará un momento',
    waiting: 'En espera',
    tryAgain: 'Reintentar',
    otherEmail: 'Usar otro correo',
    expired: '¿Caducó el enlace del correo?',
    requestNew: 'Pide uno nuevo.'
  },
  checkIn: {
    eyebrow: 'Regreso / Consulta',
    title: '¿Qué tal te va con Hermes?',
    subtitle: 'Sigue con lo que funciona o prueba algo nuevo.',
    listLabel: 'Cosas para probar',
    video: 'Convertir un vídeo en una página',
    videoLine: 'Una forma útil de guardar lo que aprendes',
    weekly: 'Mantenme al día cada semana',
    weeklyLine: 'Una rutina sigue un tema por ti',
    tour: 'Enséñame todo otra vez',
    tourLine: 'Volver a abrir la presentación',
    try: 'Probar',
    open: 'Abrir',
    goingWell: 'Va bien',
    couldBeBetter: 'Podría ir mejor',
    dismiss: 'Descartar'
  },
  developerView: {
    eyebrow: 'Sugerencia / Código detectado',
    title: '¿Quieres la vista de desarrollador?',
    body: 'Mira trabajar a tu agente: la terminal, los archivos y los diffs que usa, junto a la conversación.',
    preview: 'Ver el trabajo en directo',
    previewLine: 'Terminal, archivos y diffs junto a la conversación',
    turnOn: 'Activar la vista de desarrollador',
    notNow: 'Ahora no',
    settingsNote: 'Puedes cambiarlo cuando quieras en Ajustes.'
  }
}

const ja: FirstTimeCopy = {
  splash: {
    eyebrow: 'Hermes Agent',
    title: 'Hermes へようこそ',
    subtitle: 'タスクをせてくださいあなたのきをびのもめけます',
    listLabel: 'Hermes にできること',
    placeNames: { connections: '' },
    lines: {
      chats: {
        line: 'するだけでなくせる',
        example: ' 5 をべてをしをして'
      },
      agents: {
        line: 'のチームそれぞれがうほどくなります',
        example: 'をっているリサーチエージェント'
      },
      routines: {
        line: 'すればHermes がしけます',
        example: '2 のがいたときりれがしたとき'
      },
      connections: {
        line: 'いつものアプリをつなぎます',
        example: 'Gmail をしてをカレンダーにれてメモを Slack にしてLinear にタスクをって'
      }
    },
    style: {
      title: 'スタイルをぶ',
      line: 'テーマと Hermes のアートワークをびます',
      action: 'みに'
    },
    theme: {
      eyebrow: 'あなたの Hermes',
      title: 'みに',
      subtitle: 'タスクをせてくださいあなたのきをびのもめけます',
      back: 'る',
      color: 'カラー',
      colors: {
        blue: 'ブルー',
        violet: 'バイオレット',
        pink: 'ピンク',
        red: 'レッド',
        orange: 'オレンジ',
        yellow: 'イエロー',
        green: 'グリーン',
        cyan: 'シアン'
      },
      artwork: {
        title: 'しくる',
        selected: '',
        names: {
          ascend: 'Ascend',
          cathedral: 'Cathedral',
          forest: 'Forest',
          angel: 'Angel',
          sword: 'Sword',
          throne: 'Throne',
          lattice: 'Lattice',
          wing: 'Wing',
          karborn: 'Karborn',
          vanilla: 'Vanilla'
        }
      }
    },
    ready: 'さっそくめますか',
    footnote: 'ナビゲーションのどこかをクリックするとじますからもうけます',
    signUp: '',
    lookAround: 'てまわる',
    start: 'さっそくめる',
    webApp: {
      title: 'Hermes はブラウザでもえます',
      body: 'クラウドマシンのエージェントをスマートフォンをむどのブラウザからでもけます',
      open: 'ブラウザでく',
      dismiss: 'じる'
    }
  },
  tray: {
    signUp: {
      title: 'さっそくめますか',
      description: 'あなたの Hermes を1 ほどでします',
      action: 'してめる'
    },
    meet: {
      title: 'Hermes について',
      description: 'エージェントにできることをてみましょう',
      action: 'く'
    },
    checkIn: {
      title: 'Hermes のいはいかがですか',
      description: 'うまくいっていることをけるかしいことをしましょう',
      action: 'く'
    }
  },
  landing: {
    title: 'Hermes Agent へようこそ',
    titlePortal: 'Hermes Portal へようこそ',
    signUp: 'してめる',
    placeholderIdeas: 'Hermes にタスクをせる',
    placeholderRetired: 'エージェントにタスクをせる',
    back: 'おかえりなさい',
    subtitleRetired: 'エージェントにをせますか',
    awayTitle: 'またおいできてうれしいです',
    awayLine: 'チャットとライブラリはいつでもここにあります',
  },
  account: {
    title: 'アカウントを',
    body: '200 のモデルとみみツールをできます'
  },
  held: {
    you: 'あなた',
    hermes: 'Hermes',
    justNow: 'たった',
    title: 'おせください',
    body: 'すればすぐにりかかりますあなたのエージェントは 1 ほどでできます',
    signUp: 'してめる'
  },
  recovery: {
    eyebrow: 'サインイン / ',
    title: 'もうサインインしましょう',
    subtitleHeld: 'するにサインインがじましたリクエストはされたままです',
    subtitle: 'するにサインインがじました',
    listLabel: 'サインインの',
    account: 'アカウント',
    accountLine: 'Hermes と Nous でのアカウント',
    unverified: '',
    request: 'リクエスト',
    saved: 'み',
    opening: 'Hermes をいています',
    openingLine: 'すぐにわります',
    waiting: '',
    tryAgain: 'もうす',
    otherEmail: 'のメールアドレスをう',
    expired: 'メールのリンクのがれましたか',
    requestNew: 'しいリンクをする'
  },
  checkIn: {
    eyebrow: ' / チェックイン',
    title: 'Hermes のいはいかがですか',
    subtitle: 'うまくいっていることをけるかしいことをしましょう',
    listLabel: 'してみること',
    video: 'をページにまとめる',
    videoLine: 'んだことをすな',
    weekly: 'をけて',
    weeklyLine: 'ルーティンがテーマをいかけます',
    tour: 'もうして',
    tourLine: 'をもうく',
    try: 'す',
    open: 'く',
    goingWell: 'です',
    couldBeBetter: 'のあり',
    dismiss: 'じる'
  },
  developerView: {
    eyebrow: ' / コードを',
    title: 'ビューをいますか',
    body: 'エージェントのをられますっているターミナルファイルをのに',
    preview: 'のをそのままる',
    previewLine: 'のにターミナルファイル',
    turnOn: 'ビューをオンにする',
    notNow: 'はしない',
    settingsNote: 'からいつでもできます'
  }
}

const zh: FirstTimeCopy = {
  splash: {
    eyebrow: 'Hermes Agent',
    title: ' Hermes',
    subtitle: '',
    listLabel: 'Hermes ',
    placeNames: { connections: '' },
    lines: {
      chats: {
        line: '',
        example: '“ 5 ”'
      },
      agents: {
        line: '',
        example: ''
      },
      routines: {
        line: 'Hermes ',
        example: ' 2 '
      },
      connections: {
        line: '',
        example: '“ Gmail Slack Linear ”'
      }
    },
    style: {
      title: '',
      line: ' Hermes ',
      action: ''
    },
    theme: {
      eyebrow: ' Hermes',
      title: '',
      subtitle: '',
      back: '',
      color: '',
      colors: {
        blue: '',
        violet: '',
        pink: '',
        red: '',
        orange: '',
        yellow: '',
        green: '',
        cyan: ''
      },
      artwork: {
        title: '',
        selected: '',
        names: {
          ascend: 'Ascend',
          cathedral: 'Cathedral',
          forest: 'Forest',
          angel: 'Angel',
          sword: 'Sword',
          throne: 'Throne',
          lattice: 'Lattice',
          wing: 'Wing',
          karborn: 'Karborn',
          vanilla: 'Vanilla'
        }
      }
    },
    ready: '',
    footnote: '',
    signUp: '',
    lookAround: '',
    start: '',
    webApp: {
      title: 'Hermes ',
      body: '',
      open: '',
      dismiss: ''
    }
  },
  tray: {
    signUp: {
      title: '',
      description: ' Hermes',
      action: ''
    },
    meet: {
      title: ' Hermes',
      description: '',
      action: ''
    },
    checkIn: {
      title: 'Hermes ',
      description: '',
      action: ''
    }
  },
  landing: {
    title: ' Hermes Agent',
    titlePortal: ' Hermes Portal',
    signUp: '',
    placeholderIdeas: ' Hermes ',
    placeholderRetired: '',
    back: '',
    subtitleRetired: '',
    awayTitle: '',
    awayLine: '',
  },
  account: {
    title: '',
    body: ' 200 '
  },
  held: {
    you: '',
    hermes: 'Hermes',
    justNow: '',
    title: '',
    body: '',
    signUp: ''
  },
  recovery: {
    eyebrow: ' / ',
    title: '',
    subtitleHeld: '',
    subtitle: '',
    listLabel: '',
    account: '',
    accountLine: 'Hermes  Nous ',
    unverified: '',
    request: '',
    saved: '',
    opening: ' Hermes',
    openingLine: '',
    waiting: '',
    tryAgain: '',
    otherEmail: '',
    expired: '',
    requestNew: ''
  },
  checkIn: {
    eyebrow: ' / ',
    title: 'Hermes ',
    subtitle: '',
    listLabel: '',
    video: '',
    videoLine: '',
    weekly: '',
    weeklyLine: '',
    tour: '',
    tourLine: '',
    try: '',
    open: '',
    goingWell: '',
    couldBeBetter: '',
    dismiss: ''
  },
  developerView: {
    eyebrow: ' / ',
    title: '',
    body: '',
    preview: '',
    previewLine: '',
    turnOn: '',
    notNow: '',
    settingsNote: ''
  }
}

const zhHant: FirstTimeCopy = {
  splash: {
    eyebrow: 'Hermes Agent',
    title: ' Hermes',
    subtitle: '',
    listLabel: 'Hermes ',
    placeNames: { connections: '' },
    lines: {
      chats: {
        line: '',
        example: ' 5 '
      },
      agents: {
        line: '',
        example: ''
      },
      routines: {
        line: 'Hermes ',
        example: ' 2 '
      },
      connections: {
        line: '',
        example: ' Gmail Slack Linear '
      }
    },
    style: {
      title: '',
      line: ' Hermes ',
      action: ''
    },
    theme: {
      eyebrow: ' Hermes',
      title: '',
      subtitle: '',
      back: '',
      color: '',
      colors: {
        blue: '',
        violet: '',
        pink: '',
        red: '',
        orange: '',
        yellow: '',
        green: '',
        cyan: ''
      },
      artwork: {
        title: '',
        selected: '',
        names: {
          ascend: 'Ascend',
          cathedral: 'Cathedral',
          forest: 'Forest',
          angel: 'Angel',
          sword: 'Sword',
          throne: 'Throne',
          lattice: 'Lattice',
          wing: 'Wing',
          karborn: 'Karborn',
          vanilla: 'Vanilla'
        }
      }
    },
    ready: '',
    footnote: '',
    signUp: '',
    lookAround: '',
    start: '',
    webApp: {
      title: 'Hermes ',
      body: '',
      open: '',
      dismiss: ''
    }
  },
  tray: {
    signUp: {
      title: '',
      description: ' Hermes',
      action: ''
    },
    meet: {
      title: ' Hermes',
      description: '',
      action: ''
    },
    checkIn: {
      title: 'Hermes ',
      description: '',
      action: ''
    }
  },
  landing: {
    title: ' Hermes Agent',
    titlePortal: ' Hermes Portal',
    signUp: '',
    placeholderIdeas: ' Hermes',
    placeholderRetired: '',
    back: '',
    subtitleRetired: '',
    awayTitle: '',
    awayLine: '',
  },
  account: {
    title: '',
    body: ' 200 '
  },
  held: {
    you: '',
    hermes: 'Hermes',
    justNow: '',
    title: '',
    body: '',
    signUp: ''
  },
  recovery: {
    eyebrow: ' / ',
    title: '',
    subtitleHeld: '',
    subtitle: '',
    listLabel: '',
    account: '',
    accountLine: 'Hermes  Nous ',
    unverified: '',
    request: '',
    saved: '',
    opening: ' Hermes',
    openingLine: '',
    waiting: '',
    tryAgain: '',
    otherEmail: '',
    expired: '',
    requestNew: ''
  },
  checkIn: {
    eyebrow: ' / ',
    title: 'Hermes ',
    subtitle: '',
    listLabel: '',
    video: '',
    videoLine: '',
    weekly: '',
    weeklyLine: '',
    tour: '',
    tourLine: '',
    try: '',
    open: '',
    goingWell: '',
    couldBeBetter: '',
    dismiss: ''
  },
  developerView: {
    eyebrow: ' / ',
    title: '',
    body: '',
    preview: '',
    previewLine: '',
    turnOn: '',
    notNow: '',
    settingsNote: ''
  }
}

const ru: FirstTimeCopy = {
  splash: {
    eyebrow: 'Hermes Agent',
    title: 'Добро пожаловать в Hermes',
    subtitle: 'Дайте задачу. Hermes изучит, как вы работаете, и продолжит, пока вас нет.',
    listLabel: 'Что умеет Hermes',
    placeNames: { connections: 'Подключения' },
    lines: {
      chats: {
        line: 'Не просто спрашивайте, поручайте.',
        example: 'напр. «изучи 5 моих главных конкурентов, сравни их цены, укажи источники»'
      },
      agents: {
        line: 'Команда экспертов. Каждый со временем становится умнее.',
        example: 'напр. исследовательский агент, знающий вашу отрасль'
      },
      routines: {
        line: 'Настройте один раз. Hermes продолжит проверять.',
        example: 'напр. освободился столик на двоих, распроданный товар снова в наличии'
      },
      connections: {
        line: 'Подключите свои повседневные приложения.',
        example: 'напр. «проверь мою почту Gmail, добавь встречу в календарь, опубликуй заметки в Slack и создай задачи в Linear»'
      }
    },
    style: {
      title: 'Выберите стиль',
      line: 'Тема и иллюстрация вашего Hermes.',
      action: 'Под себя'
    },
    theme: {
      eyebrow: 'Ваш Hermes',
      title: 'Под себя',
      subtitle: 'Дайте задачу. Hermes изучит, как вы работаете, и продолжит, пока вас нет.',
      back: 'Назад',
      color: 'Цвет',
      colors: {
        blue: 'Синий',
        violet: 'Фиолетовый',
        pink: 'Розовый',
        red: 'Красный',
        orange: 'Оранжевый',
        yellow: 'Жёлтый',
        green: 'Зелёный',
        cyan: 'Голубой'
      },
      artwork: {
        title: 'Сделайте красиво',
        selected: 'Выбрано',
        names: {
          ascend: 'Ascend',
          cathedral: 'Cathedral',
          forest: 'Forest',
          angel: 'Angel',
          sword: 'Sword',
          throne: 'Throne',
          lattice: 'Lattice',
          wing: 'Wing',
          karborn: 'Karborn',
          vanilla: 'Vanilla'
        }
      }
    },
    ready: 'Готовы начать?',
    footnote: 'Нажмите в любом месте навигации, чтобы закрыть. Эту страницу можно снова найти в уведомлениях.',
    signUp: 'Зарегистрироваться',
    lookAround: 'Осмотреться',
    start: 'За работу',
    webApp: {
      title: 'Hermes работает и в браузере',
      body: 'Открывайте агентов своей облачной машины в любом браузере, даже на телефоне.',
      open: 'Открыть в браузере',
      dismiss: 'Закрыть'
    }
  },
  tray: {
    signUp: {
      title: 'Готовы начать?',
      description: 'Ваш собственный Hermes, готов примерно за минуту.',
      action: 'Зарегистрироваться'
    },
    meet: {
      title: 'Знакомство с Hermes',
      description: 'Посмотрите, что умеет ваш агент.',
      action: 'Открыть'
    },
    checkIn: {
      title: 'Как вам Hermes?',
      description: 'Продолжайте то, что работает, или попробуйте новое.',
      action: 'Открыть'
    }
  },
  landing: {
    title: 'Добро пожаловать в Hermes Agent',
    titlePortal: 'Добро пожаловать в Hermes Portal',
    signUp: 'Зарегистрироваться',
    placeholderIdeas: 'Дайте Hermes задачу',
    placeholderRetired: 'Дайте агенту задачу',
    back: 'С возвращением.',
    subtitleRetired: 'Над чем поработать вашему агенту?',
    awayTitle: 'Рады видеть вас снова.',
    awayLine: 'Ваши чаты и Библиотека здесь, когда понадобятся.',
  },
  account: {
    title: 'Создать аккаунт',
    body: 'Более 200 передовых моделей и встроенные инструменты.'
  },
  held: {
    you: 'Вы',
    hermes: 'Hermes',
    justNow: 'Только что',
    title: 'Я могу это сделать',
    body: 'Зарегистрируйтесь, и я сразу начну. Ваш собственный агент будет готов примерно за минуту.',
    signUp: 'Зарегистрироваться'
  },
  recovery: {
    eyebrow: 'Вход / Восстановление',
    title: 'Попробуем войти ещё раз',
    subtitleHeld: 'Окно входа закрылось раньше, чем мы закончили. Ваш запрос по-прежнему сохранён.',
    subtitle: 'Окно входа закрылось раньше, чем мы закончили.',
    listLabel: 'Как идёт вход',
    account: 'Ваш аккаунт',
    accountLine: 'Один аккаунт для Hermes и Nous',
    unverified: 'Не подтверждён',
    request: 'Ваш запрос',
    saved: 'Сохранён',
    opening: 'Открываем Hermes',
    openingLine: 'Это займёт всего момент',
    waiting: 'Ожидание',
    tryAgain: 'Попробовать снова',
    otherEmail: 'Другой адрес почты',
    expired: 'Ссылка из письма устарела?',
    requestNew: 'Запросите новую.'
  },
  checkIn: {
    eyebrow: 'Возвращение / Как дела',
    title: 'Как вам Hermes?',
    subtitle: 'Продолжайте то, что работает, или попробуйте новое.',
    listLabel: 'Что попробовать',
    video: 'Превратить видео в страницу',
    videoLine: 'Удобный способ сохранить узнанное',
    weekly: 'Присылай новости раз в неделю',
    weeklyLine: 'Регулярная задача следит за темой за вас',
    tour: 'Покажи всё ещё раз',
    tourLine: 'Снова открыть знакомство с продуктом',
    try: 'Попробовать',
    open: 'Открыть',
    goingWell: 'Всё хорошо',
    couldBeBetter: 'Могло быть лучше',
    dismiss: 'Закрыть'
  },
  developerView: {
    eyebrow: 'Предложение / Найден код',
    title: 'Включить вид разработчика?',
    body: 'Смотрите, как работает агент: терминал, файлы и изменения рядом с разговором.',
    preview: 'Видеть работу вживую',
    previewLine: 'Терминал, файлы и изменения рядом с разговором',
    turnOn: 'Включить вид разработчика',
    notNow: 'Не сейчас',
    settingsNote: 'Это можно изменить в Настройках.'
  }
}

const ar: FirstTimeCopy = {
  splash: {
    eyebrow: 'Hermes Agent',
    title: 'مرحبًا بك في Hermes',
    subtitle: 'أعطه مهمة. يتعلّم طريقة عملك ويواصل أثناء غيابك.',
    listLabel: 'ما يفعله Hermes',
    placeNames: { connections: 'الاتصالات' },
    lines: {
      chats: {
        line: 'لا تكتفِ بالسؤال، بل كلّف.',
        example: 'مثلًا: «ابحث عن أكبر 5 منافسين لي، وقارن أسعارهم، واذكر المصادر»'
      },
      agents: {
        line: 'فريق من الخبراء. يزداد كل منهم ذكاءً مع الوقت.',
        example: 'مثلًا: وكيل بحث يعرف مجال عملك'
      },
      routines: {
        line: 'اضبطه مرة واحدة. يواصل Hermes التحقق.',
        example: 'مثلًا: طاولة لشخصين أصبحت متاحة، منتج نفد عاد إلى المخزون'
      },
      connections: {
        line: 'اربط تطبيقاتك اليومية.',
        example: 'مثلًا: «تحقق من بريدي في Gmail، وأضف الاجتماع إلى تقويمي، وانشر الملاحظات في Slack، وأنشئ مهامًا في Linear»'
      }
    },
    style: {
      title: 'اختر أسلوبك',
      line: 'السمة والعمل الفني لـ Hermes الخاص بك.',
      action: 'اجعله على ذوقك'
    },
    theme: {
      eyebrow: 'Hermes الخاص بك',
      title: 'اجعله على ذوقك',
      subtitle: 'أعطه مهمة. يتعلّم طريقة عملك ويواصل أثناء غيابك.',
      back: 'رجوع',
      color: 'اللون',
      colors: {
        blue: 'أزرق',
        violet: 'بنفسجي',
        pink: 'وردي',
        red: 'أحمر',
        orange: 'برتقالي',
        yellow: 'أصفر',
        green: 'أخضر',
        cyan: 'سماوي'
      },
      artwork: {
        title: 'اجعله جميلًا',
        selected: 'محدد',
        names: {
          ascend: 'Ascend',
          cathedral: 'Cathedral',
          forest: 'Forest',
          angel: 'Angel',
          sword: 'Sword',
          throne: 'Throne',
          lattice: 'Lattice',
          wing: 'Wing',
          karborn: 'Karborn',
          vanilla: 'Vanilla'
        }
      }
    },
    ready: 'هل أنت مستعد للبدء؟',
    footnote: 'انقر في أي مكان في شريط التنقل للإغلاق. ستجد هذه الصفحة مجددًا في الإشعارات.',
    signUp: 'سجّل',
    lookAround: 'ألقِ نظرة',
    start: 'لنبدأ العمل',
    webApp: {
      title: 'يعمل Hermes في متصفحك أيضًا',
      body: 'افتح وكلاء جهازك السحابي من أي متصفح، حتى من هاتفك.',
      open: 'افتح في المتصفح',
      dismiss: 'إغلاق'
    }
  },
  tray: {
    signUp: {
      title: 'هل أنت مستعد للبدء؟',
      description: 'نسختك الخاصة من Hermes، جاهزة في نحو دقيقة.',
      action: 'سجّل للبدء'
    },
    meet: {
      title: 'تعرّف على Hermes',
      description: 'اكتشف ما يستطيع وكيلك فعله.',
      action: 'فتح'
    },
    checkIn: {
      title: 'كيف تجد Hermes حتى الآن؟',
      description: 'واصل ما ينجح، أو جرّب شيئًا جديدًا.',
      action: 'فتح'
    }
  },
  landing: {
    title: 'مرحبًا بك في Hermes Agent',
    titlePortal: 'مرحبًا بك في Hermes Portal',
    signUp: 'سجّل للبدء',
    placeholderIdeas: 'أعطِ Hermes مهمة',
    placeholderRetired: 'أعطِ وكيلك مهمة',
    back: 'مرحبًا بعودتك.',
    subtitleRetired: 'على ماذا تريد أن يعمل وكيلك؟',
    awayTitle: 'سعداء برؤيتك مجددًا.',
    awayLine: 'محادثاتك ومكتبتك هنا متى احتجت إليها.',
  },
  account: {
    title: 'أنشئ حسابًا',
    body: 'أكثر من 200 نموذج متطور وأدوات مدمجة.'
  },
  held: {
    you: 'أنت',
    hermes: 'Hermes',
    justNow: 'الآن',
    title: 'يمكنني فعل ذلك',
    body: 'سجّل وسأبدأ عليه فورًا. سيكون وكيلك الخاص جاهزًا في نحو دقيقة.',
    signUp: 'سجّل للبدء'
  },
  recovery: {
    eyebrow: 'تسجيل الدخول / الاسترداد',
    title: 'لنحاول تسجيل الدخول مرة أخرى',
    subtitleHeld: 'أُغلقت نافذة تسجيل الدخول قبل أن ننتهي. طلبك لا يزال محفوظًا.',
    subtitle: 'أُغلقت نافذة تسجيل الدخول قبل أن ننتهي.',
    listLabel: 'حالة تسجيل الدخول',
    account: 'حسابك',
    accountLine: 'حساب واحد لـ Hermes و Nous',
    unverified: 'غير مُتحقَّق',
    request: 'طلبك',
    saved: 'محفوظ',
    opening: 'جارٍ فتح Hermes',
    openingLine: 'لن يستغرق ذلك سوى لحظة',
    waiting: 'في الانتظار',
    tryAgain: 'حاول مرة أخرى',
    otherEmail: 'استخدم بريدًا آخر',
    expired: 'انتهت صلاحية رابط البريد؟',
    requestNew: 'اطلب رابطًا جديدًا.'
  },
  checkIn: {
    eyebrow: 'زيارة مجددة / اطمئنان',
    title: 'كيف تجد Hermes حتى الآن؟',
    subtitle: 'واصل ما ينجح، أو جرّب شيئًا جديدًا.',
    listLabel: 'أشياء لتجربتها',
    video: 'حوّل مقطع فيديو إلى صفحة',
    videoLine: 'طريقة مفيدة لحفظ ما تتعلمه',
    weekly: 'أبقني على اطلاع أسبوعيًا',
    weeklyLine: 'دع روتينًا يتابع موضوعًا لك',
    tour: 'أرني المكان مرة أخرى',
    tourLine: 'أعد فتح التعريف بالمنتج',
    try: 'جرّب',
    open: 'فتح',
    goingWell: 'يسير جيدًا',
    couldBeBetter: 'يمكن أن يكون أفضل',
    dismiss: 'إغلاق'
  },
  developerView: {
    eyebrow: 'اقتراح / تم اكتشاف شيفرة',
    title: 'هل تريد عرض المطوّر؟',
    body: 'شاهد وكيلك يعمل: الطرفية والملفات والفروق التي يستخدمها، بجانب المحادثة.',
    preview: 'شاهد العمل أثناء حدوثه',
    previewLine: 'الطرفية والملفات والفروق بجانب المحادثة',
    turnOn: 'شغّل عرض المطوّر',
    notNow: 'ليس الآن',
    settingsNote: 'يمكنك تغيير هذا في أي وقت من الإعدادات.'
  }
}

const COPY: Record<BundledLocale, FirstTimeCopy> = { en, fr, de, es, ja, zh, 'zh-hant': zhHant, ru, ar }

export const firstTimeCopy = redesignCopy('firstTime', COPY)

export function useFirstTimeCopy(): FirstTimeCopy {
  return firstTimeCopy(useI18n().locale)
}
