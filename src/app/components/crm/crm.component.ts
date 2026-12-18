import { Component, OnInit, OnDestroy } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';

// SAWAED CRM product page at /product/crm. Shares the product-page styles (.ov-*) with the
// school overview; crm.component.scss adds only the drawn app previews.
@Component({
  selector: 'app-crm',
  templateUrl: './crm.component.html',
  styleUrls: ['../school/overview/school-overview.component.scss', './crm.component.scss']
})
export class CrmComponent implements OnInit, OnDestroy {

  readonly contactEmail = 'sawaedelm@sawaedelm.com';

  // Sample content of the drawn previews. English in both languages, like the CRM's own UI;
  // the stages are the CRM's default pipeline.
  readonly board = [
    { stage: 'In Progress', deals: [{ name: 'Website renewal', value: 'JOD 4,500' }, { name: 'Training package', value: 'JOD 2,200' }] },
    { stage: 'Presented', deals: [{ name: 'School rollout', value: 'JOD 12,000' }] },
    { stage: 'Negotiation', deals: [{ name: 'Retail POS', value: 'JOD 8,750' }, { name: 'Support contract', value: 'JOD 3,000' }] },
    { stage: 'Won', won: true, deals: [{ name: 'Banking portal', value: 'JOD 21,000' }] },
  ];
  readonly projects = [
    { code: 'SP', name: 'School Platform', role: 'Project Manager' },
    { code: 'BS', name: 'Banking Systems', role: 'Sales Rep' },
    { code: 'RP', name: 'Retail POS', role: 'Viewer' },
  ];
  readonly tasks = [
    { icon: 'fas fa-phone', title: 'Follow-up call', time: '10:00' },
    { icon: 'fas fa-users', title: 'Client meeting', time: '12:30' },
    { icon: 'fas fa-desktop', title: 'Product demo', time: '15:00' },
  ];

  chips: string[] = [];
  personas: any[] = [];
  spotlights: any[] = [];
  features: any[] = [];
  controlPoints: string[] = [];

  private langSub: Subscription;

  constructor(private translateService: TranslateService) { }

  ngOnInit(): void {
    window.scrollTo(0, 0);
    this.loadData();
    this.langSub = this.translateService.onLangChange.subscribe(() => this.loadData());
  }

  ngOnDestroy(): void {
    // Undefined when the page is left before init (LanguageService's redirect to /ar).
    this.langSub?.unsubscribe();
  }

  loadData(): void {
    const keys = [
      'Crm.Hero.Chips',
      'Crm.Audience.Personas',
      'Crm.Spotlights',
      'Crm.FeatureList',
      'Crm.Control.Points',
    ];
    this.translateService.get(keys).subscribe((t: any) => {
      const list = (v: any) => Array.isArray(v) ? v : [];
      this.chips = list(t[keys[0]]);
      this.personas = list(t[keys[1]]);
      this.spotlights = list(t[keys[2]]);
      this.features = list(t[keys[3]]);
      this.controlPoints = list(t[keys[4]]);
    });
  }

  scroll(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
