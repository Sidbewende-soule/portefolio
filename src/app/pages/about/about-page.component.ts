import { afterNextRender, Component, ElementRef, inject, OnDestroy, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import gsap from 'gsap';
import {
  EXPERTISE_PILLARS,
  PORTFOLIO_PROFILE,
  PROCESS_STEPS,
  TECH_STACK_CATEGORIES,
} from '../../data/portfolio.data';
import { MotionService } from '../../services/motion.service';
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
          <img
            src="/images/gallery/art-tribal-relief.jpg"
            alt=""
            class="h-full w-full object-cover object-center opacity-22 saturate-[0.78]"
          />
          <div class="afro-ambient-glow absolute inset-0"></div>
          <div class="absolute inset-0 bg-gradient-to-r from-canvas/95 via-canvas/82 to-canvas/60"></div>
          <div class="absolute inset-0 bg-gradient-to-b from-canvas/80 via-transparent to-canvas"></div>
        </div>

        <header class="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-8 px-5 pt-10 pb-12 sm:px-[8.9vw] sm:gap-10 sm:pt-12 sm:pb-16 md:px-14 md:pt-16 md:pb-18 lg:grid-cols-12 xl:px-20">
          <div class="lg:col-span-7">
            <h1
              class="m-0 font-display text-[clamp(2.1rem,4.5vw,3.5rem)] font-extrabold tracking-[-0.04em] leading-[1.08] text-ink-strong"
            >
              <span class="font-normal text-lime">/</span>à-propos<span class="text-electric">.</span>
            </h1>
            <p class="mt-5 mb-0 text-[1.18rem] font-semibold leading-[1.45] text-ink-strong md:text-[1.32rem]">
              Je suis <span class="text-electric">Dominique SOULE</span>, ingénieur web basé à
              Ouagadougou.
            </p>
            <p class="mt-3 mb-0 text-[1.02rem] leading-[1.6] text-ink md:text-[1.08rem]">
              Fervent utilisateur de l’intelligence artificielle, je combine mes compétences
              techniques et plusieurs outils IA au quotidien pour concevoir et livrer des sites et
              applications rapides, fiables et adaptés à vos objectifs.
            </p>

            <!-- Explicit AI-Augmented Positioning Strip -->
            <div class="mt-7 flex flex-wrap gap-2.5">
              <span class="rounded border border-electric/45 bg-canvas/80 px-3 py-1.5 font-code text-[0.74rem] text-electric-bright backdrop-blur-sm">
                ✦ Sites &amp; applications web
              </span>
              <span class="rounded border border-lime/45 bg-canvas/80 px-3 py-1.5 font-code text-[0.74rem] text-lime-alt backdrop-blur-sm">
                ✦ Combinaison d’outils IA
              </span>
              <span class="rounded border border-border bg-canvas/80 px-3 py-1.5 font-code text-[0.74rem] text-ink backdrop-blur-sm">
                ✦ De l’idée à la mise en ligne
              </span>
            </div>
          </div>

          <!-- Dominique's Original Portrait -->
          <div class="relative justify-self-center lg:col-span-5 lg:justify-self-end">
            <div class="relative w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[340px]">
              <div aria-hidden="true" class="pointer-events-none absolute -inset-4 rounded-2xl bg-electric/12 blur-2xl"></div>
              <figure class="relative z-10 m-0 overflow-hidden rounded-xl border border-white/15 bg-surface shadow-[0_24px_50px_-20px_rgba(0,0,0,0.75)]">
                <img
                  src="/images/dominique-portrait.jpg"
                  alt="Portrait de Dominique SOULE"
                  class="aspect-[4/5] w-full object-cover object-top"
                />
              </figure>
            </div>
          </div>
        </header>
      </div>

      <!-- Main Body framed subtly by Terracotta Geometric Art Profile -->
      <div class="relative overflow-hidden">
        <div class="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <img
            src="/images/gallery/art-pattern-profile.jpg"
            alt=""
            loading="lazy"
            class="h-full w-full object-cover object-right opacity-[0.07] saturate-[0.8]"
          />
          <div class="absolute inset-0 bg-gradient-to-r from-canvas via-canvas/90 to-canvas/75"></div>
        </div>

        <div class="relative z-10 mx-auto w-full max-w-[1320px] px-5 pt-10 pb-10 sm:px-[8.9vw] sm:pt-14 md:px-14 md:pt-18 xl:px-20">

      <!-- Section 1: Expertise & Savoir-faire -->
      <section aria-labelledby="expertise-title" class="relative mb-16 sm:mb-20 md:mb-24">
        <div class="mb-8 flex items-end justify-between gap-4">
          <div>
            <p class="m-0 mb-2 font-code text-[0.74rem] uppercase tracking-[0.2em] text-muted">
              01 · Ce que je fais
            </p>
            <h2 id="expertise-title" class="m-0 font-display text-[1.6rem] font-bold tracking-[-0.03em] text-ink-strong md:text-[2rem]">
              Comment je peux vous aider.
            </h2>
          </div>
          <app-african-motif
            variant="petales"
            class="pointer-events-none hidden w-40 text-electric opacity-[0.14] sm:block"
          />
        </div>

        <div class="grid grid-cols-1 gap-6 md:grid-cols-2" data-reveal="stagger">
          @for (pillar of pillars; track pillar.id) {
            <article class="ola-card flex flex-col justify-between border border-border/55 p-5 sm:p-7 md:p-8">
              <div>
                <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span class="font-code text-[0.78rem] font-semibold text-electric">
                    {{ pillar.index }}
                  </span>
                  <span class="rounded bg-canvas px-2.5 py-1 font-code text-[0.7rem] text-lime-alt">
                    {{ pillar.tagline }}
                  </span>
                </div>
                <h3 class="m-0 text-[1.28rem] font-bold tracking-[-0.025em] text-ink-strong">
                  {{ pillar.title }}
                </h3>
                <p class="mt-3 mb-5 text-[0.94rem] leading-[1.6] text-ink">
                  {{ pillar.description }}
                </p>
              </div>

              <ul class="space-y-2 border-t border-border/60 pt-4 text-[0.86rem] text-muted">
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

      <!-- Section 2: Technologies (17 Real SVG Logos) -->
      <section aria-labelledby="stack-title" class="relative mb-20 md:mb-24">
        <div class="mb-8">
          <p class="m-0 mb-2 font-code text-[0.74rem] uppercase tracking-[0.2em] text-muted">
            02 · Mes outils
          </p>
          <h2 id="stack-title" class="m-0 font-display text-[1.6rem] font-bold tracking-[-0.03em] text-ink-strong md:text-[2rem]">
            Les technologies que j’utilise.
          </h2>
        </div>

        <div class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6" data-reveal="stagger">
          @for (group of stackCategories; track group.id) {
            <div class="rounded border border-border/60 bg-surface p-6 shadow-[0_10px_22px_-16px_rgba(0,0,0,0.45)]">
              <h3 class="m-0 mb-4 font-code text-[0.76rem] font-semibold uppercase tracking-[0.16em] text-electric">
                {{ group.label }}
              </h3>
              <ul class="flex flex-wrap gap-2.5">
                @for (tech of group.items; track tech) {
                  <li
                    class="inline-flex items-center gap-2 rounded border border-border/70 bg-canvas px-3 py-1.5 text-[0.84rem] font-medium text-ink-strong transition-colors hover:border-electric/60 hover:bg-surface"
                  >
                    <app-tech-icon [tech]="tech" class="h-4 w-4 shrink-0" />
                    <span>{{ tech }}</span>
                  </li>
                }
              </ul>
            </div>
          }
        </div>

        <!-- Smooth Velocity-Reactive Marquee -->
        <div class="mt-8 overflow-hidden rounded border border-border/60 bg-surface py-4">
          <app-tech-marquee />
        </div>
      </section>

      <!-- Section 3: Process (4 étapes) -->
      <section aria-labelledby="process-title" class="relative mb-20 md:mb-24">
        <div class="mb-8 flex items-end justify-between gap-4">
          <div>
            <p class="m-0 mb-2 font-code text-[0.74rem] uppercase tracking-[0.2em] text-muted">
              03 · Ma méthode
            </p>
            <h2 id="process-title" class="m-0 font-display text-[1.6rem] font-bold tracking-[-0.03em] text-ink-strong md:text-[2rem]">
              4 étapes simples, du premier échange à la mise en ligne.
            </h2>
          </div>
          <app-african-motif
            variant="soleil"
            class="pointer-events-none hidden w-44 text-electric opacity-[0.14] sm:block"
          />
        </div>

        <ol class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4" data-reveal="stagger">
          @for (step of processSteps; track step.number) {
            <li class="flex flex-col justify-between rounded border border-border/60 bg-surface p-6">
              <div>
                <div class="mb-4 flex items-center justify-between">
                  <span class="font-display text-[1.35rem] font-extrabold text-electric">
                    {{ step.number }}
                  </span>
                  <span class="font-code text-[0.7rem] text-muted">{{ step.duration }}</span>
                </div>
                <h3 class="m-0 text-[1.02rem] font-bold text-ink-strong">{{ step.title }}</h3>
                <p class="mt-2.5 mb-0 text-[0.88rem] leading-[1.58] text-muted">
                  {{ step.summary }}
                </p>
              </div>
              <p class="mt-5 mb-0 border-t border-border/60 pt-3 font-code text-[0.72rem] text-lime-alt">
                → {{ step.deliverable }}
              </p>
            </li>
          }
        </ol>
      </section>

      <!-- Closing Callout with Widescreen Mask Portrait (@vyjor / @chefduvillage47) -->
      <section class="relative flex min-h-[260px] items-center overflow-hidden rounded-xl border border-border/75 bg-canvas md:min-h-[300px]">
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

        <div class="relative z-10 w-full max-w-[640px] p-6 sm:p-8 md:p-11">
          <h2 class="m-0 text-[1.3rem] font-bold tracking-[-0.03em] text-electric-bright [text-shadow:0_2px_18px_rgba(0,0,0,0.75)] sm:text-[1.45rem] md:text-[1.75rem]">
            Un site ou une application à créer ?
          </h2>
          <p class="mt-2 mb-6 text-[0.94rem] text-ink [text-shadow:0_2px_14px_rgba(0,0,0,0.75)] sm:mb-7 sm:text-[0.98rem]">
            Parlez-moi de votre projet — je vous réponds sous 24 heures.
          </p>
          <a routerLink="/contact" class="ola-btn w-full gap-4 bg-canvas/70 backdrop-blur-sm sm:w-auto sm:gap-5">
            <span>En discuter</span>
            <svg class="w-9 sm:w-14" height="18" viewBox="0 0 72 22" fill="none" aria-hidden="true">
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
  private readonly rootEl = viewChild<ElementRef<HTMLElement>>('rootEl');
  private revealCtx: gsap.Context | null = null;

  readonly profile = PORTFOLIO_PROFILE;
  readonly pillars = EXPERTISE_PILLARS;
  readonly stackCategories = TECH_STACK_CATEGORIES;
  readonly processSteps = PROCESS_STEPS;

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
