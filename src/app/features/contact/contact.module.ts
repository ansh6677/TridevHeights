import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SharedModule } from '../../shared/shared.module';
import { ContactComponent } from './contact.component';

const routes: Routes = [{ path: '', component: ContactComponent, data: { animation: 'contact' } }];

@NgModule({
  declarations: [ContactComponent],
  imports: [SharedModule, RouterModule.forChild(routes)]
})
export class ContactModule {}
