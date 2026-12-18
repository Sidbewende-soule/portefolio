import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { PortfolioStoreService } from './portfolio-store.service';

export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article' | 'profile';
  jsonLd?: Record<string, unknown>[];
}

export const SITE_URL = 'https://dominiquesoule.pages.dev';
const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-cover.jpg`;
const JSON_LD_SCRIPT_ID = 'portfolio-seo-jsonld';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);
  private readonly store = inject(PortfolioStoreService);

  updateForPath(rawUrl: string): void {
    const cleanPath = this.normalizePath(rawUrl);

    if (cleanPath.startsWith('/admin')) {
      this.title.setTitle('Administration · Dominique SOULE');
      this.meta.updateTag({ name: 'robots', content: 'noindex, nofollow' });
      this.meta.updateTag({
        name: 'description',
        content: 'Espace d’administration privé du portfolio de Dominique SOULE.',
      });
      return;
    }

    if (cleanPath.startsWith('/projets/')) {
      const slug = cleanPath.replace('/projets/', '');
      const project = this.store.projects().find((item) => item.id === slug);
      if (project) {
        const profile = this.store.profile();
        this.apply({
          title: `${project.title} — Étude de cas · ${profile.fullName}`,
          description: `${project.summary} Rôle : ${project.caseStudy.role}.`,
          path: `/projets/${project.id}`,
          image: this.toAbsoluteUrl(project.image),
          type: 'article',
          jsonLd: [
            this.personSchema(),
            {
              '@context': 'https://schema.org',
              '@type': 'CreativeWork',
              name: project.title,
              description: project.summary,
              url: `${SITE_URL}/projets/${project.id}/`,
              image: this.toAbsoluteUrl(project.image),
              datePublished: project.year,
              creator: {
                '@type': 'Person',
                name: profile.fullName,
                url: SITE_URL,
              },
            },
          ],
        });
        return;
      }
    }

    switch (cleanPath) {
      case '/projets':
        this.apply({
          title: 'Projets · Dominique SOULE — Ingénieur Logiciel',
          description:
            'Découvrez les sites, logiciels métier, plateformes de paiement et outils web réalisés par Dominique SOULE en équipe et en solo.',
          path: '/projets',
          type: 'website',
          jsonLd: [
            this.personSchema(),
            {
              '@context': 'https://schema.org',
              '@type': 'CollectionPage',
              name: 'Projets de Dominique SOULE',
              url: `${SITE_URL}/projets/`,
              description:
                'Sélection de projets web, mobile, fintech et outils numériques conçus par Dominique SOULE.',
            },
          ],
        });
        break;

      case '/a-propos':
        this.apply({
          title: 'À propos · Dominique SOULE — Ingénieur Logiciel & Architecte de solutions',
          description:
            'Dominique SOULE, ingénieur logiciel et architecte de solutions numériques à Ouagadougou. Angular, Laravel, PostgreSQL, Flutter et intégration IA.',
          path: '/a-propos',
          type: 'profile',
          jsonLd: [this.personSchema()],
        });
        break;

      case '/contact':
        this.apply({
          title: 'Contact · Dominique SOULE — Ingénieur Logiciel',
          description:
            'Contactez directement Dominique SOULE sur WhatsApp ou par email pour créer votre site web, application mobile ou logiciel métier. Réponse sous 24h.',
          path: '/contact',
          type: 'website',
          jsonLd: [
            this.personSchema(),
            {
              '@context': 'https://schema.org',
              '@type': 'ContactPage',
              name: 'Contacter Dominique SOULE',
              url: `${SITE_URL}/contact/`,
            },
          ],
        });
        break;

      case '/outil-converter':
        this.apply({
          title: 'Outil Converter gratuit (PNG, JPG, WebP) · Dominique SOULE',
          description:
            'Convertissez, compressez et redimensionnez vos images PNG, JPG et WebP gratuitement directement dans votre navigateur — 100 % privé, sans envoi sur serveur.',
          path: '/outil-converter',
          image: this.toAbsoluteUrl('/projects/outil-converter.jpg'),
          type: 'website',
          jsonLd: [
            {
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'Outil Converter',
              applicationCategory: 'MultimediaApplication',
              operatingSystem: 'Web',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'EUR',
              },
              url: `${SITE_URL}/outil-converter/`,
              author: {
                '@type': 'Person',
                name: this.store.profile().fullName,
                url: SITE_URL,
              },
            },
          ],
        });
        break;

      default:
        this.apply({
          title: 'Dominique SOULE — Ingénieur Logiciel & Architecte de solutions numériques',
          description:
            'Portfolio de Dominique SOULE, ingénieur logiciel et architecte de solutions numériques à Ouagadougou. Applications web & mobile, logiciels métier, paiements et automatisation IA.',
          path: '/',
          type: 'website',
          jsonLd: [this.personSchema(), this.websiteSchema()],
        });
        break;
    }
  }

  private apply(config: SeoConfig): void {
    const canonicalUrl =
      config.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${config.path}/`;
    const imageUrl = config.image || DEFAULT_OG_IMAGE;

    this.title.setTitle(config.title);
    this.meta.updateTag({ name: 'description', content: config.description });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });

    // Open Graph (WhatsApp, LinkedIn, Facebook)
    this.meta.updateTag({ property: 'og:type', content: config.type ?? 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: 'Dominique SOULE' });
    this.meta.updateTag({ property: 'og:locale', content: 'fr_FR' });
    this.meta.updateTag({ property: 'og:title', content: config.title });
    this.meta.updateTag({ property: 'og:description', content: config.description });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ property: 'og:image', content: imageUrl });
    this.meta.updateTag({ property: 'og:image:alt', content: config.title });

    // Twitter / X Card
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: config.title });
    this.meta.updateTag({ name: 'twitter:description', content: config.description });
    this.meta.updateTag({ name: 'twitter:image', content: imageUrl });

    this.setCanonical(canonicalUrl);
    if (config.jsonLd?.length) {
      this.setJsonLd(config.jsonLd);
    }
  }

  private setCanonical(url: string): void {
    const head = this.doc.head;
    if (!head) return;
    let link = head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private setJsonLd(schemas: Record<string, unknown>[]): void {
    const head = this.doc.head;
    if (!head) return;
    let script = head.querySelector<HTMLScriptElement>(`script#${JSON_LD_SCRIPT_ID}`);
    if (!script) {
      script = this.doc.createElement('script');
      script.id = JSON_LD_SCRIPT_ID;
      script.type = 'application/ld+json';
      head.appendChild(script);
    }
    const payload = schemas.length === 1 ? schemas[0] : { '@context': 'https://schema.org', '@graph': schemas };
    // Escape HTML-significant characters to prevent </script> breakout in SSR HTML
    script.textContent = JSON.stringify(payload)
      .replace(/</g, '\\u003c')
      .replace(/>/g, '\\u003e')
      .replace(/&/g, '\\u0026');
  }

  private personSchema(): Record<string, unknown> {
    const profile = this.store.profile();
    return {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.fullName,
      url: `${SITE_URL}/`,
      image: this.toAbsoluteUrl(profile.portraitImage || '/images/dominique-portrait.jpg'),
      jobTitle: 'Ingénieur Logiciel & Architecte de solutions numériques',
      description: profile.bio,
      email: `mailto:${profile.email}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Ouagadougou',
        addressCountry: 'BF',
      },
      knowsAbout: [
        'Architecture système',
        'Développement Web',
        'Développement Mobile',
        ...this.store.techStack(),
      ],
      sameAs: profile.socials.map((s) => s.href),
    };
  }

  private websiteSchema(): Record<string, unknown> {
    return {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Dominique SOULE — Ingénieur Logiciel',
      url: `${SITE_URL}/`,
      inLanguage: 'fr',
    };
  }

  private normalizePath(rawUrl: string): string {
    const clean = (rawUrl || '/').split('?')[0].split('#')[0];
    if (clean.length > 1 && clean.endsWith('/')) {
      return clean.slice(0, -1);
    }
    return clean || '/';
  }

  private toAbsoluteUrl(path: string): string {
    if (path.startsWith('http://') || path.startsWith('https://')) return path;
    return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
  }
}
