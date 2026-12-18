import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { TechIconComponent } from '../../components/shared/tech-icon.component';
import { PortfolioStoreService } from '../../services/portfolio-store.service';

@Component({
  selector: 'app-project-detail-page',
  standalone: true,
  imports: [RouterLink, TechIconComponent],
  template: `
    <article
      class="page-enter mx-auto w-full max-w-[1160px] px-5 pt-4 pb-12 sm:px-[8.9vw] sm:pt-6 sm:pb-14 md:px-14 md:pt-10"
    >
      <!-- Back Breadcrumb -->
      <div class="mb-8">
        <a
          routerLink="/projets"
          class="ola-link inline-flex items-center gap-2 font-code text-[0.8rem] uppercase tracking-[0.14em] text-electric-bright"
        >
          <span aria-hidden="true">←</span>
          <span>Tous les projets</span>
        </a>
      </div>

      @if (project(); as item) {
        <!-- Editorial Case Study Header -->
        <header class="max-w-[940px]">
          <p class="m-0 mb-2 font-code text-[0.7rem] uppercase tracking-[0.18em] text-muted sm:mb-3 sm:text-[0.76rem]">
            Étude de cas · {{ item.category }} · {{ item.year }}
          </p>
          <h1
            class="m-0 font-display text-[clamp(1.6rem,4.2vw,3.3rem)] font-extrabold tracking-[-0.04em] leading-[1.08] text-ink-strong"
          >
            {{ item.title }}<span class="text-electric">.</span>
          </h1>
          <p class="mt-3 mb-0 text-[0.96rem] leading-[1.65] text-ink sm:mt-4 sm:text-[1.1rem] md:text-[1.18rem]">
            {{ item.summary }}
          </p>

          @if (item.caseStudy.statusNote) {
            <p
              class="mt-4 mb-0 rounded-md border border-electric/35 bg-surface px-4 py-2.5 text-[0.84rem] leading-[1.55] text-ink sm:text-[0.88rem]"
            >
              <strong class="font-semibold text-electric-bright">Note :</strong>
              {{ item.caseStudy.statusNote }}
            </p>
          }

          <!-- Meta Bar -->
          <dl
            class="mt-6 grid grid-cols-1 gap-x-8 gap-y-3.5 border-y border-border py-4 text-[0.9rem] sm:mt-8 sm:grid-cols-3 sm:gap-y-5 sm:py-6 sm:text-[0.94rem]"
          >
            <div>
              <dt class="font-code text-[0.7rem] uppercase tracking-[0.16em] text-muted">Mon rôle</dt>
              <dd class="m-0 mt-1 font-semibold text-ink-strong">{{ item.caseStudy.role }}</dd>
            </div>
            <div>
              <dt class="font-code text-[0.7rem] uppercase tracking-[0.16em] text-muted">Durée</dt>
              <dd class="m-0 mt-1 font-semibold text-ink-strong">{{ item.caseStudy.duration }}</dd>
            </div>
            <div>
              <dt class="font-code text-[0.7rem] uppercase tracking-[0.16em] text-muted">Accès</dt>
              <dd class="m-0 mt-1">
                @if (item.url.startsWith('/')) {
                  <a
                    [routerLink]="item.url"
                    class="ola-arrow-link max-w-full text-[0.88rem] sm:text-[0.9rem]"
                  >
                    {{ item.domain }}
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M3.5 12.5 12.5 3.5M6 3.5h6.5V10" />
                    </svg>
                  </a>
                } @else {
                  <a
                    [href]="item.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="ola-arrow-link max-w-full break-all text-[0.88rem] sm:break-normal sm:text-[0.9rem]"
                  >
                    {{ item.domain }}
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M3.5 12.5 12.5 3.5M6 3.5h6.5V10" />
                    </svg>
                  </a>
                }
              </dd>
            </div>
          </dl>
        </header>

        <!-- Elevated Full-Width Realistic UI Preview -->
        <figure
          class="my-7 overflow-hidden rounded border border-border/70 bg-surface p-1.5 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.55)] sm:my-10 sm:p-2 md:my-12 md:p-3"
        >
          <img
            [src]="item.image"
            [alt]="'Capture de la plateforme ' + item.title"
            fetchpriority="high"
            decoding="async"
            class="w-full rounded-[2px] object-cover"
          />
        </figure>

        <!-- 5-Section Structured Engineering Case Study -->
        <div class="mx-auto max-w-[920px] space-y-8 sm:space-y-11">
          <!-- 01 & 02: Context + Problem -->
          <div class="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
            <section class="rounded-lg border border-border/60 bg-surface p-5 sm:p-7">
              <p class="m-0 font-code text-[0.68rem] uppercase tracking-[0.18em] text-electric-bright">
                01 — Le contexte
              </p>
              <h2 class="m-0 mt-1.5 mb-3 text-[1.06rem] font-bold tracking-[-0.02em] text-ink-strong sm:text-[1.18rem]">
                Pourquoi ce projet
              </h2>
              <p class="m-0 text-[0.9rem] leading-[1.68] text-ink sm:text-[0.95rem]">
                {{ item.caseStudy.context }}
              </p>
            </section>

            @if (item.caseStudy.problem) {
              <section class="rounded-lg border border-border/60 bg-surface p-5 sm:p-7">
                <p class="m-0 font-code text-[0.68rem] uppercase tracking-[0.18em] text-electric-bright">
                  02 — Le problème
                </p>
                <h2 class="m-0 mt-1.5 mb-3 text-[1.06rem] font-bold tracking-[-0.02em] text-ink-strong sm:text-[1.18rem]">
                  Enjeu métier &amp; technique
                </h2>
                <p class="m-0 text-[0.9rem] leading-[1.68] text-ink sm:text-[0.95rem]">
                  {{ item.caseStudy.problem }}
                </p>
              </section>
            }
          </div>

          <!-- 03: Architecture & Intervention -->
          <section class="rounded-lg border border-border/60 bg-surface p-5 sm:p-7">
            <p class="m-0 font-code text-[0.68rem] uppercase tracking-[0.18em] text-electric-bright">
              03 — Mon intervention
            </p>
            <h2 class="m-0 mt-1.5 mb-3 text-[1.08rem] font-bold tracking-[-0.02em] text-ink-strong sm:text-[1.22rem]">
              Architecture &amp; choix techniques
            </h2>
            <p class="m-0 text-[0.92rem] leading-[1.7] text-ink sm:text-[0.98rem]">
              {{ item.caseStudy.architecture }}
            </p>
          </section>

          <!-- 04: Realization, Features & Technical Stack -->
          <section class="rounded-lg border border-border/60 bg-surface p-5 sm:p-7">
            <p class="m-0 font-code text-[0.68rem] uppercase tracking-[0.18em] text-electric-bright">
              04 — La réalisation
            </p>
            <h2 class="m-0 mt-1.5 mb-4 text-[1.08rem] font-bold tracking-[-0.02em] text-ink-strong sm:text-[1.22rem]">
              Fonctionnalités livrées &amp; stack
            </h2>

            @if (item.caseStudy.features?.length) {
              <ul class="m-0 mb-6 list-none space-y-2.5 p-0 text-[0.9rem] leading-[1.6] text-ink sm:text-[0.95rem]">
                @for (feature of item.caseStudy.features; track feature) {
                  <li class="flex items-start gap-2.5">
                    <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" aria-hidden="true"></span>
                    <span>{{ feature }}</span>
                  </li>
                }
              </ul>
            }

            @if (item.stack.length > 0) {
              <div class="border-t border-border/60 pt-4">
                <p class="m-0 mb-3 font-code text-[0.68rem] uppercase tracking-[0.16em] text-muted">
                  Technologies utilisées
                </p>
                <ul class="m-0 flex list-none flex-wrap gap-2 p-0">
                  @for (tech of item.stack; track tech) {
                    <li
                      class="inline-flex items-center gap-1.5 rounded border border-border/75 bg-canvas px-3 py-1.5 text-[0.8rem] font-medium text-ink-strong"
                    >
                      <app-tech-icon [tech]="tech" class="h-3.5 w-3.5 shrink-0" />
                      <span>{{ tech }}</span>
                    </li>
                  }
                </ul>
              </div>
            }
          </section>

          <!-- 05: Outcomes & Key Lessons -->
          @if (item.caseStudy.outcomes?.length) {
            <section class="rounded-lg border border-electric/30 bg-surface p-5 sm:p-7">
              <p class="m-0 font-code text-[0.68rem] uppercase tracking-[0.18em] text-lime-alt">
                05 — Résultats &amp; enseignements
              </p>
              <h2 class="m-0 mt-1.5 mb-4 text-[1.08rem] font-bold tracking-[-0.02em] text-ink-strong sm:text-[1.22rem]">
                Ce que le projet démontre
              </h2>
              <ul class="m-0 list-none space-y-2.5 p-0 text-[0.9rem] leading-[1.62] text-ink sm:text-[0.95rem]">
                @for (outcome of item.caseStudy.outcomes; track outcome) {
                  <li class="flex items-start gap-2.5">
                    <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-alt" aria-hidden="true"></span>
                    <span>{{ outcome }}</span>
                  </li>
                }
              </ul>
            </section>
          }

          <!-- Next Project + Contact CTA -->
          <footer
            class="flex flex-col justify-between gap-6 border-t border-border pt-7 sm:flex-row sm:items-center sm:gap-8 sm:pt-10"
          >
            <div>
              <span class="block font-code text-[0.68rem] uppercase tracking-[0.16em] text-muted sm:text-[0.72rem]">
                Projet suivant
              </span>
              <a
                [routerLink]="['/projets', nextProject().id]"
                class="ola-arrow-link mt-1 text-[1.05rem] font-bold sm:text-[1.25rem]"
              >
                {{ nextProject().title }}
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3.5 12.5 12.5 3.5M6 3.5h6.5V10" />
                </svg>
              </a>
            </div>

            <a routerLink="/contact" class="ola-btn w-full gap-4 sm:w-auto sm:gap-5">
              <span>Un projet similaire ?</span>
              <svg class="w-9 sm:w-13" height="16" viewBox="0 0 72 22" fill="none" aria-hidden="true">
                <path
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-miterlimit="0"
                  d="M.043 11.119h70.714M60.917 1.319l9.8 9.8-9.8 9.8"
                />
              </svg>
            </a>
          </footer>
        </div>
      } @else {
        <div class="py-16">
          <h1 class="m-0 text-[2rem] font-bold text-ink-strong">Projet introuvable.</h1>
          <p class="mt-3 text-muted">Cette étude de cas n’existe pas ou a été déplacée.</p>
          <a routerLink="/projets" class="ola-arrow-link mt-4">Retourner à la liste des projets</a>
        </div>
      }
    </article>
  `,
})
export class ProjectDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(PortfolioStoreService);

  private readonly projectId = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('id') ?? '')),
    { initialValue: this.route.snapshot.paramMap.get('id') ?? '' }
  );

  readonly project = computed(
    () => this.store.projects().find((p) => p.id === this.projectId()) ?? null
  );

  readonly nextProject = computed(() => {
    const list = this.store.projects();
    const currentId = this.projectId();
    const index = list.findIndex((p) => p.id === currentId);
    return list[(index + 1) % list.length];
  });
}
