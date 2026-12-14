const API_OVERRIDE_KEY = 'portfolio_api_base_url';

/**
 * URL publique de ton API Laravel une fois déployée en production
 * (ex: 'https://api.dominiquesoule.com/api/v1').
 * Laisse vide tant que le backend tourne uniquement en local sur Lerd.
 */
export const DEFAULT_PRODUCTION_API_URL = '';

export const LOCAL_LERD_API_URL = 'http://portefolio-api.test/api/v1';

export function isLocalDevHost(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1' || host.endsWith('.test');
}

function isAllowedApiUrl(url: string): boolean {
  if (isLocalDevHost()) {
    return /^https?:\/\//i.test(url);
  }
  // In production, strictly require HTTPS to protect admin credentials & tokens in transit
  return /^https:\/\//i.test(url);
}

export function resolveApiBaseUrl(): string {
  if (typeof window === 'undefined') {
    return '';
  }

  try {
    const override = window.localStorage.getItem(API_OVERRIDE_KEY)?.trim();
    if (override && isAllowedApiUrl(override)) {
      return override.replace(/\/+$/, '');
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }

  if (isLocalDevHost()) {
    return LOCAL_LERD_API_URL;
  }

  return DEFAULT_PRODUCTION_API_URL.replace(/\/+$/, '');
}

export function setApiBaseUrlOverride(url: string): boolean {
  if (typeof window === 'undefined') return false;
  const cleaned = url.trim().replace(/\/+$/, '');
  try {
    if (cleaned === '') {
      window.localStorage.removeItem(API_OVERRIDE_KEY);
      return true;
    }
    if (isAllowedApiUrl(cleaned)) {
      window.localStorage.setItem(API_OVERRIDE_KEY, cleaned);
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export function getApiBaseUrlOverride(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.localStorage.getItem(API_OVERRIDE_KEY) ?? '';
  } catch {
    return '';
  }
}
