import { Component } from '@angular/core';
import { LanguageService } from 'src/app/services/language/language.service';

// Home-page teaser linking to the SAWAED CRM page (/product/crm). Same card as the school teaser.
@Component({
  selector: 'app-crm-promo',
  templateUrl: './crm-promo.component.html',
  styleUrls: ['../school-promo/school-promo.component.scss', './crm-promo.component.scss']
})
export class CrmPromoComponent {
  readonly stages = [
    { name: 'In Progress', width: 90 },
    { name: 'Presented', width: 68 },
    { name: 'Negotiation', width: 46 },
    { name: 'Won', width: 30 },
  ];

  constructor(public languageService: LanguageService) {}
}
