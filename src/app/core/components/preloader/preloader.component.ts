import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-preloader',
  standalone: false,
  templateUrl: './preloader.component.html',
  styleUrls: ['./preloader.component.scss']
})
export class PreloaderComponent implements OnInit {
  hiding = false;
  removed = false;

  ngOnInit(): void {
    // Give fonts + hero art a beat, then fade the curtain.
    setTimeout(() => {
      this.hiding = true;
      setTimeout(() => (this.removed = true), 650);
    }, 1050);
  }
}
