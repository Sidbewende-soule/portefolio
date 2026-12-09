import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PORTFOLIO_PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer
      class="relative mt-16 border-t border-border/60 bg-purple text-ink md:mt-24 lg:mt-28"
    >
      <!-- Inner Clipped Ambient Glow (keeps upward vase overflow unclipped) -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          class="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-canvas/80 to-transparent"
        ></div>
        <div
          class="absolute right-[8vw] bottom-0 hidden h-72 w-72 rounded-full bg-electric/14 blur-3xl lg:block"
        ></div>
      </div>

      <!-- Clean Open Footer Layout + Red-Sun Sculpted Statue Slightly Overflowing Top Border -->
      <div
        class="relative z-10 mx-auto flex w-full max-w-[1320px] flex-col items-start justify-between gap-8 px-5 pt-12 pb-0 sm:px-[8.9vw] md:px-14 md:pt-16 lg:flex-row lg:items-end lg:gap-10 xl:px-20"
      >
        <div class="w-full max-w-[700px] flex-1 pb-8 md:pb-16">
          <!-- Top Columns -->
          <div class="mb-10 flex flex-col gap-8 sm:mb-14 sm:flex-row sm:gap-[10vw] md:mb-16">
            <!-- Say Hello -->
            <div>
              <span
                class="mb-4 block font-code text-[0.72rem] uppercase tracking-[0.24em] text-muted"
              >
                Dites bonjour
              </span>
              <ul class="flex flex-col gap-2.5 text-[0.95rem] sm:text-[1.02rem] md:text-[1.08rem]">
                <li>
                  <a [href]="'mailto:' + profile.email" class="ola-link break-all text-electric-bright sm:break-normal">
                    {{ profile.email }}
                  </a>
                </li>
                <li>
                  <a
                    [href]="whatsappUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="ola-link text-lime-alt"
                  >
                    WhatsApp · +226 64 54 83 55
                  </a>
                </li>
                <li class="pt-1 font-code text-[0.74rem] text-muted">
                  {{ profile.location }}
                </li>
              </ul>
            </div>

            <!-- Navigation -->
            <div>
              <span
                class="mb-4 block font-code text-[0.72rem] uppercase tracking-[0.24em] text-muted"
              >
                Navigation
              </span>
              <ul class="flex flex-col gap-2.5 text-[1.02rem] md:text-[1.08rem]">
                <li>
                  <a routerLink="/" class="ola-link text-ink-strong">Accueil</a>
                </li>
                <li>
                  <a routerLink="/projets" class="ola-link text-ink-strong">Mes Projets</a>
                </li>
                <li>
                  <a routerLink="/a-propos" class="ola-link text-ink-strong">À propos</a>
                </li>
                <li>
                  <a routerLink="/contact" class="ola-link text-ink-strong">Contact</a>
                </li>
              </ul>
            </div>
          </div>

          <!-- Bottom Bar -->
          <div
            class="flex flex-col justify-between gap-5 border-t border-border/75 pt-8 text-[0.9rem] sm:flex-row sm:items-center"
          >
            <span class="text-muted">© Dominique SOULE {{ year }} · Ingénieur Web</span>

            <ul class="flex items-center gap-3.5">
              @for (social of socials; track social.key) {
                <li>
                  <a
                    [href]="social.href"
                    target="_blank"
                    rel="noopener noreferrer"
                    [attr.aria-label]="social.label"
                    [title]="social.label"
                    class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-canvas/80 text-ink-strong transition-all duration-200 hover:-translate-y-0.5 hover:border-electric hover:text-electric-bright"
                  >
                    @switch (social.key) {
                      @case ('github') {
                        <svg class="h-4.5 w-4.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                        </svg>
                      }
                      @case ('linkedin') {
                        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                      }
                      @case ('x') {
                        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/>
                        </svg>
                      }
                      @default {
                        <svg class="h-4.5 w-4.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                        </svg>
                      }
                    }
                  </a>
                </li>
              }
            </ul>
          </div>
        </div>

        <!-- Sculpted African Wood Statue with Vivid Red Sun Disc Slightly Breaking Above Top Border -->
        <div
          class="pointer-events-none relative z-20 shrink-0 self-center lg:-mt-[118px] lg:self-end"
          aria-hidden="true"
        >
          <img
            src="/images/gallery/footer-statue-red.png"
            alt=""
            loading="lazy"
            class="block h-56 w-auto object-contain object-bottom drop-shadow-[0_24px_38px_rgba(0,0,0,0.85)] sm:h-72 lg:h-[385px] xl:h-[415px]"
          />
        </div>
      </div>
    </footer>
  `,
})
export class SiteFooterComponent {
  readonly profile = PORTFOLIO_PROFILE;
  readonly year = 2026;
  readonly whatsappUrl = this.profile.whatsappUrl;
  readonly socials = this.profile.socials;
}
