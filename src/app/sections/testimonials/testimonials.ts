import { Component, computed, signal } from '@angular/core';

interface Testimonial {
  text: string;
  author: string;
}

@Component({
  selector: 'app-testimonials',
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
})
export class Testimonials {
  protected readonly testimonials: Testimonial[] = [
    { text: 'Die gemeinsame Zeit und der Austausch mit Sebastian während unserer Weiterbildung waren extrem intensiv, aber vor allem richtig cool! Egal ob beim gemeinsamen Tüfteln an kniffligen Bugs, dem ehrlichen Projekt-Feedback oder dem gegenseitigen Motivieren, wenn es mal zäh wurde – die Chemie hat einfach gestimmt. Ein super zuverlässiger Typ mit starkem Drive, den ich jedem Team nur empfehlen kann.', author: 'Denis Bode - Teampartner(Urlaubsblog)' },
  ];

  protected readonly index = signal(0);
  protected readonly current = computed(() => this.testimonials[this.index()]);

  protected prev(): void {
    const count = this.testimonials.length;
    this.index.update((i) => (i - 1 + count) % count);
  }

  protected next(): void {
    this.index.update((i) => (i + 1) % this.testimonials.length);
  }

  protected goTo(i: number): void {
    this.index.set(i);
  }
}
