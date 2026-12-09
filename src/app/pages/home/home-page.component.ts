import { afterNextRender, Component, ElementRef, inject, OnDestroy, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import gsap from 'gsap';
import { DECK_PROJECTS, PORTFOLIO_PROFILE } from '../../data/portfolio.data';
import { MotionService } from '../../services/motion.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div #rootEl class="page-enter">
      <!-- Minimalist Editorial Hero — Obsidian Canvas Opening Into Backlit Black & Red Relief -->
      <section
        #heroEl
        aria-labelledby="home-heading"
        class="relative overflow-hidden bg-canvas pt-6 pb-4 sm:pt-10 sm:pb-6 md:-mt-[108px] md:flex md:min-h-[80vh] md:items-center md:pt-[156px] md:pb-24 lg:min-h-[86vh] lg:pt-[168px] lg:pb-28"
      >
        <!-- Unified Crimson Studio Bounce Light -->
        <div class="hero-mural-glow pointer-events-none absolute inset-0 z-0" aria-hidden="true"></div>

        <!-- Subtle Top Navbar Legibility Veil (Desktop/Tablet) -->
        <div
          aria-hidden="true"
          class="pointer-events-none hidden md:block md:absolute md:inset-x-0 md:top-0 md:z-[2] md:h-32 md:bg-gradient-to-b md:from-canvas/85 md:via-canvas/35 md:to-transparent"
        ></div>

        <!-- Pure Obsidian Typography Column (Zero Fog, Maximum Contrast) -->
        <div class="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-[8.9vw] md:px-14 xl:px-20">
          <div class="relative max-w-[560px] lg:max-w-[610px]">
            <!-- Backlit Crimson Hairline Echoing the Wall's Glowing Seams -->
            <div
              data-home-stagger
              class="mb-5 flex items-center gap-3 sm:mb-6"
              aria-hidden="true"
            >
              <span class="h-[2px] w-11 bg-electric shadow-[0_0_16px_rgba(255,34,43,0.85)]"></span>
              <span class="h-1 w-1 rounded-full bg-electric-bright shadow-[0_0_10px_rgba(255,34,43,0.9)]"></span>
            </div>

            <h1
              id="home-heading"
              data-home-stagger
              class="m-0 font-display text-[clamp(1.85rem,6.2vw,3.85rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink-strong [text-shadow:0_4px_24px_rgba(0,0,0,0.9)]"
            >
              <span class="block">INGÉNIEUR WEB<span class="text-electric">.</span></span>
              <span class="mt-1.5 block text-electric-bright">
                PROPULSÉ PAR L’IA<span class="text-ink-strong">.</span>
              </span>
            </h1>

            <p
              data-home-stagger
              class="mt-5 mb-0 max-w-[460px] text-[0.95rem] leading-[1.7] text-ink [text-shadow:0_2px_16px_rgba(0,0,0,0.9)] md:text-[1.02rem]"
            >
              Je crée des sites et des applications simples, rapides et utiles, en combinant
              savoir-faire technique et outils d’intelligence artificielle.
            </p>

            <div
              data-home-stagger
              class="mt-7 flex flex-col items-start gap-4 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7"
            >
              <a
                routerLink="/contact"
                class="inline-flex w-full items-center justify-center gap-2 rounded-md bg-electric px-6 py-3.5 text-[0.84rem] font-bold uppercase tracking-[0.1em] text-ink-strong shadow-[0_12px_32px_-8px_rgba(229,9,20,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-electric-bright hover:shadow-[0_16px_38px_-6px_rgba(255,34,43,0.75)] sm:w-auto sm:text-[0.86rem]"
              >
                <span>Démarrer un projet</span>
                <svg class="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3.5 12.5 12.5 3.5M6 3.5h6.5V10" />
                </svg>
              </a>

              <a routerLink="/projets" class="ola-arrow-link text-[0.96rem]">
                Voir les projets
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3.5 12.5 12.5 3.5M6 3.5h6.5V10" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <!-- Sculpted Black & Red Backlit Architectural Relief (Crisp, Unfogged Emergence) -->
        <div
          aria-hidden="true"
          class="hero-mural-mask pointer-events-none relative z-[1] mt-7 aspect-[16/9] w-full overflow-hidden md:absolute md:inset-y-0 md:right-0 md:mt-0 md:aspect-auto md:h-full md:w-[62%] lg:w-[66%] xl:w-[64%]"
        >
          <img
            data-home-mural
            src="/images/Composition%20murale%20g%C3%A9om%C3%A9trique%20noire%20et%20rouge.png"
            alt=""
            fetchpriority="high"
            class="h-full w-full scale-[1.06] object-cover object-[58%_center] brightness-[1.02] contrast-[1.08] saturate-[1.08] will-change-transform"
          />
        </div>

        <!-- Seamless Bottom Fade + Subtle Red Scroll Hairline -->
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-canvas via-canvas/60 to-transparent"
        ></div>
        <div
          aria-hidden="true"
          class="pointer-events-none hidden md:flex md:absolute md:bottom-6 md:left-1/2 md:z-20 md:-translate-x-1/2 md:flex-col md:items-center"
        >
          <span class="block h-8 w-px bg-gradient-to-b from-electric/80 via-electric/25 to-transparent"></span>
        </div>
      </section>

      <!-- Selected Work Preview Strip with Fluid Sculpted Tribal Relief -->
      <section
        aria-labelledby="selected-work-heading"
        class="relative overflow-hidden py-12 sm:py-16 md:py-22"
      >
        <div class="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <img
            src="/images/gallery/art-tribal-relief.jpg"
            alt=""
            loading="lazy"
            class="h-full w-full object-cover object-center opacity-[0.12] saturate-[0.75]"
          />
          <div class="afro-ambient-glow absolute inset-0 opacity-65"></div>
          <div class="absolute inset-0 bg-gradient-to-b from-canvas via-canvas/75 to-canvas"></div>
        </div>

        <div class="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-[8.9vw] md:px-14 xl:px-20">
          <div class="mb-7 flex flex-col items-start justify-between gap-3 sm:mb-8 sm:flex-row sm:items-end sm:gap-4">
            <h2
              id="selected-work-heading"
              class="m-0 font-display text-[1.45rem] font-bold tracking-[-0.03em] text-ink-strong md:text-[1.7rem]"
            >
              <span class="text-lime">/</span>réalisations clés.
            </h2>

            <a routerLink="/projets" class="ola-arrow-link text-[0.94rem]">
              Voir les {{ totalProjects }} projets
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M3.5 12.5 12.5 3.5M6 3.5h6.5V10" />
              </svg>
            </a>
          </div>

          <ul class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6" data-reveal="stagger">
            @for (project of featuredProjects; track project.id) {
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
                      class="absolute top-3 right-3 rounded bg-canvas/85 px-2.5 py-1 font-code text-[0.68rem] font-medium text-electric-bright backdrop-blur-sm"
                    >
                      {{ project.year }}
                    </span>
                  </div>

                  <div class="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p class="m-0 mb-1 font-code text-[0.68rem] uppercase tracking-[0.14em] text-muted">
                        {{ project.category }}
                      </p>
                      <h3 class="m-0 text-[1.08rem] font-bold tracking-[-0.02em] text-ink-strong transition-colors group-hover:text-electric-bright">
                        {{ project.title }}
                      </h3>
                      <p class="mt-2 mb-0 line-clamp-2 text-[0.86rem] leading-[1.55] text-muted">
                        {{ project.summary }}
                      </p>
                    </div>

                    <div class="mt-4 flex items-center justify-between gap-3 border-t border-border/50 pt-3.5 text-[0.82rem] font-medium text-electric">
                      <span class="min-w-0 truncate">{{ project.domain }}</span>
                      <span class="shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
                    </div>
                  </div>
                </a>
              </li>
            }
          </ul>

          <!-- True Widescreen Uncropped Mask Portrait Banner (@vyjor / @chefduvillage47) -->
          <div
            class="relative mt-12 flex min-h-[260px] items-center overflow-hidden rounded-xl border border-border/75 bg-canvas sm:mt-14 sm:min-h-[280px] md:mt-16 md:min-h-[340px]"
          >
            <img
              src="/images/gallery/art-mask-banner-wide.jpg"
              alt=""
              loading="lazy"
              aria-hidden="true"
              class="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-100"
            />
            <div
              aria-hidden="true"
              class="pointer-events-none absolute inset-0 bg-gradient-to-r from-canvas/95 via-canvas/82 to-canvas/45 sm:via-canvas/55 md:from-canvas/35 md:via-transparent md:to-transparent"
            ></div>

            <div class="relative z-10 w-full max-w-[640px] p-6 sm:p-8 md:p-12">
              <p class="m-0 mb-2 font-code text-[0.72rem] uppercase tracking-[0.2em] text-lime-alt">
                Savoir-faire · Pratique · IA
              </p>
              <h3 class="m-0 text-[1.25rem] font-bold tracking-[-0.03em] text-ink-strong [text-shadow:0_2px_18px_rgba(0,0,0,0.75)] sm:text-[1.45rem] md:text-[1.75rem]">
                Ancré en Afrique, livré aux standards mondiaux.
              </h3>

              <div class="mt-6 flex flex-col items-start gap-4 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
                <a routerLink="/a-propos" class="ola-arrow-link text-[0.94rem] sm:text-[0.96rem]">
                  Ma façon de travailler
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M3.5 12.5 12.5 3.5M6 3.5h6.5V10" />
                  </svg>
                </a>
                <a routerLink="/contact" class="ola-btn w-full gap-3 bg-canvas/70 backdrop-blur-sm sm:w-auto sm:gap-4">
                  <span>Démarrer un projet</span>
                  <svg class="w-8 sm:w-11" height="14" viewBox="0 0 72 22" fill="none" aria-hidden="true">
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
  private readonly rootEl = viewChild<ElementRef<HTMLElement>>('rootEl');
  private readonly heroEl = viewChild<ElementRef<HTMLElement>>('heroEl');
  private ctx: gsap.Context | null = null;
  private revealCtx: gsap.Context | null = null;
  private cleanupParallax: (() => void) | null = null;

  readonly profile = PORTFOLIO_PROFILE;
  readonly totalProjects = DECK_PROJECTS.length;
  readonly featuredProjects = DECK_PROJECTS.slice(0, 3);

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
            gsap.fromTo(
              mural,
              { scale: 1.1, opacity: 0 },
              {
                scale: 1.06,
                opacity: 1,
                duration: 1.15,
                ease: 'power2.out',
                clearProps: 'opacity',
              }
            );

            const hero = this.heroEl()?.nativeElement;
            const supportsHover =
              typeof window !== 'undefined' &&
              window.matchMedia?.('(hover: hover) and (pointer: fine)')?.matches;

            if (hero && supportsHover) {
              const moveX = gsap.quickTo(mural, 'x', { duration: 0.9, ease: 'power3.out' });
              const moveY = gsap.quickTo(mural, 'y', { duration: 0.9, ease: 'power3.out' });

              const onPointerMove = (event: PointerEvent) => {
                const rect = hero.getBoundingClientRect();
                if (!rect.width || !rect.height) return;
                const nx = (event.clientX - rect.left) / rect.width - 0.5;
                const ny = (event.clientY - rect.top) / rect.height - 0.5;
                moveX(nx * -14);
                moveY(ny * -10);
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
