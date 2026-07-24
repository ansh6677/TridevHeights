import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from '../../core/services/data.service';
import { SeoService } from '../../core/services/seo.service';
import { Faq, Room } from '../../core/models';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
  @ViewChild('testimonialTrack') testimonialTrack?: ElementRef<HTMLDivElement>;

  featuredRooms: Room[] = [];
  faqPreview: Faq[] = [];

  /** Hero slideshow state */
  activeSlide = 0;
  private slideTimer?: number;
  private testimonialTimer?: number;

  // Hero search state
  searchType = 'all';
  moveIn = '';
  budget = '';

  /** Move-in can't be in the past; capped 3 months out. Local date, not UTC. */
  private static toLocalISO(d: Date): string {
    const y = d.getFullYear();
    const m = `${d.getMonth() + 1}`.padStart(2, '0');
    const day = `${d.getDate()}`.padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  readonly today = HomeComponent.toLocalISO(new Date());
  readonly maxDate = HomeComponent.toLocalISO(
    new Date(new Date().setMonth(new Date().getMonth() + 3))
  );

  readonly roomTypes = [
    { value: 'all', label: 'Select room' },
    { value: 'triple', label: 'Triple sharing' },
    { value: 'twin', label: 'Double sharing' },
    { value: 'single', label: 'Single (private)' }
  ];

  readonly budgets = [
    { value: '', label: 'Any budget' },
    { value: '7000', label: 'Under ₹7,000' },
    { value: '10000', label: 'Under ₹10,000' },
    { value: '20000', label: 'Under ₹20,000' }
  ];

  constructor(public data: DataService, private router: Router, private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.update(
      'Premium Co-Living in Rabale, Navi Mumbai',
      'Designer rooms with AC, Wi-Fi, geyser and daily cleaning, plus a real community — fully managed with zero brokerage. Book a free visit to Tridev Heights PG.'
    );
    this.featuredRooms = this.data.rooms.slice(0, 3);
    this.faqPreview = this.data.faqs.slice(0, 4);

    // Auto-sliding hero background
    this.slideTimer = window.setInterval(() => {
      this.activeSlide = (this.activeSlide + 1) % this.data.heroSlides.length;
    }, 5500);

    // Auto-sliding testimonials (pauses on hover via template events)
    this.startTestimonialAutoplay();
  }

  ngOnDestroy(): void {
    window.clearInterval(this.slideTimer);
    window.clearInterval(this.testimonialTimer);
  }

  startTestimonialAutoplay(): void {
    window.clearInterval(this.testimonialTimer);
    this.testimonialTimer = window.setInterval(() => {
      const el = this.testimonialTrack?.nativeElement;
      if (!el) {
        return;
      }
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 24;
      if (atEnd) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: 380, behavior: 'smooth' });
      }
    }, 4200);
  }

  stopTestimonialAutoplay(): void {
    window.clearInterval(this.testimonialTimer);
  }

  searchRooms(): void {
    const queryParams: Record<string, string> = {};
    if (this.searchType !== 'all') {
      queryParams['type'] = this.searchType;
    }
    if (this.budget) {
      queryParams['budget'] = this.budget;
    }
    this.router.navigate(['/rooms'], { queryParams });
  }

  scrollTestimonials(direction: number): void {
    this.testimonialTrack?.nativeElement.scrollBy({ left: direction * 380, behavior: 'smooth' });
  }
}
