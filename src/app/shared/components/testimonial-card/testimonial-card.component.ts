import { Component, Input } from '@angular/core';
import { Testimonial } from '../../../core/models';

@Component({
  selector: 'app-testimonial-card',
  standalone: false,
  templateUrl: './testimonial-card.component.html',
  styleUrls: ['./testimonial-card.component.scss']
})
export class TestimonialCardComponent {
  @Input({ required: true }) testimonial!: Testimonial;

  get stars(): number[] {
    return Array.from({ length: this.testimonial.rating }, (_, i) => i);
  }

  get initials(): string {
    return this.testimonial.name
      .split(' ')
      .map((part) => part.charAt(0))
      .filter(Boolean)
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }
}
