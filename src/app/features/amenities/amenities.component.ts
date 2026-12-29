import { Component, OnInit } from '@angular/core';
import { DataService } from '../../core/services/data.service';
import { SeoService } from '../../core/services/seo.service';
import { Amenity } from '../../core/models';

interface AmenityGroup {
  title: Amenity['category'];
  icon: string;
  amenities: Amenity[];
}

@Component({
  selector: 'app-amenities',
  standalone: false,
  templateUrl: './amenities.component.html',
  styleUrls: ['./amenities.component.scss']
})
export class AmenitiesComponent implements OnInit {
  groups: AmenityGroup[] = [];

  constructor(private data: DataService, private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.update(
      'Amenities',
      '10 amenities at Tridev Heights PG, Rabale & Ghansoli — Wi-Fi, AC rooms, geyser, washing machine, personal cupboard & fridge, gas stove, 24×7 CCTV, caretaker and daily cleaning.'
    );

    const order: { title: Amenity['category']; icon: string }[] = [
      { title: 'Comfort & rooms', icon: 'king_bed' },
      { title: 'Safety & services', icon: 'verified_user' }
    ];

    this.groups = order.map((group) => ({
      ...group,
      amenities: this.data.amenities.filter((a) => a.category === group.title)
    }));
  }
}
