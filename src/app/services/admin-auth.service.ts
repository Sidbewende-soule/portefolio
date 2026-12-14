import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { resolveApiBaseUrl } from '../config/api.config';
import {
  AdminUser,
  AuthLoginResponse,
  DeckProject,
  ExpertisePillar,
  PortfolioPayload,
  ProcessStep,
} from '../models/portfolio.models';

const TOKEN_STORAGE_KEY = 'portfolio_admin_token';

export interface AuthConfigResponse {
  turnstile: {
    enabled: boolean;
    siteKey: string;
    action: string;
  };
}

@Injectable({ providedIn: 'root' })
export class AdminAuthService {
  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);

  readonly user = signal<AdminUser | null>(null);
  readonly checking = signal(false);
  readonly isAuthenticated = computed(() => this.user() !== null && this.getToken() !== null);

  getApiBaseUrl(): string {
    return resolveApiBaseUrl();
  }

  getToken(): string | null {
    if (!isPlatformBrowser(this.platformId)) return null;
    try {
      return window.sessionStorage.getItem(TOKEN_STORAGE_KEY);
    } catch {
      return null;
    }
  }

  private setToken(token: string | null): void {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      if (token) {
        window.sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
      } else {
        window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }

  private authHeaders(): HttpHeaders {
    const token = this.getToken();
    return new HttpHeaders({
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    });
  }

  private requireApiUrl(): string {
    const baseUrl = this.getApiBaseUrl();
    if (!baseUrl) {
      throw new Error('URL de l’API Laravel non configurée.');
    }
    return baseUrl;
  }

  async checkSession(): Promise<boolean> {
    const token = this.getToken();
    const baseUrl = this.getApiBaseUrl();
    if (!token || !baseUrl) {
      this.user.set(null);
      return false;
    }

    this.checking.set(true);
    try {
      const res = await firstValueFrom(
        this.http.get<{ user: AdminUser }>(`${baseUrl}/auth/me`, {
          headers: this.authHeaders(),
        })
      );
      this.user.set(res.user);
      return true;
    } catch {
      this.setToken(null);
      this.user.set(null);
      return false;
    } finally {
      this.checking.set(false);
    }
  }

  async fetchAuthConfig(): Promise<AuthConfigResponse> {
    const baseUrl = this.getApiBaseUrl();
    if (!baseUrl) {
      return { turnstile: { enabled: false, siteKey: '', action: 'admin-login' } };
    }
    try {
      return await firstValueFrom(
        this.http.get<AuthConfigResponse>(`${baseUrl}/auth/config`, {
          headers: new HttpHeaders({ Accept: 'application/json' }),
        })
      );
    } catch {
      return { turnstile: { enabled: false, siteKey: '', action: 'admin-login' } };
    }
  }

  async login(
    email: string,
    password: string,
    antiBot?: { website?: string; turnstileToken?: string }
  ): Promise<AdminUser> {
    const baseUrl = this.requireApiUrl();
    const res = await firstValueFrom(
      this.http.post<AuthLoginResponse>(
        `${baseUrl}/auth/login`,
        {
          email,
          password,
          device_name: 'portfolio-admin-spa',
          website: antiBot?.website ?? '',
          cf_turnstile_response: antiBot?.turnstileToken ?? '',
        },
        { headers: new HttpHeaders({ Accept: 'application/json' }) }
      )
    );
    this.setToken(res.token);
    this.user.set(res.user);
    return res.user;
  }

  async logout(): Promise<void> {
    const baseUrl = this.getApiBaseUrl();
    const token = this.getToken();
    if (baseUrl && token) {
      try {
        await firstValueFrom(
          this.http.post(`${baseUrl}/auth/logout`, {}, { headers: this.authHeaders() })
        );
      } catch {
        // Always clear local session even if server token already expired
      }
    }
    this.setToken(null);
    this.user.set(null);
  }

  async updatePassword(
    currentPassword: string,
    password: string,
    passwordConfirmation: string
  ): Promise<string> {
    const baseUrl = this.requireApiUrl();
    const res = await firstValueFrom(
      this.http.put<{ message: string }>(
        `${baseUrl}/auth/password`,
        {
          current_password: currentPassword,
          password,
          password_confirmation: passwordConfirmation,
        },
        { headers: this.authHeaders() }
      )
    );
    return res.message;
  }

  async fetchAdminPortfolio(): Promise<PortfolioPayload> {
    const baseUrl = this.requireApiUrl();
    return firstValueFrom(
      this.http.get<PortfolioPayload>(`${baseUrl}/admin/portfolio`, {
        headers: this.authHeaders(),
      })
    );
  }

  async saveSettings(payload: Partial<PortfolioPayload>): Promise<PortfolioPayload> {
    const baseUrl = this.requireApiUrl();
    const res = await firstValueFrom(
      this.http.put<{ message: string; portfolio: PortfolioPayload }>(
        `${baseUrl}/admin/settings`,
        payload,
        { headers: this.authHeaders() }
      )
    );
    return res.portfolio;
  }

  async createProject(project: Omit<DeckProject, 'dbId'> & { slug?: string }): Promise<DeckProject> {
    const baseUrl = this.requireApiUrl();
    const res = await firstValueFrom(
      this.http.post<{ project: DeckProject }>(`${baseUrl}/admin/projects`, project, {
        headers: this.authHeaders(),
      })
    );
    return res.project;
  }

  async updateProject(
    dbId: number,
    project: Omit<DeckProject, 'dbId'> & { slug?: string }
  ): Promise<DeckProject> {
    const baseUrl = this.requireApiUrl();
    const res = await firstValueFrom(
      this.http.put<{ project: DeckProject }>(`${baseUrl}/admin/projects/${dbId}`, project, {
        headers: this.authHeaders(),
      })
    );
    return res.project;
  }

  async deleteProject(dbId: number): Promise<void> {
    const baseUrl = this.requireApiUrl();
    await firstValueFrom(
      this.http.delete(`${baseUrl}/admin/projects/${dbId}`, {
        headers: this.authHeaders(),
      })
    );
  }

  async reorderProjects(ids: number[]): Promise<DeckProject[]> {
    const baseUrl = this.requireApiUrl();
    const res = await firstValueFrom(
      this.http.patch<{ projects: DeckProject[] }>(
        `${baseUrl}/admin/projects/reorder`,
        { ids },
        { headers: this.authHeaders() }
      )
    );
    return res.projects;
  }

  async createExpertise(pillar: Omit<ExpertisePillar, 'dbId' | 'id'>): Promise<ExpertisePillar> {
    const baseUrl = this.requireApiUrl();
    const res = await firstValueFrom(
      this.http.post<{ pillar: ExpertisePillar }>(`${baseUrl}/admin/expertise`, pillar, {
        headers: this.authHeaders(),
      })
    );
    return res.pillar;
  }

  async updateExpertise(
    dbId: number,
    pillar: Omit<ExpertisePillar, 'dbId' | 'id'>
  ): Promise<ExpertisePillar> {
    const baseUrl = this.requireApiUrl();
    const res = await firstValueFrom(
      this.http.put<{ pillar: ExpertisePillar }>(`${baseUrl}/admin/expertise/${dbId}`, pillar, {
        headers: this.authHeaders(),
      })
    );
    return res.pillar;
  }

  async deleteExpertise(dbId: number): Promise<void> {
    const baseUrl = this.requireApiUrl();
    await firstValueFrom(
      this.http.delete(`${baseUrl}/admin/expertise/${dbId}`, {
        headers: this.authHeaders(),
      })
    );
  }

  async createProcessStep(step: Omit<ProcessStep, 'dbId'>): Promise<ProcessStep> {
    const baseUrl = this.requireApiUrl();
    const res = await firstValueFrom(
      this.http.post<{ step: ProcessStep }>(`${baseUrl}/admin/process`, step, {
        headers: this.authHeaders(),
      })
    );
    return res.step;
  }

  async updateProcessStep(dbId: number, step: Omit<ProcessStep, 'dbId'>): Promise<ProcessStep> {
    const baseUrl = this.requireApiUrl();
    const res = await firstValueFrom(
      this.http.put<{ step: ProcessStep }>(`${baseUrl}/admin/process/${dbId}`, step, {
        headers: this.authHeaders(),
      })
    );
    return res.step;
  }

  async deleteProcessStep(dbId: number): Promise<void> {
    const baseUrl = this.requireApiUrl();
    await firstValueFrom(
      this.http.delete(`${baseUrl}/admin/process/${dbId}`, {
        headers: this.authHeaders(),
      })
    );
  }

  async uploadImage(file: File, folder: 'projects' | 'profile' = 'projects'): Promise<string> {
    const baseUrl = this.requireApiUrl();
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder);

    const res = await firstValueFrom(
      this.http.post<{ url: string }>(`${baseUrl}/admin/media`, formData, {
        headers: this.authHeaders(),
      })
    );
    return res.url;
  }
}
