import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { DataService } from '../../core/services/data.service';
import { SeoService } from '../../core/services/seo.service';
import { LocationId } from '../../core/models';

@Component({
  selector: 'app-locations',
  standalone: false,
  templateUrl: './locations.component.html',
  styleUrls: ['./locations.component.scss']
})
export class LocationsComponent implements OnInit {
  /** Sanitised map iframe URLs, one per location. */
  readonly maps: Record<LocationId, SafeResourceUrl>;

  constructor(public data: DataService, private seo: SeoService, sanitizer: DomSanitizer) {
    this.maps = Object.fromEntries(
      this.data.locations.map((l) => [l.id, sanitizer.bypassSecurityTrustResourceUrl(l.mapEmbed)])
    ) as Record<LocationId, SafeResourceUrl>;
  }

  ngOnInit(): void {
    this.seo.update(
      'Our Locations — Rabale & Ghansoli',
      'Tridev Heights PG has two properties in Navi Mumbai — Rabale (Gothivali) and Ghansoli (Sector 16, near Maratha Motors). Same rent, same rooms, same care. See photos, maps and directions.'
    );
  }
}
