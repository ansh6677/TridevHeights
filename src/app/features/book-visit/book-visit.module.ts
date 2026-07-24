import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SharedModule } from '../../shared/shared.module';
import { BookVisitComponent } from './book-visit.component';

const routes: Routes = [
  { path: '', component: BookVisitComponent, data: { animation: 'book-visit' } }
];

@NgModule({
  declarations: [BookVisitComponent],
  imports: [SharedModule, RouterModule.forChild(routes)]
})
export class BookVisitModule {}
