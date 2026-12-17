import { Component, signal } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';

interface ContactData {
  name: string;
  email: string;
  message: string;
  privacy: boolean;
}

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly data: ContactData = { name: '', email: '', message: '', privacy: false };
  protected readonly sent = signal(false);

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

  // Versand ist noch nicht angebunden (z. B. PHP-Mailer oder Formular-Service folgt).
  protected onSubmit(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    console.log('Kontaktformular (noch ohne Versand):', this.data);
    this.sent.set(true);
    form.resetForm({ name: '', email: '', message: '', privacy: false });
  }

  protected scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
