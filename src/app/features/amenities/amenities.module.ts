import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SharedModule } from '../../shared/shared.module';
import { AmenitiesComponent } from './amenities.component';

const routes: Routes = [{ path: '', component: AmenitiesComponent, data: { animation: 'amenities' } }];

@NgModule({
  declarations: [AmenitiesComponent],
  imports: [SharedModule, RouterModule.forChild(routes)]
})
export class AmenitiesModule {}
