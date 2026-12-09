import { afterNextRender, Component, inject, OnDestroy, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { SiteFooterComponent } from './components/site-footer/site-footer.component';
import { SiteHeaderComponent } from './components/site-header/site-header.component';
import { MotionService } from './services/motion.service';
import { SeoService } from './services/seo.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SiteHeaderComponent, SiteFooterComponent],
  templateUrl: './app.html',
})
export class App implements OnDestroy {
  private readonly router = inject(Router);
  private readonly motion = inject(MotionService);
  private readonly seo = inject(SeoService);
  private routerSub: Subscription | null = null;

  readonly currentPath = signal('/');

  constructor() {
    this.motion.markReady();
    this.seo.updateForPath(this.router.url || '/');

    afterNextRender(() => {
      this.motion.initSmoothScroll();
    });

    this.routerSub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        const nextUrl = event.urlAfterRedirects || '/';
        this.currentPath.set(nextUrl);
        this.seo.updateForPath(nextUrl);
        this.motion.scrollToTopImmediate();
      });
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
    this.motion.destroySmoothScroll();
  }
}
