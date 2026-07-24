import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SharedModule } from '../../shared/shared.module';
import { NotFoundComponent } from './not-found.component';

const routes: Routes = [
  { path: '', component: NotFoundComponent, data: { animation: 'not-found' } }
];

@NgModule({
  declarations: [NotFoundComponent],
  imports: [SharedModule, RouterModule.forChild(routes)]
})
export class NotFoundModule {}
