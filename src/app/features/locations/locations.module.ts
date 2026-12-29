import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SharedModule } from '../../shared/shared.module';
import { LocationsComponent } from './locations.component';

const routes: Routes = [{ path: '', component: LocationsComponent, data: { animation: 'locations' } }];

@NgModule({
  declarations: [LocationsComponent],
  imports: [SharedModule, RouterModule.forChild(routes)]
})
export class LocationsModule {}
