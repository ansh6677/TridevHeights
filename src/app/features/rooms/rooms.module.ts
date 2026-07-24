import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SharedModule } from '../../shared/shared.module';
import { RoomsListComponent } from './rooms-list/rooms-list.component';
import { RoomDetailsComponent } from './room-details/room-details.component';

const routes: Routes = [
  { path: '', component: RoomsListComponent, data: { animation: 'rooms' } },
  { path: ':slug', component: RoomDetailsComponent, data: { animation: 'room-details' } }
];

@NgModule({
  declarations: [RoomsListComponent, RoomDetailsComponent],
  imports: [SharedModule, RouterModule.forChild(routes)]
})
export class RoomsModule {}
