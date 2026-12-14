import { afterNextRender, Component, computed, inject, OnDestroy, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { EntryLoaderComponent } from './components/shared/entry-loader.component';
import { SiteFooterComponent } from './components/site-footer/site-footer.component';
import { SiteHeaderComponent } from './components/site-header/site-header.component';
import { MotionService } from './services/motion.service';
import { PortfolioStoreService } from './services/portfolio-store.service';
import { SeoService } from './services/seo.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SiteHeaderComponent, SiteFooterComponent, EntryLoaderComponent],
  templateUrl: './app.html',
})
export class App implements OnDestroy {
  private readonly router = inject(Router);
  private readonly motion = inject(MotionService);
  private readonly seo = inject(SeoService);
  private readonly store = inject(PortfolioStoreService);
  private routerSub: Subscription | null = null;

  readonly currentPath = signal('/');
  readonly isAdminRoute = computed(() => this.currentPath().startsWith('/admin'));

  constructor() {
    this.motion.markReady();
    const initialUrl = this.router.url || '/';
    this.currentPath.set(initialUrl);
    this.seo.updateForPath(initialUrl);
    this.store.init();

    afterNextRender(() => {
      if (!this.isAdminRoute()) {
        this.motion.initSmoothScroll();
      }
    });

    this.routerSub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        const nextUrl = event.urlAfterRedirects || '/';
        this.currentPath.set(nextUrl);
        this.seo.updateForPath(nextUrl);
        if (nextUrl.startsWith('/admin')) {
          this.motion.destroySmoothScroll();
        } else {
          this.motion.scrollToTopImmediate();
        }
      });
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
    this.motion.destroySmoothScroll();
  }
}
