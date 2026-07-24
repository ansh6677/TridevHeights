import { Component } from '@angular/core';

import { DataService } from '../../core/services/data.service';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-privacy',
  standalone: false,
  templateUrl: './privacy.component.html',
  styleUrl: './privacy.component.scss'
})
export class PrivacyComponent {
  readonly lastUpdated = 'July 1, 2026';

  constructor(private readonly data: DataService, seo: SeoService) {
    seo.update(
      'Privacy policy',
      'How Tridev Heights PG collects, uses and protects your personal information when you browse our website or book a visit.'
    );
  }

  get contact() {
    return this.data.contact;
  }
}
