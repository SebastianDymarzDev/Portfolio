import { Translations } from './de';

/** Englische Texte. Fehlt hier ein Schlüssel aus de.ts, meldet der Build einen Fehler. */
export const en: Translations = {
  header: {
    home: 'Go to home page',
    aboutMe: 'About me',
    skills: 'Skills',
    portfolio: 'Portfolio',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  hero: {
    iAm: 'I am',
    role: 'Frontend Developer',
    cta: "Let's talk!",
    scrollDown: 'Scroll down',
    githubLabel: 'GitHub profile of Sebastian Dymarz',
    mailLabel: 'Email to info@sebastian-dymarz.de',
    linkedinLabel: 'LinkedIn profile of Sebastian Dymarz',
  },
  aboutMe: {
    title: 'About me',
    intro:
      "I'm a career changer: as a master craftsman in assembly and car body construction, I led several teams of up to 80 employees in the automotive industry. Now I'm turning my long-standing interest in IT into a profession through further training. I love how a few lines of code can solve real problems, and I still build my own PCs to this day.",
    location:
      "I live in Wittingen (Lower Saxony) and I'm looking for a position in the region. For exciting projects, I'm also open to remote work.",
    learning:
      "I'm always learning and I'm currently expanding my backend skills. Next up is further training as a DevSecOps engineer and in agentic engineering.",
    problemSolving:
      'I approach problems in a structured way: break them down, try things out, keep at it. I learn from every challenge, and when it helps, I reach out to the team.',
    photoAlt: 'Portrait of Sebastian Dymarz',
  },
  skills: {
    title: 'My Skills',
    learning: 'Continually learning',
    bubble: 'I have a special interest in learning',
    text: "I've used these technologies in my projects, from layouts with HTML and CSS to applications with Angular and TypeScript. You can see them in action in the portfolio below.",
    moreBefore: 'Looking for ',
    moreHighlight: 'another skill',
    moreAfter: '?',
    moreText:
      "I'm currently expanding my backend knowledge, and I enjoy learning new frameworks. Tell me what you need.",
    cta: 'Get in touch',
  },
  portfolio: {
    title: 'Portfolio',
    intro: 'Explore a selection of my work here. Try out the projects and see my skills in action.',
    screenshotOf: 'Screenshot of ',
    liveTest: 'Live test',
    github: 'Github',
    projects: {
      join: 'Task manager inspired by the Kanban system. Create and organize tasks using drag and drop, assign users and sort them into categories.',
      pollApp:
        'A poll app that lets you create your own polls, vote and see the results right away. The data is stored with Supabase.',
      roadTo180:
        'A simple jump-and-run game based on an object-oriented approach. Help Delauny collect coins, darts and cans. Level by level, you go deeper into the realm of 180, all the way to the big showdown against King Bullseye I.',
      pokedex: 'A simple reference app based on the PokéAPI that fetches information about Pokémon and displays it clearly.',
    },
  },
  testimonials: {
    label: 'Testimonials',
    prev: 'Previous testimonial',
    next: 'Next testimonial',
    item: 'Testimonial ',
    items: [
      {
        text: 'The time spent together and the exchange with Sebastian during our training were extremely intense, but above all really cool! Whether tinkering with tricky bugs together, giving honest project feedback or motivating each other when things got tough, the chemistry was just right. A super reliable guy with strong drive whom I can recommend to any team.',
        author: 'Denis Bode - Team partner (Urlaubsblog)',
      },
    ],
  },
  contact: {
    title: 'Contact',
    heading: 'Got a problem to solve?',
    text: "I'm looking for a position in IT. Frontend is my home, I'm currently getting into backend, and I'm open to other areas too. Tell me what you're working on, and let's see together if it's a fit.",
    teamQuestion: 'Looking for reinforcement for your IT team? ',
    teamCta: 'Contact me!',
    namePlaceholder: 'Your name',
    nameError: 'Please enter your name',
    emailPlaceholder: 'Your email',
    emailRequired: 'Please enter your email address',
    emailInvalid: 'Please enter a valid email address',
    messagePlaceholder: 'Your message',
    messageError: 'Please enter your message',
    privacyBefore: "I've read the ",
    privacyLink: 'privacy policy',
    privacyAfter: ' and agree to the processing of my data as outlined.',
    privacyError: 'Please accept the privacy policy.',
    send: 'Send message :)',
    sending: 'Sending …',
    success: "Thanks for your message! I'll get back to you as soon as possible.",
    error: "Sending didn't work. Feel free to email me directly at info@sebastian-dymarz.de.",
    toTop: 'Back to top',
  },
  footer: {
    legalNotice: 'Legal notice',
  },
};
