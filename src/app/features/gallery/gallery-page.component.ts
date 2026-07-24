import { Component, OnInit } from '@angular/core';
import { DataService } from '../../core/services/data.service';
import { SeoService } from '../../core/services/seo.service';
import { GalleryImage } from '../../core/models';

@Component({
  selector: 'app-gallery-page',
  standalone: false,
  templateUrl: './gallery-page.component.html',
  styleUrls: ['./gallery-page.component.scss']
})
export class GalleryPageComponent implements OnInit {
  categories: string[] = [];
  activeCategory = 'All';

  constructor(private data: DataService, private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.update(
      'Gallery',
      'Photos from around Tridev Heights PG, Rabale — rooms, common areas and everyday life at the property.'
    );
    this.categories = ['All', ...new Set(this.data.gallery.map((img) => img.category))];
  }

  get images(): GalleryImage[] {
    if (this.activeCategory === 'All') {
      return this.data.gallery;
    }
    // Drop span hints when filtering so the grid stays tidy.
    return this.data.gallery
      .filter((img) => img.category === this.activeCategory)
      .map((img) => ({ ...img, span: '' as const }));
  }

  setCategory(category: string): void {
    this.activeCategory = category;
  }
}
