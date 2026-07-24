import { Component, OnInit } from '@angular/core';
import { DataService } from '../../core/services/data.service';
import { SeoService } from '../../core/services/seo.service';
import { Faq, Room } from '../../core/models';

interface Inclusion {
  icon: string;
  label: string;
}

interface AddOn {
  icon: string;
  name: string;
  price: string;
  note: string;
}

@Component({
  selector: 'app-pricing',
  standalone: false,
  templateUrl: './pricing.component.html',
  styleUrls: ['./pricing.component.scss']
})
export class PricingComponent implements OnInit {
  /** When true, plan cards show air-conditioned room rates. */
  withAc = false;

  rooms: Room[] = [];
  paymentFaqs: Faq[] = [];

  readonly inclusions: Inclusion[] = [
    { icon: 'ac_unit', label: 'Air-conditioning' },
    { icon: 'wifi', label: '500 Mbps fibre Wi-Fi' },
    { icon: 'shower', label: 'Instant geyser' },
    { icon: 'local_laundry_service', label: 'Washing machine access' },
    { icon: 'kitchen', label: 'Personal fridge & cupboard' },
    { icon: 'local_fire_department', label: 'Gas stove access' },
    { icon: 'videocam', label: '24×7 CCTV' },
    { icon: 'support_agent', label: 'Caretaker & daily cleaning' }
  ];

  readonly addOns: AddOn[] = [
    { icon: 'directions_car', name: 'Car parking', price: '₹1,500/mo', note: 'Limited covered slots, first come first served.' },
    { icon: 'iron', name: 'Wash & fold service', price: '₹499/mo', note: 'Skip the washing machine — we wash, dry and fold, delivered to your door twice a week.' },
    { icon: 'meeting_room', name: 'Guest stay pass', price: '₹299/night', note: 'Have a friend or family member stay over — just add a pass on the app.' }
  ];

  constructor(public data: DataService, private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.update(
      'Pricing',
      'Transparent all-inclusive pricing from ₹8,999/month at Tridev Heights PG, Rabale. One refundable deposit, zero brokerage, no hidden charges.'
    );
    this.rooms = this.data.rooms;
    this.paymentFaqs = this.data.getFaqsByCategory('Booking & payments');
  }
}
