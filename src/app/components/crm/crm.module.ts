import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { CrmComponent } from './crm.component';

@NgModule({
  declarations: [CrmComponent],
  imports: [CommonModule, TranslateModule]
})
export class CrmModule { }
