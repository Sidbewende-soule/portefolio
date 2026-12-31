const API_OVERRIDE_KEY = 'portfolio_api_base_url';

/**
 * URL publique de ton API Laravel une fois déployée en production
 * (ex: 'https://api.dominiquesoule.com/api/v1').
 * Laisse vide tant que le backend tourne uniquement en local sur Lerd.
 */
export const DEFAULT_PRODUCTION_API_URL = '';

export const LOCAL_LERD_API_URL = 'http://portefolio-api.test/api/v1';

/**
 * Allow-list des hôtes d'API autorisés EN PRODUCTION pour l'override localStorage.
 * Défense contre l'exfiltration d'identifiants (audit F2) : même si la valeur
 * `portfolio_api_base_url` du localStorage est détournée (XSS, ingénierie sociale),
 * elle ne peut plus rediriger l'email/mot de passe admin vers un domaine arbitraire.
 * Ajoute ici l'hôte de ton API Laravel quand tu la déploies, ex. 'api.dominiquesoule.com'.
 * L'hôte de DEFAULT_PRODUCTION_API_URL est autorisé automatiquement.
 */
export const ALLOWED_PROD_API_HOSTS: readonly string[] = [
  // 'api.dominiquesoule.com',
];

export function isLocalDevHost(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1' || host.endsWith('.test');
}

function isAllowedApiUrl(url: string): boolean {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return false;
  }

  if (isLocalDevHost()) {
    // Local dev (Lerd/Laragon) : http ou https vers n'importe quel hôte, pour le confort.
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  }

  // Production : HTTPS obligatoire ET hôte explicitement autorisé (deny-by-default).
  if (parsed.protocol !== 'https:') return false;

  const allowed = new Set<string>(ALLOWED_PROD_API_HOSTS);
  try {
    if (DEFAULT_PRODUCTION_API_URL) {
      allowed.add(new URL(DEFAULT_PRODUCTION_API_URL).host);
    }
  } catch {
    // DEFAULT_PRODUCTION_API_URL mal formée : on l'ignore, l'allow-list reste la référence.
  }
  return allowed.has(parsed.host);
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
