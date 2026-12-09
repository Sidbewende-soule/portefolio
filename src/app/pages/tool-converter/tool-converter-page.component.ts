import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  computed,
  ElementRef,
  HostListener,
  inject,
  OnDestroy,
  PLATFORM_ID,
  signal,
  viewChild,
} from '@angular/core';
import {
  ImageConverterService,
  OutputImageFormat,
} from '../../services/image-converter.service';

interface ConverterItem {
  id: string;
  file: File;
  originalUrl: string;
  originalSize: number;
  originalWidth: number;
  originalHeight: number;
  outputUrl: string | null;
  outputName: string;
  outputSize: number;
  outputWidth: number;
  outputHeight: number;
  status: 'processing' | 'done' | 'error';
  error?: string;
}

interface FormatOption {
  value: OutputImageFormat;
  label: string;
  hint: string;
}

interface QualityPreset {
  label: string;
  value: number;
}

interface MaxWidthOption {
  label: string;
  value: number;
}

@Component({
  selector: 'app-tool-converter-page',
  standalone: true,
  template: `
    <div class="page-enter relative overflow-hidden">
      <!-- Subtle Atmospheric Header Band -->
      <div class="relative -mt-4 overflow-hidden">
        <div class="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <img
            src="/images/gallery/art-tribal-relief.jpg"
            alt=""
            class="h-full w-full object-cover object-center opacity-[0.14] saturate-[0.75]"
          />
          <div class="afro-ambient-glow absolute inset-0"></div>
          <div class="absolute inset-0 bg-gradient-to-b from-canvas/85 via-canvas/75 to-canvas"></div>
        </div>

        <header class="relative z-10 mx-auto w-full max-w-[1320px] px-5 pt-10 pb-8 sm:px-[8.9vw] sm:pt-12 sm:pb-10 md:px-14 md:pt-16 md:pb-12 xl:px-20">
          <p class="m-0 mb-3 font-code text-[0.74rem] uppercase tracking-[0.26em] text-lime-alt">
            Outil gratuit · 100 % privé dans votre navigateur
          </p>
          <h1
            class="m-0 font-display text-[clamp(2.1rem,4.5vw,3.5rem)] font-extrabold tracking-[-0.04em] leading-[1.08] text-ink-strong"
          >
            <span class="font-normal text-lime">/</span>outil converter<span class="text-electric">.</span>
          </h1>
          <p class="mt-4 mb-0 max-w-[680px] text-[1.04rem] leading-[1.6] text-ink md:text-[1.12rem]">
            Convertissez et compressez vos images (PNG, JPG, WebP) en quelques secondes, directement
            sur votre appareil. Aucune image n’est envoyée sur un serveur.
          </p>
        </header>
      </div>

      <!-- Main Workspace -->
      <div class="relative z-10 mx-auto w-full max-w-[1320px] px-5 pt-4 pb-12 sm:px-[8.9vw] sm:pb-16 md:px-14 xl:px-20">
        <!-- Settings Panel -->
        <section
          aria-label="Réglages de conversion et compression"
          class="mb-8 grid grid-cols-1 gap-6 rounded-xl border border-border/75 bg-surface p-5 sm:p-6 md:p-7 lg:grid-cols-12"
        >
          <!-- Format Selector -->
          <div class="lg:col-span-4">
            <p class="m-0 mb-3 font-code text-[0.72rem] uppercase tracking-[0.18em] text-muted">
              1 · Format de sortie
            </p>
            <div role="group" aria-label="Format de sortie" class="grid grid-cols-1 gap-2 min-[380px]:grid-cols-3">
              @for (opt of formatOptions; track opt.value) {
                <button
                  type="button"
                  (click)="setFormat(opt.value)"
                  [attr.aria-pressed]="outputFormat() === opt.value"
                  class="flex flex-col items-start rounded border px-3 py-2.5 text-left transition-all duration-200"
                  [class.border-electric]="outputFormat() === opt.value"
                  [class.bg-electric]="outputFormat() === opt.value"
                  [class.text-ink-strong]="outputFormat() === opt.value"
                  [class.border-border]="outputFormat() !== opt.value"
                  [class.bg-canvas]="outputFormat() !== opt.value"
                  [class.text-ink]="outputFormat() !== opt.value"
                  [class.hover:border-electric]="outputFormat() !== opt.value"
                >
                  <span class="text-[0.88rem] font-bold">{{ opt.label }}</span>
                  <span
                    class="mt-0.5 text-[0.68rem]"
                    [class.text-ink-strong/85]="outputFormat() === opt.value"
                    [class.text-muted]="outputFormat() !== opt.value"
                  >
                    {{ opt.hint }}
                  </span>
                </button>
              }
            </div>
          </div>

          <!-- Quality / Compression Slider -->
          <div class="lg:col-span-4">
            <div class="mb-3 flex items-center justify-between gap-2">
              <label
                for="converter-quality-range"
                class="font-code text-[0.72rem] uppercase tracking-[0.18em] text-muted"
              >
                2 · Qualité &amp; poids
              </label>
              <span class="font-code text-[0.82rem] font-semibold text-electric-bright">
                @if (outputFormat() === 'image/png') {
                  Sans perte
                } @else {
                  {{ qualityPercent() }} %
                }
              </span>
            </div>

            <input
              id="converter-quality-range"
              type="range"
              min="10"
              max="100"
              step="1"
              [value]="qualityPercent()"
              [disabled]="outputFormat() === 'image/png'"
              (input)="onQualityInput($event)"
              class="h-2 w-full cursor-pointer appearance-none rounded-lg bg-canvas accent-[#E50914] disabled:cursor-not-allowed disabled:opacity-40"
            />

            @if (outputFormat() === 'image/png') {
              <p class="mt-2.5 mb-0 text-[0.78rem] text-muted">
                Le PNG garde 100 % de la netteté. Choisissez WebP ou JPEG, ou réduisez la largeur
                pour alléger davantage.
              </p>
            } @else {
              <div class="mt-3 flex flex-wrap gap-2">
                @for (preset of qualityPresets; track preset.value) {
                  <button
                    type="button"
                    (click)="setQuality(preset.value)"
                    [attr.aria-pressed]="qualityPercent() === preset.value"
                    class="rounded border px-2.5 py-1 text-[0.74rem] font-medium transition-colors"
                    [class.border-electric]="qualityPercent() === preset.value"
                    [class.bg-electric/15]="qualityPercent() === preset.value"
                    [class.text-ink-strong]="qualityPercent() === preset.value"
                    [class.border-border]="qualityPercent() !== preset.value"
                    [class.bg-canvas]="qualityPercent() !== preset.value"
                    [class.text-muted]="qualityPercent() !== preset.value"
                    [class.hover:text-ink-strong]="qualityPercent() !== preset.value"
                  >
                    {{ preset.label }}
                  </button>
                }
              </div>
            }
          </div>

          <!-- Max Width Resize Selector -->
          <div class="lg:col-span-4">
            <p class="m-0 mb-3 font-code text-[0.72rem] uppercase tracking-[0.18em] text-muted">
              3 · Largeur maximale (optionnel)
            </p>
            <div role="group" aria-label="Largeur maximale" class="grid grid-cols-2 gap-2">
              @for (size of maxWidthOptions; track size.value) {
                <button
                  type="button"
                  (click)="setMaxWidth(size.value)"
                  [attr.aria-pressed]="maxWidth() === size.value"
                  class="rounded border px-3 py-2 text-[0.8rem] font-medium transition-all duration-200"
                  [class.border-electric]="maxWidth() === size.value"
                  [class.bg-electric/15]="maxWidth() === size.value"
                  [class.text-ink-strong]="maxWidth() === size.value"
                  [class.border-border]="maxWidth() !== size.value"
                  [class.bg-canvas]="maxWidth() !== size.value"
                  [class.text-ink]="maxWidth() !== size.value"
                  [class.hover:border-electric]="maxWidth() !== size.value"
                >
                  {{ size.label }}
                </button>
              }
            </div>
          </div>
        </section>

        <!-- Dropzone -->
        <section aria-label="Ajouter des images à convertir">
          <input
            #fileInput
            type="file"
            accept="image/*"
            multiple
            class="sr-only"
            aria-label="Choisir des images depuis votre appareil"
            (change)="onFilesSelected($event)"
          />

          <div
            role="button"
            tabindex="0"
            (click)="openFilePicker()"
            (keydown.enter)="openFilePicker()"
            (keydown.space)="$event.preventDefault(); openFilePicker()"
            (dragover)="onDragOver($event)"
            (dragleave)="onDragLeave($event)"
            (drop)="onDrop($event)"
            class="group flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-12 text-center transition-all duration-200 md:py-16"
            [class.border-electric]="isDragging()"
            [class.bg-electric/10]="isDragging()"
            [class.border-border]="!isDragging()"
            [class.bg-surface/75]="!isDragging()"
            [class.hover:border-electric/75]="!isDragging()"
          >
            <div
              class="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-electric/35 bg-canvas text-electric-bright transition-transform duration-300 group-hover:scale-105"
              aria-hidden="true"
            >
              <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 16V4" />
                <path d="m7 9 5-5 5 5" />
                <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
              </svg>
            </div>

            <p class="m-0 text-[1.12rem] font-bold text-ink-strong md:text-[1.24rem]">
              Glissez vos images ici ou cliquez pour choisir
            </p>
            <p class="mt-2 mb-0 text-[0.88rem] text-muted">
              Formats acceptés : PNG, JPG, WebP, GIF, AVIF · Plusieurs images à la fois (25 Mo max par image)
            </p>
            <span
              class="mt-5 inline-flex items-center gap-2 rounded-md bg-electric px-5 py-2.5 text-[0.82rem] font-bold uppercase tracking-[0.12em] text-ink-strong transition-colors group-hover:bg-electric-bright"
            >
              Choisir des images
            </span>
          </div>

          @if (noticeMessage()) {
            <p
              role="alert"
              aria-live="polite"
              class="mt-4 mb-0 rounded border border-electric/45 bg-surface px-4 py-3 text-[0.88rem] text-electric-bright"
            >
              {{ noticeMessage() }}
            </p>
          }
        </section>

        <!-- Results Section -->
        @if (items().length > 0) {
          <section aria-label="Images converties" class="mt-10" aria-live="polite">
            <!-- Summary & Batch Controls -->
            <div
              class="mb-6 flex flex-col justify-between gap-4 rounded-xl border border-border/75 bg-surface p-5 sm:flex-row sm:items-center"
            >
              <div class="flex flex-wrap items-center gap-x-6 gap-y-2">
                <div>
                  <span class="block font-code text-[0.68rem] uppercase tracking-[0.16em] text-muted">
                    Images prêtes
                  </span>
                  <span class="text-[1.08rem] font-bold text-ink-strong">
                    {{ completedCount() }} / {{ items().length }}
                  </span>
                </div>

                @if (completedCount() > 0) {
                  <div class="h-8 w-px bg-border/80" aria-hidden="true"></div>
                  <div>
                    <span class="block font-code text-[0.68rem] uppercase tracking-[0.16em] text-muted">
                      Poids total
                    </span>
                    <span class="text-[0.98rem] font-semibold text-ink-strong">
                      {{ formatBytes(totalOriginalSize()) }}
                      <span class="mx-1 text-muted">→</span>
                      <span class="text-electric-bright">{{ formatBytes(totalOutputSize()) }}</span>
                    </span>
                  </div>

                  @if (totalSavingsPercent() > 0) {
                    <span
                      class="rounded bg-electric/15 px-3 py-1 font-code text-[0.76rem] font-semibold text-electric-bright"
                    >
                      -{{ totalSavingsPercent() }} % ({{ formatBytes(totalOriginalSize() - totalOutputSize()) }} économisés)
                    </span>
                  }
                }
              </div>

              <div class="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  (click)="clearAll()"
                  class="rounded border border-border bg-canvas px-4 py-2.5 text-[0.82rem] font-medium text-ink transition-colors hover:border-electric hover:text-ink-strong"
                >
                  Tout effacer
                </button>

                @if (completedCount() > 0) {
                  <button
                    type="button"
                    (click)="downloadAll()"
                    class="inline-flex items-center gap-2 rounded bg-electric px-5 py-2.5 text-[0.82rem] font-bold uppercase tracking-[0.1em] text-ink-strong transition-all hover:bg-electric-bright"
                  >
                    <span>
                      {{ completedCount() > 1 ? 'Tout télécharger (' + completedCount() + ')' : 'Télécharger' }}
                    </span>
                  </button>
                }
              </div>
            </div>

            <!-- Converted Items List -->
            <ul class="space-y-3.5">
              @for (item of items(); track item.id) {
                <li
                  class="flex flex-col justify-between gap-4 rounded-xl border border-border/70 bg-surface p-4 sm:flex-row sm:items-center md:p-5"
                >
                  <div class="flex min-w-0 items-center gap-4">
                    <!-- Thumbnail -->
                    <button
                      type="button"
                      (click)="openPreview(item)"
                      [disabled]="item.status !== 'done'"
                      class="relative h-16 w-20 shrink-0 overflow-hidden rounded border border-border/80 bg-canvas disabled:cursor-default"
                      [attr.aria-label]="'Comparer avant et après pour ' + item.file.name"
                    >
                      <img
                        [src]="item.outputUrl || item.originalUrl"
                        [alt]="item.file.name"
                        class="h-full w-full object-cover"
                      />
                    </button>

                    <!-- File Info -->
                    <div class="min-w-0">
                      <p class="m-0 truncate text-[0.96rem] font-bold text-ink-strong">
                        {{ item.status === 'done' ? item.outputName : item.file.name }}
                      </p>

                      @if (item.status === 'processing') {
                        <p class="mt-1 mb-0 font-code text-[0.76rem] text-muted">
                          Conversion en cours…
                        </p>
                      } @else if (item.status === 'error') {
                        <p class="mt-1 mb-0 text-[0.82rem] text-electric-bright">
                          {{ item.error }}
                        </p>
                      } @else {
                        <div class="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-code text-[0.76rem] text-muted">
                          <span>
                            {{ formatBytes(item.originalSize) }} →
                            <strong class="text-ink-strong">{{ formatBytes(item.outputSize) }}</strong>
                          </span>
                          <span>
                            {{ item.outputWidth }} × {{ item.outputHeight }} px
                          </span>

                          @let saved = savingsPercent(item);
                          @if (saved > 0) {
                            <span class="rounded bg-electric/15 px-2 py-0.5 font-semibold text-electric-bright">
                              -{{ saved }} %
                            </span>
                          } @else if (saved < 0) {
                            <span class="rounded bg-canvas px-2 py-0.5 text-muted">
                              +{{ -saved }} %
                            </span>
                          } @else {
                            <span class="rounded bg-canvas px-2 py-0.5 text-muted">
                              Identique
                            </span>
                          }
                        </div>
                      }
                    </div>
                  </div>

                  <!-- Per-Item Actions -->
                  <div class="flex shrink-0 items-center gap-2.5 self-end sm:self-center">
                    @if (item.status === 'done') {
                      <button
                        type="button"
                        (click)="openPreview(item)"
                        class="rounded border border-border bg-canvas px-3 py-2 text-[0.78rem] font-medium text-ink transition-colors hover:border-electric hover:text-ink-strong"
                      >
                        Comparer
                      </button>
                      <button
                        type="button"
                        (click)="downloadItem(item)"
                        class="rounded bg-electric px-4 py-2 text-[0.78rem] font-bold text-ink-strong transition-colors hover:bg-electric-bright"
                      >
                        Télécharger
                      </button>
                    }
                    <button
                      type="button"
                      (click)="removeItem(item.id)"
                      [attr.aria-label]="'Retirer ' + item.file.name"
                      class="flex h-9 w-9 items-center justify-center rounded border border-border bg-canvas text-muted transition-colors hover:border-electric hover:text-electric-bright"
                    >
                      ×
                    </button>
                  </div>
                </li>
              }
            </ul>
          </section>
        }

        <!-- Simple 3-Point Reassurance Strip -->
        <section
          aria-label="Avantages d’Outil Converter"
          class="mt-12 grid grid-cols-1 gap-4 border-t border-border/60 pt-10 sm:grid-cols-3"
        >
          <div class="rounded-lg border border-border/60 bg-surface/65 p-5">
            <p class="m-0 font-code text-[0.72rem] uppercase tracking-[0.16em] text-electric">
              01 · Confidentialité
            </p>
            <p class="mt-2 mb-0 text-[0.9rem] leading-[1.55] text-ink">
              Tout se passe sur votre téléphone ou ordinateur : vos photos ne quittent jamais votre
              appareil.
            </p>
          </div>
          <div class="rounded-lg border border-border/60 bg-surface/65 p-5">
            <p class="m-0 font-code text-[0.72rem] uppercase tracking-[0.16em] text-electric">
              02 · Rapide &amp; par lot
            </p>
            <p class="mt-2 mb-0 text-[0.9rem] leading-[1.55] text-ink">
              Ajoutez plusieurs images d’un coup, ajustez la qualité et téléchargez le résultat en
              un clic.
            </p>
          </div>
          <div class="rounded-lg border border-border/60 bg-surface/65 p-5">
            <p class="m-0 font-code text-[0.72rem] uppercase tracking-[0.16em] text-electric">
              03 · Prêt pour le web
            </p>
            <p class="mt-2 mb-0 text-[0.9rem] leading-[1.55] text-ink">
              Passez facilement au format WebP ou JPEG pour des sites plus rapides et des envois
              WhatsApp plus légers.
            </p>
          </div>
        </section>
      </div>

      <!-- Before / After Comparison Modal -->
      @if (previewItem(); as current) {
        <div
          class="fixed inset-0 z-[1200] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="'Aperçu comparatif de ' + current.file.name"
          (click)="closePreview()"
        >
          <div
            class="w-full max-w-[920px] overflow-hidden rounded-xl border border-border bg-surface shadow-2xl"
            (click)="$event.stopPropagation()"
          >
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
              <div class="min-w-0">
                <p class="m-0 truncate text-[0.98rem] font-bold text-ink-strong">
                  {{ current.outputName }}
                </p>
                <p class="mt-0.5 mb-0 font-code text-[0.74rem] text-muted">
                  Original : {{ formatBytes(current.originalSize) }} ({{ current.originalWidth }} × {{ current.originalHeight }})
                  · Converti : {{ formatBytes(current.outputSize) }} ({{ current.outputWidth }} × {{ current.outputHeight }})
                </p>
              </div>

              <div class="flex items-center gap-2">
                <button
                  type="button"
                  (click)="previewMode.set('after')"
                  [attr.aria-pressed]="previewMode() === 'after'"
                  class="rounded border px-3 py-1.5 text-[0.78rem] font-semibold transition-colors"
                  [class.border-electric]="previewMode() === 'after'"
                  [class.bg-electric]="previewMode() === 'after'"
                  [class.text-ink-strong]="previewMode() === 'after'"
                  [class.border-border]="previewMode() !== 'after'"
                  [class.bg-canvas]="previewMode() !== 'after'"
                  [class.text-ink]="previewMode() !== 'after'"
                >
                  Après ({{ formatBytes(current.outputSize) }})
                </button>
                <button
                  type="button"
                  (click)="previewMode.set('before')"
                  [attr.aria-pressed]="previewMode() === 'before'"
                  class="rounded border px-3 py-1.5 text-[0.78rem] font-semibold transition-colors"
                  [class.border-electric]="previewMode() === 'before'"
                  [class.bg-electric]="previewMode() === 'before'"
                  [class.text-ink-strong]="previewMode() === 'before'"
                  [class.border-border]="previewMode() !== 'before'"
                  [class.bg-canvas]="previewMode() !== 'before'"
                  [class.text-ink]="previewMode() !== 'before'"
                >
                  Avant ({{ formatBytes(current.originalSize) }})
                </button>
                <button
                  type="button"
                  (click)="closePreview()"
                  aria-label="Fermer l’aperçu"
                  class="ml-1 flex h-8 w-8 items-center justify-center rounded border border-border bg-canvas text-ink hover:border-electric hover:text-electric-bright"
                >
                  ×
                </button>
              </div>
            </div>

            <div class="flex max-h-[70vh] items-center justify-center overflow-auto bg-canvas p-4">
              <img
                [src]="previewMode() === 'after' ? (current.outputUrl || current.originalUrl) : current.originalUrl"
                [alt]="current.file.name"
                class="max-h-[64vh] max-w-full rounded object-contain"
              />
            </div>

            <div class="flex items-center justify-end gap-3 border-t border-border px-5 py-3.5">
              <button
                type="button"
                (click)="closePreview()"
                class="rounded border border-border bg-canvas px-4 py-2 text-[0.8rem] font-medium text-ink hover:border-electric"
              >
                Fermer
              </button>
              <button
                type="button"
                (click)="downloadItem(current)"
                class="rounded bg-electric px-5 py-2 text-[0.8rem] font-bold text-ink-strong hover:bg-electric-bright"
              >
                Télécharger
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class ToolConverterPageComponent implements OnDestroy {
  private readonly converter = inject(ImageConverterService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly fileInput = viewChild<ElementRef<HTMLInputElement>>('fileInput');

  readonly formatOptions: FormatOption[] = [
    { value: 'image/webp', label: 'WebP', hint: 'Recommandé' },
    { value: 'image/jpeg', label: 'JPEG', hint: 'Universel' },
    { value: 'image/png', label: 'PNG', hint: 'Sans perte' },
  ];

  readonly qualityPresets: QualityPreset[] = [
    { label: 'Léger (65 %)', value: 65 },
    { label: 'Équilibré (82 %)', value: 82 },
    { label: 'Net (92 %)', value: 92 },
  ];

  readonly maxWidthOptions: MaxWidthOption[] = [
    { label: 'Taille d’origine', value: 0 },
    { label: '1920 px (HD)', value: 1920 },
    { label: '1280 px (Web)', value: 1280 },
    { label: '800 px (Mobile)', value: 800 },
  ];

  readonly outputFormat = signal<OutputImageFormat>('image/webp');
  readonly qualityPercent = signal<number>(82);
  readonly maxWidth = signal<number>(0);
  readonly isDragging = signal(false);
  readonly noticeMessage = signal('');
  readonly items = signal<ConverterItem[]>([]);
  readonly previewId = signal<string | null>(null);
  readonly previewMode = signal<'before' | 'after'>('after');

  private reconvertTimer: ReturnType<typeof setTimeout> | null = null;
  private itemCounter = 0;

  readonly completedItems = computed(() =>
    this.items().filter((item) => item.status === 'done' && !!item.outputUrl)
  );

  readonly completedCount = computed(() => this.completedItems().length);

  readonly totalOriginalSize = computed(() =>
    this.completedItems().reduce((sum, item) => sum + item.originalSize, 0)
  );

  readonly totalOutputSize = computed(() =>
    this.completedItems().reduce((sum, item) => sum + item.outputSize, 0)
  );

  readonly totalSavingsPercent = computed(() =>
    this.converter.computeSavingsPercent(this.totalOriginalSize(), this.totalOutputSize())
  );

  readonly previewItem = computed(() => {
    const id = this.previewId();
    if (!id) return null;
    return this.items().find((item) => item.id === id) ?? null;
  });

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.previewId()) {
      this.closePreview();
    }
  }

  openFilePicker(): void {
    this.fileInput()?.nativeElement.click();
  }

  onFilesSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.addFiles(Array.from(input.files));
      input.value = '';
    }
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragging.set(true);
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    this.isDragging.set(false);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragging.set(false);
    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.addFiles(Array.from(files));
    }
  }

  setFormat(format: OutputImageFormat): void {
    if (this.outputFormat() === format) return;
    this.outputFormat.set(format);
    this.scheduleReconvertAll();
  }

  setQuality(percent: number): void {
    const clamped = Math.min(100, Math.max(10, Math.round(percent)));
    if (this.qualityPercent() === clamped) return;
    this.qualityPercent.set(clamped);
    this.scheduleReconvertAll();
  }

  onQualityInput(event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);
    if (!Number.isNaN(value)) {
      this.setQuality(value);
    }
  }

  setMaxWidth(width: number): void {
    if (this.maxWidth() === width) return;
    this.maxWidth.set(width);
    this.scheduleReconvertAll();
  }

  openPreview(item: ConverterItem): void {
    if (item.status !== 'done') return;
    this.previewMode.set('after');
    this.previewId.set(item.id);
  }

  closePreview(): void {
    this.previewId.set(null);
  }

  downloadItem(item: ConverterItem): void {
    if (!isPlatformBrowser(this.platformId) || !item.outputUrl) return;
    const link = document.createElement('a');
    link.href = item.outputUrl;
    link.download = item.outputName;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  downloadAll(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const ready = this.completedItems();
    ready.forEach((item, index) => {
      setTimeout(() => this.downloadItem(item), index * 140);
    });
  }

  removeItem(id: string): void {
    const target = this.items().find((item) => item.id === id);
    if (target) {
      this.revokeItemUrls(target);
    }
    if (this.previewId() === id) {
      this.previewId.set(null);
    }
    this.items.update((list) => list.filter((item) => item.id !== id));
  }

  clearAll(): void {
    this.items().forEach((item) => this.revokeItemUrls(item));
    this.items.set([]);
    this.previewId.set(null);
    this.noticeMessage.set('');
  }

  formatBytes(bytes: number): string {
    return this.converter.formatBytes(bytes);
  }

  savingsPercent(item: ConverterItem): number {
    return this.converter.computeSavingsPercent(item.originalSize, item.outputSize);
  }

  ngOnDestroy(): void {
    if (this.reconvertTimer) {
      clearTimeout(this.reconvertTimer);
    }
    this.items().forEach((item) => this.revokeItemUrls(item));
  }

  private addFiles(files: File[]): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const errors: string[] = [];
    const newItems: ConverterItem[] = [];

    for (const file of files) {
      const validationError = this.converter.validateFile(file);
      if (validationError) {
        errors.push(validationError);
        continue;
      }

      this.itemCounter += 1;
      newItems.push({
        id: `img-${Date.now()}-${this.itemCounter}`,
        file,
        originalUrl: URL.createObjectURL(file),
        originalSize: file.size,
        originalWidth: 0,
        originalHeight: 0,
        outputUrl: null,
        outputName: this.converter.buildOutputName(file.name, this.outputFormat()),
        outputSize: 0,
        outputWidth: 0,
        outputHeight: 0,
        status: 'processing',
      });
    }

    this.noticeMessage.set(errors.join(' '));

    if (newItems.length > 0) {
      this.items.update((existing) => [...newItems, ...existing]);
      for (const item of newItems) {
        void this.processItem(item.id);
      }
    }
  }

  private scheduleReconvertAll(): void {
    if (this.items().length === 0) return;

    if (this.reconvertTimer) {
      clearTimeout(this.reconvertTimer);
    }

    this.reconvertTimer = setTimeout(() => {
      const ids = this.items().map((item) => item.id);
      for (const id of ids) {
        void this.processItem(id);
      }
    }, 180);
  }

  private async processItem(id: string): Promise<void> {
    const current = this.items().find((item) => item.id === id);
    if (!current) return;

    const format = this.outputFormat();
    const quality = this.qualityPercent() / 100;
    const maxWidth = this.maxWidth();

    this.items.update((list) =>
      list.map((item) =>
        item.id === id ? { ...item, status: 'processing', error: undefined } : item
      )
    );

    try {
      const result = await this.converter.convertImage(current.file, {
        format,
        quality,
        maxWidth,
      });

      // Vérifie que l’élément existe toujours avant d’appliquer le résultat
      const stillPresent = this.items().find((item) => item.id === id);
      if (!stillPresent) {
        URL.revokeObjectURL(result.outputUrl);
        return;
      }

      if (stillPresent.outputUrl) {
        URL.revokeObjectURL(stillPresent.outputUrl);
      }

      this.items.update((list) =>
        list.map((item) =>
          item.id === id
            ? {
                ...item,
                originalWidth: result.originalWidth,
                originalHeight: result.originalHeight,
                outputUrl: result.outputUrl,
                outputName: result.outputName,
                outputSize: result.outputSize,
                outputWidth: result.outputWidth,
                outputHeight: result.outputHeight,
                status: 'done',
                error: undefined,
              }
            : item
        )
      );
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Erreur lors de la conversion de cette image.';
      this.items.update((list) =>
        list.map((item) =>
          item.id === id ? { ...item, status: 'error', error: message } : item
        )
      );
    }
  }

  private revokeItemUrls(item: ConverterItem): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (item.originalUrl) {
      URL.revokeObjectURL(item.originalUrl);
    }
    if (item.outputUrl) {
      URL.revokeObjectURL(item.outputUrl);
    }
  }
}
