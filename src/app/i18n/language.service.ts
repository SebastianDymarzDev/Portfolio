import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { de, Translations } from './de';
import { en } from './en';

export type Lang = 'de' | 'en';

const STORAGE_KEY = 'lang';
const DICTIONARIES: Record<Lang, Translations> = { de, en };

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);

  /** Aktuelle Sprache: gespeicherte Wahl, sonst die Sprache des Browsers. */
  readonly lang = signal<Lang>(this.initialLang());

  /** Alle Texte der aktuellen Sprache, im Template z. B. t().hero.iAm */
  readonly t = computed(() => DICTIONARIES[this.lang()]);

  constructor() {
    effect(() => {
      const lang = this.lang();
      this.document.documentElement.lang = lang;
      localStorage.setItem(STORAGE_KEY, lang);
    });
  }

  setLang(lang: Lang): void {
    this.lang.set(lang);
  }

  private initialLang(): Lang {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'de' || saved === 'en') {
      return saved;
    }
    return navigator.language.toLowerCase().startsWith('de') ? 'de' : 'en';
  }
}
