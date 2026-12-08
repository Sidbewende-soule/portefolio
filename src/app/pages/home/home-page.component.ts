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
      <!-- 10/10 Pure Monumental Art Hero: Dark Bogolan Top Band + Full-Width Display Typography + Hairline Architecture -->
      <section
        aria-labelledby="home-heading"
        class="relative -mt-4 flex min-h-[88vh] flex-col justify-between overflow-hidden bg-canvas"
      >
        <!-- Dark Diagonal Black & Vivid-Red Bogolan Upper Strip (subtle, atmospheric, zero clash) -->
        <div
          class="pointer-events-none absolute inset-x-0 top-0 z-0 h-[360px] overflow-hidden md:h-[430px]"
          aria-hidden="true"
        >
          <img
            #heroArt
            src="/images/hero-afro-top-strip.jpg"
            alt=""
            fetchpriority="high"
            class="h-full w-full object-cover object-top opacity-95"
          />
          <div
            class="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-canvas via-canvas/75 to-transparent"
          ></div>
        </div>

        <!-- Subtle Vertical Gallery Grid Hairlines -->
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-y-0 left-[8.9vw] z-0 hidden w-px bg-white/[0.04] lg:block"
        ></div>
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-y-0 right-[8.9vw] z-0 hidden w-px bg-white/[0.04] lg:block"
        ></div>

        <!-- Center Monumental Typographic Sculpture -->
        <div
          class="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-end px-[8.9vw] pt-24 pb-12 md:px-14 md:pt-32 md:pb-16 xl:px-20"
        >
          <p
            data-home-stagger
            class="m-0 mb-6 font-code text-[0.74rem] uppercase tracking-[0.34em] text-ink/75"
          >
            {{ profile.firstName }} · Ouagadougou · Web &amp; IA
          </p>

          <h1
            id="home-heading"
            class="m-0 font-display text-[clamp(2.9rem,8.4vw,7.4rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-ink-strong"
          >
            <span class="split-mask block">
              <span data-home-stagger class="block">
                INGÉNIEUR WEB<span class="text-electric">.</span>
              </span>
            </span>
            <span class="split-mask mt-1 flex flex-wrap items-center gap-x-5 md:mt-2">
              <span
                data-home-stagger
                aria-hidden="true"
                class="hidden h-[0.07em] w-[1.15em] shrink-0 bg-electric md:inline-block"
              ></span>
              <span data-home-stagger class="block text-electric">
                PROPULSÉ PAR L’IA<span class="text-ink-strong">.</span>
              </span>
            </span>
          </h1>

          <!-- Architectural Bottom Bar (Pure Editorial Restraint) -->
          <div
            data-home-stagger
            class="mt-12 grid grid-cols-1 items-end gap-8 border-t border-white/15 pt-8 md:mt-16 md:grid-cols-12"
          >
            <p class="m-0 max-w-[480px] text-[1rem] leading-[1.6] text-ink md:col-span-6">
              Je crée des sites et des applications simples, rapides et utiles. Je combine mon
              savoir-faire technique et plusieurs outils d’intelligence artificielle pour livrer
              vite et bien.
            </p>

            <div class="flex flex-wrap items-center gap-x-8 gap-y-4 md:col-span-6 md:justify-end">
              <a routerLink="/projets" class="ola-arrow-link text-[0.98rem]">
                Voir les projets
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3.5 12.5 12.5 3.5M6 3.5h6.5V10" />
                </svg>
              </a>

              <a
                routerLink="/contact"
                class="inline-flex items-center gap-2.5 rounded-md bg-electric px-6 py-3.5 text-[0.88rem] font-bold uppercase tracking-[0.12em] text-ink-strong shadow-[0_14px_34px_-10px_rgba(229,9,20,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-electric-bright"
              >
                <span>Démarrer un projet</span>
                <svg class="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3.5 12.5 12.5 3.5M6 3.5h6.5V10" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Selected Work Preview Strip with Fluid Sculpted Tribal Relief -->
      <section
        aria-labelledby="selected-work-heading"
        class="relative overflow-hidden py-16 md:py-22"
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

        <div class="relative z-10 mx-auto w-full max-w-[1360px] px-[8.9vw] md:px-14 xl:px-20">
          <div class="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2
              id="selected-work-heading"
              class="m-0 text-[1.45rem] font-bold tracking-[-0.03em] text-ink-strong md:text-[1.65rem]"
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

          <ul class="grid grid-cols-1 gap-6 md:grid-cols-3" data-reveal="stagger">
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

                    <div class="mt-4 flex items-center justify-between border-t border-border/50 pt-3.5 text-[0.82rem] font-medium text-electric">
                      <span>{{ project.domain }}</span>
                      <span class="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
                    </div>
                  </div>
                </a>
              </li>
            }
          </ul>

          <!-- True Widescreen Uncropped Mask Portrait Banner (@vyjor / @chefduvillage47) -->
          <div
            class="relative mt-14 flex min-h-[280px] items-center overflow-hidden rounded-xl border border-border/75 bg-canvas md:mt-16 md:min-h-[340px]"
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
              class="pointer-events-none absolute inset-0 bg-gradient-to-r from-canvas/85 via-canvas/45 to-transparent md:from-canvas/35 md:via-transparent md:to-transparent"
            ></div>

            <div class="relative z-10 max-w-[640px] p-8 md:p-12">
              <p class="m-0 mb-2 font-code text-[0.72rem] uppercase tracking-[0.2em] text-lime-alt">
                Savoir-faire · Pratique · IA
              </p>
              <h3 class="m-0 text-[1.35rem] font-bold tracking-[-0.03em] text-ink-strong [text-shadow:0_2px_18px_rgba(0,0,0,0.75)] md:text-[1.75rem]">
                Ancré en Afrique, livré aux standards mondiaux.
              </h3>

              <div class="mt-7 flex flex-wrap items-center gap-6">
                <a routerLink="/a-propos" class="ola-arrow-link text-[0.96rem]">
                  Ma façon de travailler
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M3.5 12.5 12.5 3.5M6 3.5h6.5V10" />
                  </svg>
                </a>
                <a routerLink="/contact" class="ola-btn gap-4 bg-canvas/70 backdrop-blur-sm">
                  <span>Démarrer un projet</span>
                  <svg width="44" height="14" viewBox="0 0 72 22" fill="none" aria-hidden="true">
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
  private readonly heroArt = viewChild<ElementRef<HTMLImageElement>>('heroArt');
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
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              stagger: 0.12,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            }
          );

          const art = this.heroArt()?.nativeElement;
          if (art) {
            gsap.fromTo(
              art,
              { opacity: 0 },
              { opacity: 1, duration: 1.1, ease: 'power3.out' }
            );
          }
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
