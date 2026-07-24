import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SharedModule } from '../../shared/shared.module';
import { FaqPageComponent } from './faq-page.component';

const routes: Routes = [
  { path: '', component: FaqPageComponent, data: { animation: 'faq' } }
];

@NgModule({
  declarations: [FaqPageComponent],
  imports: [SharedModule, RouterModule.forChild(routes)]
})
export class FaqModule {}
