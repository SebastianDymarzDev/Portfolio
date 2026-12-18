import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

type Lang = 'de' | 'en';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  // Sprachumschaltung ist vorerst nur optisch, Übersetzungen folgen später.
  protected readonly lang = signal<Lang>('de');

  protected setLang(lang: Lang): void {
    this.lang.set(lang);
  }

  protected scrollToTop(): void {
    window.scrollTo({ top: 0 });
  }
}
