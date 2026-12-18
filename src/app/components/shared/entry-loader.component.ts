import { afterNextRender, Component, inject, OnDestroy, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MotionService } from '../../services/motion.service';
import { PortfolioStoreService } from '../../services/portfolio-store.service';

export const ENTRY_LOADER_SESSION_KEY = 'portfolio_entry_loader_seen';

@Component({
  selector: 'app-entry-loader',
  standalone: true,
  template: `
    @if (active()) {
      <div
        data-entry-loader
        aria-hidden="true"
        style="padding: env(safe-area-inset-top, 0px) 1.5rem env(safe-area-inset-bottom, 0px);"
        class="fixed inset-0 z-[2000] grid h-[100dvh] w-full touch-none select-none overscroll-none place-items-center overflow-hidden bg-purple transition-all duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
        [class.opacity-0]="exiting()"
        [class.-translate-y-4]="exiting()"
        [class.pointer-events-none]="exiting()"
      >
        <!-- Dead-Centered Vivid Orange Studio Halo -->
        <div
          class="pointer-events-none absolute top-1/2 left-1/2 h-[min(65vw,18rem)] w-[min(65vw,18rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/20 blur-3xl"
        ></div>

        <div class="relative z-10 flex w-full max-w-[320px] flex-col items-center justify-center text-center sm:max-w-sm">
          <!-- Sculpted Orange Geometric Emblem -->
          <div class="entry-loader-emblem relative h-[clamp(3.25rem,14vw,4.25rem)] w-[clamp(3.25rem,14vw,4.25rem)]">
            <img
              src="/images/hero-geometric-orange-nobg.webp"
              alt=""
              width="900"
              height="900"
              fetchpriority="high"
              decoding="sync"
              class="h-full w-full object-contain drop-shadow-[0_10px_24px_rgba(217,74,6,0.5)]"
            />
          </div>

          <!-- Full Name Signature (Single Crisp Line Centered on All Mobile Screens) -->
          <div class="entry-loader-word mt-4 flex items-baseline justify-center gap-0.5 text-ink-strong">
            <span class="whitespace-nowrap font-display text-[clamp(1.1rem,5.2vw,1.6rem)] font-extrabold tracking-[-0.025em] leading-none">
              {{ profile().fullName }}
            </span>
            <span class="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-electric shadow-[0_0_12px_rgba(249,115,22,0.9)] sm:h-2 sm:w-2"></span>
          </div>

          <!-- Precision Orange Progress Sweep (Viewport-Proportional Width) -->
          <div class="mt-5 h-[2px] w-[clamp(8.5rem,38vw,11.5rem)] overflow-hidden rounded-full bg-border/65">
            <div
              class="entry-loader-bar h-full w-full rounded-full bg-gradient-to-r from-electric via-electric-bright to-lime-alt shadow-[0_0_14px_rgba(249,115,22,0.85)]"
            ></div>
          </div>
        </div>
      </div>
    }
  `,
})
export class EntryLoaderComponent implements OnDestroy {
  private readonly motion = inject(MotionService);
  private readonly store = inject(PortfolioStoreService);
  private readonly router = inject(Router);

  readonly profile = this.store.profile;
  readonly active = signal(false);
  readonly exiting = signal(false);

  private exitTimer: ReturnType<typeof setTimeout> | null = null;
  private doneTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    afterNextRender(() => {
      if (!this.motion.isBrowser || this.motion.isReducedMotion()) {
        return;
      }

      const path =
        this.router.url ||
        (typeof window !== 'undefined' ? window.location?.pathname : '') ||
        '/';
      if (path.startsWith('/admin')) {
        return;
      }

      if (this.hasAlreadyPlayedInTab()) {
        return;
      }
      this.markPlayedInTab();

      this.active.set(true);

      this.exitTimer = setTimeout(() => {
        this.exiting.set(true);
      }, 900);

      this.doneTimer = setTimeout(() => {
        this.active.set(false);
      }, 1340);
    });
  }

  private hasAlreadyPlayedInTab(): boolean {
    try {
      return typeof window !== 'undefined' && window.sessionStorage?.getItem(ENTRY_LOADER_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  }

  private markPlayedInTab(): void {
    try {
      if (typeof window !== 'undefined') {
        window.sessionStorage?.setItem(ENTRY_LOADER_SESSION_KEY, '1');
      }
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
  }

  ngOnDestroy(): void {
    if (this.exitTimer) clearTimeout(this.exitTimer);
    if (this.doneTimer) clearTimeout(this.doneTimer);
  }
}
