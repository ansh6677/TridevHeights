import { Component, HostListener, Input } from '@angular/core';
import { GalleryImage } from '../../../core/models';

@Component({
  selector: 'app-gallery-grid',
  standalone: false,
  templateUrl: './gallery-grid.component.html',
  styleUrls: ['./gallery-grid.component.scss']
})
export class GalleryGridComponent {
  @Input({ required: true }) images: GalleryImage[] = [];
  @Input() lightbox = true;

  activeIndex: number | null = null;

  get activeImage(): GalleryImage | null {
    return this.activeIndex === null ? null : this.images[this.activeIndex] ?? null;
  }

  open(index: number): void {
    if (!this.lightbox) {
      return;
    }
    this.activeIndex = index;
    document.body.classList.add('no-scroll');
  }

  close(): void {
    this.activeIndex = null;
    document.body.classList.remove('no-scroll');
  }

  step(direction: number): void {
    if (this.activeIndex === null || this.images.length === 0) {
      return;
    }
    const count = this.images.length;
    this.activeIndex = (this.activeIndex + direction + count) % count;
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (this.activeIndex === null) {
      return;
    }
    if (event.key === 'Escape') {
      this.close();
    } else if (event.key === 'ArrowRight') {
      this.step(1);
    } else if (event.key === 'ArrowLeft') {
      this.step(-1);
    }
  }
}
