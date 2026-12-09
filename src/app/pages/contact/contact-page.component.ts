import { Component, signal } from '@angular/core';
import { PORTFOLIO_PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  template: `
    <section
      aria-labelledby="contact-heading"
      class="page-enter relative overflow-hidden py-8 sm:py-12 md:py-16"
    >
      <!-- Ambient Sculpted Relief Backdrop -->
      <div class="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <img
          src="/images/gallery/art-tribal-relief.jpg"
          alt=""
          class="h-full w-full object-cover object-center opacity-[0.12] saturate-[0.75]"
        />
        <div class="absolute inset-0 bg-gradient-to-b from-canvas via-canvas/80 to-canvas"></div>
      </div>

      <div class="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-10 px-5 sm:px-[8.9vw] md:px-14 lg:grid-cols-12 lg:gap-12 xl:px-20">
        <div class="lg:col-span-7">
          <header class="mb-10 max-w-[720px] md:mb-12">
            <p class="m-0 mb-3 font-code text-[0.74rem] uppercase tracking-[0.26em] text-lime-alt">
              Contact direct · Réponse sous 24h
            </p>
            <h1
              id="contact-heading"
              class="m-0 font-display text-[clamp(2.1rem,4.5vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-0.04em] text-ink-strong"
            >
              Parlons de votre projet<span class="text-electric">.</span>
            </h1>
            <p class="mt-4 mb-0 max-w-[600px] text-[1.06rem] leading-[1.55] text-ink md:text-[1.18rem]">
              Un site à créer, une application à lancer ou une refonte à faire ? Contactez-moi
              directement sur WhatsApp ou par email — sans formulaire à remplir.
            </p>
          </header>

          <!-- Direct Contact Cards (No Form) -->
          <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <!-- WhatsApp Card (Primary) -->
            <div class="flex flex-col justify-between rounded-xl border border-electric/50 bg-surface p-6 md:p-7">
              <div>
                <p class="m-0 font-code text-[0.72rem] uppercase tracking-[0.2em] text-electric-bright">
                  01 · Le plus rapide
                </p>
                <h2 class="mt-2 mb-0 text-[1.35rem] font-bold tracking-[-0.02em] text-ink-strong">
                  WhatsApp
                </h2>
                <p class="mt-2 mb-0 text-[0.92rem] leading-[1.55] text-ink">
                  Envoyez un message vocal ou écrit directement pour échanger sur votre besoin.
                </p>
                <p class="mt-4 mb-0 font-code text-[0.86rem] font-semibold text-ink-strong">
                  +226 64 54 83 55
                </p>
              </div>

              <a
                [href]="profile.whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-electric px-5 py-3.5 text-[0.84rem] font-bold uppercase tracking-[0.12em] text-ink-strong shadow-[0_14px_34px_-10px_rgba(229,9,20,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-electric-bright"
              >
                <span>Écrire sur WhatsApp</span>
                <svg class="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3.5 12.5 12.5 3.5M6 3.5h6.5V10" />
                </svg>
              </a>
            </div>

            <!-- Email Card -->
            <div class="flex flex-col justify-between rounded-xl border border-border/80 bg-surface p-6 md:p-7">
              <div>
                <p class="m-0 font-code text-[0.72rem] uppercase tracking-[0.2em] text-muted">
                  02 · Email direct
                </p>
                <h2 class="mt-2 mb-0 text-[1.35rem] font-bold tracking-[-0.02em] text-ink-strong">
                  Par email
                </h2>
                <p class="mt-2 mb-0 text-[0.92rem] leading-[1.55] text-ink">
                  Idéal si vous souhaitez joindre un cahier des charges, des maquettes ou des documents.
                </p>
                <p class="mt-4 mb-0 break-all font-code text-[0.82rem] font-semibold text-ink-strong">
                  {{ profile.email }}
                </p>
              </div>

              <div class="mt-6 flex flex-col gap-2.5">
                <a
                  [href]="'mailto:' + profile.email"
                  class="inline-flex w-full items-center justify-center gap-2.5 rounded-md border border-electric px-5 py-3 text-[0.84rem] font-bold uppercase tracking-[0.12em] text-ink-strong transition-colors hover:bg-electric"
                >
                  <span>Envoyer un email</span>
                  <svg class="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M3.5 12.5 12.5 3.5M6 3.5h6.5V10" />
                  </svg>
                </a>

                <button
                  type="button"
                  (click)="copyEmail()"
                  class="rounded-md border border-border bg-canvas px-4 py-2.5 font-code text-[0.76rem] text-muted transition-colors hover:border-electric hover:text-ink-strong"
                >
                  {{ copied() ? 'Adresse copiée ✓' : 'Copier l’adresse email' }}
                </button>
              </div>
            </div>
          </div>

          <!-- Availability Strip -->
          <div class="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-6 text-[0.88rem] text-muted">
            <span>{{ profile.location }}</span>
            <span class="font-code text-[0.78rem] text-lime-alt">
              Réponse garantie sous 24 heures ouvrées
            </span>
          </div>
        </div>

        <!-- Right Red African Vessels Sculptural Artwork -->
        <aside class="flex justify-center lg:col-span-5">
          <div class="relative w-full max-w-[230px] sm:max-w-[280px] lg:max-w-[400px]">
            <div aria-hidden="true" class="pointer-events-none absolute -inset-6 rounded-full bg-electric/16 blur-3xl"></div>
            <img
              src="/images/gallery/footer-vases-red.png"
              alt="Vases rouges aux motifs africains"
              class="relative z-10 w-full object-contain drop-shadow-[0_28px_46px_rgba(0,0,0,0.85)]"
            />
          </div>
        </aside>
      </div>
    </section>
  `,
})
export class ContactPageComponent {
  readonly profile = PORTFOLIO_PROFILE;
  readonly copied = signal(false);

  copyEmail(): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(this.profile.email).then(() => {
        this.copied.set(true);
        setTimeout(() => this.copied.set(false), 2400);
      });
    }
  }
}
