import { Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly brand = 'Tridev Heights PG';

  constructor(private title: Title, private meta: Meta) {}

  /** Sets the document title + description / social meta for the active page. */
  update(pageTitle: string, description: string): void {
    const full = `${pageTitle} · ${this.brand}`;
    this.title.setTitle(full);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: full });
    this.meta.updateTag({ property: 'og:description', content: description });
  }
}
