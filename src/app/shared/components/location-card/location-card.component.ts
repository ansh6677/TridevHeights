import { Component, Input } from '@angular/core';
import { PgLocation } from '../../../core/models';

@Component({
  selector: 'app-location-card',
  standalone: false,
  templateUrl: './location-card.component.html',
  styleUrls: ['./location-card.component.scss']
})
export class LocationCardComponent {
  @Input({ required: true }) location!: PgLocation;
}
