import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

/**
 * Every feature is lazy-loaded so the initial bundle stays lean.
 * Route-transition animation keys live on each feature's child routes.
 */
const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./features/home/home.module').then((m) => m.HomeModule)
  },
  {
    path: 'rooms',
    loadChildren: () => import('./features/rooms/rooms.module').then((m) => m.RoomsModule)
  },
  {
    path: 'pricing',
    loadChildren: () => import('./features/pricing/pricing.module').then((m) => m.PricingModule)
  },
  {
    path: 'amenities',
    loadChildren: () => import('./features/amenities/amenities.module').then((m) => m.AmenitiesModule)
  },
  {
    path: 'locations',
    loadChildren: () => import('./features/locations/locations.module').then((m) => m.LocationsModule)
  },
  {
    path: 'gallery',
    loadChildren: () => import('./features/gallery/gallery.module').then((m) => m.GalleryModule)
  },
  {
    path: 'contact',
    loadChildren: () => import('./features/contact/contact.module').then((m) => m.ContactModule)
  },
  {
    path: 'book-visit',
    loadChildren: () => import('./features/book-visit/book-visit.module').then((m) => m.BookVisitModule)
  },
  {
    path: 'faq',
    loadChildren: () => import('./features/faq/faq.module').then((m) => m.FaqModule)
  },
  {
    path: 'privacy-policy',
    loadChildren: () => import('./features/legal/legal.module').then((m) => m.LegalModule)
  },
  {
    path: '404',
    loadChildren: () => import('./features/not-found/not-found.module').then((m) => m.NotFoundModule)
  },
  { path: '**', redirectTo: '404' }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'top',
      anchorScrolling: 'enabled',
      scrollOffset: [0, 96]
    })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
