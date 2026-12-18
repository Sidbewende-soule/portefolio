import { Component, HostListener, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { PortfolioStoreService } from '../../services/portfolio-store.service';

interface SiteNavLink {
  label: string;
  path: string;
  exact?: boolean;
}

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header
      class="relative z-[1000] mx-auto flex w-full max-w-[1320px] items-center justify-between px-6 pt-5 pb-4 sm:px-[8.9vw] sm:pt-8 sm:pb-5 md:px-14 md:pt-10 md:pb-6 xl:px-20"
    >
      <!-- Bespoke Bold Wordmark Logo: Pure White + Signature Red Dot -->
      <a
        routerLink="/"
        (click)="closeMenu()"
        aria-label="Dominique, retour à l'accueil"
        class="group relative z-[1002] inline-flex items-baseline gap-0.5 text-ink-strong transition-opacity duration-300 hover:opacity-90"
      >
        <span
          class="font-display text-[1.35rem] font-extrabold tracking-[-0.055em] leading-none sm:text-[1.75rem]"
        >
          {{ profile().wordmark.toLowerCase() }}
        </span>
        <span
          class="inline-block h-1.5 w-1.5 rounded-full bg-electric transition-transform duration-300 group-hover:scale-125 sm:h-2 sm:w-2"
          aria-hidden="true"
        ></span>
      </a>

      <!-- Right Controls: Subtle Quick Route Hint + Iconic 2-Line Toggle -->
      <div class="relative z-[1002] flex items-center gap-6">
        <nav aria-label="Accès rapide" class="hidden items-center gap-7 text-[0.9rem] font-medium text-ink lg:flex">
          @for (item of navLinks; track item.path) {
            <a
              [routerLink]="item.path"
              routerLinkActive="text-lime font-semibold"
              [routerLinkActiveOptions]="{ exact: !!item.exact }"
              class="ola-link py-1 transition-colors hover:text-lime"
            >
              {{ item.label }}
            </a>
          }
        </nav>

        <button
          type="button"
          (click)="toggleMenu()"
          [attr.aria-expanded]="menuOpen()"
          aria-controls="site-corner-menu"
          [attr.aria-label]="menuOpen() ? 'Fermer le menu' : 'Ouvrir le menu de navigation'"
          class="relative flex h-11 w-11 items-center justify-end bg-transparent text-ink-strong transition-transform duration-200 hover:text-electric-bright"
          [class.scale-90]="menuOpen()"
        >
          <span
            class="absolute right-0 h-[2px] w-9 bg-current transition-all duration-200 ease-out"
            [style.top]="menuOpen() ? '21px' : '14px'"
            [style.transform]="menuOpen() ? 'rotate(45deg)' : 'none'"
          ></span>
          <span
            class="absolute right-0 h-[2px] bg-current transition-all duration-200 ease-out"
            [style.width]="menuOpen() ? '36px' : '26px'"
            [style.top]="menuOpen() ? '21px' : '27px'"
            [style.transform]="menuOpen() ? 'rotate(-45deg)' : 'none'"
          ></span>
        </button>
      </div>

      <!-- Click-outside backdrop when floating menu is open -->
      @if (menuOpen()) {
        <div
          class="fixed inset-0 z-[997] bg-purple/10 backdrop-blur-[1px] md:bg-transparent md:backdrop-blur-none"
          (click)="closeMenu()"
          aria-hidden="true"
        ></div>
      }

      <!-- Signature Corner Card (Full Navigation on Mobile/Tablet · Personal Signature Artwork Card on Desktop) -->
      <nav
        id="site-corner-menu"
        aria-label="Menu principal"
        [attr.aria-hidden]="!menuOpen()"
        class="fixed inset-0 z-[999] flex flex-col justify-between overflow-y-auto bg-[#090807] px-6 pt-24 pb-10 text-electric transition-all duration-300 sm:px-[9vw] md:absolute md:inset-auto md:top-5 md:right-8 md:min-h-[30rem] md:w-[23rem] md:overflow-hidden md:rounded-xl md:border md:border-border/80 md:bg-[#090807] md:px-7 md:pt-14 md:pb-7 md:shadow-[0_24px_64px_rgba(0,0,0,0.75)] xl:right-16"
        [class.pointer-events-auto]="menuOpen()"
        [class.pointer-events-none]="!menuOpen()"
        [class.opacity-100]="menuOpen()"
        [class.opacity-0]="!menuOpen()"
        [class.visible]="menuOpen()"
        [class.invisible]="!menuOpen()"
      >
        <!-- Signature Editorial Background Artwork (Mobile fullscreen + Desktop corner card) -->
        <div
          aria-hidden="true"
          class="pointer-events-none fixed inset-0 z-0 overflow-hidden md:absolute md:inset-0"
        >
          <img
            src="/images/tenue-menu-bg.jpg"
            alt=""
            loading="lazy"
            class="h-full w-full object-cover object-center opacity-90 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] md:object-top md:opacity-95"
            [class.scale-100]="menuOpen()"
            [class.scale-105]="!menuOpen()"
          />
          <div
            class="absolute inset-0 bg-gradient-to-r from-[#090807]/72 via-[#090807]/28 to-transparent md:hidden"
          ></div>
          <div
            class="absolute inset-0 bg-gradient-to-b from-[#090807]/55 via-transparent to-[#090807]/65 md:from-[#090807]/65 md:via-transparent md:to-[#090807]/95"
          ></div>
        </div>

        <!-- Mobile & Tablet Navigation List (Hidden on Desktop where top nav is already visible) -->
        <ul
          class="relative z-10 flex flex-col gap-4 text-[1.5rem] font-semibold leading-snug transition-all duration-300 md:gap-2.5 md:text-[1.08rem] md:font-medium lg:hidden"
          [style.opacity]="menuOpen() ? '1' : '0'"
          [style.transform]="menuOpen() ? 'translateY(0)' : 'translateY(28px)'"
          [style.transition-delay]="menuOpen() ? '140ms' : '0ms'"
        >
          @for (item of navLinks; track item.path) {
            <li>
              <a
                [routerLink]="item.path"
                routerLinkActive="font-extrabold text-white underline decoration-electric decoration-2 underline-offset-8 md:no-underline md:font-bold md:text-electric-bright"
                [routerLinkActiveOptions]="{ exact: !!item.exact }"
                (click)="closeMenu()"
                class="ola-link py-1 text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.95)] hover:text-electric-bright"
              >
                {{ item.label }}
              </a>
            </li>
          }
        </ul>

        <!-- Desktop Personal Signature Header (Replaces repeated nav links on PC) -->
        <div
          class="relative z-10 hidden transition-all duration-300 lg:block"
          [style.opacity]="menuOpen() ? '1' : '0'"
          [style.transform]="menuOpen() ? 'translateY(0)' : 'translateY(14px)'"
          [style.transition-delay]="menuOpen() ? '120ms' : '0ms'"
        >
          <span
            class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#090807]/70 px-3 py-1 font-code text-[0.68rem] uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-electric-bright" aria-hidden="true"></span>
            {{ profile().fullName }}
          </span>
        </div>

        <!-- Bottom Contact & Socials Block -->
        <div class="relative z-10 mt-10 lg:mt-auto lg:pt-40">
          <!-- Say Hello Block -->
          <div
            class="transition-all duration-300"
            [style.opacity]="menuOpen() ? '1' : '0'"
            [style.transform]="menuOpen() ? 'translateY(0)' : 'translateY(24px)'"
            [style.transition-delay]="menuOpen() ? '200ms' : '0ms'"
          >
            <span
              class="mb-2.5 block font-code text-[0.74rem] font-semibold uppercase tracking-[0.25em] text-white/90 [text-shadow:0_2px_12px_rgba(0,0,0,0.95)] md:text-[0.7rem]"
            >
              Dites bonjour
            </span>
            <ul class="flex flex-col gap-2.5 text-[1rem] sm:text-[1.04rem] md:gap-2 md:text-[0.92rem]">
              <li>
                <a
                  [href]="'mailto:' + profile().email"
                  class="ola-link break-all font-semibold text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.95)] hover:text-electric-bright sm:break-normal"
                >
                  {{ profile().email }}
                </a>
              </li>
              <li>
                <a
                  [href]="profile().whatsappUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="ola-link font-semibold text-electric-bright [text-shadow:0_2px_14px_rgba(0,0,0,0.95)] hover:text-white"
                >
                  WhatsApp · {{ profile().whatsappDisplay || '+226 64 54 83 55' }}
                </a>
              </li>
            </ul>
          </div>

          <!-- Official Social SVG Icons -->
          <ul
            class="mt-6 flex items-center gap-4 text-white transition-all duration-300 md:mt-5 md:gap-3.5"
            [style.opacity]="menuOpen() ? '1' : '0'"
            [style.transform]="menuOpen() ? 'translateY(0)' : 'translateY(20px)'"
            [style.transition-delay]="menuOpen() ? '280ms' : '0ms'"
          >
            @for (social of profile().socials; track social.key) {
              <li>
                <a
                  [href]="social.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  [attr.aria-label]="social.label"
                  [title]="social.label"
                  class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[#090807]/85 text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:border-electric-bright hover:text-electric-bright md:h-9 md:w-9"
                >
                  @switch (social.icon || social.key) {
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
      </nav>
    </header>
  `,
})
export class SiteHeaderComponent {
  private readonly router = inject(Router);
  private readonly store = inject(PortfolioStoreService);
  readonly profile = this.store.profile;
  readonly menuOpen = signal(false);

  readonly navLinks: SiteNavLink[] = [
    { label: 'Accueil', path: '/', exact: true },
    { label: 'Mes Projets', path: '/projets' },
    { label: 'À propos', path: '/a-propos' },
    { label: 'Contact', path: '/contact' },
  ];

  constructor() {
    this.router.events.subscribe(() => {
      if (this.menuOpen()) {
        this.menuOpen.set(false);
      }
    });
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.menuOpen()) {
      this.menuOpen.set(false);
    }
  }
}
