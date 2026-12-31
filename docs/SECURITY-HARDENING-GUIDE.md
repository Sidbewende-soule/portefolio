# Guide de durcissement — Cloudflare & API Laravel

Runbook opérationnel pour les couches de sécurité qui se configurent **hors de ce
dépôt**. Il complète les correctifs déjà appliqués dans le code (voir le commit
« security: durcissement défensif + couche honeypot »).

Rappel des couches déjà en place dans le repo :
- En-têtes durcis + CSP cible en Report-Only (`public/_headers`)
- Allow-list d'hôtes API en prod (`src/app/config/api.config.ts`)
- Worker de déception / honeypot + auto-blocage IP (`worker/`, `wrangler.jsonc`)
- CI sécurité + `security.txt`

---

## Partie A — Cloudflare (la bordure)

### A1. Cloudflare Access (Zero Trust) devant `/admin` — PRIORITÉ 1

**Ce que ça anticipe :** tout l'assaut sur le back-office. L'attaquant ne voit
même pas l'écran de login sans prouver son identité. Neutralise de fait F2/F5.

1. Pré-requis recommandé : brancher un **domaine personnalisé** sur le projet
   Pages (ex. `dominiquesoule.com`) pour disposer du WAF + Access complets
   (le sous-domaine `*.pages.dev` est plus limité).
2. Dashboard **Zero Trust** → **Access** → **Applications** → *Add an application*
   → **Self-hosted**.
3. Application domain : ton domaine, **Path = `admin`** (couvre `/admin` et
   `/admin/*`). Ne protège PAS la fausse API `/api/internal/*` (on veut qu'elle
   reste accessible pour piéger).
4. **Policy** : *Action = Allow*, *Include = Emails* → ton adresse. Méthode
   d'authentification : **One-time PIN** (code par email) ou Google/GitHub.
5. Session duration : 24 h max. Active **Purge on logout**.

> Résultat : `/admin` renvoie l'écran de login Cloudflare Access AVANT de charger
> quoi que ce soit du SPA. Même une faille du front admin devient inatteignable.

### A2. WAF (Web Application Firewall)

**Ce que ça anticipe :** injections connues (SQLi/XSS), CVE, scanners.

1. **Security** → **WAF** → **Managed rules** : activer **Cloudflare Managed
   Ruleset** + **OWASP Core Ruleset**. Commencer *Paranoia Level* bas, remonter
   en surveillant les faux positifs.
2. **Arbitrage honeypot ⇄ WAF :** ne crée PAS de règle WAF qui bloque `/.env`,
   `/.git/*`, `/wp-login.php`… — laisse le **Worker honeypot** les gérer (tu
   récupères du renseignement + tu piéges). Réserve le WAF aux motifs d'injection
   et aux CVE.

### A3. Rate Limiting

**Ce que ça anticipe :** brute force, credential stuffing, scraping.

Exemple de règle (quand l'API Laravel sera en ligne) :
```
Expression : (http.request.uri.path contains "/auth/login" and http.request.method eq "POST")
Caractéristique : IP
Seuil : 5 requêtes / 10 min  →  Managed Challenge, puis Block 1h
```
Idem sur la vraie API admin `/api/v1/admin/*` (ex. 60 req/min/IP).

### A4. Bots

**Security** → **Bots** : activer **Super Bot Fight Mode** (ou Bot Fight Mode sur
plan gratuit). Challenge des « definitely automated ». Turnstile reste géré côté
app pour le login.

### A5. Réglages transport

- **SSL/TLS** → *Edge Certificates* : **Always Use HTTPS = ON**, **Minimum TLS
  1.2**, **TLS 1.3 = ON**, **Automatic HTTPS Rewrites = ON**.
- **HSTS** : déjà envoyé via `_headers` ; soumets le domaine à
  <https://hstspreload.org> une fois stable (le header inclut déjà `preload`).

---

## Partie B — API Laravel (à appliquer quand le backend sera déployé)

> Le backend n'est pas dans ce dépôt. Ces extraits sont des points de contrôle à
> implémenter dans `portefolio-api`.

### B1. Session admin en cookie HttpOnly (Sanctum SPA) — corrige F4

Remplacer le jeton Bearer stocké en `sessionStorage` (lisible par JS → volable
par XSS) par une session cookie **HttpOnly ; Secure ; SameSite=Strict**.

- `config/cors.php` : `'supports_credentials' => true`, `'paths' => ['api/*','sanctum/csrf-cookie']`.
- `.env` : `SANCTUM_STATEFUL_DOMAINS=dominiquesoule.com`, `SESSION_DOMAIN=.dominiquesoule.com`, `SESSION_SECURE_COOKIE=true`, `SESSION_SAME_SITE=strict`.
- Groupe middleware `api` : ajouter `\Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful::class`.
- Côté Angular : requêtes avec `withCredentials: true`, appeler d'abord
  `GET /sanctum/csrf-cookie`, puis `POST /login`. Supprimer le stockage du token.

### B2. Throttling + verrouillage de compte

```php
// routes/api.php  — limite serveur (non contournable, contrairement au honeypot client)
Route::post('/auth/login', [AuthController::class, 'login'])
     ->middleware('throttle:5,1'); // 5 tentatives / minute / IP+route
```
Ou, avec Fortify, configurer `fortify.limiters.login` + un délai progressif.

### B3. Vérification Turnstile CÔTÉ SERVEUR

Le front affiche Turnstile, mais le serveur **doit** valider le jeton (sinon un
bot poste directement sur l'API) :
```php
$ok = Http::asForm()->post('https://challenges.cloudflare.com/turnstile/v0/siteverify', [
    'secret'   => config('services.turnstile.secret'),
    'response' => $request->input('cf_turnstile_response'),
    'remoteip' => $request->ip(),
])->json('success');
abort_unless($ok, 422, 'Vérification anti-bot échouée.');
```

### B4. 2FA (TOTP)

Activer Laravel **Fortify** `Features::twoFactorAuthentication()` et l'imposer au
compte admin. Même un mot de passe volé ne suffit plus.

### B5. Hachage & mots de passe

- `config/hashing.php` : `'driver' => 'argon2id'`.
- Politique : longueur ≥ 12, `Password::min(12)->mixedCase()->numbers()->symbols()->uncompromised()`.

### B6. Autorisation & entrées — corrige IDOR / mass assignment

- Une **Policy** par ressource `/admin/*` (vérifier la propriété avant action).
- **Form Requests** avec règles strictes sur chaque endpoint.
- `$fillable` explicite sur chaque modèle (jamais `$guarded = []`) → bloque
  l'élévation via `is_admin`.

### B7. Durcissement des uploads (`/admin/media`) — corrige F8

```php
$request->validate(['file' => 'required|image|mimes:jpeg,png,webp|max:5120']); // 5 Mo
// Vérifier le VRAI type (magic bytes), pas seulement l'extension :
$mime = finfo_file(finfo_open(FILEINFO_MIME_TYPE), $request->file('file')->getPathname());
abort_unless(in_array($mime, ['image/jpeg','image/png','image/webp']), 422);
// Re-encoder (neutralise un payload caché) + nom aléatoire + disque privé/R2 :
$name = Str::uuid().'.webp';
Image::read($request->file('file'))->toWebp(82)->save(storage_path("app/media/$name"));
```
Interdire SVG/HTML, servir en `Content-Disposition: attachment`, stocker **hors
webroot** (R2 ou disque privé), limiter le débit d'upload.

### B8. Hygiène serveur

- `APP_DEBUG=false` en prod (jamais de stack trace exposée).
- Messages d'erreur de login **génériques** (anti-énumération de comptes).
- **Journal d'audit** des connexions (IP, UA, date) + alerte sur nouvelle IP.
- Utilisateur DB **least-privilege** (pas de `SUPERUSER`).
- `.env` jamais committé (le CI gitleaks le détecte déjà).

---

## Partie C — Checklist de mise en production

| # | Action | Couche | Fait |
|---|--------|--------|------|
| 1 | Cloudflare Access devant `/admin` | Bordure | ☐ |
| 2 | WAF Managed + OWASP activés | Bordure | ☐ |
| 3 | Rate limiting login + API admin | Bordure | ☐ |
| 4 | Honeypot testé (`wrangler dev`) puis preview | Repo/Edge | ☐ |
| 5 | `ALERT_WEBHOOK_URL` configuré (`wrangler secret put`) | Edge | ☐ |
| 6 | KV auto-blocage créé + décommenté | Edge | ☐ |
| 7 | CSP durcie basculée de Report-Only → enforced | Repo | ☐ |
| 8 | Origine API ajoutée (`connect-src` + `ALLOWED_PROD_API_HOSTS`) | Repo | ☐ |
| 9 | Sanctum cookie HttpOnly + CSRF | Laravel | ☐ |
| 10 | Throttle + lockout + Turnstile serveur + 2FA | Laravel | ☐ |
| 11 | Policies + Form Requests + `$fillable` | Laravel | ☐ |
| 12 | Uploads durcis (magic bytes, re-encodage, R2) | Laravel | ☐ |
| 13 | `APP_DEBUG=false`, erreurs génériques, audit log | Laravel | ☐ |

**Rappel stratégique :** la déception (honeypot) **détecte et ralentit**, elle ne
remplace pas ces contrôles. La vraie frontière de sécurité reste l'API Laravel +
Cloudflare Access.
