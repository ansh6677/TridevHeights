import { CommonModule } from '@angular/common';
import { NgModule, Optional, SkipSelf } from '@angular/core';
import { RouterModule } from '@angular/router';

import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { PreloaderComponent } from './components/preloader/preloader.component';

/**
 * CoreModule holds app-shell singletons (header, footer, preloader).
 * It must only ever be imported by AppModule.
 */
@NgModule({
  declarations: [HeaderComponent, FooterComponent, PreloaderComponent],
  imports: [CommonModule, RouterModule],
  exports: [HeaderComponent, FooterComponent, PreloaderComponent]
})
export class CoreModule {
  constructor(@Optional() @SkipSelf() parent: CoreModule) {
    if (parent) {
      throw new Error('CoreModule is already loaded. Import it in AppModule only.');
    }
  }
}
