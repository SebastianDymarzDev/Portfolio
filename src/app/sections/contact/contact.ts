import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../i18n/language.service';

interface ContactData {
  name: string;
  email: string;
  message: string;
  privacy: boolean;
  website: string; // Honeypot gegen Spam-Bots, bleibt bei Menschen leer
}

type SendStatus = 'idle' | 'sending' | 'success' | 'error';

@Component({
  selector: 'app-contact',
  imports: [FormsModule, RouterLink],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly http = inject(HttpClient);
  protected readonly t = inject(LanguageService).t;

  protected readonly data: ContactData = { name: '', email: '', message: '', privacy: false, website: '' };
  protected readonly status = signal<SendStatus>('idle');

  /** Mindestens ein Zeichen, das kein Leerzeichen ist. */
  protected readonly notBlankPattern = '.*\\S.*';

  /** name@domain.tld, Endung mindestens 2 Buchstaben. */
  protected readonly emailPattern = '^[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{2,}$';

  /** Fehler erst zeigen, wenn das Feld einmal verlassen wurde. */
  protected showError(field: NgModel): boolean {
    return !!field.invalid && !!field.touched;
  }

  /** Gruen markieren, sobald etwas Gueltiges eingegeben wurde. */
  protected showValid(field: NgModel): boolean {
    return !!field.valid && (!!field.dirty || !!field.touched);
  }

  protected onSubmit(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    this.status.set('sending');
    this.http.post('/send-mail.php', this.data).subscribe({
      next: () => {
        this.status.set('success');
        form.resetForm({ name: '', email: '', message: '', privacy: false, website: '' });
      },
      error: () => this.status.set('error'),
    });
  }

  protected scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
