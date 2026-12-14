import { Component, inject } from '@angular/core';
import { PortfolioStoreService } from '../../services/portfolio-store.service';

@Component({
  selector: 'app-site-footer',
  standalone: true,
  template: `
    <footer
      class="relative mt-14 overflow-hidden border-t border-electric-bright/35 bg-[#150c07]/95 text-ink backdrop-blur-[2px] md:mt-20"
    >
      <!-- Subtle Warm Orange Top Sheen & Hairline -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 bg-gradient-to-b from-electric/[0.16] via-electric/[0.06] to-transparent"
      ></div>
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-bright/75 to-transparent"
      ></div>

      <div
        class="relative z-10 mx-auto flex w-full max-w-[1320px] flex-row items-center justify-between gap-3 px-6 py-6 text-[0.82rem] sm:px-[8.9vw] sm:py-7 sm:text-[0.88rem] md:gap-5 md:px-14 md:py-8 md:text-[0.9rem] xl:px-20"
      >
        <p class="m-0 min-w-0 truncate text-ink/85">
          <span class="font-semibold text-ink-strong">{{ profile().fullName }}</span><span class="text-electric-bright">.</span>
          <span class="ml-1.5 text-muted sm:ml-2">© {{ year }}</span>
        </p>

        <div class="flex shrink-0 items-center gap-x-4 md:gap-x-5">
          <a
            [href]="'mailto:' + profile().email"
            class="hidden md:inline text-ink transition-colors hover:text-ink-strong"
          >
            {{ profile().email }}
          </a>

          <a
            [href]="profile().whatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="hidden md:inline font-medium text-lime-alt transition-colors hover:text-ink-strong"
          >
            WhatsApp
          </a>

          <span class="hidden h-3.5 w-px bg-electric-bright/30 md:inline-block" aria-hidden="true"></span>

          <ul class="flex shrink-0 items-center gap-1 sm:gap-1.5">
            @for (social of profile().socials; track social.key) {
              <li>
                <a
                  [href]="social.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  [attr.aria-label]="social.label"
                  [title]="social.label"
                  class="inline-flex h-9 w-9 items-center justify-center rounded-md text-ink transition-colors duration-200 hover:bg-electric/20 hover:text-lime-alt"
                >
                  @switch (social.icon || social.key) {
                    @case ('github') {
                      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                      </svg>
                    }
                    @case ('linkedin') {
                      <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    }
                    @case ('x') {
                      <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/>
                      </svg>
                    }
                    @default {
                      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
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
    </footer>
  `,
})
export class SiteFooterComponent {
  private readonly store = inject(PortfolioStoreService);
  readonly profile = this.store.profile;
  readonly year = 2026;
}
