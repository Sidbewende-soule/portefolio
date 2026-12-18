import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { resolveApiBaseUrl } from '../config/api.config';
import {
  DECK_PROJECTS,
  DEFAULT_SITE_COPY,
  EXPERTISE_PILLARS,
  PORTFOLIO_PROFILE,
  PROCESS_STEPS,
  PROJECT_FILTERS,
  TECH_STACK_CATEGORIES,
} from '../data/portfolio.data';
import {
  DeckProject,
  ExpertisePillar,
  PortfolioPayload,
  PortfolioProfile,
  ProcessStep,
  ProjectFilterGroup,
  SiteCopy,
  TechStackCategory,
} from '../models/portfolio.models';

@Injectable({ providedIn: 'root' })
export class PortfolioStoreService {
  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);

  readonly profile = signal<PortfolioProfile>(PORTFOLIO_PROFILE);
  readonly siteCopy = signal<SiteCopy>(DEFAULT_SITE_COPY);
  readonly projects = signal<DeckProject[]>(DECK_PROJECTS);
  readonly expertisePillars = signal<ExpertisePillar[]>(EXPERTISE_PILLARS);
  readonly processSteps = signal<ProcessStep[]>(PROCESS_STEPS);
  readonly techStackCategories = signal<TechStackCategory[]>(TECH_STACK_CATEGORIES);
  readonly projectFilters = signal<ProjectFilterGroup[]>(PROJECT_FILTERS);

  readonly apiConnected = signal(false);
  readonly loading = signal(false);
  readonly lastSyncedAt = signal<string | null>(null);

  readonly techStack = computed(() => {
    const categories = this.techStackCategories();
    const list: string[] = [];
    for (const cat of categories) {
      for (const item of cat.items) {
        const clean = item.trim();
        if (clean && !list.includes(clean)) {
          list.push(clean);
        }
      }
    }
    return list.length > 0 ? list : this.profile().techStack;
  });

  readonly featuredProjects = computed(() => {
    const all = this.projects();
    const featured = all.filter((p) => p.isFeatured);
    return (featured.length > 0 ? featured : all).slice(0, 3);
  });

  readonly totalProjects = computed(() => this.projects().length);

  private initialized = false;

  init(): void {
    if (this.initialized || !isPlatformBrowser(this.platformId)) {
      return;
    }
    this.initialized = true;
    void this.refreshPublic();
  }

  async refreshPublic(): Promise<boolean> {
    if (!isPlatformBrowser(this.platformId)) {
      return false;
    }

    const baseUrl = resolveApiBaseUrl();
    if (!baseUrl) {
      return false;
    }

    this.loading.set(true);
    try {
      const payload = await firstValueFrom(this.http.get<PortfolioPayload>(`${baseUrl}/portfolio`));
      this.applyPayload(payload);
      this.apiConnected.set(true);
      this.lastSyncedAt.set(payload.updatedAt ?? new Date().toISOString());
      return true;
    } catch {
      // Keep static fallback content silently if local API isn't running
      this.apiConnected.set(false);
      return false;
    } finally {
      this.loading.set(false);
    }
  }

  applyPayload(payload: PortfolioPayload): void {
    if (payload.profile) {
      this.profile.set({
        ...PORTFOLIO_PROFILE,
        ...payload.profile,
      });
    }
    if (payload.siteCopy) {
      this.siteCopy.set({
        ...DEFAULT_SITE_COPY,
        ...payload.siteCopy,
      });
    }
    if (Array.isArray(payload.techStackCategories)) {
      this.techStackCategories.set(payload.techStackCategories);
    }
    if (Array.isArray(payload.projects)) {
      const fallbackById = new Map(DECK_PROJECTS.map((item) => [item.id, item]));
      this.projects.set(
        payload.projects
          .filter((p) => p.isPublished !== false)
          .map((project) => {
            const fallback = fallbackById.get(project.id);
            const sanitizedProject = {
              ...project,
              stack: [],
            };
            if (!fallback) return sanitizedProject;
            return {
              ...sanitizedProject,
              caseStudy: {
                ...fallback.caseStudy,
                ...project.caseStudy,
              },
            };
          })
      );
    }
    if (Array.isArray(payload.expertisePillars)) {
      this.expertisePillars.set(payload.expertisePillars);
    }
    if (Array.isArray(payload.processSteps)) {
      this.processSteps.set(payload.processSteps);
    }
    if (Array.isArray(payload.projectFilters) && payload.projectFilters.length > 0) {
      this.projectFilters.set(payload.projectFilters);
    }
  }
}
