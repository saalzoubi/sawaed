import { Component, NgZone, OnInit } from '@angular/core';
import * as AOS from 'aos';
import { Title, Meta } from '@angular/platform-browser';
import { TranslateService } from '@ngx-translate/core';
import {LanguageService} from 'src/app/services/language/language.service';
import { Location } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  constructor(
    private titleService: Title,
    private metaService: Meta,
    private languageService: LanguageService,
    private zone: NgZone
    ){
    }
  ngOnInit(): void{

    this.languageService.initLanguage();



    this.metaService.addTags([
      {name: 'keywords', content: 'Sawaed Elm, Software Development, Hardware Development, Cloud Computing, Software Engineering, Computer Engineering,development,technologies, Mobile Apps, Sawaed, Technologies, Elm,سواعد العلم , علم, سواعد, علم للتقنيات, سواعد للتقنيات, اندرويد, ايفون هندسة البرمجيات, هندسة الحاسوب, تطوير البرمجيات, تكنولوجيا, تطبيقات, برمجة'},
    ]);


    AOS.init();

    this.zone.runOutsideAngular(() => this.trackPointerOnGlass());
  }

  // Moves the highlight on .glass surfaces, and the lean of .glass-tilt ones, with the mouse (see glass.scss).
  private trackPointerOnGlass(): void {
    let current: HTMLElement | null = null;

    const moveTo = (next: HTMLElement | null) => {
      if (current && current !== next) {
        ['--mx', '--my', '--ax', '--ay', '--tilt'].forEach(name => current.style.removeProperty(name));
      }
      current = next;
    };

    document.addEventListener('pointermove', (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') { return; }
      moveTo((event.target as Element).closest<HTMLElement>('.glass'));
      if (!current) { return; }

      const box = current.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      current.style.setProperty('--mx', `${x}px`);
      current.style.setProperty('--my', `${y}px`);

      if (current.classList.contains('glass-tilt')) {
        const dx = x / box.width - 0.5;
        const dy = y / box.height - 0.5;
        current.style.setProperty('--ax', `${-dy}`);
        current.style.setProperty('--ay', `${dx}`);
        current.style.setProperty('--tilt', `${Math.hypot(dx, dy) * 9}deg`);
      }
    }, { passive: true });

    document.documentElement.addEventListener('pointerleave', () => moveTo(null));
  }
}
