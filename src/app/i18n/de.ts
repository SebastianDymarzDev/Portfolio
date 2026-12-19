/** Deutsche Texte. Die englische Datei (en.ts) muss genau dieselben Schlüssel haben. */
export const de = {
  header: {
    home: 'Zur Startseite',
    aboutMe: 'Über mich',
    skills: 'Skills',
    portfolio: 'Portfolio',
    contact: 'Kontakt',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
  },
  hero: {
    iAm: 'Ich bin',
    role: 'Frontend-Entwickler',
    cta: 'Lass uns reden!',
    scrollDown: 'Nach unten scrollen',
    githubLabel: 'GitHub-Profil von Sebastian Dymarz',
    mailLabel: 'E-Mail an info@sebastian-dymarz.de',
    linkedinLabel: 'LinkedIn-Profil von Sebastian Dymarz',
  },
  aboutMe: {
    title: 'Über mich',
    intro:
      'Ich bin Quereinsteiger: Als Meister in der Montage und im Karosseriebau habe ich in der Autoindustrie mehrere Teams mit bis zu 80 Mitarbeitern geführt. Jetzt mache ich mein langjähriges Interesse an der IT mit einer Weiterbildung zum Beruf. Mich begeistert, wie man mit ein paar Zeilen Code echte Probleme löst, und meine PCs baue ich bis heute selbst zusammen.',
    location:
      'Ich wohne in Wittingen (Niedersachsen) und suche eine Stelle in der Region. Für spannende Projekte bin ich auch offen für Remote-Arbeit.',
    learning:
      'Ich lerne ständig dazu und erweitere aktuell meine Kenntnisse im Backend. Als Nächstes stehen Weiterbildungen zum DevSecOps Engineer und im Agentic Engineering an.',
    problemSolving:
      'Ich gehe Probleme strukturiert an: zerlegen, ausprobieren, dranbleiben. Aus jeder Herausforderung lerne ich dazu, und wenn es weiterhilft, suche ich den Austausch im Team.',
    photoAlt: 'Portrait von Sebastian Dymarz',
  },
  skills: {
    title: 'Meine Skills',
    learning: 'Stetig am Lernen',
    bubble: 'Ich habe ein besonderes Interesse am Lernen',
    text: 'Diese Technologien habe ich in meinen Projekten eingesetzt, vom Layout mit HTML und CSS bis zur Anwendung mit Angular und TypeScript. Unten im Portfolio siehst du sie im Einsatz.',
    moreBefore: 'Suchst du nach ',
    moreHighlight: 'weiteren Skills',
    moreAfter: '?',
    moreText:
      'Gerade erweitere ich mein Wissen im Backend, und neue Frameworks lerne ich gern dazu. Schreib mir, was du brauchst.',
    cta: 'Kontakt aufnehmen',
  },
  portfolio: {
    title: 'Portfolio',
    intro: 'Hier findest du eine Auswahl meiner Arbeiten. Probier die Projekte aus und sieh meine Skills in Aktion.',
    screenshotOf: 'Screenshot von ',
    liveTest: 'Live-Test',
    github: 'Github',
    projects: {
      join: 'Aufgabenmanager nach dem Kanban-Prinzip. Aufgaben per Drag-and-drop erstellen und organisieren, Nutzern zuweisen und in Kategorien einteilen.',
      pollApp:
        'Eine Umfrage-App, mit der du eigene Umfragen erstellst, abstimmst und die Ergebnisse direkt ansehen kannst. Die Daten werden mit Supabase gespeichert.',
      roadTo180:
        'Ein einfaches Jump-and-Run-Spiel auf Basis eines objektorientierten Ansatzes. Hilf Delauny, Münzen, Pfeile und Dosen zu sammeln. Level für Level geht es tiefer ins Reich der 180, bis zum großen Duell gegen König Bullseye I.',
      pokedex:
        'Ein einfaches Nachschlagewerk auf Basis der PokéAPI, das Informationen zu Pokémon abruft und übersichtlich darstellt.',
    },
  },
  testimonials: {
    label: 'Referenzen',
    prev: 'Vorherige Referenz',
    next: 'Nächste Referenz',
    item: 'Referenz ',
    items: [
      {
        text: 'Die gemeinsame Zeit und der Austausch mit Sebastian während unserer Weiterbildung waren extrem intensiv, aber vor allem richtig cool! Egal ob beim gemeinsamen Tüfteln an kniffligen Bugs, dem ehrlichen Projekt-Feedback oder dem gegenseitigen Motivieren, wenn es mal zäh wurde – die Chemie hat einfach gestimmt. Ein super zuverlässiger Typ mit starkem Drive, den ich jedem Team nur empfehlen kann.',
        author: 'Denis Bode - Teampartner(Urlaubsblog)',
      },
    ],
  },
  contact: {
    title: 'Kontakt',
    heading: 'Hast du ein Problem zu lösen?',
    text: 'Ich suche eine Stelle in der IT. Im Frontend bin ich zu Hause, gerade arbeite ich mich ins Backend ein, und auch für andere Bereiche bin ich offen. Erzähl mir, woran du arbeitest, und wir schauen gemeinsam, ob es passt.',
    teamQuestion: 'Du suchst Verstärkung für dein IT-Team? ',
    teamCta: 'Schreib mir!',
    namePlaceholder: 'Dein Name',
    nameError: 'Bitte gib deinen Namen ein',
    emailPlaceholder: 'Deine Email',
    emailRequired: 'Bitte gib deine E-Mail-Adresse ein',
    emailInvalid: 'Bitte gib eine gültige E-Mail-Adresse ein',
    messagePlaceholder: 'Deine Nachricht',
    messageError: 'Bitte gib deine Nachricht ein',
    privacyBefore: 'Ich habe die ',
    privacyLink: 'Datenschutzerklärung',
    privacyAfter: ' gelesen und stimme der Verarbeitung meiner Daten wie beschrieben zu.',
    privacyError: 'Bitte akzeptiere die Datenschutzerklärung.',
    send: 'Nachricht senden :)',
    sending: 'Wird gesendet …',
    success: 'Danke für deine Nachricht! Ich melde mich so schnell wie möglich.',
    error: 'Das Senden hat nicht geklappt. Schreib mir gern direkt an info@sebastian-dymarz.de.',
    toTop: 'Nach oben',
  },
  footer: {
    legalNotice: 'Impressum',
  },
};

export type Translations = typeof de;
