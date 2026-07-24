import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SharedModule } from '../../shared/shared.module';
import { PricingComponent } from './pricing.component';

const routes: Routes = [{ path: '', component: PricingComponent, data: { animation: 'pricing' } }];

@NgModule({
  declarations: [PricingComponent],
  imports: [SharedModule, RouterModule.forChild(routes)]
})
export class PricingModule {}
