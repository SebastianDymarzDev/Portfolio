import { Component } from '@angular/core';

interface AboutPoint {
  icon: string;
  text: string;
}

@Component({
  selector: 'app-about-me',
  templateUrl: './about-me.html',
  styleUrl: './about-me.scss',
})
export class AboutMe {
  protected readonly points: AboutPoint[] = [
    {
      icon: 'images/about_me/location_g.svg',
      text: 'Ich wohne in Wittingen (Niedersachsen) und suche eine Stelle in der Region. Für spannende Projekte bin ich auch offen für Remote-Arbeit.',
    },
    {
      icon: 'images/about_me/light_g.svg',
      text: 'Ich lerne ständig dazu und erweitere aktuell meine Kenntnisse im Backend. Als Nächstes stehen Weiterbildungen zum DevSecOps Engineer und im Agentic Engineering an.',
    },
    {
      icon: 'images/about_me/puzzle_g.svg',
      text: 'Ich gehe Probleme strukturiert an: zerlegen, ausprobieren, dranbleiben. Aus jeder Herausforderung lerne ich dazu, und wenn es weiterhilft, suche ich den Austausch im Team.',
    },
  ];
}
