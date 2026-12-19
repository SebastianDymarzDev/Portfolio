import { Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../i18n/language.service';

interface AboutPoint {
  icon: string;
  text: string;
}

@Component({
  selector: 'app-about-me',
  templateUrl: './about-me.html',
  styleUrl: './about-me.scss',
})
export class AboutMe {
  protected readonly t = inject(LanguageService).t;

  protected readonly points = computed<AboutPoint[]>(() => [
    { icon: 'images/about_me/location_g.svg', text: this.t().aboutMe.location },
    { icon: 'images/about_me/light_g.svg', text: this.t().aboutMe.learning },
    { icon: 'images/about_me/puzzle_g.svg', text: this.t().aboutMe.problemSolving },
  ]);
}
