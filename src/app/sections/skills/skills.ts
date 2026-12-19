import { Component, inject } from '@angular/core';
import { LanguageService } from '../../i18n/language.service';

interface Skill {
  name: string;
  icon: string;
}

@Component({
  selector: 'app-skills',
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected readonly t = inject(LanguageService).t;

  // Vorerst die Skills aus der Figma-Vorlage.
  protected readonly skills: Skill[] = [
    { name: 'HTML', icon: 'html.svg' },
    { name: 'CSS', icon: 'css.svg' },
    { name: 'JavaScript', icon: 'javascript.svg' },
    { name: 'TypeScript', icon: 'typescript.svg' },
    { name: 'Angular', icon: 'angular.svg' },
    { name: 'Supabase', icon: 'supabase.svg' },
    { name: 'Git', icon: 'git.svg' },
    { name: 'REST-API', icon: 'api.svg' },
    { name: 'Scrum', icon: 'scrum.svg' },
    { name: 'Material Design', icon: 'material_design.svg' },
  ];
}
