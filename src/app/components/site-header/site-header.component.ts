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
          [attr.aria-label]="menuOpen() ? 'Fermer' : 'Ouvrir le menu et la carte signature'"
          class="group relative flex h-11 w-11 items-center justify-end bg-transparent text-ink-strong transition-transform duration-200 hover:text-electric-bright lg:h-10 lg:w-10 lg:justify-center"
          [class.scale-95]="menuOpen()"
        >
          <!-- Mobile / Tablet: Iconic 2-Line Burger Toggle -->
          <span
            class="absolute right-0 h-[2px] w-9 bg-current transition-all duration-200 ease-out lg:hidden"
            [style.top]="menuOpen() ? '21px' : '14px'"
            [style.transform]="menuOpen() ? 'rotate(45deg)' : 'none'"
          ></span>
          <span
            class="absolute right-0 h-[2px] bg-current transition-all duration-200 ease-out lg:hidden"
            [style.width]="menuOpen() ? '36px' : '26px'"
            [style.top]="menuOpen() ? '21px' : '27px'"
            [style.transform]="menuOpen() ? 'rotate(-45deg)' : 'none'"
          ></span>

          <!-- Desktop: Signature Medallion Toggle (replaces generic burger on PC) -->
          <span
            class="relative hidden h-10 w-10 items-center justify-center overflow-hidden rounded-full border bg-[#090807] transition-all duration-300 lg:flex"
            [class.border-electric-bright]="menuOpen()"
            [class.border-white/20]="!menuOpen()"
            [class.shadow-[0_0_22px_rgba(255,133,51,0.45)]]="menuOpen()"
            [class.group-hover:border-electric-bright/80]="!menuOpen()"
            [class.group-hover:shadow-[0_0_18px_rgba(255,133,51,0.3)]]="!menuOpen()"
          >
            @if (menuOpen()) {
              <svg class="h-4 w-4 text-electric-bright" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
                <path d="M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5" />
              </svg>
            } @else {
              <img
                src="/images/tenue-menu-bg.jpg"
                alt=""
                aria-hidden="true"
                class="h-full w-full scale-125 object-cover object-top transition-transform duration-300 group-hover:scale-135"
              />
            }
          </span>
        </button>
      </div>

      <!-- Click-outside backdrop when menu / signature modal is open -->
      @if (menuOpen()) {
        <div
          class="fixed inset-0 z-[997] bg-[#050505]/75 backdrop-blur-md transition-opacity duration-300"
          (click)="closeMenu()"
          aria-hidden="true"
        ></div>
      }

      <!-- Mobile/Tablet Fullscreen Nav + Desktop Centered Editorial Signature Showcase -->
      <nav
        id="site-corner-menu"
        aria-label="Menu principal et carte signature"
        [attr.aria-hidden]="!menuOpen()"
        class="fixed inset-0 z-[999] flex flex-col justify-between overflow-y-auto bg-[#090807] px-6 pt-24 pb-10 text-electric transition-all duration-300 sm:px-[9vw] lg:inset-auto lg:top-1/2 lg:left-1/2 lg:grid lg:h-auto lg:w-[min(90vw,780px)] lg:-translate-x-1/2 lg:-translate-y-1/2 lg:grid-cols-12 lg:overflow-hidden lg:rounded-2xl lg:border lg:border-white/12 lg:bg-[#0b0a09] lg:p-0 lg:shadow-[0_32px_90px_-12px_rgba(0,0,0,0.92)]"
        [class.pointer-events-auto]="menuOpen()"
        [class.pointer-events-none]="!menuOpen()"
        [class.opacity-100]="menuOpen()"
        [class.opacity-0]="!menuOpen()"
        [class.visible]="menuOpen()"
        [class.invisible]="!menuOpen()"
      >
        <!-- Mobile / Tablet Fullscreen Background Artwork -->
        <div
          aria-hidden="true"
          class="pointer-events-none fixed inset-0 z-0 overflow-hidden lg:hidden"
        >
          <img
            src="/images/tenue-menu-bg.jpg"
            alt=""
            loading="lazy"
            class="h-full w-full object-cover object-center opacity-90 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"
            [class.scale-100]="menuOpen()"
            [class.scale-105]="!menuOpen()"
          />
          <div
            class="absolute inset-0 bg-gradient-to-r from-[#090807]/72 via-[#090807]/28 to-transparent"
          ></div>
          <div
            class="absolute inset-0 bg-gradient-to-b from-[#090807]/55 via-transparent to-[#090807]/65"
          ></div>
        </div>

        <!-- Desktop Left Column: Pure Uncropped Gallery Artwork (No text overlay!) -->
        <div
          class="relative hidden items-center justify-center overflow-hidden bg-[#060505] lg:col-span-5 lg:flex lg:min-h-[460px] lg:border-r lg:border-white/8"
        >
          <div
            aria-hidden="true"
            class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,133,51,0.16),transparent_68%)]"
          ></div>
          <img
            src="/images/tenue-menu-bg.jpg"
            alt="Tenue signature de Dominique SOULE"
            loading="lazy"
            class="relative z-10 h-full w-full object-contain p-4 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            [class.scale-100]="menuOpen()"
            [class.scale-95]="!menuOpen()"
          />
        </div>

        <!-- Mobile Nav + Desktop Right Editorial Signature Column -->
        <div class="relative z-10 flex flex-1 flex-col justify-between lg:col-span-7 lg:p-9">
          <!-- Desktop Close Button inside Modal -->
          <button
            type="button"
            (click)="closeMenu()"
            aria-label="Fermer la carte signature"
            class="absolute top-5 right-5 hidden h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-muted transition-colors hover:border-electric-bright hover:text-ink-strong lg:inline-flex"
          >
            <svg class="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
              <path d="M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5" />
            </svg>
          </button>

          <!-- Mobile & Tablet Navigation List (Hidden on PC) -->
          <ul
            class="flex flex-col gap-4 text-[1.5rem] font-semibold leading-snug transition-all duration-300 lg:hidden"
            [style.opacity]="menuOpen() ? '1' : '0'"
            [style.transform]="menuOpen() ? 'translateY(0)' : 'translateY(28px)'"
            [style.transition-delay]="menuOpen() ? '140ms' : '0ms'"
          >
            @for (item of navLinks; track item.path) {
              <li>
                <a
                  [routerLink]="item.path"
                  routerLinkActive="font-extrabold text-white underline decoration-electric decoration-2 underline-offset-8"
                  [routerLinkActiveOptions]="{ exact: !!item.exact }"
                  (click)="closeMenu()"
                  class="ola-link py-1 text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.95)] hover:text-electric-bright"
                >
                  {{ item.label }}
                </a>
              </li>
            }
          </ul>

          <!-- Desktop Personal Signature Editorial Content -->
          <div
            class="hidden transition-all duration-300 lg:block lg:pr-8"
            [style.opacity]="menuOpen() ? '1' : '0'"
            [style.transform]="menuOpen() ? 'translateY(0)' : 'translateY(14px)'"
            [style.transition-delay]="menuOpen() ? '100ms' : '0ms'"
          >
            <p class="m-0 inline-flex items-center gap-2 font-code text-[0.7rem] uppercase tracking-[0.22em] text-electric-bright">
              <span class="h-1.5 w-1.5 rounded-full bg-electric-bright" aria-hidden="true"></span>
              Touche personnelle · {{ profile().availability }}
            </p>
            <h2 class="mt-3 mb-0 font-display text-[1.55rem] font-extrabold leading-[1.18] tracking-[-0.03em] text-ink-strong">
              Ancré dans ma culture,<br />
              tourné vers <span class="text-electric-bright">l’ingénierie.</span>
            </h2>
            <p class="mt-3.5 mb-0 text-[0.92rem] leading-[1.68] text-muted">
              Au-delà du code, chaque produit que je conçois porte une identité claire, une architecture durable et une exigence de détail assumée.
            </p>
          </div>

          <!-- Contact & Socials Block -->
          <div class="mt-10 lg:mt-8 lg:border-t lg:border-white/10 lg:pt-6">
            <div
              class="transition-all duration-300"
              [style.opacity]="menuOpen() ? '1' : '0'"
              [style.transform]="menuOpen() ? 'translateY(0)' : 'translateY(20px)'"
              [style.transition-delay]="menuOpen() ? '180ms' : '0ms'"
            >
              <span
                class="mb-2.5 block font-code text-[0.74rem] font-semibold uppercase tracking-[0.25em] text-white/90 [text-shadow:0_2px_12px_rgba(0,0,0,0.95)] lg:text-[0.68rem] lg:text-muted lg:[text-shadow:none]"
              >
                Dites bonjour
              </span>
              <ul class="flex flex-col gap-2.5 text-[1rem] sm:text-[1.04rem] lg:gap-1.5 lg:text-[0.9rem]">
                <li>
                  <a
                    [href]="'mailto:' + profile().email"
                    class="ola-link break-all font-semibold text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.95)] hover:text-electric-bright sm:break-normal lg:font-medium lg:text-ink-strong lg:[text-shadow:none]"
                  >
                    {{ profile().email }}
                  </a>
                </li>
                <li>
                  <a
                    [href]="profile().whatsappUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="ola-link font-semibold text-electric-bright [text-shadow:0_2px_14px_rgba(0,0,0,0.95)] hover:text-white lg:font-medium lg:[text-shadow:none]"
                  >
                    WhatsApp · {{ profile().whatsappDisplay || '+226 64 54 83 55' }}
                  </a>
                </li>
              </ul>
            </div>

            <!-- Socials + Desktop Direct CTA -->
            <div
              class="mt-6 flex flex-wrap items-center justify-between gap-4 transition-all duration-300 lg:mt-6"
              [style.opacity]="menuOpen() ? '1' : '0'"
              [style.transform]="menuOpen() ? 'translateY(0)' : 'translateY(16px)'"
              [style.transition-delay]="menuOpen() ? '240ms' : '0ms'"
            >
              <ul class="flex items-center gap-3.5 text-white">
                @for (social of profile().socials; track social.key) {
                  <li>
                    <a
                      [href]="social.href"
                      target="_blank"
                      rel="noopener noreferrer"
                      [attr.aria-label]="social.label"
                      [title]="social.label"
                      class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[#090807]/85 text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:border-electric-bright hover:text-electric-bright lg:h-9 lg:w-9 lg:border-white/15 lg:bg-white/5 lg:shadow-none"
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

              <a
                routerLink="/contact"
                (click)="closeMenu()"
                class="hidden items-center gap-2 rounded-md bg-electric px-4 py-2.5 text-[0.76rem] font-bold uppercase tracking-[0.1em] text-ink-strong transition-colors hover:bg-electric-bright lg:inline-flex"
              >
                <span>Démarrer un projet</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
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
