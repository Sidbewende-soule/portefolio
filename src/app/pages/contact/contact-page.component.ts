import { Component, computed, inject, signal } from '@angular/core';
import { PortfolioStoreService } from '../../services/portfolio-store.service';

interface ProjectScopeOption {
  id: string;
  label: string;
  message: string;
}

const PROJECT_SCOPES: ProjectScopeOption[] = [
  {
    id: 'metier',
    label: 'Logiciel métier & tableau de bord',
    message: 'un logiciel métier / tableau de bord sur mesure',
  },
  {
    id: 'app',
    label: 'Application Web / Mobile & API',
    message: 'une application web ou mobile avec API',
  },
  {
    id: 'paiement',
    label: 'Paiements & Fintech',
    message: 'une plateforme avec intégration de paiements (Mobile Money / cartes)',
  },
  {
    id: 'ia-site',
    label: 'Automatisation IA / Refonte',
    message: 'une automatisation IA ou une refonte de plateforme',
  },
];

@Component({
  selector: 'app-contact-page',
  standalone: true,
  template: `
    <section
      aria-labelledby="contact-heading"
      class="page-enter relative overflow-hidden py-8 sm:py-12 md:py-16"
    >
      <!-- Subtle Ambient Glow -->
      <div class="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div class="afro-ambient-glow absolute inset-0 opacity-60"></div>
      </div>

      <div class="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-10 px-6 sm:px-[8.9vw] md:px-14 lg:grid-cols-12 lg:gap-12 xl:px-20">
        <div class="lg:col-span-7">
          <header class="mb-7 max-w-[720px] sm:mb-9">
            <p class="m-0 mb-2 font-code text-[0.68rem] uppercase tracking-[0.2em] text-lime-alt sm:mb-3 sm:text-[0.74rem] sm:tracking-[0.26em]">
              {{ siteCopy().contactEyebrow }}
            </p>
            <h1
              id="contact-heading"
              class="m-0 font-display text-[clamp(1.6rem,4.5vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-0.04em] text-ink-strong"
            >
              {{ siteCopy().contactHeading }}<span class="text-electric">.</span>
            </h1>
            <p class="mt-3 mb-0 max-w-[560px] text-[0.95rem] leading-[1.65] text-ink sm:mt-4 sm:text-[1.06rem] md:text-[1.12rem]">
              {{ siteCopy().contactSubtitle }}
            </p>
          </header>

          <!-- Accepted Project Scopes (One-Click Prefill for WhatsApp & Email) -->
          <div class="mb-6 sm:mb-7">
            <p class="m-0 mb-2.5 font-code text-[0.68rem] uppercase tracking-[0.16em] text-muted">
              Types de projets acceptés · cliquez pour préremplir le message
            </p>
            <div class="flex flex-wrap gap-2" role="group" aria-label="Type de projet souhaité">
              @for (scope of projectScopes; track scope.id) {
                <button
                  type="button"
                  (click)="toggleScope(scope.id)"
                  [attr.aria-pressed]="selectedScopeId() === scope.id"
                  class="rounded border px-3 py-1.5 text-[0.76rem] font-medium transition-colors sm:text-[0.8rem]"
                  [class.border-electric]="selectedScopeId() === scope.id"
                  [class.bg-electric/15]="selectedScopeId() === scope.id"
                  [class.text-ink-strong]="selectedScopeId() === scope.id"
                  [class.border-border]="selectedScopeId() !== scope.id"
                  [class.bg-surface]="selectedScopeId() !== scope.id"
                  [class.text-muted]="selectedScopeId() !== scope.id"
                  [class.hover:border-electric/60]="selectedScopeId() !== scope.id"
                  [class.hover:text-ink-strong]="selectedScopeId() !== scope.id"
                >
                  {{ scope.label }}
                </button>
              }
            </div>
          </div>

          <!-- Direct Contact Cards (Simple & Frictionless, No Form) -->
          <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <!-- WhatsApp Card (Primary) -->
            <div class="flex flex-col justify-between rounded-xl border border-electric/50 bg-surface p-5 sm:p-6 md:p-7">
              <div>
                <p class="hidden sm:block m-0 font-code text-[0.72rem] uppercase tracking-[0.2em] text-electric-bright">
                  01 · Le plus rapide
                </p>
                <h2 class="m-0 text-[1.12rem] font-bold tracking-[-0.02em] text-ink-strong sm:mt-2 sm:text-[1.35rem]">
                  WhatsApp
                </h2>
                <p class="hidden sm:block mt-2 mb-0 text-[0.92rem] leading-[1.55] text-ink">
                  {{ siteCopy().contactWhatsappDesc }}
                </p>
                <p class="mt-2 mb-0 font-code text-[0.86rem] font-semibold text-ink-strong sm:mt-4 sm:text-[0.88rem]">
                  {{ profile().whatsappDisplay || '+226 64 54 83 55' }}
                </p>
              </div>

              <a
                [href]="whatsappHref()"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-electric px-4 py-3 text-[0.78rem] font-bold uppercase tracking-[0.1em] text-ink-strong shadow-[0_14px_34px_-10px_rgba(234,88,12,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-electric-bright sm:mt-6 sm:gap-2.5 sm:px-5 sm:py-3.5 sm:text-[0.84rem] sm:tracking-[0.12em]"
              >
                <span>Écrire sur WhatsApp</span>
                <svg class="h-3.5 w-3.5 sm:h-4 sm:w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3.5 12.5 12.5 3.5M6 3.5h6.5V10" />
                </svg>
              </a>
            </div>

            <!-- Email Card -->
            <div class="flex flex-col justify-between rounded-xl border border-border/80 bg-surface p-5 sm:p-6 md:p-7">
              <div>
                <p class="hidden sm:block m-0 font-code text-[0.72rem] uppercase tracking-[0.2em] text-muted">
                  02 · Email direct
                </p>
                <h2 class="m-0 text-[1.12rem] font-bold tracking-[-0.02em] text-ink-strong sm:mt-2 sm:text-[1.35rem]">
                  Email
                </h2>
                <p class="hidden sm:block mt-2 mb-0 text-[0.92rem] leading-[1.55] text-ink">
                  {{ siteCopy().contactEmailDesc }}
                </p>
                <p class="mt-2 mb-0 break-all font-code text-[0.82rem] font-semibold text-ink-strong sm:mt-4 sm:text-[0.86rem]">
                  {{ profile().email }}
                </p>
              </div>

              <div class="mt-5 flex flex-col gap-2 sm:mt-6 sm:gap-2.5">
                <a
                  [href]="mailtoHref()"
                  class="inline-flex w-full items-center justify-center gap-2 rounded-md border border-electric px-4 py-2.5 text-[0.78rem] font-bold uppercase tracking-[0.1em] text-ink-strong transition-colors hover:bg-electric sm:gap-2.5 sm:px-5 sm:py-3 sm:text-[0.84rem] sm:tracking-[0.12em]"
                >
                  <span>Envoyer un email</span>
                  <svg class="h-3.5 w-3.5 sm:h-4 sm:w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M3.5 12.5 12.5 3.5M6 3.5h6.5V10" />
                  </svg>
                </a>

                <button
                  type="button"
                  (click)="copyEmail()"
                  class="rounded-md border border-border bg-canvas px-4 py-2 font-code text-[0.72rem] text-muted transition-colors hover:border-electric hover:text-ink-strong sm:py-2.5 sm:text-[0.76rem]"
                >
                  {{ copied() ? 'Copié ✓' : 'Copier l’adresse' }}
                </button>
              </div>
            </div>
          </div>

          <!-- Availability Strip (Desktop/Tablet) -->
          <div class="hidden sm:flex mt-8 flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-6 text-[0.88rem] text-muted">
            <span>{{ profile().location }}</span>
            <span class="font-code text-[0.78rem] text-lime-alt">
              {{ siteCopy().contactAvailabilityNote }}
            </span>
          </div>
        </div>

        <!-- Right Orange African Vessels Sculptural Artwork (Optimized WebP) -->
        <aside class="flex justify-center lg:col-span-5">
          <div class="relative w-full max-w-[140px] sm:max-w-[260px] lg:max-w-[400px]">
            <div aria-hidden="true" class="pointer-events-none absolute -inset-6 rounded-full bg-electric/16 blur-3xl"></div>
            <img
              src="/images/gallery/contact-vases-orange.webp"
              alt="Vases orange aux motifs africains"
              width="671"
              height="787"
              decoding="async"
              class="relative z-10 w-full object-contain drop-shadow-[0_28px_46px_rgba(0,0,0,0.85)]"
            />
          </div>
        </aside>
      </div>
    </section>
  `,
})
export class ContactPageComponent {
  private readonly store = inject(PortfolioStoreService);
  readonly profile = this.store.profile;
  readonly siteCopy = this.store.siteCopy;
  readonly copied = signal(false);
  readonly projectScopes = PROJECT_SCOPES;
  readonly selectedScopeId = signal<string | null>(null);

  readonly activeScope = computed(
    () => this.projectScopes.find((s) => s.id === this.selectedScopeId()) ?? null
  );

  readonly whatsappHref = computed(() => {
    const number = (this.profile().whatsappNumber || '22664548355').replace(/[^0-9]/g, '');
    const scope = this.activeScope();
    const text = scope
      ? `Bonjour Dominique, je souhaite discuter d’un projet concernant ${scope.message}.`
      : 'Bonjour Dominique, je viens de votre portfolio et je souhaite discuter d’un projet.';
    return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  });

  readonly mailtoHref = computed(() => {
    const email = this.profile().email;
    const scope = this.activeScope();
    if (!scope) {
      return `mailto:${email}`;
    }
    const subject = encodeURIComponent(`Projet — ${scope.label}`);
    return `mailto:${email}?subject=${subject}`;
  });

  toggleScope(id: string): void {
    this.selectedScopeId.update((current) => (current === id ? null : id));
  }

  copyEmail(): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(this.profile().email).then(() => {
        this.copied.set(true);
        setTimeout(() => this.copied.set(false), 2400);
      });
    }
  }
}
