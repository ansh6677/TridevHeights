import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatSnackBarModule } from '@angular/material/snack-bar';

import { SectionHeadingComponent } from './components/section-heading/section-heading.component';
import { RoomCardComponent } from './components/room-card/room-card.component';
import { AmenityCardComponent } from './components/amenity-card/amenity-card.component';
import { TestimonialCardComponent } from './components/testimonial-card/testimonial-card.component';
import { FaqAccordionComponent } from './components/faq-accordion/faq-accordion.component';
import { CtaSectionComponent } from './components/cta-section/cta-section.component';
import { ContactFormComponent } from './components/contact-form/contact-form.component';
import { GalleryGridComponent } from './components/gallery-grid/gallery-grid.component';
import { LocationCardComponent } from './components/location-card/location-card.component';
import { RevealDirective } from './directives/reveal.directive';
import { CountUpDirective } from './directives/count-up.directive';

const DECLARATIONS = [
  SectionHeadingComponent,
  RoomCardComponent,
  AmenityCardComponent,
  TestimonialCardComponent,
  FaqAccordionComponent,
  CtaSectionComponent,
  ContactFormComponent,
  GalleryGridComponent,
  LocationCardComponent,
  RevealDirective,
  CountUpDirective
];

/**
 * SharedModule: reusable presentational components + directives.
 * Imported by every lazy feature module.
 */
@NgModule({
  declarations: DECLARATIONS,
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule, MatSnackBarModule],
  exports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    MatSnackBarModule,
    ...DECLARATIONS
  ]
})
export class SharedModule {}
