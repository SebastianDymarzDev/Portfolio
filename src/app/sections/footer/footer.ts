import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../i18n/language.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly t = inject(LanguageService).t;
  protected readonly year = new Date().getFullYear();

    protected scrollToTop(): void {
    window.scrollTo({ top: 0 });
  }
}
