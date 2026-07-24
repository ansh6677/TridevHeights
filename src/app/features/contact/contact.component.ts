import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { DataService } from '../../core/services/data.service';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-contact',
  standalone: false,
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent implements OnInit {
  mapUrl: SafeResourceUrl;

  constructor(public data: DataService, private seo: SeoService, sanitizer: DomSanitizer) {
    this.mapUrl = sanitizer.bypassSecurityTrustResourceUrl(this.data.contact.mapEmbed);
  }

  ngOnInit(): void {
    this.seo.update(
      'Contact',
      'Call, WhatsApp, email or drop by — Tridev Heights PG, Sector 20, Rabale, Navi Mumbai. Visits daily 9 AM to 8 PM.'
    );
  }
}
