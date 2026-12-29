import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { DataService } from '../../core/services/data.service';
import { SeoService } from '../../core/services/seo.service';
import { LocationId, PgLocation } from '../../core/models';

@Component({
  selector: 'app-contact',
  standalone: false,
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent implements OnInit {
  readonly maps: Record<LocationId, SafeResourceUrl>;
  mapLocation: PgLocation;

  constructor(public data: DataService, private seo: SeoService, sanitizer: DomSanitizer) {
    this.maps = Object.fromEntries(
      this.data.locations.map((l) => [l.id, sanitizer.bypassSecurityTrustResourceUrl(l.mapEmbed)])
    ) as Record<LocationId, SafeResourceUrl>;
    this.mapLocation = this.data.locations[0];
  }

  ngOnInit(): void {
    this.seo.update(
      'Contact',
      'Call, WhatsApp, email or drop by — Tridev Heights PG in Rabale and Ghansoli, Navi Mumbai. Visits daily 9 AM to 8 PM.'
    );
  }
}
