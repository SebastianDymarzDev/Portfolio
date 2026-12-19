import { Component, computed, inject, signal } from '@angular/core';
import { LanguageService } from '../../i18n/language.service';

@Component({
  selector: 'app-testimonials',
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
})
export class Testimonials {
  protected readonly t = inject(LanguageService).t;

  /** Texte stehen in de.ts / en.ts unter testimonials.items */
  protected readonly testimonials = computed(() => this.t().testimonials.items);

  protected readonly index = signal(0);
  protected readonly current = computed(() => this.testimonials()[this.index()]);

  protected prev(): void {
    const count = this.testimonials().length;
    this.index.update((i) => (i - 1 + count) % count);
  }

  protected next(): void {
    this.index.update((i) => (i + 1) % this.testimonials().length);
  }

  protected goTo(i: number): void {
    this.index.set(i);
  }
}
