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
      "I’m a career changer: As a master technician in assembly and auto body repair, I led several teams of up to 80 employees in the automotive industry. Now I’m turning my long-standing interest in IT into a career through continuing education. I’m fascinated by how a few lines of code can solve real-world problems, and I still build my own PCs to this day.",
    location:
      "I live in Wittingen (Lower Saxony) and am looking for a job in the region. I'm also open to remote work for exciting projects.",
    learning:
      "I'm constantly learning and am currently expanding my knowledge of backend development. Next up are training courses to become a DevSecOps Engineer and in Agentic Engineering.",
    problemSolving:
      'I take a structured approach to problems: break them down, try things out, and keep at it. I learn from every challenge, and if it helps, I seek input from the team.',
    photoAlt: 'Portrait of Sebastian Dymarz',
  },
  skills: {
    title: 'My Skills',
    learning: 'Continually learning',
    bubble: 'I have a special interest in learning',
    text: "I've used these technologies in my projects, from layout with HTML and CSS to applications built with Angular and TypeScript. You can see them in action in my portfolio below.",
    moreBefore: 'Looking for ',
    moreHighlight: 'another skill',
    moreAfter: '?',
    moreText:
      "I'm currently expanding my knowledge of backend development, and I enjoy learning new frameworks. Let me know what you need.",
    cta: 'Get in touch',
  },
  portfolio: {
    title: 'Portfolio',
    intro: 'Explore a selection of my work here. Try out the projects and see my skills in action.',
    screenshotOf: 'Screenshot of ',
    liveTest: 'Live test',
    github: 'Github',
    projects: {
      join: 'Task manager based on the Kanban principle. Create and organize tasks using drag-and-drop, assign them to users, and categorize them.',
      pollApp:
        'A survey app that lets you create and conduct your own surveys and view the results right away. The data is stored using Supabase.',
      roadTo180:
        'A simple platformer based on an object-oriented approach. Help Delauny collect coins, arrows, and cans. Level by level, you’ll venture deeper into the realm of 180, until you face off against King Bullseye I in the grand duel.',
      pokedex: 'A simple reference tool based on the PokéAPI that retrieves information about Pokémon and displays it in a clear and organized manner.',
    },
  },
  testimonials: {
    label: 'Testimonials',
    prev: 'Previous testimonial',
    next: 'Next testimonial',
    item: 'Testimonial ',
    items: [
      {
        text: 'The time we spent together and our interactions with Sebastian during our training were extremely intense, but above all, really cool! Whether we were working together to figure out tricky bugs, giving honest project feedback, or motivating each other when things got tough—we just clicked. He’s a super reliable guy with a strong drive, and I can’t recommend him enough to any team.',
        author: 'Denis Bode - Team partner (Urlaubsblog)',
      },
    ],
  },
  contact: {
    title: 'Contact',
    heading: 'Got a problem to solve?',
    text: "I'm looking for a job in IT. I'm most comfortable with front-end development, but I'm currently learning back-end development, and I'm open to other areas as well. Tell me what you're working on, and let's see if it's a good fit.",
    teamQuestion: 'Are you looking to expand your IT team? ',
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
