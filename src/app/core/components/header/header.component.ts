import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription, filter } from 'rxjs';

interface NavLink {
  label: string;
  path: string;
  exact?: boolean;
}

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {
  isScrolled = false;
  menuOpen = false;

  readonly links: NavLink[] = [
    { label: 'Home', path: '/', exact: true },
    { label: 'Rooms', path: '/rooms' },
    { label: 'Locations', path: '/locations' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Amenities', path: '/amenities' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Contact', path: '/contact' }
  ];

  private sub?: Subscription;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.onScroll();
    this.sub = this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => this.setMenu(false));
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    document.body.classList.remove('no-scroll');
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled = window.scrollY > 24;
  }

  toggleMenu(): void {
    this.setMenu(!this.menuOpen);
  }

  private setMenu(open: boolean): void {
    this.menuOpen = open;
    document.body.classList.toggle('no-scroll', open);
  }
}
