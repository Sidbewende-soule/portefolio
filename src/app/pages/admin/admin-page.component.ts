import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, ElementRef, inject, OnDestroy, OnInit, PLATFORM_ID, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TechIconComponent } from '../../components/shared/tech-icon.component';
import {
  getApiBaseUrlOverride,
  LOCAL_LERD_API_URL,
  resolveApiBaseUrl,
  setApiBaseUrlOverride,
} from '../../config/api.config';
import {
  DeckProject,
  ExpertisePillar,
  PortfolioPayload,
  PortfolioProfile,
  ProcessStep,
  ProjectFilterGroup,
  SiteCopy,
  SocialLinkItem,
  TechStackCategory,
} from '../../models/portfolio.models';
import { AdminAuthService } from '../../services/admin-auth.service';
import { PortfolioStoreService } from '../../services/portfolio-store.service';

type AdminTab = 'profile' | 'pages' | 'projects' | 'services' | 'tech' | 'account';

interface ProjectFormModel {
  dbId?: number;
  slug: string;
  title: string;
  domain: string;
  category: string;
  filterGroup: Exclude<ProjectFilterGroup, 'Tous'>;
  year: string;
  summary: string;
  image: string;
  stackText: string;
  glowColor: string;
  url: string;
  isFeatured: boolean;
  isPublished: boolean;
  role: string;
  duration: string;
  context: string;
  architecture: string;
}

interface PillarFormModel {
  dbId?: number;
  index: string;
  title: string;
  tagline: string;
  description: string;
  deliverablesText: string;
  stackText: string;
}

interface ProcessFormModel {
  dbId?: number;
  number: string;
  title: string;
  duration: string;
  summary: string;
  deliverable: string;
  highlightsText: string;
}

interface TurnstileGlobal {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action?: string;
      theme?: 'dark' | 'light' | 'auto';
      callback?: (token: string) => void;
      'expired-callback'?: () => void;
      'error-callback'?: () => void;
    }
  ) => string;
  reset: (widgetId?: string) => void;
  remove?: (widgetId?: string) => void;
}

@Component({
  selector: 'app-admin-page',
  standalone: true,
  imports: [FormsModule, RouterLink, TechIconComponent],
  templateUrl: './admin-page.component.html',
})
export class AdminPageComponent implements OnInit, OnDestroy {
  private readonly auth = inject(AdminAuthService);
  private readonly store = inject(PortfolioStoreService);
  private readonly doc = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly turnstileHost = viewChild<ElementRef<HTMLElement>>('turnstileHost');

  readonly isAuthenticated = this.auth.isAuthenticated;
  readonly user = this.auth.user;
  readonly checkingSession = this.auth.checking;

  readonly activeTab = signal<AdminTab>('profile');
  readonly loadingData = signal(false);
  readonly saving = signal(false);
  readonly uploadingImage = signal(false);
  readonly showApiConfig = signal(false);

  readonly toast = signal<{ kind: 'success' | 'error'; text: string } | null>(null);
  readonly loginError = signal<string | null>(null);

  // Anti-bot state (honeypot + optional Cloudflare Turnstile)
  honeypotWebsite = '';
  readonly turnstileEnabled = signal(false);
  readonly turnstileSiteKey = signal('');
  readonly turnstileAction = signal('admin-login');
  readonly turnstileToken = signal('');
  private turnstileWidgetId: string | null = null;

  // Login form state (never pre-fill real admin email in public JS bundle)
  loginEmail = '';
  loginPassword = '';
  apiUrlInput = '';
  readonly activeApiUrl = signal('');

  // Editable portfolio state
  profileForm: PortfolioProfile = this.clone(this.store.profile());
  siteCopyForm: SiteCopy = this.clone(this.store.siteCopy());
  badgesText = '';
  techCategoriesForm: TechStackCategory[] = [];
  newTechInputs: Record<string, string> = {};
  newCategoryLabel = '';

  readonly projects = signal<DeckProject[]>([]);
  readonly pillars = signal<ExpertisePillar[]>([]);
  readonly processSteps = signal<ProcessStep[]>([]);

  // Modal / inline editor state
  editingProject = signal<ProjectFormModel | null>(null);
  editingPillar = signal<PillarFormModel | null>(null);
  editingProcess = signal<ProcessFormModel | null>(null);

  // Password form state
  currentPassword = '';
  newPassword = '';
  newPasswordConfirm = '';

  readonly filterGroupOptions: Exclude<ProjectFilterGroup, 'Tous'>[] = [
    'Sites & IA',
    'Paiement & Fintech',
    'Logiciels & Apps',
  ];

  readonly socialIcons: SocialLinkItem['icon'][] = ['github', 'linkedin', 'x', 'youtube'];

  readonly tabs: { id: AdminTab; label: string }[] = [
    { id: 'profile', label: 'Profil & Contact' },
    { id: 'pages', label: 'Textes & Pages' },
    { id: 'projects', label: 'Projets' },
    { id: 'services', label: 'Services & Méthode' },
    { id: 'tech', label: 'Technologies' },
    { id: 'account', label: 'Compte & API' },
  ];

  async ngOnInit(): Promise<void> {
    this.apiUrlInput = getApiBaseUrlOverride() || resolveApiBaseUrl() || LOCAL_LERD_API_URL;
    this.activeApiUrl.set(resolveApiBaseUrl());

    const ok = await this.auth.checkSession();
    if (ok) {
      await this.loadAdminData();
    } else {
      await this.initAntiBotConfig();
    }
  }

  ngOnDestroy(): void {
    this.teardownTurnstile();
  }

  private async initAntiBotConfig(): Promise<void> {
    const cfg = await this.auth.fetchAuthConfig();
    const enabled = Boolean(cfg.turnstile?.enabled && cfg.turnstile?.siteKey);
    this.turnstileEnabled.set(enabled);
    this.turnstileSiteKey.set(cfg.turnstile?.siteKey ?? '');
    this.turnstileAction.set(cfg.turnstile?.action || 'admin-login');
    this.turnstileToken.set('');

    if (enabled && isPlatformBrowser(this.platformId)) {
      setTimeout(() => void this.mountTurnstileWidget(), 0);
    }
  }

  private async mountTurnstileWidget(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    const host = this.turnstileHost()?.nativeElement;
    const siteKey = this.turnstileSiteKey();
    if (!host || !siteKey) return;

    await this.loadTurnstileScript();
    const ts = (window as unknown as { turnstile?: TurnstileGlobal }).turnstile;
    if (!ts) return;

    this.teardownTurnstile();
    this.turnstileWidgetId = ts.render(host, {
      sitekey: siteKey,
      action: this.turnstileAction(),
      theme: 'dark',
      callback: (token: string) => this.turnstileToken.set(token),
      'expired-callback': () => this.turnstileToken.set(''),
      'error-callback': () => this.turnstileToken.set(''),
    });
  }

  private loadTurnstileScript(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return Promise.resolve();
    const existing = this.doc.getElementById('cf-turnstile-script');
    if ((window as unknown as { turnstile?: TurnstileGlobal }).turnstile) {
      return Promise.resolve();
    }
    if (existing) {
      return new Promise((resolve) => existing.addEventListener('load', () => resolve(), { once: true }));
    }
    return new Promise((resolve, reject) => {
      const script = this.doc.createElement('script');
      script.id = 'cf-turnstile-script';
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Impossible de charger Cloudflare Turnstile.'));
      this.doc.head.appendChild(script);
    });
  }

  private resetTurnstileWidget(): void {
    this.turnstileToken.set('');
    if (!isPlatformBrowser(this.platformId) || !this.turnstileWidgetId) return;
    const ts = (window as unknown as { turnstile?: TurnstileGlobal }).turnstile;
    ts?.reset(this.turnstileWidgetId);
  }

  private teardownTurnstile(): void {
    if (!isPlatformBrowser(this.platformId) || !this.turnstileWidgetId) return;
    const ts = (window as unknown as { turnstile?: TurnstileGlobal }).turnstile;
    ts?.remove?.(this.turnstileWidgetId);
    this.turnstileWidgetId = null;
  }

  applyApiUrl(): void {
    const ok = setApiBaseUrlOverride(this.apiUrlInput);
    if (!ok) {
      this.showToast('error', 'URL invalide : utilise strictement https:// en production.');
      return;
    }
    this.activeApiUrl.set(resolveApiBaseUrl());
    this.showToast('success', `URL API enregistrée : ${this.activeApiUrl() || '(désactivée)'}`);
    if (!this.isAuthenticated()) {
      void this.initAntiBotConfig();
    }
  }

  resetApiUrl(): void {
    setApiBaseUrlOverride('');
    this.apiUrlInput = resolveApiBaseUrl() || LOCAL_LERD_API_URL;
    this.activeApiUrl.set(resolveApiBaseUrl());
    this.showToast('success', 'URL API réinitialisée par défaut.');
  }

  async onLogin(): Promise<void> {
    this.loginError.set(null);
    if (!this.loginEmail.trim() || !this.loginPassword) {
      this.loginError.set('Renseigne ton email et ton mot de passe.');
      return;
    }

    if (this.turnstileEnabled() && !this.turnstileToken()) {
      this.loginError.set('Valide la vérification anti-bot Cloudflare avant de te connecter.');
      return;
    }

    if (!resolveApiBaseUrl() && this.apiUrlInput.trim()) {
      setApiBaseUrlOverride(this.apiUrlInput);
      this.activeApiUrl.set(resolveApiBaseUrl());
    }

    this.saving.set(true);
    try {
      await this.auth.login(this.loginEmail.trim(), this.loginPassword, {
        website: this.honeypotWebsite,
        turnstileToken: this.turnstileToken(),
      });
      this.loginPassword = '';
      this.honeypotWebsite = '';
      this.teardownTurnstile();
      await this.loadAdminData();
      this.showToast('success', 'Connexion réussie. Bienvenue dans ton back-office.');
    } catch (err) {
      this.resetTurnstileWidget();
      this.loginError.set(this.extractErrorMessage(err, 'Connexion impossible. Vérifie que le serveur Laravel tourne.'));
    } finally {
      this.saving.set(false);
    }
  }

  async onLogout(): Promise<void> {
    await this.auth.logout();
    this.editingProject.set(null);
    this.editingPillar.set(null);
    this.editingProcess.set(null);
    await this.initAntiBotConfig();
    this.showToast('success', 'Déconnecté.');
  }

  async loadAdminData(): Promise<void> {
    this.loadingData.set(true);
    try {
      const payload = await this.auth.fetchAdminPortfolio();
      this.hydrateForms(payload);
      this.store.applyPayload(payload);
    } catch (err) {
      this.showToast('error', this.extractErrorMessage(err, 'Impossible de charger les données.'));
    } finally {
      this.loadingData.set(false);
    }
  }

  private hydrateForms(payload: PortfolioPayload): void {
    this.profileForm = this.clone(payload.profile);
    this.profileForm.socials = this.clone(payload.profile.socials ?? []);
    this.siteCopyForm = this.clone(payload.siteCopy);
    this.badgesText = (payload.siteCopy.aboutBadges ?? []).join('\n');
    this.techCategoriesForm = this.clone(payload.techStackCategories ?? []);
    this.projects.set(payload.projects ?? []);
    this.pillars.set(payload.expertisePillars ?? []);
    this.processSteps.set(payload.processSteps ?? []);
  }

  // ---- Profile & Pages & Tech Stack Save ----

  addSocial(): void {
    this.profileForm.socials = [
      ...this.profileForm.socials,
      { key: `social-${Date.now()}`, label: 'Nouveau lien', href: 'https://', icon: 'github' },
    ];
  }

  removeSocial(index: number): void {
    this.profileForm.socials = this.profileForm.socials.filter((_, i) => i !== index);
  }

  async saveProfileAndContact(): Promise<void> {
    this.saving.set(true);
    try {
      const updated = await this.auth.saveSettings({
        profile: {
          ...this.profileForm,
          socials: this.profileForm.socials.map((s) => ({
            key: s.icon,
            label: s.label.trim() || s.icon,
            href: s.href.trim(),
            icon: s.icon,
          })),
        },
      });
      this.hydrateForms(updated);
      this.store.applyPayload(updated);
      this.showToast('success', 'Profil et coordonnées enregistrés.');
    } catch (err) {
      this.showToast('error', this.extractErrorMessage(err, 'Erreur lors de la sauvegarde du profil.'));
    } finally {
      this.saving.set(false);
    }
  }

  async saveSiteCopy(): Promise<void> {
    this.saving.set(true);
    try {
      const aboutBadges = this.badgesText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);

      const updated = await this.auth.saveSettings({
        siteCopy: {
          ...this.siteCopyForm,
          aboutBadges,
        },
      });
      this.hydrateForms(updated);
      this.store.applyPayload(updated);
      this.showToast('success', 'Textes des pages enregistrés.');
    } catch (err) {
      this.showToast('error', this.extractErrorMessage(err, 'Erreur lors de la sauvegarde des textes.'));
    } finally {
      this.saving.set(false);
    }
  }

  addTechToCategory(catId: string): void {
    const raw = (this.newTechInputs[catId] ?? '').trim();
    if (!raw) return;
    const cat = this.techCategoriesForm.find((c) => c.id === catId);
    if (!cat) return;
    if (!cat.items.includes(raw)) {
      cat.items = [...cat.items, raw];
    }
    this.newTechInputs[catId] = '';
  }

  removeTechFromCategory(catId: string, tech: string): void {
    const cat = this.techCategoriesForm.find((c) => c.id === catId);
    if (!cat) return;
    cat.items = cat.items.filter((item) => item !== tech);
  }

  addTechCategory(): void {
    const label = this.newCategoryLabel.trim();
    if (!label) return;
    const id = label
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || `cat-${Date.now()}`;
    this.techCategoriesForm = [...this.techCategoriesForm, { id, label, items: [] }];
    this.newCategoryLabel = '';
  }

  removeTechCategory(catId: string): void {
    this.techCategoriesForm = this.techCategoriesForm.filter((c) => c.id !== catId);
  }

  async saveTechStack(): Promise<void> {
    this.saving.set(true);
    try {
      const updated = await this.auth.saveSettings({
        techStackCategories: this.techCategoriesForm,
      });
      this.hydrateForms(updated);
      this.store.applyPayload(updated);
      this.showToast('success', 'Technologies mises à jour.');
    } catch (err) {
      this.showToast('error', this.extractErrorMessage(err, 'Erreur lors de la sauvegarde des technologies.'));
    } finally {
      this.saving.set(false);
    }
  }

  // ---- Media Uploads ----

  async onUploadPortrait(event: Event): Promise<void> {
    const file = this.extractFile(event);
    if (!file) return;
    this.uploadingImage.set(true);
    try {
      const url = await this.auth.uploadImage(file, 'profile');
      this.profileForm.portraitImage = url;
      this.showToast('success', 'Portrait téléversé. Clique sur « Enregistrer » pour valider.');
    } catch (err) {
      this.showToast('error', this.extractErrorMessage(err, 'Échec du téléversement du portrait.'));
    } finally {
      this.uploadingImage.set(false);
    }
  }

  async onUploadProjectImage(event: Event): Promise<void> {
    const file = this.extractFile(event);
    const current = this.editingProject();
    if (!file || !current) return;
    this.uploadingImage.set(true);
    try {
      const url = await this.auth.uploadImage(file, 'projects');
      this.editingProject.set({ ...current, image: url });
      this.showToast('success', 'Aperçu téléversé.');
    } catch (err) {
      this.showToast('error', this.extractErrorMessage(err, 'Échec du téléversement de l’image.'));
    } finally {
      this.uploadingImage.set(false);
    }
  }

  // ---- Projects CRUD ----

  startNewProject(): void {
    this.editingProject.set({
      slug: '',
      title: '',
      domain: '',
      category: 'Site web & Application',
      filterGroup: 'Sites & IA',
      year: String(new Date().getFullYear()),
      summary: '',
      image: '/projects/farakanlabs.jpg',
      stackText: 'Angular, Laravel',
      glowColor: 'rgba(234, 88, 12, 0.36)',
      url: 'https://',
      isFeatured: false,
      isPublished: true,
      role: 'Conception & développement',
      duration: '4 semaines',
      context: '',
      architecture: '',
    });
  }

  editProject(project: DeckProject): void {
    this.editingProject.set({
      dbId: project.dbId,
      slug: project.id,
      title: project.title,
      domain: project.domain,
      category: project.category,
      filterGroup: project.filterGroup,
      year: project.year,
      summary: project.summary,
      image: project.image,
      stackText: (project.stack ?? []).join(', '),
      glowColor: project.glowColor || 'rgba(234, 88, 12, 0.36)',
      url: project.url,
      isFeatured: Boolean(project.isFeatured),
      isPublished: project.isPublished !== false,
      role: project.caseStudy.role,
      duration: project.caseStudy.duration,
      context: project.caseStudy.context,
      architecture: project.caseStudy.architecture,
    });
  }

  async saveProject(): Promise<void> {
    const form = this.editingProject();
    if (!form) return;

    const payload = {
      id: form.slug.trim(),
      slug: form.slug.trim() || undefined,
      title: form.title.trim(),
      domain: form.domain.trim(),
      category: form.category.trim(),
      filterGroup: form.filterGroup,
      year: form.year.trim(),
      summary: form.summary.trim(),
      image: form.image.trim(),
      stack: form.stackText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      glowColor: form.glowColor.trim() || 'rgba(234, 88, 12, 0.36)',
      url: form.url.trim(),
      isFeatured: form.isFeatured,
      isPublished: form.isPublished,
      caseStudy: {
        role: form.role.trim(),
        duration: form.duration.trim(),
        context: form.context.trim(),
        architecture: form.architecture.trim(),
      },
    };

    this.saving.set(true);
    try {
      if (form.dbId) {
        await this.auth.updateProject(form.dbId, payload);
        this.showToast('success', 'Projet mis à jour.');
      } else {
        await this.auth.createProject(payload);
        this.showToast('success', 'Nouveau projet créé.');
      }
      this.editingProject.set(null);
      await this.loadAdminData();
    } catch (err) {
      this.showToast('error', this.extractErrorMessage(err, 'Erreur lors de la sauvegarde du projet.'));
    } finally {
      this.saving.set(false);
    }
  }

  async deleteProject(project: DeckProject): Promise<void> {
    if (!project.dbId) return;
    if (typeof window !== 'undefined' && !window.confirm(`Supprimer le projet « ${project.title} » ?`)) {
      return;
    }

    this.saving.set(true);
    try {
      await this.auth.deleteProject(project.dbId);
      await this.loadAdminData();
      this.showToast('success', `Projet « ${project.title} » supprimé.`);
    } catch (err) {
      this.showToast('error', this.extractErrorMessage(err, 'Impossible de supprimer ce projet.'));
    } finally {
      this.saving.set(false);
    }
  }

  async moveProject(index: number, delta: -1 | 1): Promise<void> {
    const list = [...this.projects()];
    const target = index + delta;
    if (target < 0 || target >= list.length) return;
    [list[index], list[target]] = [list[target], list[index]];
    const ids = list.map((p) => p.dbId).filter((id): id is number => typeof id === 'number');
    if (ids.length !== list.length) return;

    this.saving.set(true);
    try {
      await this.auth.reorderProjects(ids);
      await this.loadAdminData();
      this.showToast('success', 'Ordre des projets mis à jour.');
    } catch (err) {
      this.showToast('error', this.extractErrorMessage(err, 'Impossible de réordonner les projets.'));
    } finally {
      this.saving.set(false);
    }
  }

  // ---- Expertise Pillars CRUD ----

  startNewPillar(): void {
    const nextIdx = String(this.pillars().length + 1).padStart(2, '0');
    this.editingPillar.set({
      index: nextIdx,
      title: '',
      tagline: '',
      description: '',
      deliverablesText: '',
      stackText: 'Angular, Laravel',
    });
  }

  editPillar(pillar: ExpertisePillar): void {
    this.editingPillar.set({
      dbId: pillar.dbId,
      index: pillar.index,
      title: pillar.title,
      tagline: pillar.tagline,
      description: pillar.description,
      deliverablesText: (pillar.deliverables ?? []).join('\n'),
      stackText: (pillar.stack ?? []).join(', '),
    });
  }

  async savePillar(): Promise<void> {
    const form = this.editingPillar();
    if (!form) return;

    const payload = {
      index: form.index.trim(),
      title: form.title.trim(),
      tagline: form.tagline.trim(),
      description: form.description.trim(),
      previewImage: '/projects/farakanlabs.jpg',
      previewDomain: '',
      deliverables: form.deliverablesText
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean),
      stack: form.stackText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    };

    this.saving.set(true);
    try {
      if (form.dbId) {
        await this.auth.updateExpertise(form.dbId, payload);
        this.showToast('success', 'Service mis à jour.');
      } else {
        await this.auth.createExpertise(payload);
        this.showToast('success', 'Service ajouté.');
      }
      this.editingPillar.set(null);
      await this.loadAdminData();
    } catch (err) {
      this.showToast('error', this.extractErrorMessage(err, 'Erreur lors de la sauvegarde du service.'));
    } finally {
      this.saving.set(false);
    }
  }

  async deletePillar(pillar: ExpertisePillar): Promise<void> {
    if (!pillar.dbId) return;
    if (typeof window !== 'undefined' && !window.confirm(`Supprimer le service « ${pillar.title} » ?`)) {
      return;
    }

    this.saving.set(true);
    try {
      await this.auth.deleteExpertise(pillar.dbId);
      await this.loadAdminData();
      this.showToast('success', 'Service supprimé.');
    } catch (err) {
      this.showToast('error', this.extractErrorMessage(err, 'Impossible de supprimer ce service.'));
    } finally {
      this.saving.set(false);
    }
  }

  // ---- Process Steps CRUD ----

  startNewProcess(): void {
    const nextNum = String(this.processSteps().length + 1).padStart(2, '0');
    this.editingProcess.set({
      number: nextNum,
      title: '',
      duration: '',
      summary: '',
      deliverable: '',
      highlightsText: '',
    });
  }

  editProcess(step: ProcessStep): void {
    this.editingProcess.set({
      dbId: step.dbId,
      number: step.number,
      title: step.title,
      duration: step.duration,
      summary: step.summary,
      deliverable: step.deliverable,
      highlightsText: (step.highlights ?? []).join(', '),
    });
  }

  async saveProcess(): Promise<void> {
    const form = this.editingProcess();
    if (!form) return;

    const payload = {
      number: form.number.trim(),
      title: form.title.trim(),
      duration: form.duration.trim(),
      summary: form.summary.trim(),
      deliverable: form.deliverable.trim(),
      highlights: form.highlightsText
        .split(',')
        .map((h) => h.trim())
        .filter(Boolean),
    };

    this.saving.set(true);
    try {
      if (form.dbId) {
        await this.auth.updateProcessStep(form.dbId, payload);
        this.showToast('success', 'Étape mise à jour.');
      } else {
        await this.auth.createProcessStep(payload);
        this.showToast('success', 'Étape ajoutée.');
      }
      this.editingProcess.set(null);
      await this.loadAdminData();
    } catch (err) {
      this.showToast('error', this.extractErrorMessage(err, 'Erreur lors de la sauvegarde de l’étape.'));
    } finally {
      this.saving.set(false);
    }
  }

  async deleteProcess(step: ProcessStep): Promise<void> {
    if (!step.dbId) return;
    if (typeof window !== 'undefined' && !window.confirm(`Supprimer l’étape « ${step.title} » ?`)) {
      return;
    }

    this.saving.set(true);
    try {
      await this.auth.deleteProcessStep(step.dbId);
      await this.loadAdminData();
      this.showToast('success', 'Étape supprimée.');
    } catch (err) {
      this.showToast('error', this.extractErrorMessage(err, 'Impossible de supprimer cette étape.'));
    } finally {
      this.saving.set(false);
    }
  }

  // ---- Password Change ----

  async onUpdatePassword(): Promise<void> {
    if (this.newPassword.length < 10) {
      this.showToast('error', 'Le nouveau mot de passe doit contenir au moins 10 caractères.');
      return;
    }
    if (this.newPassword !== this.newPasswordConfirm) {
      this.showToast('error', 'La confirmation ne correspond pas au nouveau mot de passe.');
      return;
    }

    this.saving.set(true);
    try {
      const msg = await this.auth.updatePassword(
        this.currentPassword,
        this.newPassword,
        this.newPasswordConfirm
      );
      this.currentPassword = '';
      this.newPassword = '';
      this.newPasswordConfirm = '';
      this.showToast('success', msg);
    } catch (err) {
      this.showToast('error', this.extractErrorMessage(err, 'Impossible de changer le mot de passe.'));
    } finally {
      this.saving.set(false);
    }
  }

  // ---- Helpers ----

  private extractFile(event: Event): File | null {
    const input = event.target as HTMLInputElement | null;
    const file = input?.files?.[0] ?? null;
    if (input) input.value = '';
    return file;
  }

  private showToast(kind: 'success' | 'error', text: string): void {
    this.toast.set({ kind, text });
    setTimeout(() => {
      if (this.toast()?.text === text) {
        this.toast.set(null);
      }
    }, 4500);
  }

  private extractErrorMessage(err: unknown, fallback: string): string {
    if (err instanceof HttpErrorResponse) {
      if (err.status === 0) {
        return `Impossible de joindre l’API (${this.activeApiUrl() || 'non configurée'}). Vérifie que portefolio-api tourne et autorise cette origine.`;
      }
      const body = err.error as { message?: string; errors?: Record<string, string[]> } | null;
      if (body?.errors) {
        const firstField = Object.values(body.errors)[0];
        if (firstField?.[0]) return firstField[0];
      }
      if (body?.message) return body.message;
    }
    if (err instanceof Error && err.message) {
      return err.message;
    }
    return fallback;
  }

  private clone<T>(value: T): T {
    return JSON.parse(JSON.stringify(value)) as T;
  }
}
