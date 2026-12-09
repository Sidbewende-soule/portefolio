import { afterNextRender, Component, computed, ElementRef, inject, OnDestroy, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import gsap from 'gsap';
import { DECK_PROJECTS, PROJECT_FILTERS } from '../../data/portfolio.data';
import { ProjectFilterGroup } from '../../models/portfolio.models';
import { MotionService } from '../../services/motion.service';

@Component({
  selector: 'app-projects-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div #rootEl class="page-enter relative overflow-hidden">
      <!-- Seamless Editorial Header Band with Edge-Feathered Rhythm Portrait -->
      <div class="relative -mt-4 overflow-hidden">
        <div class="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <img
            src="/images/gallery/art-pattern-profile.jpg"
            alt=""
            class="h-full w-full object-cover object-center opacity-20 saturate-[0.78]"
          />
          <div class="afro-ambient-glow absolute inset-0"></div>
          <div class="absolute inset-0 bg-gradient-to-r from-canvas/96 via-canvas/85 to-canvas/55"></div>
          <div class="absolute inset-0 bg-gradient-to-b from-canvas/80 via-transparent to-canvas"></div>
        </div>

        <header class="relative z-10 mx-auto flex w-full max-w-[1320px] flex-col justify-between gap-8 px-5 pt-10 pb-10 sm:px-[8.9vw] sm:pt-12 sm:pb-14 md:flex-row md:items-center md:px-14 md:pt-14 md:pb-16 xl:px-20">
          <div class="max-w-[680px]">
            <h1
              class="m-0 font-display text-[clamp(2.1rem,4.5vw,3.5rem)] font-extrabold tracking-[-0.04em] leading-[1.08] text-ink-strong"
            >
              <span class="font-normal text-lime">/</span>projets<span class="text-electric">.</span>
            </h1>
            <p class="mt-3 mb-0 text-[1.02rem] leading-[1.55] text-ink">
              {{ totalProjects }} sites et applications réalisés en équipe ou en solo — simples à utiliser, rapides et pensés pour vos clients.
            </p>
          </div>

          <div class="relative hidden w-[210px] shrink-0 md:block">
            <div aria-hidden="true" class="pointer-events-none absolute -inset-4 rounded-full bg-lime/15 blur-2xl"></div>
            <img
              src="/images/gallery/art-rhythm-profile.jpg"
              alt="Portrait artistique africain perlé noir et carmin"
              class="art-melt relative z-10 aspect-[4/5] w-full object-cover object-top"
            />
          </div>
        </header>
      </div>

      <div class="relative mx-auto w-full max-w-[1320px] px-5 pt-8 pb-10 sm:px-[8.9vw] sm:pt-10 md:px-14 md:pt-12 xl:px-20">

      <!-- Clean Filter Bar -->
      <div
        role="group"
        aria-label="Filtrer les projets par catégorie"
        class="mb-8 flex flex-wrap items-center gap-2 sm:mb-10 sm:gap-2.5"
      >
        @for (filter of filters; track filter) {
          <button
            type="button"
            (click)="setFilter(filter)"
            [attr.aria-pressed]="activeFilter() === filter"
            class="rounded border px-3.5 py-2 text-[0.78rem] font-semibold tracking-wide transition-all duration-200 sm:px-4 sm:text-[0.82rem]"
            [class.border-electric]="activeFilter() === filter"
            [class.bg-electric]="activeFilter() === filter"
            [class.text-ink-strong]="activeFilter() === filter"
            [class.border-border]="activeFilter() !== filter"
            [class.bg-surface]="activeFilter() !== filter"
            [class.text-ink]="activeFilter() !== filter"
            [class.hover:border-electric]="activeFilter() !== filter"
            [class.hover:text-lime]="activeFilter() !== filter"
          >
            {{ filter }}
          </button>
        }
      </div>

      <!-- 3-Column Crisp White Elevation Grid (olaolu.dev /work signature) -->
      <ul
        aria-label="Liste des projets"
        class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        data-reveal="stagger"
      >
        @for (project of filteredProjects(); track project.id) {
          <li class="ola-card group relative flex flex-col overflow-hidden border border-border/50">
            <!-- Clickable Card Overlay to Case Study -->
            <a
              [routerLink]="['/projets', project.id]"
              class="absolute inset-0 z-10 focus-visible:outline-none"
              [attr.aria-label]="'Étude de cas ' + project.title"
            ></a>

            <!-- Top Preview Area -->
            <figure class="relative m-0 aspect-[16/10] w-full overflow-hidden bg-canvas-soft">
              <img
                [src]="project.image"
                [alt]="'Aperçu de ' + project.title"
                loading="lazy"
                class="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
              />
              <div class="pointer-events-none absolute top-3 left-3 flex items-center gap-2">
                <span class="rounded bg-canvas/85 px-2.5 py-0.5 font-code text-[0.68rem] font-semibold text-ink-strong backdrop-blur-sm">
                  {{ project.category }}
                </span>
              </div>
              <span class="pointer-events-none absolute top-3 right-3 rounded bg-canvas/85 px-2 py-0.5 font-code text-[0.68rem] font-semibold text-lime backdrop-blur-sm">
                {{ project.year }}
              </span>
            </figure>

            <!-- Bottom Editorial Metadata -->
            <div class="flex flex-1 flex-col justify-between p-5 sm:p-6 md:p-7">
              <div>
                <h2 class="m-0 text-[1.1rem] font-bold tracking-[-0.02em] text-ink-strong transition-colors group-hover:text-electric sm:text-[1.15rem]">
                  {{ project.title }}
                </h2>
                <p class="mt-2 mb-5 line-clamp-2 text-[0.86rem] leading-[1.58] text-muted sm:text-[0.88rem]">
                  {{ project.summary }}
                </p>
              </div>

              <div>
                <!-- Live Domain Link (above card overlay z-20) -->
                <div class="flex items-center justify-between gap-3 border-t border-border/55 pt-4 text-[0.82rem] sm:text-[0.85rem]">
                  @if (project.url.startsWith('/')) {
                    <a
                      [routerLink]="project.url"
                      class="ola-link relative z-20 min-w-0 truncate font-medium text-electric"
                    >
                      {{ project.domain }}
                    </a>
                  } @else {
                    <a
                      [href]="project.url"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="ola-link relative z-20 min-w-0 truncate font-medium text-electric"
                      [attr.aria-label]="'Ouvrir ' + project.domain + ' dans un nouvel onglet'"
                    >
                      {{ project.domain }}
                    </a>
                  }
                  <span class="shrink-0 font-code text-[0.72rem] text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-electric sm:text-[0.74rem]">
                    Voir le projet →
                  </span>
                </div>
              </div>
            </div>
          </li>
        }
      </ul>
      </div>
    </div>
  `,
})
export class ProjectsPageComponent implements OnDestroy {
  private readonly motion = inject(MotionService);
  private readonly rootEl = viewChild<ElementRef<HTMLElement>>('rootEl');
  private revealCtx: gsap.Context | null = null;

  readonly filters = PROJECT_FILTERS;
  readonly totalProjects = DECK_PROJECTS.length;
  readonly activeFilter = signal<ProjectFilterGroup>('Tous');

  readonly filteredProjects = computed(() => {
    const current = this.activeFilter();
    if (current === 'Tous') return DECK_PROJECTS;
    return DECK_PROJECTS.filter((p) => p.filterGroup === current);
  });

  constructor() {
    afterNextRender(() => {
      const root = this.rootEl()?.nativeElement;
      if (root) {
        this.revealCtx = this.motion.setupReveals(root);
      }
    });
  }

  setFilter(filter: ProjectFilterGroup): void {
    this.activeFilter.set(filter);
  }

  ngOnDestroy(): void {
    this.revealCtx?.revert();
  }
}
