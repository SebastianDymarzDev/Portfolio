import { Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../i18n/language.service';
import { Translations } from '../../i18n/de';

interface Project {
  title: string;
  image: string;
  techStack: string;
  /** Schlüssel der Beschreibung in de.ts / en.ts */
  descriptionKey: keyof Translations['portfolio']['projects'];
  liveUrl: string | null;
  githubUrl: string | null;
}

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss',
})
export class Portfolio {
  protected readonly t = inject(LanguageService).t;

  private readonly projectList: Project[] = [
    {
      title: 'Join',
      image: 'images/portfolio/join.webp',
      techStack: 'JavaScript | HTML | CSS | Firebase',
      descriptionKey: 'join',
      liveUrl: 'https://sebastian-dymarz.de/projekte/join/',
      githubUrl: 'https://github.com/SebastianDymarzDev/Join',
    },
    {
      title: 'Poll App',
      image: 'images/portfolio/poll_app.webp',
      techStack: 'Angular | TypeScript | HTML | CSS | Supabase',
      descriptionKey: 'pollApp',
      liveUrl: 'https://sebastian-dymarz.de/projekte/poll-app/',
      githubUrl: 'https://github.com/SebastianDymarzDev/poll_app',
    },
    {
      title: 'Road to 180',
      image: 'images/portfolio/road_to_180.webp',
      techStack: 'JavaScript | HTML | CSS',
      descriptionKey: 'roadTo180',
      liveUrl: 'https://sebastian-dymarz.de/projekte/road-to-180/',
      githubUrl: 'https://github.com/SebastianDymarzDev/Road_to_180',
    },
    {
      title: 'Pokédex',
      image: 'images/portfolio/pokedex.webp',
      techStack: 'JavaScript | HTML | CSS | API',
      descriptionKey: 'pokedex',
      liveUrl: 'https://sebastian-dymarz.de/projekte/pokedex/',
      githubUrl: 'https://github.com/SebastianDymarzDev/pokedex',
    },
  ];

  /** Projekte mit der Beschreibung in der aktuellen Sprache */
  protected readonly projects = computed(() =>
    this.projectList.map((p) => ({ ...p, description: this.t().portfolio.projects[p.descriptionKey] })),
  );
}
