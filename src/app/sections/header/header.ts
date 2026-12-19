import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Lang, LanguageService } from '../../i18n/language.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private readonly language = inject(LanguageService);
  protected readonly lang = this.language.lang;
  protected readonly t = this.language.t;

  protected readonly menuOpen = signal(false);

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected setLang(lang: Lang): void {
    this.language.setLang(lang);
  }

  protected scrollToTop(): void {
    this.closeMenu();
    window.scrollTo({ top: 0 });
  }
}