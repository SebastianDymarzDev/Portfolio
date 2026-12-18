import { Component } from '@angular/core';

interface Project {
  title: string;
  image: string;
  techStack: string;
  description: string;
  liveUrl: string | null;
  githubUrl: string | null;
}

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss',
})
export class Portfolio {
  // Titel aus den Dateinamen abgeleitet. Tech-Stack, Beschreibung und Links sind Platzhalter.
  protected readonly projects: Project[] = [
    {
      title: 'Join',
      image: 'images/portfolio/join.webp',
      techStack: 'JavaScript | HTML | CSS | Firebase',
      description:
        'Aufgabenmanager nach dem Kanban-Prinzip. Aufgaben per Drag-and-drop erstellen und organisieren, Nutzern zuweisen und in Kategorien einteilen.',
      liveUrl: 'https://sebastian-dymarz.de/projekte/join/',
      githubUrl: 'https://github.com/SebastianDymarzDev/Join',
    },
    {
      title: 'Poll App',
      image: 'images/portfolio/poll_app.webp',
      techStack: 'Angular | TypeScript | HTML | CSS | Supabase',
      description:
        'Eine Umfrage-App, mit der du eigene Umfragen erstellst, abstimmst und die Ergebnisse direkt ansehen kannst. Die Daten werden mit Supabase gespeichert.',
      liveUrl: 'https://sebastian-dymarz.de/projekte/poll-app/',
      githubUrl: 'https://github.com/SebastianDymarzDev/poll_app',
    },
    {
      title: 'Road to 180',
      image: 'images/portfolio/road_to_180.webp',
      techStack: 'JavaScript | HTML | CSS',
      description:
        'Ein einfaches Jump-and-Run-Spiel auf Basis eines objektorientierten Ansatzes. Hilf Delauny, Münzen, Pfeile und Dosen zu sammeln. Level für Level geht es tiefer ins Reich der 180, bis zum großen Duell gegen König Bullseye I.',
      liveUrl: 'https://sebastian-dymarz.de/projekte/road-to-180/',
      githubUrl: 'https://github.com/SebastianDymarzDev/Road_to_180',
    },
    {
      title: 'Pokédex',
      image: 'images/portfolio/pokedex.webp',
      techStack: 'JavaScript | HTML | CSS | API',
      description:
        'Ein einfaches Nachschlagewerk auf Basis der PokéAPI, das Informationen zu Pokémon abruft und übersichtlich darstellt.',
      liveUrl: 'https://sebastian-dymarz.de/projekte/pokedex/',
      githubUrl: 'https://github.com/SebastianDymarzDev/pokedex',
    },
  ];
}
