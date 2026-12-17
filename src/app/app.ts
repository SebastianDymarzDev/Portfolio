import { Component } from '@angular/core';
import { Header } from './sections/header/header';
import { Hero } from './sections/hero/hero';
import { AboutMe } from './sections/about-me/about-me';
import { Skills } from './sections/skills/skills';
import { Portfolio } from './sections/portfolio/portfolio';
import { Testimonials } from './sections/testimonials/testimonials';
import { Contact } from './sections/contact/contact';
import { Footer } from './sections/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, AboutMe, Skills, Portfolio, Testimonials, Contact, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
