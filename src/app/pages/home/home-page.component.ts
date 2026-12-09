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
      <!-- Ultra-Simple Hero with Original Dark Stone Blocks Backdrop -->
      <section
        aria-labelledby="home-heading"
        class="relative -mt-4 flex min-h-[56vh] items-center overflow-hidden bg-canvas py-14 sm:py-16 md:min-h-[64vh] md:py-22"
      >
        <!-- Original Stone Blocks Background Image -->
        <div class="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <img
            src="/images/hero-stone-bg.jpg"
            alt=""
            fetchpriority="high"
            class="h-full w-full object-cover object-center opacity-70"
          />
          <div
            class="absolute inset-0 bg-gradient-to-r from-canvas/90 via-canvas/65 to-canvas/35"
          ></div>
          <div
            class="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-canvas/75 to-transparent"
          ></div>
          <div
            class="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-canvas via-canvas/70 to-transparent"
          ></div>
        </div>

        <div class="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-[8.9vw] md:px-14 xl:px-20">
          <h1
            id="home-heading"
            data-home-stagger
            class="m-0 max-w-[780px] font-display text-[clamp(1.85rem,7.2vw,4.1rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-ink-strong [text-shadow:0_2px_20px_rgba(0,0,0,0.75)]"
          >
            <span class="block">INGÉNIEUR WEB<span class="text-electric">.</span></span>
            <span class="mt-1 block text-electric">
              PROPULSÉ PAR L’IA<span class="text-ink-strong">.</span>
            </span>
          </h1>

          <p
            data-home-stagger
            class="mt-5 mb-0 max-w-[500px] text-[0.95rem] leading-[1.65] text-ink [text-shadow:0_1px_14px_rgba(0,0,0,0.85)] md:text-[1.02rem]"
          >
            Je crée des sites et des applications simples, rapides et utiles, en combinant
            savoir-faire technique et outils d’intelligence artificielle.
          </p>

          <div data-home-stagger class="mt-7 flex flex-col items-start gap-4 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7">
            <a
              routerLink="/contact"
              class="inline-flex w-full items-center justify-center gap-2 rounded-md bg-electric px-6 py-3.5 text-[0.84rem] font-bold uppercase tracking-[0.1em] text-ink-strong transition-colors duration-200 hover:bg-electric-bright sm:w-auto sm:text-[0.86rem]"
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
  private ctx: gsap.Context | null = null;
  private revealCtx: gsap.Context | null = null;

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
        }, root);
      }

      this.revealCtx = this.motion.setupReveals(root);
    });
  }

  ngOnDestroy(): void {
    this.ctx?.revert();
    this.revealCtx?.revert();
  }
}
