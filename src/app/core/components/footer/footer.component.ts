import { Component } from '@angular/core';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  readonly year = new Date().getFullYear();
  subscribed = false;

  constructor(public data: DataService) {}

  subscribe(input: HTMLInputElement): void {
    if (input.value.trim().length > 3) {
      this.subscribed = true;
      input.value = '';
    }
  }
}
