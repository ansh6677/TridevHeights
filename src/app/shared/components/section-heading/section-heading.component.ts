import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-section-heading',
  standalone: false,
  templateUrl: './section-heading.component.html',
  styleUrls: ['./section-heading.component.scss']
})
export class SectionHeadingComponent {
  @Input() eyebrow = '';
  @Input() title = '';
  @Input() subtitle = '';
  @Input() align: 'left' | 'center' = 'center';
  @Input() light = false;
}
