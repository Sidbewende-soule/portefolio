import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { PortfolioStoreService } from '../../services/portfolio-store.service';

@Component({
  selector: 'app-project-detail-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <article
      class="page-enter mx-auto w-full max-w-[1160px] px-5 pt-4 pb-10 sm:px-[8.9vw] sm:pt-6 sm:pb-12 md:px-14 md:pt-10"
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
        <!-- Editorial Case Study Header (olaolu.dev /work/:slug pattern) -->
        <header class="max-w-[940px]">
          <p class="m-0 mb-2 font-code text-[0.7rem] uppercase tracking-[0.18em] text-muted sm:mb-3 sm:text-[0.76rem]">
            {{ item.category }} · {{ item.year }}
          </p>
          <h1
            class="m-0 font-display text-[clamp(1.6rem,4.2vw,3.3rem)] font-extrabold tracking-[-0.04em] leading-[1.08] text-ink-strong"
          >
            {{ item.title }}<span class="text-electric">.</span>
          </h1>
          <p class="mt-3 mb-0 text-[0.96rem] leading-[1.65] text-ink sm:mt-4 sm:text-[1.1rem] md:text-[1.2rem]">
            {{ item.summary }}
          </p>

          <!-- Meta Bar -->
          <dl
            class="mt-6 grid grid-cols-1 gap-x-8 gap-y-3.5 border-y border-border py-4 text-[0.9rem] sm:mt-8 sm:grid-cols-3 sm:gap-y-5 sm:py-6 sm:text-[0.94rem]"
          >
            <div>
              <dt class="font-code text-[0.7rem] uppercase tracking-[0.16em] text-muted">Rôle</dt>
              <dd class="m-0 mt-1 font-semibold text-ink-strong">{{ item.caseStudy.role }}</dd>
            </div>
            <div>
              <dt class="font-code text-[0.7rem] uppercase tracking-[0.16em] text-muted">Durée</dt>
              <dd class="m-0 mt-1 font-semibold text-ink-strong">{{ item.caseStudy.duration }}</dd>
            </div>
            <div>
              <dt class="font-code text-[0.7rem] uppercase tracking-[0.16em] text-muted">Lien</dt>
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
          class="my-7 overflow-hidden rounded border border-border/70 bg-surface p-1.5 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.55)] sm:my-10 sm:p-2 md:my-14 md:p-3"
        >
          <img
            [src]="item.image"
            [alt]="'Capture de la plateforme ' + item.title"
            class="w-full rounded-[2px] object-cover"
          />
        </figure>

        <!-- Readable Editorial Narrative Column -->
        <div class="mx-auto max-w-[900px] space-y-9 sm:space-y-12">
          <div class="grid grid-cols-1 gap-7 sm:gap-10 md:grid-cols-2">
            <section>
              <h2 class="m-0 mb-2.5 text-[1.08rem] font-bold tracking-[-0.02em] text-ink-strong sm:mb-3 sm:text-[1.25rem]">
                Le besoin au départ
              </h2>
              <p class="m-0 text-[0.9rem] leading-[1.65] text-ink sm:text-[0.98rem] sm:leading-[1.7]">
                {{ item.caseStudy.context }}
              </p>
            </section>

            <section>
              <h2 class="m-0 mb-2.5 text-[1.08rem] font-bold tracking-[-0.02em] text-ink-strong sm:mb-3 sm:text-[1.25rem]">
                La solution mise en place
              </h2>
              <p class="m-0 text-[0.9rem] leading-[1.65] text-ink sm:text-[0.98rem] sm:leading-[1.7]">
                {{ item.caseStudy.architecture }}
              </p>
            </section>
          </div>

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
