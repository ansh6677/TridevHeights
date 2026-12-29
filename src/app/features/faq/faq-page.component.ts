import { Component } from '@angular/core';

import { DataService } from '../../core/services/data.service';
import { SeoService } from '../../core/services/seo.service';
import { Faq } from '../../core/models';

interface FaqGroup {
  category: Faq['category'];
  icon: string;
  blurb: string;
  faqs: Faq[];
}

@Component({
  selector: 'app-faq-page',
  standalone: false,
  templateUrl: './faq-page.component.html',
  styleUrl: './faq-page.component.scss'
})
export class FaqPageComponent {
  readonly groups: FaqGroup[];
  readonly phone: string;

  constructor(private readonly data: DataService, seo: SeoService) {
    this.phone = data.contact.phone;
    seo.update(
      'FAQs',
      'Answers to the most common questions about living at Tridev Heights PG, Rabale & Ghansoli — locations, booking, payments, guests, notice periods and more.'
    );

    const meta: Array<Omit<FaqGroup, 'faqs'>> = [
      {
        category: 'General',
        icon: 'info',
        blurb: 'The basics — who we are, who lives here and what makes us different.'
      },
      {
        category: 'Booking & payments',
        icon: 'payments',
        blurb: 'Tokens, deposits, rent cycles and everything money-related.'
      },
      {
        category: 'Living here',
        icon: 'home',
        blurb: 'Guests, timings, housekeeping and day-to-day life at Tridev Heights.'
      },
      {
        category: 'Services',
        icon: 'local_laundry_service',
        blurb: 'Laundry, Wi-Fi, housekeeping and the services included with your stay.'
      }
    ];

    this.groups = meta
      .map((m) => ({ ...m, faqs: this.data.getFaqsByCategory(m.category) }))
      .filter((g) => g.faqs.length > 0);
  }
}
