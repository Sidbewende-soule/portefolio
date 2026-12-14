import { Component, computed, input } from '@angular/core';

let nextIconUid = 0;

@Component({
  selector: 'app-tech-icon',
  template: `
    <span
      class="inline-grid h-full w-full place-items-center overflow-hidden rounded-[22%] shadow-sm"
      [title]="label()"
      [attr.aria-label]="label()"
    >
      @switch (slug()) {
        @case ('typescript') {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <rect width="48" height="48" fill="#3178C6" />
            <path fill="#fff" d="M26.8 24.4h-5.6v14.8h-4.1V24.4h-5.6v-3.5h15.3v3.5zm12.8 10.2c0 3-2.3 5-6.2 5-2.6 0-4.7-.8-6-2l1.6-3.1c1.2 1 2.7 1.7 4.4 1.7 1.6 0 2.4-.6 2.4-1.5 0-1-.8-1.4-2.8-2.1-3-.9-4.9-2.2-4.9-5.1 0-2.9 2.3-4.9 5.9-4.9 2.2 0 4 .6 5.2 1.5l-1.5 3c-1.1-.7-2.4-1.2-3.7-1.2-1.4 0-2.1.6-2.1 1.4 0 .9.8 1.3 2.9 2 3.1 1 4.8 2.4 4.8 5.3z" />
          </svg>
        }
        @case ('javascript') {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <rect width="48" height="48" fill="#F7DF1E" />
            <path fill="#0E0D0B" d="M23.7 33.4c0 3.7-2.1 5.6-5.5 5.6-2.4 0-4.1-1.1-5-2.7l3-1.8c.5.9 1.1 1.5 2 1.5 1.1 0 1.7-.5 1.7-2.4V20.9h3.8v12.5zm14.7.9c0 3-2.3 4.8-5.9 4.8-2.8 0-4.8-1.1-6-2.9l3-1.9c.7 1.1 1.6 1.8 3.1 1.8 1.3 0 2.1-.6 2.1-1.5 0-1-.7-1.4-2.7-2.2-2.7-1.1-4.5-2.3-4.5-5.1 0-2.8 2.2-4.8 5.4-4.8 2.3 0 4 .8 5.1 2.4l-2.9 1.8c-.6-.9-1.3-1.3-2.2-1.3-1 0-1.7.5-1.7 1.3 0 .9.7 1.3 2.6 2.1 2.9 1.1 4.6 2.4 4.6 5.5z" />
          </svg>
        }
        @case ('angular') {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <rect width="48" height="48" fill="#18161A" />
            <path fill="#DD0031" d="M24 8l15 5.4-2.4 19.8L24 40 11.4 33.2 9 13.4 24 8z" />
            <path fill="#C3002F" d="M24 8v32l12.6-6.8L39 13.4 24 8z" />
            <path fill="#fff" d="M24 13.5L15.4 32h3.3l1.7-4.3h7.2L29.3 32h3.3L24 13.5zm2.4 11.4h-4.8L24 19l2.4 5.9z" />
          </svg>
        }
        @case ('react') {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <rect width="48" height="48" fill="#1F242C" />
            <circle cx="24" cy="24" r="3.2" fill="#61DAFB" />
            <g fill="none" stroke="#61DAFB" stroke-width="2">
              <ellipse cx="24" cy="24" rx="15" ry="5.8" />
              <ellipse cx="24" cy="24" rx="15" ry="5.8" transform="rotate(60 24 24)" />
              <ellipse cx="24" cy="24" rx="15" ry="5.8" transform="rotate(120 24 24)" />
            </g>
          </svg>
        }
        @case ('nextjs') {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <rect width="48" height="48" fill="#111111" />
            <circle cx="24" cy="24" r="15" fill="none" stroke="#fff" stroke-width="2" />
            <path fill="#fff" d="M18.2 31V17h2.7l10.2 14.3-2 1.2-8.2-11.5V31h-2.7zm9.6-14h2.5v10.2l-2.5-3.4V17z" />
          </svg>
        }
        @case ('tailwind') {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <rect width="48" height="48" fill="#0F172A" />
            <path fill="#38BDF8" d="M24 15.5c-4.5 0-7.3 2.2-8.4 6.7 1.7-2.2 3.7-3.1 5.9-2.5 1.3.3 2.2 1.3 3.2 2.3 1.6 1.6 3.5 3.5 7.7 3.5 4.5 0 7.3-2.2 8.4-6.7-1.7 2.2-3.7 3.1-5.9 2.5-1.3-.3-2.2-1.3-3.2-2.3-1.6-1.6-3.5-3.5-7.7-3.5zM15.6 25.5c-4.5 0-7.3 2.2-8.4 6.7 1.7-2.2 3.7-3.1 5.9-2.5 1.3.3 2.2 1.3 3.2 2.3 1.6 1.6 3.5 3.5 7.7 3.5 4.5 0 7.3-2.2 8.4-6.7-1.7 2.2-3.7 3.1-5.9 2.5-1.3-.3-2.2-1.3-3.2-2.3-1.6-1.6-3.5-3.5-7.7-3.5z" />
          </svg>
        }
        @case ('laravel') {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <rect width="48" height="48" fill="#FF2D20" />
            <path fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round" d="M12 15l6-3 6 3v14l6-3 6 3v7l-12 6-12-6V15zm0 0l6 3 6-3m-6 3v14m6-3l6 3 6-3m-6 3v7" />
          </svg>
        }
        @case ('java') {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <rect width="48" height="48" fill="#1C1917" />
            <path fill="none" stroke="#F89820" stroke-width="2.1" stroke-linecap="round" d="M22 10c-2 2.4 2 4.2 0 6.6M27.5 11.2c-1.8 2 1.8 3.6 0 5.6" />
            <path fill="none" stroke="#5382A1" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" d="M14 21h16v6.5c0 4-3.2 7-8 7s-8-3-8-7V21zm16 1.5h3a3.5 3.5 0 0 1 0 7h-3" />
            <path fill="none" stroke="#F89820" stroke-width="2.2" stroke-linecap="round" d="M13 38.5c5.5 1.8 14.5 1.8 21 0" />
          </svg>
        }
        @case ('php') {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <rect width="48" height="48" fill="#4F5B93" />
            <ellipse cx="24" cy="24" rx="18" ry="10.5" fill="#777BB4" stroke="#fff" stroke-width="1.5" />
            <text x="24" y="28" text-anchor="middle" fill="#fff" font-family="sans-serif" font-weight="800" font-style="italic" font-size="12.5">php</text>
          </svg>
        }
        @case ('nodejs') {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <rect width="48" height="48" fill="#1C2721" />
            <path fill="#5FA04E" d="M24 8.5l13.5 7.8v15.4L24 39.5 10.5 31.7V16.3L24 8.5z" />
            <path fill="#1C2721" d="M24 14l8.8 5v10L24 34l-8.8-5V19L24 14z" />
            <text x="24" y="27.5" text-anchor="middle" fill="#83CD29" font-family="monospace" font-weight="700" font-size="10">JS</text>
          </svg>
        }
        @case ('nestjs') {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <rect width="48" height="48" fill="#1E1418" />
            <path fill="#E0234E" d="M13 33c0-11 7.8-19 18.5-19 1.6 0 3.2.2 4.5.7-3.4 2.1-5.5 5.1-5.5 8.8 0 4.6 3.5 7.5 7.5 7.5-2.6 4.7-7.7 7.8-13.8 7.8-4.5 0-8.4-2-11.2-5.8zm9-15.2c-4.5 2.4-7.4 7-7.4 12.2 2.4-3.7 6.3-6 11-6-1.9-1.7-3.1-3.9-3.6-6.2z" />
          </svg>
        }
        @case ('python') {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <rect width="48" height="48" fill="#1E293B" />
            <path fill="#3776AB" d="M23.8 10c-6.8 0-6.4 3-6.4 3v3.2h6.5v1H14.8S10 16.7 10 23.7s4.2 6.8 4.2 6.8h2.5v-3.4s-.1-4.2 4.1-4.2h7.1s4 .1 4-3.9V13.8S32.5 10 23.8 10zm-3.6 2.2a1.3 1.3 0 110 2.6 1.3 1.3 0 010-2.6z" />
            <path fill="#FFD43B" d="M24.2 38c6.8 0 6.4-3 6.4-3v-3.2h-6.5v-1h9.1s4.8.5 4.8-6.5-4.2-6.8-4.2-6.8h-2.5v3.4s.1 4.2-4.1 4.2h-7.1s-4-.1-4 3.9v5.2S15.5 38 24.2 38zm3.6-2.2a1.3 1.3 0 110-2.6 1.3 1.3 0 010 2.6z" />
          </svg>
        }
        @case ('flutter') {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <rect width="48" height="48" fill="#0E2338" />
            <path fill="#54C5F8" d="M26 9L11 24l4.6 4.6L35.2 9H26zm0 13.8l-8 8 4.6 4.6L35.2 22.8H26z" />
            <path fill="#01579B" d="M22.6 35.4L26 39h9.2l-8-8.2-4.6 4.6z" />
          </svg>
        }
        @case ('postgres') {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <rect width="48" height="48" fill="#336791" />
            <path fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M16 18c0-4 3.5-7 8-7s8 3 8 7c0 6-2 11-5 14v5h-4v-6c-4-1-7-6-7-13z" />
            <circle cx="21" cy="18" r="1.4" fill="#fff" />
            <circle cx="27" cy="18" r="1.4" fill="#fff" />
          </svg>
        }
        @case ('mysql') {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <rect width="48" height="48" fill="#0B2239" />
            <ellipse cx="24" cy="15.5" rx="11.5" ry="4.5" fill="none" stroke="#00A1C9" stroke-width="2.2" />
            <path fill="none" stroke="#00A1C9" stroke-width="2.2" d="M12.5 15.5v16c0 2.5 5.1 4.5 11.5 4.5s11.5-2 11.5-4.5v-16" />
            <path fill="none" stroke="#F29111" stroke-width="2" d="M12.5 23.5c0 2.5 5.1 4.5 11.5 4.5s11.5-2 11.5-4.5" />
          </svg>
        }
        @case ('redis') {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <rect width="48" height="48" fill="#251315" />
            <path fill="#DC382D" d="M24 34l-14-5.5 14-5.5 14 5.5L24 34z" opacity="0.65" />
            <path fill="#DC382D" d="M24 28.5l-14-5.5 14-5.5 14 5.5-14 5.5z" opacity="0.85" />
            <path fill="#FF4438" d="M24 23l-14-5.5L24 12l14 5.5L24 23z" />
          </svg>
        }
        @case ('docker') {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <rect width="48" height="48" fill="#0B2239" />
            <g fill="#2496ED">
              <rect x="14" y="19" width="4.2" height="4" rx=".6" />
              <rect x="19.2" y="19" width="4.2" height="4" rx=".6" />
              <rect x="24.4" y="19" width="4.2" height="4" rx=".6" />
              <rect x="19.2" y="14" width="4.2" height="4" rx=".6" />
              <rect x="24.4" y="14" width="4.2" height="4" rx=".6" />
              <path d="M9.5 24.5h24.2c1.8 0 3.4-.6 4.8-1.7.7 1.5.5 3.3-.4 4.7-2.2 3.6-6.9 6.5-13.5 6.5-8.9 0-15.1-4.1-15.1-9.5z" />
            </g>
          </svg>
        }
        @case ('figma') {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <rect width="48" height="48" fill="#1E1E1E" />
            <path fill="#F24E1E" d="M18 11h6v9h-6a4.5 4.5 0 010-9z" />
            <path fill="#FF7262" d="M24 11h6a4.5 4.5 0 010 9h-6v-9z" />
            <path fill="#A259FF" d="M18 20h6v9h-6a4.5 4.5 0 010-9z" />
            <circle cx="28.5" cy="24.5" r="4.5" fill="#1ABCFE" />
            <path fill="#0ACF83" d="M18 29h6v4.5a4.5 4.5 0 11-6-4.24V29z" />
          </svg>
        }
        @case ('git') {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <rect width="48" height="48" fill="#241714" />
            <rect x="13" y="13" width="22" height="22" rx="4" transform="rotate(45 24 24)" fill="#F05032" />
            <circle cx="24" cy="18.5" r="2.2" fill="#fff" />
            <circle cx="24" cy="29.5" r="2.2" fill="#fff" />
            <circle cx="29.5" cy="24" r="2.2" fill="#fff" />
            <path stroke="#fff" stroke-width="2" d="M24 18.5v11M24 18.5l5.5 5.5" />
          </svg>
        }
        @case ('claude') {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <rect width="48" height="48" fill="#1F1815" />
            <g stroke="#D97757" stroke-width="2.7" stroke-linecap="round">
              <line x1="24" y1="10" x2="24" y2="38" />
              <line x1="10" y1="24" x2="38" y2="24" />
              <line x1="14.1" y1="14.1" x2="33.9" y2="33.9" />
              <line x1="33.9" y1="14.1" x2="14.1" y2="33.9" />
              <line x1="18.6" y1="11.1" x2="29.4" y2="36.9" />
              <line x1="29.4" y1="11.1" x2="18.6" y2="36.9" />
              <line x1="11.1" y1="18.6" x2="36.9" y2="29.4" />
              <line x1="36.9" y1="18.6" x2="11.1" y2="29.4" />
            </g>
            <circle cx="24" cy="24" r="3.4" fill="#D97757" />
          </svg>
        }
        @case ('gemini') {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <defs>
              <linearGradient [attr.id]="geminiGradId" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#38BDF8" />
                <stop offset="50%" stop-color="#4285F4" />
                <stop offset="100%" stop-color="#8B5CF6" />
              </linearGradient>
            </defs>
            <rect width="48" height="48" fill="#0F172A" />
            <path [attr.fill]="'url(#' + geminiGradId + ')'" d="M24 8c1.4 8.6 7.4 14.6 16 16-8.6 1.4-14.6 7.4-16 16-1.4-8.6-7.4-14.6-16-16 8.6-1.4 14.6-7.4 16-16z" />
          </svg>
        }
        @case ('codex') {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <rect width="48" height="48" fill="#0D1117" />
            <path fill="none" stroke="#10A37F" stroke-width="2.4" stroke-linejoin="round" d="M24 10l12 7v14l-12 7-12-7V17l12-7z" />
            <path fill="none" stroke="#F5F5F5" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M19.5 20.5 16 24l3.5 3.5M28.5 20.5 32 24l-3.5 3.5M25.5 19l-3 10" />
          </svg>
        }
        @default {
          <svg viewBox="0 0 48 48" class="h-full w-full">
            <rect width="48" height="48" fill="#141820" />
            <text x="24" y="28" text-anchor="middle" fill="#3B82F6" font-family="monospace" font-weight="700" font-size="14">&lt;/&gt;</text>
          </svg>
        }
      }
    </span>
  `,
})
export class TechIconComponent {
  readonly tech = input.required<string>();
  protected readonly geminiGradId = `gemini-grad-${++nextIconUid}`;

  protected readonly label = computed(() => this.tech());

  protected readonly slug = computed(() => {
    const normalized = this.tech().toLowerCase().replace(/[^a-z0-9]/g, '');
    if (normalized.includes('typescript') || normalized === 'ts') return 'typescript';
    if (normalized.includes('javascript') || normalized === 'js') return 'javascript';
    if (normalized.includes('angular')) return 'angular';
    if (normalized.includes('react')) return 'react';
    if (normalized.includes('next')) return 'nextjs';
    if (normalized.includes('tailwind')) return 'tailwind';
    if (normalized.includes('laravel')) return 'laravel';
    if (normalized.includes('php')) return 'php';
    if (normalized === 'java') return 'java';
    if (normalized.includes('node')) return 'nodejs';
    if (normalized.includes('nest')) return 'nestjs';
    if (normalized.includes('python')) return 'python';
    if (normalized.includes('flutter')) return 'flutter';
    if (normalized.includes('postgres')) return 'postgres';
    if (normalized.includes('mysql')) return 'mysql';
    if (normalized.includes('redis')) return 'redis';
    if (normalized.includes('docker')) return 'docker';
    if (normalized.includes('figma')) return 'figma';
    if (normalized.includes('git')) return 'git';
    if (normalized.includes('claude')) return 'claude';
    if (normalized.includes('gemini')) return 'gemini';
    if (normalized.includes('codex')) return 'codex';
    return 'default';
  });
}
