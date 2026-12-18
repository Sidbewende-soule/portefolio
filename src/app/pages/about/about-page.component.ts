import { afterNextRender, Component, ElementRef, inject, OnDestroy, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MotionService } from '../../services/motion.service';
import { PortfolioStoreService } from '../../services/portfolio-store.service';
import { AfricanMotifComponent } from '../../components/shared/african-motif.component';
import { TechIconComponent } from '../../components/shared/tech-icon.component';
import { TechMarqueeComponent } from '../../components/hero/tech-marquee.component';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [RouterLink, AfricanMotifComponent, TechIconComponent, TechMarqueeComponent],
  template: `
    <div #rootEl class="page-enter relative overflow-hidden">
      <!-- Full-Bleed Fluid Atmospheric Header with Edge-Feathered Mask & Cowrie Portrait -->
      <div class="relative -mt-4 overflow-hidden">
        <div class="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <div class="afro-ambient-glow absolute inset-0 opacity-70"></div>
        </div>

        <header class="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-8 px-6 pt-8 pb-10 sm:gap-10 sm:px-[8.9vw] sm:pt-12 sm:pb-16 md:px-14 md:pt-16 md:pb-18 lg:grid-cols-12 xl:px-20">
          <div class="lg:col-span-7">
            <h1
              class="m-0 font-display text-[clamp(1.6rem,4.5vw,3.5rem)] font-extrabold tracking-[-0.04em] leading-[1.08] text-ink-strong"
            >
              <span class="font-normal text-lime">/</span>à-propos<span class="text-electric">.</span>
            </h1>
            <p class="mt-4 mb-0 text-[1rem] font-semibold leading-[1.48] text-ink-strong sm:mt-5 sm:text-[1.18rem] md:text-[1.32rem]">
              {{ siteCopy().aboutIntroHeadline }}
            </p>
            <p class="mt-3 mb-0 text-[0.94rem] leading-[1.68] text-ink sm:text-[1.04rem] md:text-[1.08rem]">
              {{ siteCopy().aboutIntroBody }}
            </p>

            <!-- Explicit Positioning Strip (Desktop/Tablet) -->
            <div class="hidden sm:flex mt-7 flex-wrap gap-2.5">
              @for (badge of siteCopy().aboutBadges; track badge; let idx = $index) {
                <span
                  class="rounded border bg-canvas/80 px-3 py-1.5 font-code text-[0.74rem] backdrop-blur-sm"
                  [class.border-electric/45]="idx === 0"
                  [class.text-electric-bright]="idx === 0"
                  [class.border-lime/45]="idx === 1"
                  [class.text-lime-alt]="idx === 1"
                  [class.border-border]="idx > 1"
                  [class.text-ink]="idx > 1"
                >
                  {{ badge }}
                </span>
              }
            </div>
          </div>

          <!-- Dominique's Original Portrait -->
          <div class="relative justify-self-center lg:col-span-5 lg:justify-self-end">
            <div class="relative w-full max-w-[180px] sm:max-w-[280px] lg:max-w-[340px]">
              <div aria-hidden="true" class="pointer-events-none absolute -inset-4 rounded-2xl bg-electric/12 blur-2xl"></div>
              <figure class="relative z-10 m-0 overflow-hidden rounded-xl border border-white/15 bg-surface shadow-[0_24px_50px_-20px_rgba(0,0,0,0.75)]">
                <img
                  [src]="profile().portraitImage || '/images/dominique-portrait.jpg'"
                  [alt]="'Portrait de ' + profile().fullName"
                  class="aspect-[4/5] w-full object-cover object-top"
                />
              </figure>
            </div>
          </div>
        </header>
      </div>

      <!-- Main Body over Continuous Blue Wave Canvas -->
      <div class="relative overflow-hidden">

        <div class="relative z-10 mx-auto w-full max-w-[1320px] px-6 pt-10 pb-12 sm:px-[8.9vw] sm:pt-14 md:px-14 md:pt-18 xl:px-20">

      <!-- Section 1: Expertise & Savoir-faire -->
      <section aria-labelledby="expertise-title" class="relative mb-16 sm:mb-20 md:mb-24">
        <div class="mb-7 flex items-end justify-between gap-4 sm:mb-8">
          <div>
            <p class="m-0 mb-1.5 font-code text-[0.68rem] uppercase tracking-[0.2em] text-muted sm:mb-2 sm:text-[0.74rem]">
              01 · Services
            </p>
            <h2 id="expertise-title" class="m-0 font-display text-[1.25rem] font-bold tracking-[-0.03em] text-ink-strong sm:text-[1.6rem] md:text-[2rem]">
              Ce que je crée.
            </h2>
          </div>
          <app-african-motif
            variant="petales"
            class="pointer-events-none hidden w-40 text-electric-bright opacity-[0.22] sm:block"
          />
        </div>

        <div class="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2" data-reveal="stagger">
          @for (pillar of pillars(); track pillar.id) {
            <article class="ola-card flex flex-col justify-between border border-border/55 p-5 sm:p-7 md:p-8">
              <div>
                <div class="mb-3 flex flex-wrap items-center justify-between gap-2 sm:mb-4">
                  <span class="font-code text-[0.74rem] font-semibold text-electric-bright sm:text-[0.78rem]">
                    {{ pillar.index }}
                  </span>
                  <span class="hidden sm:inline-block rounded bg-canvas px-2.5 py-1 font-code text-[0.7rem] text-lime-alt">
                    {{ pillar.tagline }}
                  </span>
                </div>
                <h3 class="m-0 text-[1.05rem] font-bold tracking-[-0.025em] text-ink-strong sm:text-[1.28rem]">
                  {{ pillar.title }}
                </h3>
                <p class="mt-2 mb-0 text-[0.92rem] leading-[1.65] text-ink sm:mt-3 sm:mb-5 sm:text-[0.96rem]">
                  {{ pillar.description }}
                </p>
              </div>

              <ul class="hidden sm:block space-y-2 border-t border-border/60 pt-4 text-[0.9rem] text-muted">
                @for (item of pillar.deliverables; track item) {
                  <li class="flex items-start gap-2.5">
                    <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" aria-hidden="true"></span>
                    <span>{{ item }}</span>
                  </li>
                }
              </ul>
            </article>
          }
        </div>
      </section>

      <!-- Section 2: Technologies -->
      <section aria-labelledby="stack-title" class="relative mb-16 sm:mb-20 md:mb-24">
        <div class="mb-7 sm:mb-8">
          <p class="m-0 mb-1.5 font-code text-[0.68rem] uppercase tracking-[0.2em] text-muted sm:mb-2 sm:text-[0.74rem]">
            02 · Stack &amp; niveaux de maîtrise
          </p>
          <h2 id="stack-title" class="m-0 font-display text-[1.25rem] font-bold tracking-[-0.03em] text-ink-strong sm:text-[1.6rem] md:text-[2rem]">
            Technologies.
          </h2>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6" data-reveal="stagger">
          @for (group of stackCategories(); track group.id) {
            <div class="rounded border border-border/60 bg-surface p-5 shadow-[0_10px_22px_-16px_rgba(0,0,0,0.45)] sm:p-6">
              <h3 class="m-0 font-code text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-electric-bright sm:text-[0.76rem]">
                {{ group.label }}
              </h3>
              @if (group.description) {
                <p class="mt-2 mb-0 text-[0.82rem] leading-[1.55] text-muted">
                  {{ group.description }}
                </p>
              }
              <ul class="mt-4 flex flex-wrap gap-2 sm:gap-2.5">
                @for (tech of group.items; track tech) {
                  <li
                    class="inline-flex items-center gap-1.5 rounded border border-border/70 bg-canvas px-2.5 py-1 text-[0.78rem] font-medium text-ink-strong transition-colors hover:border-electric/60 hover:bg-surface sm:gap-2 sm:px-3 sm:py-1.5 sm:text-[0.84rem]"
                  >
                    <app-tech-icon [tech]="tech" class="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                    <span>{{ tech }}</span>
                  </li>
                }
              </ul>
            </div>
          }
        </div>

        <!-- Smooth Velocity-Reactive Decorative Marquee (aria-hidden to avoid duplicate DOM text) -->
        <div class="hidden sm:block mt-8 overflow-hidden rounded border border-border/60 bg-surface py-4">
          <app-tech-marquee [decorative]="true" />
        </div>
      </section>

      <!-- Section 3: Process (4 étapes) -->
      <section aria-labelledby="process-title" class="relative mb-16 sm:mb-20 md:mb-24">
        <div class="mb-7 flex items-end justify-between gap-4 sm:mb-8">
          <div>
            <p class="m-0 mb-1.5 font-code text-[0.68rem] uppercase tracking-[0.2em] text-muted sm:mb-2 sm:text-[0.74rem]">
              03 · Méthode
            </p>
            <h2 id="process-title" class="m-0 font-display text-[1.25rem] font-bold tracking-[-0.03em] text-ink-strong sm:text-[1.6rem] md:text-[2rem]">
              4 étapes simples.
            </h2>
          </div>
          <app-african-motif
            variant="soleil"
            class="pointer-events-none hidden w-44 text-electric-bright opacity-[0.22] sm:block"
          />
        </div>

        <ol class="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4" data-reveal="stagger">
          @for (step of processSteps(); track step.number) {
            <li class="flex flex-col justify-between rounded border border-border/60 bg-surface p-5 sm:p-6">
              <div>
                <div class="mb-2.5 flex items-center justify-between sm:mb-4">
                  <span class="font-display text-[1.1rem] font-extrabold text-electric-bright sm:text-[1.35rem]">
                    {{ step.number }}
                  </span>
                  <span class="hidden sm:inline font-code text-[0.7rem] text-muted">{{ step.duration }}</span>
                </div>
                <h3 class="m-0 text-[0.96rem] font-bold text-ink-strong sm:text-[1.02rem]">{{ step.title }}</h3>
                <p class="mt-2 mb-0 text-[0.9rem] leading-[1.62] text-muted sm:mt-2.5 sm:text-[0.92rem]">
                  {{ step.summary }}
                </p>
              </div>
              <p class="hidden sm:block mt-5 mb-0 border-t border-border/60 pt-3 font-code text-[0.72rem] text-lime-alt">
                → {{ step.deliverable }}
              </p>
            </li>
          }
        </ol>
      </section>

      <!-- Closing Callout with Widescreen Mask Portrait (@vyjor / @chefduvillage47) -->
      <section class="relative flex min-h-[190px] items-center overflow-hidden rounded-xl border border-border/75 bg-canvas sm:min-h-[260px] md:min-h-[300px]">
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

        <div class="relative z-10 w-full max-w-[640px] p-6 sm:p-8 md:p-11">
          <h2 class="m-0 text-[1.12rem] font-bold tracking-[-0.03em] text-electric-bright [text-shadow:0_2px_18px_rgba(0,0,0,0.75)] sm:text-[1.45rem] md:text-[1.75rem]">
            Un projet en tête ?
          </h2>
          <p class="hidden sm:block mt-2 mb-7 text-[0.98rem] text-ink [text-shadow:0_2px_14px_rgba(0,0,0,0.75)]">
            Parlez-moi de votre projet — je vous réponds sous 24 heures.
          </p>
          <a routerLink="/contact" class="ola-btn mt-5 gap-3 bg-canvas/70 backdrop-blur-sm sm:mt-0 sm:gap-5">
            <span>En discuter</span>
            <svg class="w-7 sm:w-14" height="16" viewBox="0 0 72 22" fill="none" aria-hidden="true">
              <path
                stroke="currentColor"
                stroke-width="2"
                stroke-miterlimit="0"
                d="M.043 11.119h70.714M60.917 1.319l9.8 9.8-9.8 9.8"
              />
            </svg>
          </a>
        </div>
      </section>
        </div>
      </div>
    </div>
  `,
})
export class AboutPageComponent implements OnDestroy {
  private readonly motion = inject(MotionService);
  private readonly store = inject(PortfolioStoreService);
  private readonly rootEl = viewChild<ElementRef<HTMLElement>>('rootEl');
  private revealCtx: gsap.Context | null = null;

  readonly profile = this.store.profile;
  readonly siteCopy = this.store.siteCopy;
  readonly pillars = this.store.expertisePillars;
  readonly stackCategories = this.store.techStackCategories;
  readonly processSteps = this.store.processSteps;

  constructor() {
    afterNextRender(() => {
      const root = this.rootEl()?.nativeElement;
      if (root) {
        this.revealCtx = this.motion.setupReveals(root);
      }
    });
  }

  ngOnDestroy(): void {
    this.revealCtx?.revert();
  }
}
