import { Component, Input } from '@angular/core';
import { Room } from '../../../core/models';

@Component({
  selector: 'app-room-card',
  standalone: false,
  templateUrl: './room-card.component.html',
  styleUrls: ['./room-card.component.scss']
})
export class RoomCardComponent {
  @Input({ required: true }) room!: Room;
}
