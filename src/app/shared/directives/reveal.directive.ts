import { Directive, ElementRef, Input, OnDestroy, OnInit, Renderer2 } from '@angular/core';

/**
 * Scroll-triggered reveal. Adds `.reveal` immediately and `.is-visible`
 * when the element enters the viewport (IntersectionObserver).
 *
 *   <div appReveal></div>
 *   <div appReveal="left" [revealDelay]="120"></div>
 */
@Directive({
  selector: '[appReveal]',
  standalone: false
})
export class RevealDirective implements OnInit, OnDestroy {
  @Input() appReveal: '' | 'left' | 'right' | 'scale' = '';
  @Input() revealDelay = 0;

  private observer?: IntersectionObserver;

  constructor(private el: ElementRef<HTMLElement>, private renderer: Renderer2) {}

  ngOnInit(): void {
    const node = this.el.nativeElement;
    this.renderer.addClass(node, 'reveal');

    if (this.appReveal) {
      this.renderer.addClass(node, `reveal--${this.appReveal}`);
    }

    if (this.revealDelay > 0) {
      this.renderer.setStyle(node, 'transition-delay', `${this.revealDelay}ms`);
    }

    if (typeof IntersectionObserver === 'undefined') {
      this.renderer.addClass(node, 'is-visible');
      return;
    }

    // If the element is already on/near screen the moment it mounts (true for
    // most above-the-fold content on every device size), reveal it immediately
    // instead of waiting on the observer's first async callback. This avoids a
    // flash-of-invisible-content on slower phones/connections where JS takes a
    // beat to boot and the very first IntersectionObserver tick lands late.
    const rect = node.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < vh && rect.bottom > 0) {
      this.renderer.addClass(node, 'is-visible');
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.renderer.addClass(node, 'is-visible');
            this.observer?.unobserve(node);
          }
        }
      },
      { threshold: 0, rootMargin: '0px 0px 200px 0px' }
    );

    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
