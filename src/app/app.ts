import { afterNextRender, Component, inject, OnDestroy, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { SiteFooterComponent } from './components/site-footer/site-footer.component';
import { SiteHeaderComponent } from './components/site-header/site-header.component';
import { MotionService } from './services/motion.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SiteHeaderComponent, SiteFooterComponent],
  templateUrl: './app.html',
})
export class App implements OnDestroy {
  private readonly router = inject(Router);
  private readonly motion = inject(MotionService);
  private routerSub: Subscription | null = null;

  readonly currentPath = signal('/');

  constructor() {
    this.motion.markReady();

    afterNextRender(() => {
      this.motion.initSmoothScroll();
    });

    this.routerSub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.currentPath.set(event.urlAfterRedirects || '/');
        this.motion.scrollToTopImmediate();
      });
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
    this.motion.destroySmoothScroll();
  }
}
