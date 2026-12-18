import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { DECK_PROJECTS, PROCESS_STEPS } from './data/portfolio.data';
import { ImageConverterService } from './services/image-converter.service';

describe('App — Portfolio Multi-Pages Dominique SOULE', () => {
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    router = TestBed.inject(Router);
  });

  it('should render the persistent shell with skip link, corner menu header, and obsidian footer', async () => {
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('a.skip-link[href="#main"]')).toBeTruthy();
    expect(el.querySelector('header')).toBeTruthy();
    expect(el.querySelector('footer')).toBeTruthy();

    const toggle = el.querySelector<HTMLButtonElement>('button[aria-controls="site-corner-menu"]');
    expect(toggle).toBeTruthy();
    expect(toggle?.getAttribute('aria-expanded')).toBe('false');

    toggle?.click();
    fixture.detectChanges();
    expect(toggle?.getAttribute('aria-expanded')).toBe('true');

    const mobileMenuBg = el.querySelector<HTMLImageElement>(
      '#site-corner-menu img[src="/images/tenue-menu-bg.jpg"]'
    );
    expect(mobileMenuBg).toBeTruthy();

    const ghLink = el.querySelector<HTMLAnchorElement>('footer a[href="https://github.com/Sidbewende-soule"]');
    expect(ghLink).toBeTruthy();
    expect(ghLink?.querySelector('svg')).toBeTruthy();
    expect(ghLink?.textContent?.trim()).toBe('');

    const footerRow = el.querySelector<HTMLElement>('footer > div.relative');
    expect(footerRow?.className).toContain('flex-row');
    expect(footerRow?.className).toContain('items-center');
    expect(footerRow?.className).toContain('justify-between');
  });

  it('should render the minimalist Home page with lead statement and featured projects', async () => {
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    const h1 = el.querySelector('h1');
    expect(h1?.textContent?.toUpperCase()).toContain('INGÉNIEUR LOGICIEL.');
    expect(h1?.textContent?.toUpperCase()).toContain('ARCHITECTE');
    expect(h1?.textContent?.toUpperCase()).toContain('SOLUTIONS.');
    expect(el.textContent).toContain('systèmes');
    expect(el.querySelector('img[src="/images/hero-geometric-orange-nobg.webp"]')).toBeTruthy();
    expect(el.querySelectorAll('section ul li.ola-card').length).toBe(3);
  });

  it('should render all 8 projects including Outil Converter and Just Agro Group on /projets and filter by category', async () => {
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/projets');
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('/projets.');
    expect(el.textContent).toContain('Études de cas approfondies');
    expect(el.textContent).toContain('Autres réalisations');
    expect(el.textContent).toContain('Outil Converter');
    expect(el.textContent).toContain('Just Agro Group');

    const featuredCount = el.querySelectorAll('ul[aria-label="Études de cas approfondies"] > li').length;
    const secondaryCount = el.querySelectorAll('ul[aria-label="Autres réalisations et outils"] > li').length;
    expect(featuredCount).toBe(4);
    expect(secondaryCount).toBe(DECK_PROJECTS.length - 4);

    const filterButtons = Array.from(
      el.querySelectorAll<HTMLButtonElement>('[role="group"] button')
    );
    const fintechBtn = filterButtons.find((b) => b.textContent?.includes('Fintech'));
    expect(fintechBtn).toBeTruthy();

    fintechBtn?.click();
    fixture.detectChanges();

    const filteredTotal =
      el.querySelectorAll('ul[aria-label="Études de cas approfondies"] > li').length +
      el.querySelectorAll('ul[aria-label="Autres réalisations et outils"] > li').length;
    expect(filteredTotal).toBeLessThan(DECK_PROJECTS.length);
    expect(filteredTotal).toBeGreaterThan(0);
  });

  it('should render the 5-section Case Study detail page without exposing sensitive technical stack details on /projets/erp-factures', async () => {
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/projets/erp-factures');
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Système de Gestion de Factures');
    expect(el.querySelector('img[src="/projects/erp-factures.jpg"]')).toBeTruthy();
    expect(el.textContent).toContain('01 — Le contexte');
    expect(el.textContent).toContain('02 — Le problème');
    expect(el.textContent).toContain('03 — Mon intervention');
    expect(el.textContent).toContain('04 — La réalisation');
    expect(el.textContent).toContain('05 — Résultats & enseignements');
    expect(el.textContent).toContain('données de démonstration');

    // Security: no per-project technical stack or infrastructure disclosure
    for (const forbidden of [
      'PostgreSQL',
      'Laravel',
      'Angular',
      'TypeScript',
      'API REST',
      'Technologies utilisées',
    ]) {
      expect(el.textContent).not.toContain(forbidden);
    }
  });

  it('should not expose technical stack or infrastructure details in any project definition', () => {
    const forbiddenPattern =
      /\b(Angular|Laravel|PostgreSQL|MySQL|Node\.js|NestJS|TypeScript|Tailwind|Cloudflare|API REST|Canvas|Blob|MIME|SVG)\b/i;

    for (const project of DECK_PROJECTS) {
      expect(project.stack).toEqual([]);
      const combinedText = [
        project.summary,
        project.caseStudy.role,
        project.caseStudy.context,
        project.caseStudy.problem ?? '',
        project.caseStudy.architecture,
        ...(project.caseStudy.features ?? []),
        ...(project.caseStudy.outcomes ?? []),
      ].join(' ');
      expect(combinedText).not.toMatch(forbiddenPattern);
    }
  });

  it('should render /a-propos with 3-tier tech mastery, decorative marquee without sr-only duplicate, and realistic SEO copy', async () => {
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/a-propos');
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('/à-propos.');
    expect(el.textContent).toContain('Maîtrise principale');
    expect(el.textContent).toContain('Technologies complémentaires');
    expect(el.textContent).toContain('Outils & accélérateurs IA');
    expect(el.textContent).not.toContain('Bonne visibilité sur Google dès la mise en ligne');
    expect(el.querySelector('app-tech-marquee p.sr-only')).toBeNull();
    expect(el.querySelectorAll('app-tech-icon').length).toBeGreaterThanOrEqual(16);
    for (const expectedTech of ['Java', 'MySQL', 'Claude', 'Gemini', 'Codex']) {
      expect(el.textContent).toContain(expectedTech);
    }
    for (const removed of ['Python', 'Docker', 'Redis', 'React', 'Next.js']) {
      expect(el.textContent).not.toContain(removed);
    }
    expect(el.querySelectorAll('section[aria-labelledby="process-title"] ol > li').length).toBe(
      PROCESS_STEPS.length
    );
    expect(el.querySelector('section[aria-labelledby="testimonials-title"]')).toBeNull();
  });

  it('should render direct WhatsApp (prefilled) and Email contact channels on /contact without a form', async () => {
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/contact');
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Parlons de votre projet');
    expect(el.querySelector('form')).toBeNull();

    const waLink = el.querySelector<HTMLAnchorElement>('main a[href^="https://wa.me/22664548355?text="]');
    expect(waLink).toBeTruthy();

    const scopeBtn = Array.from(el.querySelectorAll<HTMLButtonElement>('[role="group"] button')).find(
      (b) => b.textContent?.includes('Logiciel métier')
    );
    expect(scopeBtn).toBeTruthy();
    scopeBtn?.click();
    fixture.detectChanges();
    expect(waLink?.getAttribute('href')).toContain('logiciel%20m%C3%A9tier');

    const mailLink = el.querySelector<HTMLAnchorElement>('main a[href^="mailto:sidbewendesoule@gmail.com"]');
    expect(mailLink).toBeTruthy();
    expect(mailLink?.getAttribute('href')).toContain('subject=');
  });

  it('should render /outil-converter with format, compression and resize controls', async () => {
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/outil-converter');
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('/outil converter.');

    const pngBtn = Array.from(el.querySelectorAll<HTMLButtonElement>('button')).find((b) =>
      b.textContent?.includes('PNG')
    );
    expect(pngBtn).toBeTruthy();
    pngBtn?.click();
    fixture.detectChanges();

    expect(el.textContent).toContain('Sans perte');

    const service = TestBed.inject(ImageConverterService);
    expect(service.buildOutputName('ma photo.png', 'image/webp')).toBe('ma-photo.webp');
    expect(service.computeTargetDimensions(2400, 1200, 1200)).toEqual({ width: 1200, height: 600 });
    expect(service.computeTargetDimensions(800, 600, 1920)).toEqual({ width: 800, height: 600 });
    expect(service.computeSavingsPercent(1000, 250)).toBe(75);
    expect(service.formatBytes(1536)).toBe('1,5 Ko');

    // SVG files must be rejected by ImageConverterService
    const svgFile = new File(['<svg></svg>'], 'vector.svg', { type: 'image/svg+xml' });
    expect(service.validateFile(svgFile)).toContain('SVG');
  });

  it('should update canonical URL, Open Graph tags, and JSON-LD structured data per route', async () => {
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/projets/just-agro-group');
    fixture.detectChanges();
    await fixture.whenStable();

    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    expect(canonical?.getAttribute('href')).toBe(
      'https://dominiquesoule.pages.dev/projets/just-agro-group/'
    );

    const ogTitle = document.head.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    expect(ogTitle?.getAttribute('content')).toContain('Just Agro Group');

    const jsonLd = document.head.querySelector<HTMLScriptElement>('script#portfolio-seo-jsonld');
    expect(jsonLd?.textContent).toContain('CreativeWork');
    expect(jsonLd?.textContent).toContain('Dominique SOULE');
    expect(jsonLd?.textContent).not.toContain('</script>');
  });

  it('should render the private /admin login screen without public header/footer and with noindex', async () => {
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/admin');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Connexion Admin');
    expect(el.querySelector('app-site-header')).toBeNull();
    expect(el.querySelector('app-site-footer')).toBeNull();

    // Admin email must NOT be pre-filled in public bundle, and honeypot field must be present
    const emailInput = el.querySelector<HTMLInputElement>('input#admin-email');
    expect(emailInput?.value ?? '').toBe('');
    const honeypot = el.querySelector<HTMLInputElement>('input#admin-website[name="website"]');
    expect(honeypot).toBeTruthy();
    expect(honeypot?.getAttribute('tabindex')).toBe('-1');

    const robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    expect(robots?.getAttribute('content')).toBe('noindex, nofollow');
    expect(el.querySelector('[data-entry-loader]')).toBeNull();
  });

  it('should display the entry loader once per browser tab/window and skip it on reload', async () => {
    const originalMatchMedia = window.matchMedia;
    window.sessionStorage.removeItem('portfolio_entry_loader_seen');
    vi.useFakeTimers();
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: () => ({
        matches: false,
        media: '',
        addEventListener: () => {},
        removeEventListener: () => {},
      }),
    });

    try {
      // 1) First arrival in this tab: loader plays with Dominique SOULE
      const fixture = TestBed.createComponent(App);
      await router.navigateByUrl('/');
      fixture.detectChanges();
      fixture.detectChanges();

      const el = fixture.nativeElement as HTMLElement;
      const loader = el.querySelector('[data-entry-loader]');
      expect(loader).toBeTruthy();
      expect(loader?.textContent).toContain('Dominique SOULE');
      expect(window.sessionStorage.getItem('portfolio_entry_loader_seen')).toBe('1');

      vi.advanceTimersByTime(1400);
      fixture.detectChanges();
      expect(el.querySelector('[data-entry-loader]')).toBeNull();

      // 2) Simulated page reload in the same tab (sessionStorage kept): loader must NOT replay
      fixture.destroy();
      const reloadedFixture = TestBed.createComponent(App);
      await router.navigateByUrl('/');
      reloadedFixture.detectChanges();
      reloadedFixture.detectChanges();
      expect(
        (reloadedFixture.nativeElement as HTMLElement).querySelector('[data-entry-loader]')
      ).toBeNull();
    } finally {
      window.sessionStorage.removeItem('portfolio_entry_loader_seen');
      Object.defineProperty(window, 'matchMedia', {
        configurable: true,
        value: originalMatchMedia,
      });
      vi.useRealTimers();
    }
  });
});
