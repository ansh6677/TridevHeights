import { Component, Input, OnInit } from '@angular/core';
import { Faq } from '../../../core/models';

@Component({
  selector: 'app-faq-accordion',
  standalone: false,
  templateUrl: './faq-accordion.component.html',
  styleUrls: ['./faq-accordion.component.scss']
})
export class FaqAccordionComponent implements OnInit {
  @Input({ required: true }) faqs: Faq[] = [];
  @Input() openFirst = false;

  openIndex: number | null = null;

  ngOnInit(): void {
    if (this.openFirst && this.faqs.length > 0) {
      this.openIndex = 0;
    }
  }

  toggle(index: number): void {
    this.openIndex = this.openIndex === index ? null : index;
  }
}
