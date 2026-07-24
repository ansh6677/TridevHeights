import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SharedModule } from '../../shared/shared.module';
import { GalleryPageComponent } from './gallery-page.component';

const routes: Routes = [{ path: '', component: GalleryPageComponent, data: { animation: 'gallery' } }];

@NgModule({
  declarations: [GalleryPageComponent],
  imports: [SharedModule, RouterModule.forChild(routes)]
})
export class GalleryModule {}
