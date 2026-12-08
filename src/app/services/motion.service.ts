import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

@Injectable({ providedIn: 'root' })
export class MotionService {
  private readonly platformId = inject(PLATFORM_ID);
  private lenis: Lenis | null = null;
  private tickerFn: ((time: number) => void) | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private refreshTimeout: ReturnType<typeof setTimeout> | null = null;
  private readyCallbacks: Array<() => void> = [];
  private registered = false;

  readonly isReady = signal(false);
  readonly scrollVelocity = signal(0);

  get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  get canUseScrollTrigger(): boolean {
    return this.isBrowser && typeof window.matchMedia === 'function';
  }

  ensureGsapRegistered(): boolean {
    if (!this.canUseScrollTrigger) return false;
    if (!this.registered) {
      gsap.registerPlugin(ScrollTrigger);
      this.registered = true;
    }
    return true;
  }

  isReducedMotion(): boolean {
    if (!this.isBrowser || !window.matchMedia) return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  isFinePointer(): boolean {
    if (!this.isBrowser || !window.matchMedia) return false;
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  }

  initSmoothScroll(): void {
    if (!this.isBrowser || this.isReducedMotion() || this.lenis) return;
    this.ensureGsapRegistered();

    const lenis = new Lenis({
      lerp: 0.085,
      autoRaf: false,
    });
    this.lenis = lenis;

    lenis.on('scroll', (e: { velocity?: number }) => {
      this.scrollVelocity.set(e.velocity ?? 0);
      ScrollTrigger.update();
    });

    const raf = (time: number) => lenis.raf(time * 1000);
    this.tickerFn = raf;
    gsap.ticker.add(raf, false, true);
    gsap.ticker.lagSmoothing(0);

    if (!this.isReady()) {
      lenis.stop();
      this.onReady(() => lenis.start());
    }

    if (typeof ResizeObserver !== 'undefined') {
      let prevHeight = document.body.scrollHeight;
      this.resizeObserver = new ResizeObserver(() => {
        const nextHeight = document.body.scrollHeight;
        if (Math.abs(nextHeight - prevHeight) < 2) return;
        prevHeight = nextHeight;
        if (this.refreshTimeout) clearTimeout(this.refreshTimeout);
        this.refreshTimeout = setTimeout(() => ScrollTrigger.refresh(), 200);
      });
      this.resizeObserver.observe(document.body);
    }
  }

  destroySmoothScroll(): void {
    if (this.tickerFn) {
      gsap.ticker.remove(this.tickerFn);
      gsap.ticker.lagSmoothing(500, 33);
      this.tickerFn = null;
    }
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    if (this.refreshTimeout) {
      clearTimeout(this.refreshTimeout);
      this.refreshTimeout = null;
    }
    this.lenis?.destroy();
    this.lenis = null;
  }

  markReady(): void {
    if (this.isReady()) return;
    this.isReady.set(true);
    const pending = [...this.readyCallbacks];
    this.readyCallbacks = [];
    pending.forEach((cb) => cb());
    if (this.isBrowser) {
      setTimeout(() => ScrollTrigger.refresh(), 50);
    }
  }

  onReady(callback: () => void): () => void {
    if (this.isReady()) {
      callback();
      return () => {};
    }
    this.readyCallbacks.push(callback);
    return () => {
      this.readyCallbacks = this.readyCallbacks.filter((cb) => cb !== callback);
    };
  }

  scrollToTopImmediate(): void {
    if (!this.canUseScrollTrigger) return;
    if (this.lenis) {
      this.lenis.scrollTo(0, { immediate: true });
    } else if (typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    setTimeout(() => ScrollTrigger.refresh(), 60);
  }

  scrollTo(target: string | HTMLElement, options?: { offset?: number; onComplete?: () => void }): void {
    if (!this.isBrowser) return;

    if (target === 'top') {
      if (this.lenis) {
        this.lenis.scrollTo(0, { onComplete: options?.onComplete });
      } else {
        window.scrollTo({ top: 0, behavior: this.isReducedMotion() ? 'auto' : 'smooth' });
        options?.onComplete?.();
      }
      return;
    }

    const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
    if (!el) return;

    if (this.lenis) {
      this.lenis.scrollTo(el, {
        offset: options?.offset ?? 0,
        onComplete: options?.onComplete,
      });
    } else {
      el.scrollIntoView({ behavior: this.isReducedMotion() ? 'auto' : 'smooth' });
      options?.onComplete?.();
    }
  }

  /**
   * Initializes GSAP ScrollTrigger [data-reveal] animations:
   * - words: .split-word yPercent 115 + rotate 4 -> 0, expo.out, stagger 0.035
   * - line: scaleX 0 -> 1, expo.inOut
   * - clip: clipPath inset(100% 0 0 0) -> inset(0 0 0 0), power4.inOut
   * - stagger: children y 40 + opacity 0 -> 0/1, stagger 0.08
   * - default: y 40 + opacity 0 -> 0/1
   */
  setupReveals(root: HTMLElement): gsap.Context | null {
    if (!this.isBrowser || this.isReducedMotion()) return null;
    this.ensureGsapRegistered();

    return gsap.context(() => {
      const nodes = root.querySelectorAll<HTMLElement>('[data-reveal]');
      nodes.forEach((el) => {
        const kind = el.dataset['reveal'];
        const delay = parseFloat(el.dataset['delay'] || '0');
        const scrollTrigger: ScrollTrigger.Vars = {
          trigger: el,
          start: 'top 88%',
          once: true,
        };

        if (kind === 'words') {
          const words = el.querySelectorAll('.split-word');
          if (words.length) {
            gsap.fromTo(
              words,
              { yPercent: 115, rotate: 4 },
              { yPercent: 0, rotate: 0, duration: 1.2, ease: 'expo.out', stagger: 0.035, delay, scrollTrigger },
            );
          }
        } else if (kind === 'line') {
          gsap.fromTo(
            el,
            { scaleX: 0 },
            { scaleX: 1, transformOrigin: 'left center', duration: 1.4, ease: 'expo.inOut', delay, scrollTrigger },
          );
        } else if (kind === 'clip') {
          gsap.fromTo(
            el,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power4.inOut', delay, scrollTrigger },
          );
        } else if (kind === 'stagger') {
          gsap.fromTo(
            Array.from(el.children),
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.08, delay, scrollTrigger },
          );
        } else {
          gsap.fromTo(
            el,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', delay, scrollTrigger },
          );
        }
      });
    }, root);
  }
}
