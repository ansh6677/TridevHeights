import { Component } from '@angular/core';

import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-not-found',
  standalone: false,
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss'
})
export class NotFoundComponent {
  constructor(seo: SeoService) {
    seo.update('Page not found', 'The page you were looking for has moved out.');
  }
}
