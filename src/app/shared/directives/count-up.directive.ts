import { AfterViewInit, Directive, ElementRef, Input, OnDestroy } from '@angular/core';

/**
 * Animated counter. Counts the element's text from 0 to the target
 * once it scrolls into view.
 *
 *   <span [appCountUp]="300" countSuffix="+">0</span>
 *   <span [appCountUp]="4.9" [countDecimals]="1"></span>
 */
@Directive({
  selector: '[appCountUp]',
  standalone: false
})
export class CountUpDirective implements AfterViewInit, OnDestroy {
  @Input('appCountUp') target = 0;
  @Input() countPrefix = '';
  @Input() countSuffix = '';
  @Input() countDecimals = 0;
  @Input() countDuration = 1800;

  private observer?: IntersectionObserver;
  private frame?: number;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    this.render(0);

    if (typeof IntersectionObserver === 'undefined') {
      this.render(this.target);
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.animate();
            this.observer?.disconnect();
          }
        }
      },
      { threshold: 0.4 }
    );

    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.frame !== undefined) {
      cancelAnimationFrame(this.frame);
    }
  }

  private animate(): void {
    const start = performance.now();
    const step = (now: number): void => {
      const progress = Math.min((now - start) / this.countDuration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      this.render(this.target * eased);

      if (progress < 1) {
        this.frame = requestAnimationFrame(step);
      }
    };

    this.frame = requestAnimationFrame(step);
  }

  private render(value: number): void {
    const formatted =
      this.countDecimals > 0
        ? value.toFixed(this.countDecimals)
        : Math.round(value).toLocaleString('en-IN');
    this.el.nativeElement.textContent = `${this.countPrefix}${formatted}${this.countSuffix}`;
  }
}
