import { afterNextRender, Component, computed, ElementRef, inject, OnDestroy, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import gsap from 'gsap';
import { MotionService } from '../../services/motion.service';
import { PortfolioStoreService } from '../../services/portfolio-store.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div #rootEl class="page-enter">
      <!-- Distinct Elevated Architectural Hero Stage (Full-Viewport 100svh on Mobile, 2-Column Editorial on Desktop) -->
      <section
        #heroEl
        aria-labelledby="home-heading"
        class="relative -mt-[80px] flex min-h-screen min-h-[100svh] flex-col justify-center overflow-hidden border-b border-border/75 bg-purple pt-[100px] pb-[76px] shadow-[0_24px_64px_-20px_rgba(0,0,0,0.95)] sm:-mt-[96px] sm:pt-[124px] sm:pb-24 md:-mt-[108px] md:min-h-[78vh] md:max-h-[840px] md:pt-[148px] md:pb-20 lg:min-h-[84vh] lg:pt-[156px] lg:pb-24"
      >
        <!-- Unified Vivid Orange Studio Ambient Light (Right-Anchored from Mobile to Desktop) -->
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_62%_48%_at_82%_44%,rgba(234,88,12,0.26),transparent_72%)] md:hidden"
        ></div>
        <div
          class="hero-mural-glow pointer-events-none hidden md:block md:absolute md:inset-0 md:z-0"
          aria-hidden="true"
        ></div>

        <!-- Side-by-Side Sculpted Rail: Airy Stacked Title Left + Symbol Right on Mobile; Full 2-Column on Desktop -->
        <div class="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-8 px-6 sm:gap-x-8 sm:gap-y-9 sm:px-[8.9vw] md:grid-cols-12 md:gap-x-10 md:gap-y-0 md:px-14 lg:gap-x-12 xl:px-20">
          <!-- Title Block (Left beside Symbol on Mobile; Top-Left on Desktop) -->
          <div class="min-w-0 md:col-span-8 md:self-end">
            <div
              data-home-stagger
              class="mb-5 flex items-center gap-2.5 sm:gap-3"
              aria-hidden="true"
            >
              <span class="h-[2px] w-9 bg-electric shadow-[0_0_16px_rgba(249,115,22,0.85)] sm:w-11"></span>
              <span class="h-1 w-1 rounded-full bg-electric-bright shadow-[0_0_10px_rgba(251,146,60,0.9)]"></span>
            </div>

            <h1
              id="home-heading"
              data-home-stagger
              class="m-0 font-display text-[clamp(1.42rem,6.4vw,2.45rem)] font-extrabold leading-[1.22] tracking-[0.005em] text-ink-strong md:text-[clamp(2.1rem,3.5vw,3.3rem)] md:leading-[1.2] md:tracking-[-0.005em]"
            >
              <span class="block">
                {{ heroLine1Parts().first }}@if (heroLine1Parts().rest) {<br class="md:hidden" /> {{ heroLine1Parts().rest }}}<span class="text-electric">.</span>
              </span>
              <span class="mt-3.5 block text-electric md:mt-3">
                {{ heroLine2Parts().first }}@if (heroLine2Parts().rest) {<br class="md:hidden" /> {{ heroLine2Parts().rest }}}<span class="text-ink-strong">.</span>
              </span>
            </h1>
          </div>

          <!-- Sculpted Orange Symbol (Balanced Right beside Title on Mobile; Centered Right Column on Desktop) -->
          <div class="flex translate-x-2.5 -translate-y-10 items-center justify-end sm:translate-x-3 sm:-translate-y-12 md:col-span-4 md:row-span-2 md:translate-x-0 md:translate-y-0 md:self-center" aria-hidden="true">
            <div class="relative w-[clamp(96px,27.5vw,160px)] md:w-[230px] lg:w-[295px] xl:w-[335px]">
              <div
                class="pointer-events-none absolute -inset-5 rounded-full bg-electric/26 blur-2xl sm:-inset-6 md:-inset-8 md:bg-electric/18 md:blur-3xl"
              ></div>
              <div class="relative aspect-square w-full">
                <img
                  data-home-mural
                  src="/images/hero-geometric-orange-nobg.webp"
                  alt=""
                  width="900"
                  height="900"
                  fetchpriority="high"
                  decoding="async"
                  class="h-full w-full object-contain drop-shadow-[0_14px_28px_rgba(234,88,12,0.44)] md:drop-shadow-[0_18px_36px_rgba(234,88,12,0.34)] will-change-transform"
                />
              </div>
            </div>
          </div>

          <!-- Subtitle & Actions (Full Width Left-Aligned below Title+Symbol on Mobile; Directly below Title on Desktop) -->
          <div class="col-span-2 md:col-span-8 md:self-start">
            <p
              data-home-stagger
              class="m-0 max-w-[36ch] text-[1rem] leading-[1.72] text-ink sm:max-w-[490px] sm:text-[1.04rem] md:mt-5 md:max-w-[540px] md:text-[1.06rem] md:leading-[1.72]"
            >
              {{ siteCopy().heroSubtitle }}
            </p>

            <!-- Factual Proof Strip (Verifiable Credibility without Invented Metrics) -->
            <ul
              data-home-stagger
              aria-label="Repères professionnels"
              class="mt-5 hidden flex-wrap items-center gap-x-5 gap-y-2 font-code text-[0.74rem] text-muted sm:flex"
            >
              <li class="inline-flex items-center gap-2">
                <span class="h-1.5 w-1.5 rounded-full bg-electric" aria-hidden="true"></span>
                <span><strong class="font-semibold text-ink-strong">{{ totalProjects() }} réalisations</strong> (solo &amp; équipe)</span>
              </li>
              <li class="inline-flex items-center gap-2">
                <span class="h-1.5 w-1.5 rounded-full bg-lime-alt" aria-hidden="true"></span>
                <span>Web, Mobile &amp; Systèmes métier</span>
              </li>
              <li class="inline-flex items-center gap-2">
                <span class="h-1.5 w-1.5 rounded-full bg-border" aria-hidden="true"></span>
                <span>Ouagadougou · Remote</span>
              </li>
            </ul>

            <div
              data-home-stagger
              class="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 sm:mt-8 md:gap-x-7"
            >
              <a
                routerLink="/contact"
                class="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-electric px-6 py-3.5 text-[0.82rem] font-bold uppercase tracking-[0.1em] text-ink-strong shadow-[0_12px_32px_-8px_rgba(234,88,12,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-electric-bright hover:shadow-[0_16px_38px_-6px_rgba(249,115,22,0.75)] sm:text-[0.84rem] md:min-h-0 md:text-[0.86rem]"
              >
                <span>{{ siteCopy().heroCtaPrimary }}</span>
                <svg class="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3.5 12.5 12.5 3.5M6 3.5h6.5V10" />
                </svg>
              </a>

              <a routerLink="/projets" class="ola-arrow-link text-[0.92rem] sm:text-[0.95rem] md:text-[0.96rem]">
                {{ siteCopy().heroCtaSecondary }}
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3.5 12.5 12.5 3.5M6 3.5h6.5V10" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <!-- Crisp Architectural Bottom Horizon + Subtle Scroll Cue (Visible on Mobile & Desktop) -->
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-px bg-gradient-to-r from-transparent via-electric-bright/65 to-transparent"
        ></div>
        <div
          aria-hidden="true"
          class="pointer-events-none absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5"
        >
          <span class="block h-9 w-px bg-gradient-to-b from-electric-bright/85 via-electric/35 to-transparent"></span>
          <svg
            class="h-3.5 w-3.5 text-electric-bright/80 md:hidden"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M2.5 4.5 6 8l3.5-3.5" />
          </svg>
        </div>
      </section>

      <!-- Selected Work Preview Strip (lets continuous blue wave canvas breathe cleanly) -->
      <section
        aria-labelledby="selected-work-heading"
        class="relative overflow-hidden py-14 sm:py-16 md:py-22"
      >
        <div class="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <div class="afro-ambient-glow absolute inset-0 opacity-45 sm:opacity-60"></div>
        </div>

        <div class="relative z-10 mx-auto w-full max-w-[1320px] px-6 sm:px-[8.9vw] md:px-14 xl:px-20">
          <div class="mb-7 flex items-baseline justify-between gap-4 sm:mb-8 sm:items-end">
            <h2
              id="selected-work-heading"
              class="m-0 font-display text-[1.2rem] font-bold tracking-[-0.03em] text-ink-strong sm:text-[1.45rem] md:text-[1.7rem]"
            >
              <span class="text-lime">/</span>réalisations<span class="hidden sm:inline"> clés</span>.
            </h2>

            <a routerLink="/projets" class="ola-arrow-link shrink-0 text-[0.84rem] sm:text-[0.94rem]">
              <span class="sm:hidden">Tout voir</span>
              <span class="hidden sm:inline">Voir les {{ totalProjects() }} projets</span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M3.5 12.5 12.5 3.5M6 3.5h6.5V10" />
              </svg>
            </a>
          </div>

          <ul class="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6" data-reveal="stagger">
            @for (project of featuredProjects(); track project.id) {
              <li class="ola-card group relative flex flex-col overflow-hidden border border-border/60">
                <a
                  [routerLink]="['/projets', project.id]"
                  class="flex h-full flex-col focus-visible:outline-none"
                  [attr.aria-label]="'Voir l’étude de cas ' + project.title"
                >
                  <div class="relative aspect-[16/10] w-full overflow-hidden bg-canvas-soft">
                    <img
                      [src]="project.image"
                      [alt]="'Aperçu de ' + project.title"
                      loading="lazy"
                      class="h-full w-full object-cover object-top"
                    />
                    <span
                      class="hidden sm:inline-block absolute top-3 right-3 rounded bg-canvas/85 px-2.5 py-1 font-code text-[0.68rem] font-medium text-electric-bright backdrop-blur-sm"
                    >
                      {{ project.year }}
                    </span>
                  </div>

                  <div class="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <p class="hidden sm:block m-0 mb-1 font-code text-[0.68rem] uppercase tracking-[0.14em] text-muted">
                        {{ project.category }}
                      </p>
                      <h3 class="m-0 text-[0.98rem] font-bold tracking-[-0.02em] text-ink-strong transition-colors group-hover:text-electric-bright sm:text-[1.08rem]">
                        {{ project.title }}
                      </h3>
                      <p class="hidden sm:block mt-2 mb-0 line-clamp-2 text-[0.9rem] leading-[1.6] text-muted">
                        {{ project.summary }}
                      </p>
                      <div class="hidden sm:flex mt-3 flex-wrap gap-1.5">
                        @for (tech of project.stack.slice(0, 3); track tech) {
                          <span class="rounded border border-border/65 bg-canvas px-2 py-0.5 font-code text-[0.66rem] text-muted">
                            {{ tech }}
                          </span>
                        }
                      </div>
                    </div>

                    <div class="mt-3 flex items-center justify-between gap-3 border-t border-border/55 pt-3 text-[0.84rem] font-semibold text-electric-bright sm:mt-4 sm:pt-3.5 sm:text-[0.86rem]">
                      <span class="min-w-0 truncate">Lire l’étude de cas</span>
                      <span class="shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
                    </div>
                  </div>
                </a>
              </li>
            }
          </ul>

          <!-- True Widescreen Uncropped Mask Portrait Banner (@vyjor / @chefduvillage47) -->
          <div
            class="relative mt-14 flex min-h-[190px] items-center overflow-hidden rounded-xl border border-border/75 bg-canvas sm:mt-16 sm:min-h-[280px] md:min-h-[340px]"
          >
            <img
              src="/images/gallery/art-mask-banner-wide-orange.jpg"
              alt=""
              loading="lazy"
              aria-hidden="true"
              class="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-100"
            />
            <div
              aria-hidden="true"
              class="pointer-events-none absolute inset-0 bg-gradient-to-r from-canvas/95 via-canvas/85 to-canvas/45 md:from-canvas/82 md:via-canvas/55 md:to-transparent"
            ></div>

            <div class="relative z-10 w-full max-w-[640px] p-6 sm:p-8 md:p-12">
              <p class="hidden sm:block m-0 mb-2 font-code text-[0.72rem] uppercase tracking-[0.2em] text-lime-alt">
                {{ siteCopy().homeBannerEyebrow }}
              </p>
              <h3 class="m-0 text-[1.1rem] font-bold tracking-[-0.03em] text-ink-strong [text-shadow:0_2px_18px_rgba(0,0,0,0.75)] sm:text-[1.45rem] md:text-[1.75rem]">
                {{ siteCopy().homeBannerTitle }}
              </h3>

              <div class="mt-5 flex flex-wrap items-center gap-4 sm:mt-7 sm:gap-6">
                <a routerLink="/a-propos" class="hidden sm:inline-flex ola-arrow-link text-[0.96rem]">
                  Ma façon de travailler
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M3.5 12.5 12.5 3.5M6 3.5h6.5V10" />
                  </svg>
                </a>
                <a routerLink="/contact" class="ola-btn gap-3 bg-canvas/70 backdrop-blur-sm sm:gap-4">
                  <span>Démarrer un projet</span>
                  <svg class="w-7 sm:w-11" height="14" viewBox="0 0 72 22" fill="none" aria-hidden="true">
                    <path
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-miterlimit="0"
                      d="M.043 11.119h70.714M60.917 1.319l9.8 9.8-9.8 9.8"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class HomePageComponent implements OnDestroy {
  private readonly motion = inject(MotionService);
  private readonly store = inject(PortfolioStoreService);
  private readonly rootEl = viewChild<ElementRef<HTMLElement>>('rootEl');
  private readonly heroEl = viewChild<ElementRef<HTMLElement>>('heroEl');
  private ctx: gsap.Context | null = null;
  private revealCtx: gsap.Context | null = null;
  private cleanupParallax: (() => void) | null = null;

  readonly profile = this.store.profile;
  readonly siteCopy = this.store.siteCopy;
  readonly totalProjects = this.store.totalProjects;
  readonly featuredProjects = this.store.featuredProjects;

  readonly heroLine1Parts = computed(() => this.splitForMobile(this.siteCopy().heroTitleLine1));
  readonly heroLine2Parts = computed(() => this.splitForMobile(this.siteCopy().heroTitleLine2));

  private splitForMobile(text: string): { first: string; rest: string } {
    const clean = text.trim();
    const spaceIndex = clean.indexOf(' ');
    if (spaceIndex === -1) {
      return { first: clean, rest: '' };
    }
    return {
      first: clean.slice(0, spaceIndex),
      rest: clean.slice(spaceIndex + 1),
    };
  }

  constructor() {
    afterNextRender(() => {
      const root = this.rootEl()?.nativeElement;
      if (!root) return;

      if (!this.motion.isReducedMotion()) {
        this.motion.ensureGsapRegistered();
        this.ctx = gsap.context(() => {
          const items = root.querySelectorAll('[data-home-stagger]');
          gsap.fromTo(
            items,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.08,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            }
          );

          const mural = root.querySelector<HTMLElement>('[data-home-mural]');
          if (mural) {
            const hero = this.heroEl()?.nativeElement;
            const supportsHover =
              typeof window !== 'undefined' &&
              window.matchMedia?.('(hover: hover) and (pointer: fine)')?.matches;
            const restingScale = 1;

            gsap.fromTo(
              mural,
              { scale: 0.96, opacity: 0 },
              {
                scale: restingScale,
                opacity: 1,
                duration: 0.95,
                ease: 'power2.out',
                clearProps: 'opacity',
              }
            );

            if (hero && supportsHover) {
              const moveX = gsap.quickTo(mural, 'x', { duration: 0.9, ease: 'power3.out' });
              const moveY = gsap.quickTo(mural, 'y', { duration: 0.9, ease: 'power3.out' });

              const onPointerMove = (event: PointerEvent) => {
                const rect = hero.getBoundingClientRect();
                if (!rect.width || !rect.height) return;
                const nx = (event.clientX - rect.left) / rect.width - 0.5;
                const ny = (event.clientY - rect.top) / rect.height - 0.5;
                moveX(nx * -8);
                moveY(ny * -6);
              };

              const onPointerLeave = () => {
                moveX(0);
                moveY(0);
              };

              hero.addEventListener('pointermove', onPointerMove, { passive: true });
              hero.addEventListener('pointerleave', onPointerLeave, { passive: true });

              this.cleanupParallax = () => {
                hero.removeEventListener('pointermove', onPointerMove);
                hero.removeEventListener('pointerleave', onPointerLeave);
              };
            }
          }
        }, root);
      }

      this.revealCtx = this.motion.setupReveals(root);
    });
  }

  ngOnDestroy(): void {
    this.cleanupParallax?.();
    this.ctx?.revert();
    this.revealCtx?.revert();
  }
}
