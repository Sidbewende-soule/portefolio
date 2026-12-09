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
      providers: [provideRouter(routes)],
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

    const ghLink = el.querySelector<HTMLAnchorElement>('footer a[href="https://github.com/Sidbewende-soule"]');
    expect(ghLink).toBeTruthy();
    expect(ghLink?.querySelector('svg')).toBeTruthy();
    expect(ghLink?.textContent?.trim()).toBe('');
  });

  it('should render the minimalist Home page with lead statement and featured projects', async () => {
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    const h1 = el.querySelector('h1');
    expect(h1?.textContent?.toUpperCase()).toContain('INGÉNIEUR LOGICIEL.');
    expect(h1?.textContent?.toUpperCase()).toContain('PROPULSÉ PAR L’IA.');
    expect(el.textContent).toContain('intelligence artificielle');
    expect(el.querySelectorAll('section ul li.ola-card').length).toBe(3);
  });

  it('should render all 8 projects including Outil Converter and Just Agro Group on /projets and filter by category', async () => {
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/projets');
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('/projets.');
    expect(el.textContent).toContain('Outil Converter');
    expect(el.textContent).toContain('Just Agro Group');
    expect(el.querySelectorAll('ul[aria-label="Liste des projets"] > li').length).toBe(
      DECK_PROJECTS.length
    );

    const filterButtons = Array.from(
      el.querySelectorAll<HTMLButtonElement>('[role="group"] button')
    );
    const fintechBtn = filterButtons.find((b) => b.textContent?.includes('Fintech'));
    expect(fintechBtn).toBeTruthy();

    fintechBtn?.click();
    fixture.detectChanges();

    const filteredCount = el.querySelectorAll('ul[aria-label="Liste des projets"] > li').length;
    expect(filteredCount).toBeLessThan(DECK_PROJECTS.length);
    expect(filteredCount).toBeGreaterThan(0);
  });

  it('should render the Case Study detail page on /projets/farakanlabs', async () => {
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/projets/farakanlabs');
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Farakan Labs');
    expect(el.querySelector('img[src="/projects/farakanlabs.jpg"]')).toBeTruthy();
    expect(el.textContent).toContain('Le besoin au départ');
    expect(el.textContent).not.toContain('Résultats mesurés');
  });

  it('should render /a-propos with stack logos and process steps without testimonials', async () => {
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/a-propos');
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('/à-propos.');
    expect(el.querySelectorAll('app-tech-icon').length).toBeGreaterThanOrEqual(16);
    for (const expectedTech of ['Java', 'Claude', 'Gemini', 'Codex']) {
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

  it('should render direct WhatsApp and Email contact channels on /contact without a form', async () => {
    const fixture = TestBed.createComponent(App);
    await router.navigateByUrl('/contact');
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Parlons de votre projet');
    expect(el.querySelector('form')).toBeNull();

    const waLink = el.querySelector<HTMLAnchorElement>('main a[href^="https://wa.me/"]');
    expect(waLink?.getAttribute('href')).toBe('https://wa.me/22664548355?s=p');

    const mailLink = el.querySelector<HTMLAnchorElement>('main a[href^="mailto:"]');
    expect(mailLink?.getAttribute('href')).toBe('mailto:souledominique257@gmail.com');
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
  });
});
