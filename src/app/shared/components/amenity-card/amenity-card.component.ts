import { Component, Input } from '@angular/core';
import { Amenity } from '../../../core/models';

@Component({
  selector: 'app-amenity-card',
  standalone: false,
  templateUrl: './amenity-card.component.html',
  styleUrls: ['./amenity-card.component.scss']
})
export class AmenityCardComponent {
  @Input({ required: true }) amenity!: Amenity;
  @Input() compact = false;
}
