import { AfterViewInit, Component, ElementRef, inject, input, OnDestroy, viewChild } from '@angular/core';
import gsap from 'gsap';
import { MotionService } from '../../services/motion.service';
import { PortfolioStoreService } from '../../services/portfolio-store.service';
import { TechIconComponent } from '../shared/tech-icon.component';

@Component({
  selector: 'app-tech-marquee',
  imports: [TechIconComponent],
  template: `
    <div
      [attr.role]="decorative() ? null : 'marquee'"
      [attr.aria-label]="decorative() ? null : 'Technologies maîtrisées'"
      [attr.aria-hidden]="decorative() ? 'true' : null"
      (pointerenter)="paused = true"
      (pointerleave)="paused = false"
      class="relative overflow-hidden bg-surface py-3 [--s:32px] [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] md:py-4 md:[--s:38px]"
    >
      <div #track class="flex w-max items-center will-change-transform">
        @for (copy of [0, 1]; track copy) {
          <div
            class="flex shrink-0 items-center"
            [attr.aria-hidden]="copy === 1 || decorative() ? 'true' : null"
          >
            @for (tech of items(); track tech) {
              <span
                class="mx-[calc(var(--s)*0.45)] block h-[var(--s)] w-[var(--s)] shrink-0 transition-transform duration-300 ease-[var(--ease-out-expo)] hover:scale-110"
              >
                <app-tech-icon [tech]="tech" />
              </span>
            }
          </div>
        }
      </div>

      @if (!decorative()) {
        <p class="sr-only">{{ items().join(', ') }}</p>
      }
    </div>
  `,
})
export class TechMarqueeComponent implements AfterViewInit, OnDestroy {
  private readonly motion = inject(MotionService);
  private readonly store = inject(PortfolioStoreService);
  private readonly trackRef = viewChild<ElementRef<HTMLElement>>('track');

  readonly decorative = input(false);
  protected readonly items = this.store.techStack;
  protected paused = false;

  private tickerFn: ((time: number, delta: number) => void) | null = null;
  private ro: ResizeObserver | null = null;

  ngAfterViewInit(): void {
    if (!this.motion.isBrowser || this.motion.isReducedMotion()) return;
    const track = this.trackRef()?.nativeElement;
    if (!track) return;

    const baseSpeed = 46;
    let halfWidth = track.scrollWidth / 2;
    let x = 0;
    let currentSpeed = baseSpeed;
    let boost = 0;
    let direction = 1;
    const setX = gsap.quickSetter(track, 'x', 'px');

    if (typeof ResizeObserver !== 'undefined') {
      this.ro = new ResizeObserver(() => {
        halfWidth = track.scrollWidth / 2;
      });
      this.ro.observe(track);
    }

    this.tickerFn = (_time: number, delta: number) => {
      if (!halfWidth) return;
      const vel = this.motion.scrollVelocity();
      if (Math.abs(vel) > 0.5) {
        direction = vel >= 0 ? 1 : -1;
        boost = Math.min(4.5, Math.abs(vel) * 0.08);
      }

      const targetSpeed = this.paused ? 0 : baseSpeed * (1 + boost);
      currentSpeed += (targetSpeed - currentSpeed) * 0.08;
      x -= ((currentSpeed * Math.min(delta, 64)) / 1000) * direction;
      x = gsap.utils.wrap(-halfWidth, 0, x);
      setX(x);
      boost *= 0.94;
    };

    gsap.ticker.add(this.tickerFn);
  }

  ngOnDestroy(): void {
    if (this.tickerFn) gsap.ticker.remove(this.tickerFn);
    this.ro?.disconnect();
  }
}
