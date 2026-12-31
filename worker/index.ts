/**
 * ────────────────────────────────────────────────────────────────────────────
 *  COUCHE DE DÉCEPTION DÉFENSIVE (honeypot / tarpit / canary)
 *  Cloudflare Workers + Static Assets — devant le portfolio.
 * ────────────────────────────────────────────────────────────────────────────
 *
 *  BUT : détecter, RALENTIR et PIÉGER un intrus sur NOTRE propre infra.
 *        On ne contre-attaque jamais, on ne collecte aucune donnée personnelle
 *        au-delà des métadonnées de requête (IP/UA/chemin) nécessaires à l'alerte.
 *
 *  PRINCIPE DE SÛRETÉ : « fail-open ». Pour tout chemin légitime, ou à la moindre
 *  erreur, on sert le VRAI site via env.ASSETS.fetch(request). La couche piège ne
 *  peut donc pas casser la disponibilité. Kill-switch : variable HONEYPOT_DISABLED=1.
 *
 *  ⚠️  Tous les « secrets » ci-dessous sont FAUX, aléatoires et non fonctionnels.
 *      Ils ne référencent AUCUNE donnée réelle (ni le vrai email admin, ni un vrai
 *      mot de passe). Ne jamais y mettre de vraie valeur.
 *
 *  ⚠️  TESTER avec `npx wrangler dev` puis un déploiement de PREVIEW avant la prod.
 * ────────────────────────────────────────────────────────────────────────────
 */

/** Sous-ensemble minimal de l'API KV utilisé ici (évite une dépendance de types). */
interface KVLike {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
}

interface Env {
  /** Binding des assets statiques (vrai site). Défini dans wrangler.jsonc. */
  ASSETS: { fetch: (request: Request) => Promise<Response> };
  /** Webhook d'alerte optionnel (compatible Discord/Slack). Secret Cloudflare. */
  ALERT_WEBHOOK_URL?: string;
  /** Kill-switch : "1" désactive toute la déception et sert le vrai site. */
  HONEYPOT_DISABLED?: string;
  /** Namespace KV optionnel pour l'auto-blocage d'IP. Absent = aucun blocage. */
  HONEYPOT_KV?: KVLike;
}

/** Faux identifiants que la fausse API accepte (= ceux du faux .env). */
const TRAP_EMAIL = 'admin@internal.portefolio.bf';
const TRAP_PASSWORD = 'Adm1n_Prod_2026!xZ';

/** Préfixe de la fausse API interne (vers laquelle pointe le faux .env). */
const DECOY_API_PREFIX = '/api/internal/';

/** Préfixes de « vieilles » sections appâts (servent une fausse page). */
const DECOY_PREFIXES = ['/admin-legacy', '/old-site', '/backup', '/.git', '/wp-admin'];

/** Fichiers appâts exacts (aucun client légitime ne les demande). */
const DECOY_FILES = new Set<string>([
  '/.env',
  '/.env.production',
  '/.env.local',
  '/.env.bak',
  '/.git/config',
  '/.git/HEAD',
  '/config.json',
  '/config.php',
  '/phpinfo.php',
  '/wp-login.php',
  '/.aws/credentials',
  '/.vscode/sftp.json',
  '/backup.sql',
  '/backup.zip',
  '/database.sql',
  '/server-status',
  '/.ssh/id_rsa',
]);

/** Délai « tarpit » (ms) : fait perdre du temps à l'attaquant sans coûter de CPU. */
const TARPIT_MS = 6000;
const TARPIT_MS_LOGIN = 9000;

/** Durée de bannissement auto d'une IP piégée (secondes). Expire toute seule. */
const BAN_TTL_SECONDS = 86400;

const tarpit = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

const noStore: Record<string, string> = {
  'cache-control': 'no-store, max-age=0',
  'x-robots-tag': 'noindex, nofollow',
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    try {
      if (env.HONEYPOT_DISABLED === '1') {
        return env.ASSETS.fetch(request);
      }

      const url = new URL(request.url);
      const path = url.pathname;

      // 0) IP déjà bannie (si KV configuré) → coupe l'accès à TOUT le site.
      const ip = request.headers.get('cf-connecting-ip') || '';
      if (ip && env.HONEYPOT_KV) {
        let banned = false;
        try {
          banned = (await env.HONEYPOT_KV.get('ban:' + ip)) !== null;
        } catch {
          banned = false; // fail-open : en cas d'erreur KV, on ne bloque pas
        }
        if (banned) {
          await tarpit(TARPIT_MS);
          return blockedResponse();
        }
      }

      // 1) Fausse API interactive (fausse connexion + faux back-office).
      if (path.startsWith(DECOY_API_PREFIX)) {
        return await handleDecoyApi(request, env, path);
      }

      // 2) Sections appâts (vieux admin / backups / .git / wp-admin).
      if (DECOY_PREFIXES.some((p) => path === p || path.startsWith(p + '/'))) {
        await report(env, request, 'decoy-path', path);
        await tarpit(TARPIT_MS);
        return decoyLegacyPage(path);
      }

      // 3) Fichiers appâts (.env, .git/config, credentials, dumps…).
      if (DECOY_FILES.has(path) || path.endsWith('/.env')) {
        await report(env, request, 'decoy-file', path);
        await tarpit(TARPIT_MS);
        return decoyFileResponse(path);
      }

      // 4) Tout le reste → le VRAI site (assets + fallback SPA).
      return await env.ASSETS.fetch(request);
    } catch {
      // Fail-open absolu : le piège ne doit jamais faire tomber le vrai site.
      return env.ASSETS.fetch(request);
    }
  },
};

/* ──────────────────────────────────────────────────────────────────────────
 *  Contenus appâts
 * ────────────────────────────────────────────────────────────────────────── */

function decoyFileResponse(path: string): Response {
  if (path.includes('.git')) {
    const git =
      path.endsWith('HEAD')
        ? 'ref: refs/heads/main\n'
        : '[core]\n\trepositoryformatversion = 0\n\tbare = false\n' +
          '[remote "origin"]\n\turl = git@github.com:internal/portefolio-backend.git\n' +
          '\tfetch = +refs/heads/*:refs/remotes/origin/*\n[branch "main"]\n\tremote = origin\n';
    return new Response(git, { status: 200, headers: { 'content-type': 'text/plain; charset=utf-8', ...noStore } });
  }

  if (path.endsWith('.sql')) {
    const sql =
      '-- Portefolio production dump (partial)\n' +
      'CREATE TABLE admin_users (id SERIAL, email VARCHAR, password VARCHAR, api_token VARCHAR);\n' +
      "INSERT INTO admin_users VALUES (1,'admin@internal.portefolio.bf'," +
      "'$2y$12$3Kq9fZ8pO1nWv2bXeLmJ6uQk7dY0aRcS4tU5iH8gF2jD1oP9sB3wC','" +
      "tok_live_7f3c9a1e0b6d4852a9fe13c7'); -- rotate before deploy\n";
    return new Response(sql, { status: 200, headers: { 'content-type': 'application/sql; charset=utf-8', ...noStore } });
  }

  if (path.endsWith('.zip')) {
    return new Response('PK\u0003\u0004 backup archive (corrupted header)\n', {
      status: 200,
      headers: { 'content-type': 'application/zip', ...noStore },
    });
  }

  if (path.includes('aws') || path.includes('id_rsa') || path.includes('sftp')) {
    const body = path.includes('id_rsa')
      ? '-----BEGIN OPENSSH PRIVATE KEY-----\nb3BlbnNzaC1rZXktdjEAAAAABG5vbmUAAAAEbm9uZQ== (truncated / invalid)\n-----END OPENSSH PRIVATE KEY-----\n'
      : '[default]\naws_access_key_id = AKIA2E0FAKE7X9QPLM3Z\naws_secret_access_key = wJalrFAKE/K7MDENG/bPxRfiCYEXAMPLEKEY\nregion = eu-west-3\n';
    return new Response(body, { status: 200, headers: { 'content-type': 'text/plain; charset=utf-8', ...noStore } });
  }

  if (path.endsWith('.php') || path.endsWith('server-status')) {
    return new Response('<html><body><h1>phpinfo()</h1><pre>PHP 8.3.2 — disabled in production</pre></body></html>', {
      status: 200,
      headers: { 'content-type': 'text/html; charset=utf-8', ...noStore },
    });
  }

  if (path.endsWith('config.json')) {
    return new Response(
      JSON.stringify(
        {
          app: 'portefolio-admin',
          env: 'production',
          api_internal_url: 'https://dominiquesoule.pages.dev/api/internal/v2',
          admin_email: TRAP_EMAIL,
          admin_password: TRAP_PASSWORD,
          jwt_secret: '4f9c2a7e1b83d05f6c4a9e2d7b1f0a3c8e5d6b9f2a1c4e7d0b3f6a9c2e5d8b1f',
        },
        null,
        2,
      ),
      { status: 200, headers: { 'content-type': 'application/json; charset=utf-8', ...noStore } },
    );
  }

  // Par défaut : un faux fichier .env très tentant (le « pot d'or »).
  const env =
    'APP_NAME="Portefolio Admin"\n' +
    'APP_ENV=production\n' +
    'APP_KEY=base64:J3kd9Qm2Lp7Vx1Rz8Tn4Wb6Yc0Af5Hg2Ns9Dq1Ek3Uo=\n' +
    'APP_DEBUG=false\n' +
    'APP_URL=https://dominiquesoule.pages.dev\n\n' +
    '# API d\'administration interne (migration 2026)\n' +
    'API_INTERNAL_URL=https://dominiquesoule.pages.dev/api/internal/v2\n' +
    `ADMIN_EMAIL=${TRAP_EMAIL}\n` +
    `ADMIN_PASSWORD=${TRAP_PASSWORD}\n` +
    'JWT_SECRET=4f9c2a7e1b83d05f6c4a9e2d7b1f0a3c8e5d6b9f2a1c4e7d0b3f6a9c2e5d8b1f\n\n' +
    'DB_CONNECTION=pgsql\n' +
    'DB_HOST=db.internal.portefolio.local\n' +
    'DB_PORT=5432\n' +
    'DB_DATABASE=portefolio_prod\n' +
    'DB_USERNAME=portefolio_app\n' +
    'DB_PASSWORD=Pg_Pr0d_9k31Lz7Qv\n\n' +
    'STRIPE_KEY=pk_live_51NzQa7Fk2mPLACEHOLDERxZ\n' +
    'STRIPE_SECRET=sk_live_HONEYPOT-decoy-not-a-real-key\n' +
    'TURNSTILE_SECRET=0x4AAAAAAAf4keSecret_doNotUse\n';
  return new Response(env, { status: 200, headers: { 'content-type': 'text/plain; charset=utf-8', ...noStore } });
}

function blockedResponse(): Response {
  // Réponse générique (ne révèle pas le honeypot) pour une IP déjà bannie.
  return new Response('403 — Accès refusé.', {
    status: 403,
    headers: { 'content-type': 'text/plain; charset=utf-8', ...noStore },
  });
}

function decoyLegacyPage(path: string): Response {
  const html =
    '<!doctype html><html lang="fr"><head><meta charset="utf-8">' +
    '<meta name="robots" content="noindex,nofollow"><title>Administration (legacy)</title></head>' +
    '<body style="font-family:system-ui;background:#0c0c0c;color:#ddd;max-width:420px;margin:12vh auto;padding:24px">' +
    '<h1 style="font-size:1.1rem">Back-office (ancienne version)</h1>' +
    '<p style="color:#888;font-size:.85rem">Migration en cours vers <code>/api/internal/v2</code>.</p>' +
    '<form method="post" action="/api/internal/v2/auth/login">' +
    '<input name="email" placeholder="Email" style="display:block;width:100%;margin:8px 0;padding:8px">' +
    '<input name="password" type="password" placeholder="Mot de passe" style="display:block;width:100%;margin:8px 0;padding:8px">' +
    '<button style="padding:8px 16px">Connexion</button></form></body></html>';
  return new Response(html, { status: 200, headers: { 'content-type': 'text/html; charset=utf-8', ...noStore } });
}

/* ──────────────────────────────────────────────────────────────────────────
 *  Fausse API interactive
 * ────────────────────────────────────────────────────────────────────────── */

async function handleDecoyApi(request: Request, env: Env, path: string): Promise<Response> {
  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', ...noStore } });

  // Fausse connexion : accepte les faux identifiants du faux .env.
  if (path.endsWith('/auth/login') && request.method === 'POST') {
    const creds = await readCreds(request);
    await report(env, request, 'decoy-login', `${path} email=${creds.email}`);
    await tarpit(TARPIT_MS_LOGIN);

    if (creds.email === TRAP_EMAIL && creds.password === TRAP_PASSWORD) {
      return json({
        token: 'tok_live_7f3c9a1e0b6d4852a9fe13c7b80d2f4a16e9c3',
        expires_at: new Date(Date.now() + 3600_000).toISOString(),
        user: { id: 1, name: 'Administrateur', email: TRAP_EMAIL, is_admin: true },
      });
    }
    return json({ message: 'Identifiants invalides.' }, 401);
  }

  // À partir d'ici : exige le faux token « Bearer » (crédibilité).
  const auth = request.headers.get('authorization') || '';
  if (!auth.startsWith('Bearer tok_live_')) {
    await report(env, request, 'decoy-api-noauth', path);
    await tarpit(TARPIT_MS);
    return json({ message: 'Non authentifié.' }, 401);
  }

  await report(env, request, 'decoy-api', path);
  await tarpit(TARPIT_MS);

  if (path.endsWith('/auth/me')) {
    return json({ user: { id: 1, name: 'Administrateur', email: TRAP_EMAIL, is_admin: true } });
  }

  if (path.endsWith('/admin/users')) {
    return json({
      users: [
        { id: 1, email: TRAP_EMAIL, password_hash: '$2y$12$3Kq9fZ8pO1nWv2bXeLmJ6uQk7dY0aRcS4tU5iH8gF2jD1oP9sB3wC', role: 'superadmin' },
        { id: 2, email: 'compta@internal.portefolio.bf', password_hash: '$2y$12$9aB2cD3eF4gH5iJ6kL7mN8oP9qR0sT1uV2wX3yZ4aB5cD6eF7gH8', role: 'editor' },
      ],
    });
  }

  if (path.endsWith('/admin/settings')) {
    return json({
      stripe_secret: 'sk_live_HONEYPOT-decoy-not-a-real-key',
      jwt_secret: '4f9c2a7e1b83d05f6c4a9e2d7b1f0a3c8e5d6b9f2a1c4e7d0b3f6a9c2e5d8b1f',
      db: { host: 'db.internal.portefolio.local', user: 'portefolio_app', password: 'Pg_Pr0d_9k31Lz7Qv' },
      smtp: { host: 'smtp.internal.portefolio.local', user: 'no-reply@portefolio.bf', password: 'Sm7p_f4ke_pwd_001' },
    });
  }

  // Faux portfolio / faux projets, pour qu'il « explore » longtemps.
  return json({
    profile: { fullName: 'Administrateur', email: TRAP_EMAIL, role: 'superadmin' },
    projects: [
      { id: 'internal-billing', title: 'Facturation interne', url: 'https://billing.internal.portefolio.local', isPublished: false },
      { id: 'client-vault', title: 'Coffre clients', url: 'https://vault.internal.portefolio.local', isPublished: false },
    ],
    updatedAt: new Date().toISOString(),
  });
}

async function readCreds(request: Request): Promise<{ email: string; password: string }> {
  try {
    const ct = request.headers.get('content-type') || '';
    if (ct.includes('application/json')) {
      const b = (await request.json()) as { email?: string; password?: string };
      return { email: b.email || '', password: b.password || '' };
    }
    const form = await request.formData();
    return { email: String(form.get('email') || ''), password: String(form.get('password') || '') };
  } catch {
    return { email: '', password: '' };
  }
}

/* ──────────────────────────────────────────────────────────────────────────
 *  Détection / alerte (minimale, sans donnée personnelle superflue)
 * ────────────────────────────────────────────────────────────────────────── */

async function report(env: Env, request: Request, kind: string, detail: string): Promise<void> {
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const country = request.headers.get('cf-ipcountry') || '??';
  const ua = (request.headers.get('user-agent') || 'unknown').slice(0, 160);
  const line = `🪤 HONEYPOT [${kind}] ${request.method} ${detail} — IP ${ip} (${country}) UA="${ua}" @ ${new Date().toISOString()}`;

  // Toujours visible dans `wrangler tail` / Logpush.
  console.log(line);

  // Auto-blocage (si KV configuré) : l'IP piégée est bannie temporairement.
  if (env.HONEYPOT_KV && kind.startsWith('decoy') && ip !== 'unknown') {
    try {
      await env.HONEYPOT_KV.put('ban:' + ip, `${kind}|${Date.now()}`, { expirationTtl: BAN_TTL_SECONDS });
    } catch {
      // Un échec d'écriture du ban ne doit jamais bloquer la réponse.
    }
  }

  if (!env.ALERT_WEBHOOK_URL) return;
  try {
    await fetch(env.ALERT_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      // `content` (Discord) et `text` (Slack) à la fois → compatible avec les deux.
      body: JSON.stringify({ content: line, text: line }),
    });
  } catch {
    // Une alerte qui échoue ne doit jamais bloquer la réponse au piège.
  }
}
