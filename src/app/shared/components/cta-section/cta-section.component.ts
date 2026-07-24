import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-cta-section',
  standalone: false,
  templateUrl: './cta-section.component.html',
  styleUrls: ['./cta-section.component.scss']
})
export class CtaSectionComponent {
  @Input() eyebrow = 'Ready when you are';
  @Input() title = 'Come see Tridev Heights for yourself';
  @Input() subtitle =
    'A 30-minute visit, a cup of chai, and every question answered. No pressure, no paperwork on day one.';
  @Input() primaryLabel = 'Book a free visit';
  @Input() primaryLink = '/book-visit';
  @Input() secondaryLabel = 'Explore rooms';
  @Input() secondaryLink = '/rooms';
}
