import { Component, inject } from '@angular/core';
import { LanguageService } from '../../i18n/language.service';

@Component({
  selector: 'app-legal-notice',
  templateUrl: './legal-notice.html',
})
export class LegalNotice {
  protected readonly lang = inject(LanguageService).lang;
}