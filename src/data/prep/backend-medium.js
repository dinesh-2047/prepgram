export const QUESTIONS = [
  {
    id: "backend-medium-001",
    number: 1,
    topic: "JWT & Stateful Sessions",
    question: "How do stateful server sessions differ from stateless JWTs in authentication architecture?",
    answer: "Stateful sessions store an opaque random session ID in a cookie and keep the session payload (userId, roles, expiry) in a centralized store like Redis or PostgreSQL, allowing instant server-side revocation at the cost of a store lookup per request. Stateless JWTs embed signed claims directly in a self-contained token verified locally via cryptographic signature without a DB lookup, which scales read-verification easily but makes immediate revocation before `exp` harder.",
    keyTakeaway: "Stateful sessions offer instant revocation with a store lookup; JWTs avoid per-request DB lookups but trade off immediate revocation."
  },
  {
    id: "backend-medium-002",
    number: 2,
    topic: "JWT & Stateful Sessions",
    question: "What are the three Base64URL-encoded sections of a JWT, and is a standard JWS payload encrypted?",
    answer: "A standard signed JWT (JWS) consists of `header.payload.signature` separated by dots. The header specifies token type and signing algorithm (`alg`, `typ`), the payload holds claims (`sub`, `exp`, `iat`, `iss`), and the signature verifies integrity. Crucially, the header and payload are only Base64URL-*encoded*, NOT encrypted—anyone holding the token can decode and read the claims, so never store secrets or sensitive PII inside a standard JWT.",
    code: `// Decoding a JWT payload without verifying (anyone can read it!)
const [, payloadB64] = token.split(".");
const claims = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
console.log(claims); // { sub: "usr_42", role: "member", exp: 1780000000 }`,
    language: "javascript",
    keyTakeaway: "A signed JWT guarantees tamper-evidence, not confidentiality—Base64URL payloads are readable by anyone."
  },
  {
    id: "backend-medium-003",
    number: 3,
    topic: "JWT & Stateful Sessions",
    question: "Why is `HS256` vs `RS256` (or `EdDSA`) an important choice in microservice architectures?",
    answer: "`HS256` uses a single symmetric shared secret for both signing and verifying tokens—every service that needs to verify a token must possess the secret, meaning any compromised service could also forge tokens. Asymmetric algorithms like `RS256` or `EdDSA` sign tokens using a private key kept solely on the Auth service and publish the public key (via JWKS) so downstream services can verify tokens without ever being able to mint them.",
    keyTakeaway: "Use asymmetric JWT signing (`RS256`/`EdDSA` + JWKS) in multi-service systems so consumers can verify without forging tokens."
  },
  {
    id: "backend-medium-004",
    number: 4,
    topic: "JWT & Stateful Sessions",
    question: "How does the short-lived Access Token + Refresh Token pattern balance security and usability?",
    answer: "Access tokens are kept short-lived (e.g., 5–15 minutes) and verified statelessly on every API call, limiting exposure if one leaks. Refresh tokens live longer (days/weeks), are stored securely (`HttpOnly`, `Secure` cookie or encrypted native storage), and are persisted server-side (hashed) so they can be exchanged at `/auth/refresh` for new access tokens—or revoked immediately on logout, password reset, or compromise.",
    keyTakeaway: "Pair short-lived stateless access tokens with revocable, server-tracked refresh tokens."
  },
  {
    id: "backend-medium-005",
    number: 5,
    topic: "JWT & Stateful Sessions",
    question: "What is Refresh Token Rotation with Reuse Detection, and how does it catch stolen refresh tokens?",
    answer: "With refresh token rotation, every time a client uses refresh token `R1` to obtain a new access token, the server invalidates `R1` and issues a fresh `R2` in the same token family. If an attacker or legitimate user later attempts to replay the already-used `R1`, the server detects token reuse and immediately revokes the entire token family, forcing a clean re-login.",
    code: `// Pseudocode for refresh token reuse detection
const stored = await db.refreshTokens.findByHash(hash(incomingToken));
if (!stored || stored.revokedAt) {
  if (stored) await db.refreshTokens.revokeFamily(stored.familyId);
  throw new UnauthorizedError("Refresh token reuse detected");
}`,
    language: "javascript",
    keyTakeaway: "Rotating refresh tokens on every use and revoking the token family on replay detects stolen tokens fast."
  },
  {
    id: "backend-medium-006",
    number: 6,
    topic: "JWT & Stateful Sessions",
    question: "What is the JWT `alg: none` vulnerability and why must libraries explicitly restrict allowed algorithms?",
    answer: "The JWT specification allows `\"alg\": \"none\"` for unsigned tokens. Vulnerable verification implementations that blindly read `header.alg` from the untrusted token accepted unsigned tokens as valid—or suffered key-confusion attacks where an `RS256` token was switched to `HS256` and signed using the publicly available RSA public key as the HMAC secret. Always pass an explicit `algorithms: [\"RS256\"]` allowlist to `jwt.verify()`.",
    code: `import jwt from "jsonwebtoken";

// Explicitly enforce expected algorithm and issuer/audience
const claims = jwt.verify(token, publicKey, {
  algorithms: ["RS256"],
  issuer: "https://auth.example.com",
  audience: "api.example.com"
});`,
    language: "javascript",
    keyTakeaway: "Always pass an explicit `algorithms` allowlist plus `issuer` and `audience` checks to `jwt.verify()`."
  },
  {
    id: "backend-medium-007",
    number: 7,
    topic: "JWT & Stateful Sessions",
    question: "How can you force-logout or revoke an active stateless JWT before its `exp` expires?",
    answer: "Because a pure JWT remains valid until `exp`, immediate revocation requires introducing a small piece of state: (1) keep access token TTLs short (5 minutes) and revoke the refresh token, (2) maintain a Redis deny-list of revoked `jti` (JWT ID) claims with TTL equal to remaining token lifetime, or (3) store a per-user `token_version` / `tokens_valid_after` timestamp in Redis and reject older `iat` claims.",
    code: `// Revoke a JWT by storing its jti in Redis until exp
const ttlSec = Math.max(1, claims.exp - Math.floor(Date.now() / 1000));
await redis.set(\`revoked:jti:\${claims.jti}\`, "1", "EX", ttlSec);`,
    language: "javascript",
    keyTakeaway: "Achieve immediate JWT revocation using short TTLs plus a `jti` Redis blocklist or per-user `token_version`."
  },
  {
    id: "backend-medium-008",
    number: 8,
    topic: "JWT & Stateful Sessions",
    question: "What is session fixation, and how do you prevent it in stateful authentication?",
    answer: "Session fixation occurs when an attacker tricks a victim into authenticating using a session ID already known to the attacker (e.g., pre-planted via cookie or URL), and the server keeps that exact same `sessionId` after login. Always regenerate a brand-new cryptographically random session ID (and invalidate the old anonymous session) immediately upon login or privilege elevation.",
    code: `// Express-session: regenerate session ID immediately on login
req.session.regenerate((err) => {
  if (err) return next(err);
  req.session.userId = user.id;
  req.session.save(() => res.json({ ok: true }));
});`,
    language: "javascript",
    keyTakeaway: "Regenerate the session identifier upon login or privilege change to defeat session fixation."
  },
  {
    id: "backend-medium-009",
    number: 9,
    topic: "JWT & Stateful Sessions",
    question: "Where should SPAs store authentication tokens: `localStorage` vs `HttpOnly` cookies?",
    answer: "`localStorage` is readable by any JavaScript running on the page, meaning a single XSS vulnerability (including a compromised third-party script) can exfiltrate all tokens silently. Storing tokens in `HttpOnly`, `Secure`, `SameSite=Lax` cookies prevents JavaScript access via XSS; pairing cookies with `SameSite` and CSRF protection (or using a BFF—Backend for Frontend proxy) gives far stronger browser security.",
    code: `res.cookie("access_token", jwtToken, {
  httpOnly: true,
  secure: true,
  sameSite: "lax",
  path: "/api"
});`,
    language: "javascript",
    keyTakeaway: "Prefer `HttpOnly; Secure; SameSite` cookies (often via a BFF) over `localStorage` to protect tokens from XSS theft."
  },
  {
    id: "backend-medium-010",
    number: 10,
    topic: "JWT & Stateful Sessions",
    question: "What are standard registered JWT claims (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`)?",
    answer: "`iss` identifies the issuing auth server; `sub` is the subject (user/service ID); `aud` specifies the intended recipient API(s) so tokens minted for Service A aren't accepted by Service B; `exp` is expiration epoch seconds; `nbf` (not before) marks earliest valid time; `iat` records issuance time; and `jti` gives a unique token ID useful for revocation and replay prevention.",
    code: `{
  "iss": "https://auth.example.com",
  "sub": "usr_42",
  "aud": "api.billing.example.com",
  "iat": 1778751000,
  "exp": 1778751900,
  "jti": "9c2e1f84-7b1a-4f3b-9a21-01a2b3c4d5e6"
}`,
    language: "json",
    keyTakeaway: "Validate `exp`, `iss`, and `aud` on every token so expired or cross-service tokens cannot be misused."
  },
  {
    id: "backend-medium-011",
    number: 11,
    topic: "JWT & Stateful Sessions",
    question: "What is sliding expiration vs absolute expiration for user sessions?",
    answer: "Sliding (inactivity) expiration extends the session's `expiresAt` forward each time the user makes an active request—keeping active users logged in while timing out idle ones. Absolute expiration caps the maximum total lifetime from initial login (e.g., 30 days) regardless of activity, ensuring stale compromised sessions eventually expire and users periodically re-verify credentials.",
    keyTakeaway: "Combine idle sliding timeouts with a hard absolute max lifetime for balanced security and UX."
  },
  {
    id: "backend-medium-012",
    number: 12,
    topic: "JWT & Stateful Sessions",
    question: "How does a JWKS (`/.well-known/jwks.json`) endpoint enable zero-downtime JWT signing key rotation?",
    answer: "The auth server publishes its active and recently retired public keys as JSON Web Key Sets (JWKS), each tagged with a Key ID (`kid`). Signed JWT headers include `kid` so verifying services fetch and cache the JWKS, match the token's `kid` to the right public key, and verify seamlessly—allowing the auth server to introduce a new signing key, wait for old tokens to expire, and then retire the old key with zero downtime.",
    code: `{
  "keys": [
    { "kty": "RSA", "kid": "key-2026-05", "use": "sig", "alg": "RS256", "n": "...", "e": "AQAB" }
  ]
}`,
    language: "json",
    keyTakeaway: "Use `kid` headers + cached JWKS endpoints to rotate asymmetric signing keys smoothly without invalidating active tokens."
  },
  {
    id: "backend-medium-013",
    number: 13,
    topic: "JWT & Stateful Sessions",
    question: "How should CSRF protection work when an API relies on cookies for authentication?",
    answer: "Because browsers automatically attach cookies to cross-origin requests, relying solely on cookies exposes state-changing endpoints unless mitigated. Combine `SameSite=Lax` (or `Strict`) cookies with a CSRF token pattern (synchronizer token or double-submit cookie verified via custom header like `X-CSRF-Token`), and avoid `GET` endpoints that mutate state. Also require `Content-Type: application/json` which triggers CORS preflight from cross-origins.",
    code: `app.use((req, res, next) => {
  if (["POST", "PUT", "PATCH", "DELETE"].includes(req.method)) {
    if (req.headers["x-csrf-token"] !== req.cookies["csrf_token"]) {
      return res.status(403).json({ error: "Invalid CSRF token" });
    }
  }
  next();
});`,
    language: "javascript",
    keyTakeaway: "Cookie-authenticated APIs need `SameSite` cookies plus custom-header CSRF tokens (or CORS-protected non-simple requests) on mutations."
  },
  {
    id: "backend-medium-014",
    number: 14,
    topic: "JWT & Stateful Sessions",
    question: "What causes 'clock skew' errors when validating JWT `exp` or `nbf`, and how do you handle it?",
    answer: "In distributed systems, servers' system clocks can drift slightly out of sync by a few seconds. A token issued on Server A might appear 'not yet valid' (`nbf`/`iat` in the future) or prematurely expired on Server B. Most JWT libraries accept a `clockTolerance` option (typically 5–30 seconds) alongside NTP synchronization across hosts.",
    code: `const claims = jwt.verify(token, publicKey, {
  algorithms: ["RS256"],
  clockTolerance: 15 // Allow up to 15 seconds of server clock drift
});`,
    language: "javascript",
    keyTakeaway: "Sync server clocks with NTP and allow a small `clockTolerance` (e.g., 10–30s) during JWT verification."
  },
  {
    id: "backend-medium-015",
    number: 15,
    topic: "JWT & Stateful Sessions",
    question: "Why can concurrent requests from a SPA trigger false-positive Refresh Token reuse detection, and how do you avoid it?",
    answer: "If a user opens a dashboard that fires 4 parallel API calls when the access token just expired, all 4 calls might simultaneously send the same refresh token `R1` to `/auth/refresh`. The first succeeds and rotates `R1 -> R2`; the remaining 3 look like replay attacks! Prevent this by deduplicating refresh calls on the client with a single in-flight promise AND/OR giving the backend a short grace window (e.g., 5–10s) where `R1` returns the already-minted `R2` idempotently.",
    keyTakeaway: "Deduplicate client refresh requests and optionally allow a brief server grace window for rotated tokens."
  },
  {
    id: "backend-medium-016",
    number: 16,
    topic: "JWT & Stateful Sessions",
    question: "Why shouldn't you put large permission lists or mutable profile data inside a JWT?",
    answer: "JWTs are sent in the `Authorization` header (or cookie) on *every* HTTP request; bloated claims inflate bandwidth and can exceed proxy header/cookie size limits (typically 4 KB for cookies, 8–16 KB for headers). Moreover, permissions embedded in a JWT go stale until the token expires. Keep JWTs minimal (`sub`, `scope`/roles, `exp`) and fetch fine-grained permissions from fast cache if needed.",
    keyTakeaway: "Keep JWT claims lean to avoid header/cookie bloat and stale authorization data."
  },
  {
    id: "backend-medium-017",
    number: 17,
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "What is the difference between OAuth 2.0 and OpenID Connect (OIDC)?",
    answer: "OAuth 2.0 is an *authorization* framework that lets a user grant a third-party app scoped access to resources via an Access Token without sharing their password. OpenID Connect (OIDC) is a thin *authentication* identity layer built on top of OAuth 2.0 that adds an `openid` scope, a standardized signed `id_token` (JWT containing user identity claims), and a `/userinfo` endpoint.",
    keyTakeaway: "OAuth 2.0 handles delegated authorization (Access Tokens); OIDC adds user authentication (`id_token`)."
  },
  {
    id: "backend-medium-018",
    number: 18,
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "How does the OAuth 2.0 Authorization Code flow with PKCE work, and why is PKCE required today?",
    answer: "In Authorization Code + PKCE, the client generates a random `code_verifier` and sends its SHA-256 hash (`code_challenge`) to `/authorize`. After user consent, the auth server redirects back with a short-lived `code`. The client exchanges `code` + original `code_verifier` at `/token` to receive tokens. PKCE prevents authorization code interception attacks—especially in public SPAs and mobile apps that cannot keep a `client_secret` confidential—and has superseded the deprecated Implicit flow.",
    code: `import crypto from "node:crypto";

const codeVerifier = crypto.randomBytes(32).toString("base64url");
const codeChallenge = crypto
  .createHash("sha256")
  .update(codeVerifier)
  .digest("base64url");`,
    language: "javascript",
    keyTakeaway: "Always use Authorization Code + PKCE (never Implicit flow) so intercepted auth codes cannot be exchanged without `code_verifier`."
  },
  {
    id: "backend-medium-019",
    number: 19,
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "What is the `state` parameter in OAuth 2.0, and what attack does it prevent?",
    answer: "The `state` parameter is a cryptographically random, session-bound opaque value generated by the client before redirecting to the OAuth provider and echoed back on the callback URL. When the callback arrives, the backend verifies `req.query.state` matches the value stored in the user's session—preventing Login CSRF attacks where an attacker forces a victim to link or log into the attacker's OAuth account.",
    code: `// OAuth callback: verify state matches the session-stored value
if (!req.query.state || req.query.state !== req.session.oauthState) {
  return res.status(403).json({ error: "Invalid OAuth state" });
}
delete req.session.oauthState;`,
    language: "javascript",
    keyTakeaway: "Verify a per-session random `state` value on OAuth callbacks to block Login CSRF."
  },
  {
    id: "backend-medium-020",
    number: 20,
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "When should you use the OAuth 2.0 `client_credentials` grant?",
    answer: "The `client_credentials` grant is used for machine-to-machine (M2M) communication where there is no human end-user involved—for example, a billing cron job or microservice authenticating to an internal API using its own `client_id` and `client_secret` (or mTLS certificate) to obtain a scoped access token.",
    keyTakeaway: "Use `client_credentials` exclusively for service-to-service (machine) authentication with no user context."
  },
  {
    id: "backend-medium-021",
    number: 21,
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "What is the difference between RBAC (Role-Based Access Control) and ABAC (Attribute-Based Access Control)?",
    answer: "RBAC assigns permissions to named roles (`admin`, `editor`, `viewer`) and assigns roles to users—simple to manage and audit for coarse permissions. ABAC evaluates dynamic attributes of the subject (department, clearance), resource (ownerId, status, sensitivity), action, and environment (time, IP, device) via policies (e.g., 'allow edit if `user.id === doc.ownerId && doc.status === \"draft\"`'). Most production backends combine RBAC for broad roles with ABAC/ownership checks for fine-grained rules.",
    code: `function canEditDocument(user, doc) {
  if (user.roles.includes("admin")) return true; // RBAC
  return doc.ownerId === user.id && doc.status !== "archived"; // ABAC
}`,
    language: "javascript",
    keyTakeaway: "Use RBAC for role-level capabilities and ABAC/ownership rules for dynamic, resource-specific policies."
  },
  {
    id: "backend-medium-022",
    number: 22,
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "What is ReBAC (Relationship-Based Access Control), and when does it fit better than RBAC?",
    answer: "ReBAC (popularized by Google Zanzibar / OpenFGA) models authorization as a graph of relationships between users and resources—such as `user:alice -> member -> group:eng -> editor -> folder:docs -> parent -> doc:spec`. It excels in collaborative SaaS apps (Google Drive, Slack, GitHub) with nested folders, teams, and shared permissions where flat RBAC roles quickly explode into unmaintainable custom roles.",
    keyTakeaway: "ReBAC evaluates graph relationships (team/folder inheritance) cleanly for collaborative multi-tenant apps."
  },
  {
    id: "backend-medium-023",
    number: 23,
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "Why should authorization middleware check granular *permissions* (scopes/capabilities) rather than hardcoding role names?",
    answer: "Hardcoding `if (user.role === \"admin\" || user.role === \"manager\")` scatters business policy across dozens of routes and breaks every time a new custom role is introduced. Mapping roles to fine-grained permissions (`invoices:read`, `invoices:refund`) and having routes check `requirePermission(\"invoices:refund\")` lets you evolve roles cleanly in one place.",
    code: `const requirePermission = (perm) => (req, res, next) => {
  if (!req.user?.permissions?.includes(perm)) {
    return res.status(403).json({ error: "Forbidden", missing: perm });
  }
  next();
};`,
    language: "javascript",
    keyTakeaway: "Check capability permissions (`invoices:refund`) in route middleware instead of hardcoding role names everywhere."
  },
  {
    id: "backend-medium-024",
    number: 24,
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "How do you prevent Cross-Tenant data leaks in a multi-tenant SaaS backend?",
    answer: "Never trust a client-supplied `tenantId` or `orgId` header/body alone; derive the active tenant strictly from the authenticated user's verified session/token membership. Enforce `tenant_id = $1` on every query (ideally via a tenant-scoped repository layer or PostgreSQL Row-Level Security policies), and include `tenant_id` in unique/composite indexes so cross-tenant reads or writes fail by design.",
    code: `// PostgreSQL Row-Level Security (RLS) policy for strict tenant isolation
psql -c "ALTER TABLE invoices ENABLE ROW LEVEL SECURITY; CREATE POLICY tenant_iso ON invoices USING (tenant_id = current_setting('app.tenant_id')::uuid);"`,
    language: "bash",
    keyTakeaway: "Derive tenant context from authenticated credentials and enforce `tenant_id` isolation at the data-access or Postgres RLS layer."
  },
  {
    id: "backend-medium-025",
    number: 25,
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "What is the `nonce` parameter in OpenID Connect (OIDC), and how does it differ from `state`?",
    answer: "While `state` binds the OAuth authorization request/callback to the user's browser session (preventing CSRF), `nonce` is a random value sent in the OIDC `/authorize` request and embedded inside the signed `id_token` returned by the identity provider. Verifying that `id_token.nonce` matches the session's stored nonce prevents `id_token` replay attacks.",
    code: `// Verify OIDC id_token nonce matches session nonce
if (idTokenClaims.nonce !== req.session.oidcNonce) {
  throw new UnauthorizedError("OIDC nonce mismatch");
}`,
    language: "javascript",
    keyTakeaway: "`state` protects the redirect callback against CSRF; `nonce` binds the `id_token` to the session against token replay."
  },
  {
    id: "backend-medium-026",
    number: 26,
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "What is token introspection (`RFC 7662`), and when is it used instead of local JWT validation?",
    answer: "Token introspection is an OAuth 2.0 endpoint (`POST /oauth/introspect`) where a resource server asks the authorization server whether an opaque (or revocable) token is currently active and what scopes/subject it belongs to. It enables instant revocation and keeps token internals opaque, at the cost of an extra network hop (often mitigated by short-lived local caching).",
    code: `const res = await fetch("https://auth.example.com/oauth/introspect", {
  method: "POST",
  headers: { "Content-Type": "application/x-www-form-urlencoded" },
  body: new URLSearchParams({ token, client_id: cid, client_secret: csec })
});
const { active, scope, sub } = await res.json();`,
    language: "javascript",
    keyTakeaway: "Use token introspection for opaque tokens or strict real-time revocation checks, cached briefly if latency-sensitive."
  },
  {
    id: "backend-medium-027",
    number: 27,
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "What is the Backend-for-Frontend (BFF) pattern for OAuth 2.0 in browser applications?",
    answer: "In the BFF pattern, a lightweight same-origin backend server handles the OAuth 2.0 code exchange, stores the access and refresh tokens server-side (or in encrypted `HttpOnly` cookies), and proxies API calls on the SPA's behalf. This keeps OAuth tokens completely out of browser JavaScript memory/`localStorage`, eliminating XSS token exfiltration risks.",
    keyTakeaway: "A BFF keeps OAuth access and refresh tokens out of browser JavaScript behind `HttpOnly` same-origin cookies."
  },
  {
    id: "backend-medium-028",
    number: 28,
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "What is mTLS (Mutual TLS) and how is it used in backend-to-backend authentication?",
    answer: "In standard TLS, only the server presents a certificate to prove its identity to the client. In mTLS, *both* the client and server exchange and verify X.509 certificates signed by a trusted Certificate Authority during the TLS handshake. mTLS provides strong cryptographic service identity for internal microservices, payment webhooks, and OAuth `client_credentials` without passing static bearer secrets.",
    keyTakeaway: "mTLS authenticates both client and server via X.509 certificates during the TLS handshake."
  },
  {
    id: "backend-medium-029",
    number: 29,
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "How should API keys for external developer integrations be designed, stored, and scoped?",
    answer: "Generate high-entropy API keys with a recognizable prefix (e.g., `pk_live_...` or `sk_test_...` plus a short key ID), show the raw secret only once at creation, and store only a SHA-256 (or HMAC) hash in the database. Attach explicit scopes, optional IP allowlists, and expiration dates, and support multiple active keys per account for zero-downtime key rotation.",
    code: `import crypto from "node:crypto";

const rawKey = \`sk_live_\${crypto.randomBytes(24).toString("base64url")}\`;
const keyHash = crypto.createHash("sha256").update(rawKey).digest("hex");
await db.apiKeys.insert({ keyPrefix: rawKey.slice(0, 14), keyHash, scopes: ["orders:read"] });`,
    language: "javascript",
    keyTakeaway: "Prefix API keys for clarity, store only their cryptographic hash, scope permissions tightly, and support dual-key rotation."
  },
  {
    id: "backend-medium-030",
    number: 30,
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "Why must OAuth `redirect_uri` validation use exact string matching rather than prefix or wildcard matching?",
    answer: "If an authorization server checks only `redirect_uri.startsWith(\"https://app.example.com\")`, an attacker can use open redirects or path traversal (`https://app.example.com/logout?next=https://evil.com`)—or register `https://app.example.com.evil.com`—to steal the authorization code or tokens. OAuth 2.0 best practices mandate exact byte-for-byte `redirect_uri` allowlist matching.",
    code: `const ALLOWED_REDIRECTS = new Set([
  "https://app.example.com/oauth/callback",
  "https://staging.example.com/oauth/callback"
]);
if (!ALLOWED_REDIRECTS.has(redirectUri)) {
  return res.status(400).json({ error: "Invalid redirect_uri" });
}`,
    language: "javascript",
    keyTakeaway: "Enforce exact-match allowlisting on OAuth `redirect_uri` values to prevent authorization code leakage."
  },
  {
    id: "backend-medium-031",
    number: 31,
    topic: "Transactions & Isolation Levels",
    question: "What are the three concurrency read phenomena: Dirty Read, Non-Repeatable Read, and Phantom Read?",
    answer: "A **Dirty Read** occurs when Transaction A reads uncommitted changes from Transaction B that might later roll back. A **Non-Repeatable Read** occurs when Transaction A reads the same row twice and sees different values because Transaction B committed an update in between. A **Phantom Read** occurs when Transaction A re-runs a range query (`WHERE age > 20`) and sees newly inserted or deleted rows committed by Transaction B.",
    keyTakeaway: "Dirty reads see uncommitted data; non-repeatable reads see changed rows; phantoms see newly inserted/deleted rows matching a range."
  },
  {
    id: "backend-medium-032",
    number: 32,
    topic: "Transactions & Isolation Levels",
    question: "How do the four SQL isolation levels (`READ UNCOMMITTED`, `READ COMMITTED`, `REPEATABLE READ`, `SERIALIZABLE`) compare?",
    answer: "`READ UNCOMMITTED` allows dirty, non-repeatable, and phantom reads (Postgres treats it as `READ COMMITTED`). `READ COMMITTED` (Postgres default) prevents dirty reads—each statement sees a snapshot of committed data as of statement start. `REPEATABLE READ` (MySQL InnoDB default) holds one transaction-wide snapshot so repeated reads stay consistent (and in Postgres via MVCC, also prevents phantom reads). `SERIALIZABLE` guarantees execution produces the same result as running transactions sequentially, aborting conflicting transactions with serialization errors.",
    keyTakeaway: "Higher isolation prevents more anomalies at the cost of lock contention or serialization retries."
  },
  {
    id: "backend-medium-033",
    number: 33,
    topic: "Transactions & Isolation Levels",
    question: "What is MVCC (Multi-Version Concurrency Control), and why does it prevent readers from blocking writers?",
    answer: "MVCC keeps multiple timestamped/versioned snapshots of rows instead of overwriting data in place. When a transaction modifies a row, it creates a new row version tagged with its transaction ID while active readers continue reading the committed version valid for their snapshot. Thus, `SELECT` queries never block `UPDATE`/`DELETE` and writers never block readers.",
    keyTakeaway: "MVCC gives each transaction a consistent row-version snapshot so readers and writers don't block each other."
  },
  {
    id: "backend-medium-034",
    number: 34,
    topic: "Transactions & Isolation Levels",
    question: "What is a 'lost update' race condition, and why doesn't `READ COMMITTED` prevent it?",
    answer: "A lost update happens when two requests read `balance = 100`, both compute `100 - 20 = 80` in app memory, and both write `80` back—one debit vanishes! Under `READ COMMITTED`, each `SELECT` and `UPDATE` runs fine individually, so no error is raised. Fix it with atomic SQL updates (`UPDATE accounts SET balance = balance - $1 WHERE id = $2 AND balance >= $1`), pessimistic locking (`SELECT ... FOR UPDATE`), or optimistic locking (version column).",
    code: `// Atomic conditional update prevents lost updates and negative balance
const { rowCount } = await client.query(
  "UPDATE accounts SET balance = balance - $1 WHERE id = $2 AND balance >= $1",
  [amount, accountId]
);
if (rowCount === 0) throw new ConflictError("Insufficient funds");`,
    language: "javascript",
    keyTakeaway: "Avoid read-modify-write in app memory; use atomic SQL expressions, `FOR UPDATE`, or optimistic version checks."
  },
  {
    id: "backend-medium-035",
    number: 35,
    topic: "Transactions & Isolation Levels",
    question: "Compare Optimistic Locking vs Pessimistic Locking (`SELECT ... FOR UPDATE`).",
    answer: "Pessimistic locking (`SELECT ... FOR UPDATE`) acquires a row lock up front inside a transaction, blocking concurrent writers until commit—best when contention is high and rollbacks are costly. Optimistic locking takes no DB locks during reads, includes a `version` (or `updated_at`) column, and executes `UPDATE ... SET version = version + 1 WHERE id = $1 AND version = $2`—ideal for low-contention web forms or long user think-times.",
    code: `// Optimistic concurrency control
const { rowCount } = await pool.query(
  "UPDATE documents SET body = $1, version = version + 1 WHERE id = $2 AND version = $3",
  [newBody, docId, expectedVersion]
);
if (rowCount === 0) return res.status(409).json({ error: "Document modified concurrently" });`,
    language: "javascript",
    keyTakeaway: "Use pessimistic locks (`FOR UPDATE`) for high contention and optimistic `version` checks for low contention."
  },
  {
    id: "backend-medium-036",
    number: 36,
    topic: "Transactions & Isolation Levels",
    question: "What does `SELECT ... FOR UPDATE SKIP LOCKED` do, and what backend problem does it solve?",
    answer: "`FOR UPDATE SKIP LOCKED` locks matching rows for the current transaction while immediately skipping any rows already locked by other concurrent transactions, instead of waiting. This makes PostgreSQL/MySQL an effective, race-free job queue where multiple workers can safely claim batches of pending jobs in parallel without blocking or double-processing.",
    code: `// Worker safely claims 5 unlocked pending jobs in PostgreSQL
const { rows } = await client.query(\`
  UPDATE jobs
  SET status = 'processing', locked_at = NOW()
  WHERE id IN (
    SELECT id FROM jobs
    WHERE status = 'pending'
    ORDER BY created_at ASC
    LIMIT 5
    FOR UPDATE SKIP LOCKED
  )
  RETURNING *;
\`);`,
    language: "javascript",
    keyTakeaway: "`FOR UPDATE SKIP LOCKED` lets multiple workers claim distinct rows concurrently without lock contention."
  },
  {
    id: "backend-medium-037",
    number: 37,
    topic: "Transactions & Isolation Levels",
    question: "What causes a database deadlock, and how should backend code handle it?",
    answer: "A deadlock occurs when Transaction A holds a lock on Row 1 and waits for Row 2, while Transaction B holds Row 2 and waits for Row 1—neither can proceed. Databases detect the cycle and abort one victim transaction with a deadlock error (`40P01` in Postgres). Prevent deadlocks by always locking resources in a deterministic order (e.g., sorted by `id ASC`), keep transactions short, and implement bounded retry logic for serialization/deadlock errors.",
    code: `// Always lock account IDs in ascending order during transfers to prevent deadlocks
const [firstId, secondId] = [fromId, toId].sort((a, b) => a - b);
await client.query("SELECT id FROM accounts WHERE id IN ($1, $2) ORDER BY id ASC FOR UPDATE", [
  firstId,
  secondId
]);`,
    language: "javascript",
    keyTakeaway: "Acquire locks in a consistent canonical order (e.g., sorted IDs) and retry transient deadlock/serialization failures."
  },
  {
    id: "backend-medium-038",
    number: 38,
    topic: "Transactions & Isolation Levels",
    question: "Why should you NEVER make external HTTP calls (like Stripe or SendGrid) inside an open database transaction?",
    answer: "External API calls take hundreds of milliseconds or can hang for 30+ seconds on timeouts. Holding a DB transaction open during network I/O pins a precious database connection from the pool and holds row locks the entire time—causing pool exhaustion and cascading timeouts for all other requests. Commit the DB state first (or use an Outbox row), and perform external calls outside the transaction.",
    keyTakeaway: "Keep DB transactions strictly in-database and brief; never wrap third-party HTTP calls inside a transaction."
  },
  {
    id: "backend-medium-039",
    number: 39,
    topic: "Transactions & Isolation Levels",
    question: "What is the 'write skew' anomaly, and which isolation level prevents it?",
    answer: "Write skew happens under Snapshot Isolation (`REPEATABLE READ` in Postgres) when two concurrent transactions read an overlapping set of rows, check an invariant (e.g., 'at least one doctor must stay on call'), and then update *disjoint* rows (Doctor A goes off call, Doctor B goes off call), violating the invariant together. Only `SERIALIZABLE` (or explicit row/table locking) prevents write skew.",
    code: `// Use SERIALIZABLE when checking multi-row invariants to prevent write skew
await client.query("BEGIN ISOLATION LEVEL SERIALIZABLE");
const { rows } = await client.query("SELECT COUNT(*)::int AS cnt FROM shifts WHERE on_call = true");
if (rows[0].cnt <= 1) throw new ConflictError("At least one doctor must stay on call");
await client.query("UPDATE shifts SET on_call = false WHERE doctor_id = $1", [doctorId]);
await client.query("COMMIT");`,
    language: "javascript",
    keyTakeaway: "Snapshot Isolation (`REPEATABLE READ`) prevents lost updates on the same row, but `SERIALIZABLE` is needed to block write skew across disjoint rows."
  },
  {
    id: "backend-medium-040",
    number: 40,
    topic: "Transactions & Isolation Levels",
    question: "How do `SAVEPOINT`s work inside a SQL transaction?",
    answer: "A `SAVEPOINT` creates a named rollback marker inside an ongoing transaction. If an optional or risky sub-step fails (e.g., inserting a duplicate tag), `ROLLBACK TO SAVEPOINT sp_name` undoes only the work after the savepoint while keeping earlier work in the outer transaction alive—especially important in PostgreSQL where any error aborts the entire transaction block unless caught by a savepoint.",
    code: `await client.query("SAVEPOINT sp_tag");
try {
  await client.query("INSERT INTO tags (name) VALUES ($1)", [tagName]);
} catch (err) {
  if (err.code === "23505") await client.query("ROLLBACK TO SAVEPOINT sp_tag");
  else throw err;
}`,
    language: "javascript",
    keyTakeaway: "Use `SAVEPOINT` to recover from expected sub-errors inside a transaction without rolling back the whole transaction."
  },
  {
    id: "backend-medium-041",
    number: 41,
    topic: "Transactions & Isolation Levels",
    question: "In Node.js (`pg` / Prisma), what subtle bug happens if you run transaction queries on `pool.query()` instead of a checked-out `client`?",
    answer: "`pool.query()` checks out an arbitrary connection from the pool per call. Running `BEGIN` on `pool.query()`, then `UPDATE` on `pool.query()`, then `COMMIT` on `pool.query()` can send those three statements to three different PostgreSQL connections—leaving the `BEGIN` connection dangling with an open idle transaction and running `UPDATE` autocommitted! Always acquire one dedicated `client = await pool.connect()` for the entire transaction and `release()` it in `finally`.",
    code: `const client = await pool.connect();
try {
  await client.query("BEGIN");
  await client.query("UPDATE accounts SET balance = balance - 50 WHERE id = $1", [fromId]);
  await client.query("UPDATE accounts SET balance = balance + 50 WHERE id = $1", [toId]);
  await client.query("COMMIT");
} catch (err) {
  await client.query("ROLLBACK");
  throw err;
} finally {
  client.release();
}`,
    language: "javascript",
    keyTakeaway: "Always execute `BEGIN`/`COMMIT`/`ROLLBACK` on a single dedicated pool client and release it in `finally`."
  },
  {
    id: "backend-medium-042",
    number: 42,
    topic: "Transactions & Isolation Levels",
    question: "Why are long-running 'idle in transaction' sessions dangerous in PostgreSQL?",
    answer: "An open transaction holds onto its MVCC snapshot and row locks. In PostgreSQL, `VACUUM` cannot reclaim dead row versions created after that transaction's snapshot started—causing rapid table bloat, degraded query speeds, lock queues piling up behind it, and exhausted connection pool slots. Set `idle_in_transaction_session_timeout` as a safety net.",
    keyTakeaway: "Open idle transactions block `VACUUM` and hold locks; always commit/rollback promptly and configure idle-in-transaction timeouts."
  },
  {
    id: "backend-medium-043",
    number: 43,
    topic: "Transactions & Isolation Levels",
    question: "How do PostgreSQL Advisory Locks (`pg_advisory_lock`) differ from normal row locks?",
    answer: "Advisory locks are application-defined cooperative locks identified by an arbitrary integer or two 32-bit keys rather than a physical table row. They are useful when coordinating exclusive work that doesn't correspond to an existing row (e.g., running a per-tenant sync job or preventing concurrent cron runs) without introducing Redis.",
    code: `// Acquire transaction-scoped advisory lock in PostgreSQL (auto-released on COMMIT/ROLLBACK)
await client.query("SELECT pg_advisory_xact_lock($1)", [tenantNumericId]);`,
    language: "javascript",
    keyTakeaway: "Use DB advisory locks for lightweight distributed coordination keyed by arbitrary IDs when no table row exists to lock."
  },
  {
    id: "backend-medium-044",
    number: 44,
    topic: "Transactions & Isolation Levels",
    question: "What is a Write-Ahead Log (WAL) and why is it critical for database durability and replication?",
    answer: "Before modifying data pages on disk, a database appends every change sequentially to an append-only Write-Ahead Log (WAL). Sequential disk appends are fast and crash-safe: if the server crashes before dirty memory pages flush to table files, recovery replays the WAL to restore committed transactions (`Durability`). The exact same WAL stream is also shipped to read replicas and CDC consumers.",
    keyTakeaway: "The WAL guarantees crash recovery (durability) with fast sequential writes and powers replication."
  },
  {
    id: "backend-medium-045",
    number: 45,
    topic: "Transactions & Isolation Levels",
    question: "When using `SERIALIZABLE` isolation, why must application code include a retry loop?",
    answer: "Unlike lock-based blocking, modern `SERIALIZABLE` implementations (such as PostgreSQL's Serializable Snapshot Isolation) monitor dependency cycles optimistically and abort one transaction with SQLSTATE `40001` (`serialization_failure`) when a conflict occurs. Callers must catch `40001` (and `40P01` deadlock) and safely retry the entire transaction function.",
    code: `async function runWithRetry(fn, maxRetries = 4) {
  for (let i = 0; i <= maxRetries; i++) {
    try {
      return await fn();
    } catch (err) {
      if ((err.code === "40001" || err.code === "40P01") && i < maxRetries) {
        await new Promise((r) => setTimeout(r, 20 * 2 ** i));
        continue;
      }
      throw err;
    }
  }
}`,
    language: "javascript",
    keyTakeaway: "`SERIALIZABLE` isolation trades lock blocking for `40001` aborts—wrap serializable transactions in an idempotent retry loop."
  },
  {
    id: "backend-medium-046",
    number: 46,
    topic: "Database Indexing & Query Tuning",
    question: "How do B-Tree indexes and Hash indexes differ, and when should you use each?",
    answer: "A B-Tree index stores keys in balanced sorted order (`O(log N)` lookup), supporting equality (`=`), range queries (`<`, `<=`, `>`, `>=`, `BETWEEN`), prefix `LIKE 'abc%'`, `ORDER BY`, and uniqueness constraints—making it the default general-purpose index. A Hash index maps keys via a hash function (`O(1)` average lookup) for equality (`=`) checks *only*; it cannot handle ranges, sorting, or prefix matches.",
    code: `-- B-Tree (default): supports =, <, >, BETWEEN, ORDER BY, prefix LIKE
psql -c "CREATE INDEX idx_orders_created ON orders (created_at DESC);"
-- Hash: supports equality (=) only
psql -c "CREATE INDEX idx_sessions_token_hash ON sessions USING HASH (token_hash);"`,
    language: "bash",
    keyTakeaway: "Use B-Tree as the default index for equality, ranges, sorting, and prefixes; Hash indexes only support `=` lookups."
  },
  {
    id: "backend-medium-047",
    number: 47,
    topic: "Database Indexing & Query Tuning",
    question: "What is the leftmost prefix rule for composite (multi-column) B-Tree indexes?",
    answer: "A composite index on `(tenant_id, status, created_at)` is sorted first by `tenant_id`, then by `status` within each tenant, then by `created_at`. It accelerates queries filtering on `(tenant_id)`, `(tenant_id, status)`, or `(tenant_id, status, created_at)`—but queries filtering only on `status` or `created_at` without `tenant_id` generally cannot use the B-Tree efficiently because `status` values are scattered across tenants.",
    code: `-- Composite index (tenant_id, status, created_at)
-- Fast: WHERE tenant_id = $1 AND status = 'open'
-- Slow (skips leftmost tenant_id): WHERE status = 'open'
psql -c "CREATE INDEX idx_tickets_tenant_status_created ON tickets (tenant_id, status, created_at DESC);"`,
    language: "bash",
    keyTakeaway: "Order composite index columns from leftmost equality filters to rightmost range/sort columns."
  },
  {
    id: "backend-medium-048",
    number: 48,
    topic: "Database Indexing & Query Tuning",
    question: "In a composite index, should equality columns come before range columns (`>`,`<`)?",
    answer: "Yes. Place equality predicates (`=`) first and range/inequality predicates (`>`, `<`, `BETWEEN`) last (the 'Equality before Range' rule). Once the index scan hits a range condition on column B, column C is no longer globally sorted across the matching range, preventing efficient use of column C for filtering or sorting.",
    code: `-- Query: WHERE user_id = $1 AND status = 'paid' AND created_at >= $2 ORDER BY created_at DESC
-- Optimal composite index: equality columns first, range/sort column last
psql -c "CREATE INDEX idx_orders_user_status_created ON orders (user_id, status, created_at DESC);"`,
    language: "bash",
    keyTakeaway: "Put equality columns before range/sort columns in composite indexes so the B-Tree stays contiguous."
  },
  {
    id: "backend-medium-049",
    number: 49,
    topic: "Database Indexing & Query Tuning",
    question: "What is a Covering Index (`INCLUDE`) and an Index-Only Scan?",
    answer: "Normally, an index scan finds matching row pointers and then performs extra random heap lookups to fetch columns not present in the index. A covering index includes all columns needed by the query (either as key columns or via `INCLUDE (col)` in PostgreSQL), enabling an **Index-Only Scan** that answers the query purely from the index without touching the main table heap.",
    code: `-- Covering index enables Index-Only Scan without touching the table heap
psql -c "CREATE INDEX idx_users_org_cover ON users (org_id) INCLUDE (email, display_name);"`,
    language: "bash",
    keyTakeaway: "Covering indexes (`INCLUDE`) satisfy queries directly from the index via Index-Only Scans, skipping table heap reads."
  },
  {
    id: "backend-medium-050",
    number: 50,
    topic: "Database Indexing & Query Tuning",
    question: "What is a Partial Index and when does it dramatically shrink index size?",
    answer: "A partial index indexes only rows satisfying a `WHERE` predicate—for example, `CREATE INDEX idx_jobs_pending ON jobs (created_at) WHERE status = 'pending'`. If 99% of millions of rows are `'completed'` and workers only ever query `'pending'` rows, the partial index stays tiny in RAM, accelerates lookups, and eliminates index write overhead on completed rows.",
    code: `-- Tiny index only for active soft-deleted=null emails or pending jobs
psql -c "CREATE UNIQUE INDEX uniq_active_email ON users (email) WHERE deleted_at IS NULL;"`,
    language: "bash",
    keyTakeaway: "Partial indexes (`WHERE ...`) keep indexes tiny and fast when queries repeatedly target a small active subset."
  },
  {
    id: "backend-medium-051",
    number: 51,
    topic: "Database Indexing & Query Tuning",
    question: "What is the N+1 query problem, and how do you spot and eliminate it?",
    answer: "The N+1 problem happens when code executes 1 query to fetch N parent records (e.g., 50 blog posts) and then loops to run N separate queries to fetch each post's author (`51` total round-trips). Eliminate it using a SQL `JOIN`, an `IN (...)` batch query (`WHERE id = ANY($1)`), ORM eager loading (`include` / `preload`), or DataLoader batching.",
    code: `// BAD: N+1 queries inside a loop
// for (const post of posts) { post.author = await db.findUser(post.authorId); }

// GOOD: Single batched query with ANY($1)
const authorIds = [...new Set(posts.map((p) => p.authorId))];
const { rows: authors } = await pool.query(
  "SELECT id, name FROM users WHERE id = ANY($1)",
  [authorIds]
);`,
    language: "javascript",
    keyTakeaway: "Replace per-row queries inside loops with `JOIN`s or a single `WHERE id = ANY($1)` / `IN` batch query."
  },
  {
    id: "backend-medium-052",
    number: 52,
    topic: "Database Indexing & Query Tuning",
    question: "What is the difference between `EXPLAIN` and `EXPLAIN ANALYZE`?",
    answer: "`EXPLAIN` displays the query planner's *estimated* execution plan (Sequential Scan vs Index Scan, estimated cost and row counts) without running the query. `EXPLAIN ANALYZE` actually *executes* the query and reports real execution times, actual row counts, loops, and buffer hits—exposing stale statistics where estimated rows diverge wildly from actual rows. (Wrap `EXPLAIN ANALYZE` on writes inside a `BEGIN; ... ROLLBACK;` block!)",
    code: `-- Inspect actual runtime timings and row estimates safely
psql -c "BEGIN; EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM orders WHERE user_id = 42; ROLLBACK;"`,
    language: "bash",
    keyTakeaway: "`EXPLAIN` shows planner estimates; `EXPLAIN ANALYZE` runs the query to reveal actual timings and row-estimate mismatches."
  },
  {
    id: "backend-medium-053",
    number: 53,
    topic: "Database Indexing & Query Tuning",
    question: "Why does wrapping an indexed column in a function like `WHERE LOWER(email) = $1` bypass a regular index?",
    answer: "A standard B-Tree index stores raw `email` values, not `LOWER(email)` outputs, so the query planner cannot search the sorted index and falls back to a sequential table scan. Fix this either by creating an **expression/functional index** (`CREATE INDEX ON users (LOWER(email))`), normalizing values on write, or using case-insensitive types (`citext` / case-insensitive collation).",
    code: `-- Functional index matching LOWER(email) queries
psql -c "CREATE INDEX idx_users_lower_email ON users (LOWER(email));"`,
    language: "bash",
    keyTakeaway: "Functions on indexed columns prevent normal index usage unless you build a matching functional index."
  },
  {
    id: "backend-medium-054",
    number: 54,
    topic: "Database Indexing & Query Tuning",
    question: "What are the downsides of adding too many indexes to a table?",
    answer: "Every index speeds up matching reads at the direct expense of writes (`INSERT`, `UPDATE`, `DELETE`) because the database must update every affected index tree and write more WAL records. Excess indexes also consume RAM (competing with hot data in the buffer pool) and disk space, and prevent HOT (Heap-Only Tuple) updates in PostgreSQL when indexed columns are modified.",
    keyTakeaway: "Indexes accelerate reads but slow down writes and consume RAM—index only proven query patterns."
  },
  {
    id: "backend-medium-055",
    number: 55,
    topic: "Database Indexing & Query Tuning",
    question: "Why might the query planner choose a Sequential Scan even when an index exists on that column?",
    answer: "Index scans involve random I/O (jumping between index pages and table heap pages). When a table is very small (fits in 1–2 pages) or the query has low selectivity (e.g., `WHERE status = 'active'` matches 80% of rows), reading the whole table sequentially is faster than chasing pointers through an index—so the cost-based optimizer intentionally picks `Seq Scan`.",
    keyTakeaway: "Planners prefer `Seq Scan` over `Index Scan` on tiny tables or low-selectivity filters matching a large share of rows."
  },
  {
    id: "backend-medium-056",
    number: 56,
    topic: "Database Indexing & Query Tuning",
    question: "What is a GIN index in PostgreSQL, and when do you use it instead of a B-Tree?",
    answer: "A GIN (Generalized Inverted Index) maps elements inside composite values—such as JSONB keys/values, array elements (`tags TEXT[]`), or `tsvector` full-text search lexemes—to the rows containing them. A B-Tree only indexes whole scalar values, whereas GIN makes queries like `tags @> ARRAY['node']` or `metadata @> '{\"plan\":\"pro\"}'` blazingly fast.",
    code: `-- GIN index for fast JSONB containment (@>) and array overlap (&&)
psql -c "CREATE INDEX idx_events_meta_gin ON events USING GIN (metadata);"`,
    language: "bash",
    keyTakeaway: "Use GIN indexes for JSONB containment, array membership, and full-text search where B-Trees fall short."
  },
  {
    id: "backend-medium-057",
    number: 57,
    topic: "Database Indexing & Query Tuning",
    question: "How does `CREATE INDEX CONCURRENTLY` avoid production outages when adding indexes to large tables?",
    answer: "A standard `CREATE INDEX` acquires a `SHARE` lock that blocks all `INSERT`, `UPDATE`, and `DELETE` writes on the table until the index finishes building—which can stall production for minutes on big tables. `CREATE INDEX CONCURRENTLY` scans the table in multiple passes without blocking concurrent reads or writes, taking slightly longer in exchange for zero write downtime.",
    code: `-- Zero-downtime index creation in PostgreSQL
psql -c "CREATE INDEX CONCURRENTLY idx_events_org_created ON events (org_id, created_at DESC);"`,
    language: "bash",
    keyTakeaway: "Always use `CREATE INDEX CONCURRENTLY` (or MySQL `ALGORITHM=INPLACE, LOCK=NONE`) on live production tables."
  },
  {
    id: "backend-medium-058",
    number: 58,
    topic: "Database Indexing & Query Tuning",
    question: "Why can `SELECT COUNT(*)` be slow on large PostgreSQL/InnoDB tables, and how do backends work around it?",
    answer: "Under MVCC, different concurrent transactions see different row visibility, so Postgres and MySQL InnoDB cannot maintain a single global row counter—`SELECT COUNT(*)` must scan the table or a covering index. Workarounds include cursor pagination (`hasMore` without totals), reading planner estimates (`pg_class.reltuples`) for approximate counts, or maintaining trigger/cache-updated summary counters.",
    keyTakeaway: "MVCC forces exact `COUNT(*)` to scan matching rows; use approximate counts or cursor `hasMore` at scale."
  },
  {
    id: "backend-medium-059",
    number: 59,
    topic: "Database Indexing & Query Tuning",
    question: "What causes PostgreSQL `VACUUM` / `ANALYZE` to matter for query performance?",
    answer: "In PostgreSQL MVCC, `UPDATE` and `DELETE` leave behind dead tuple versions rather than overwriting in place. Autovacuum reclaims dead tuple space (preventing table/index bloat and transaction ID wraparound), while `ANALYZE` updates column value histograms and statistics used by the query planner to pick optimal join orders and index scans.",
    keyTakeaway: "Keep autovacuum and `ANALYZE` healthy so dead tuples don't bloat tables and planner statistics stay accurate."
  },
  {
    id: "backend-medium-060",
    number: 60,
    topic: "Database Indexing & Query Tuning",
    question: "How do Implicit Type Conversions break index usage in SQL?",
    answer: "If a column `phone` is `VARCHAR` (indexed) and a query passes an integer `WHERE phone = 5551234`, the database may implicitly cast the *column* `phone::int = 5551234` for every row—invalidating the `VARCHAR` B-Tree index and triggering a sequential scan. Always match parameter types strictly to column types.",
    code: `// Match VARCHAR column type explicitly so Postgres doesn't cast the indexed column
const { rows } = await pool.query(
  "SELECT id FROM accounts WHERE account_code = $1",
  [String(req.params.code)]
);`,
    language: "javascript",
    keyTakeaway: "Ensure query parameter types match column types exactly so implicit casts don't bypass indexes."
  },
  {
    id: "backend-medium-061",
    number: 61,
    topic: "Connection Pooling & DB Scaling",
    question: "Why do backends use database connection pooling instead of opening a new connection per HTTP request?",
    answer: "Opening a database connection requires a TCP handshake, TLS negotiation, authentication, and spawning a backend process/thread (especially expensive in PostgreSQL, where each connection allocates several MB of RAM). Connection pooling maintains a bounded set of warm, reusable connections in memory so HTTP requests borrow a connection in microseconds and return it immediately after the query.",
    code: `import pg from "pg";

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,                      // cap connections per app instance
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 2_000 // fail fast instead of hanging forever
});`,
    language: "javascript",
    keyTakeaway: "Connection pools eliminate per-request TCP/TLS/auth overhead and protect the DB from connection exhaustion."
  },
  {
    id: "backend-medium-062",
    number: 62,
    topic: "Connection Pooling & DB Scaling",
    question: "Why is setting a very large DB connection pool size (e.g., `max: 200` per Node instance) often counterproductive?",
    answer: "More connections do not mean more throughput once CPU cores and disk I/O saturate. Hundreds of active database connections cause severe OS context-switching, CPU cache thrashing, and lock contention—plus `N_instances * pool_max` quickly exceeds `max_connections` on the DB server. Optimal pool sizes are surprisingly small (typically `(2 * CPU_cores) + effective_spindle_count`, often 10–30 per DB).",
    keyTakeaway: "Keep per-instance pool sizes modest; use external poolers like PgBouncer when scaling across many app replicas or serverless functions."
  },
  {
    id: "backend-medium-063",
    number: 63,
    topic: "Connection Pooling & DB Scaling",
    question: "What problem does PgBouncer (or RDS Proxy) solve, and how does Transaction Pooling differ from Session Pooling?",
    answer: "When scaling horizontally to dozens of containers or serverless functions, each instance's local pool adds up and overwhelms PostgreSQL's connection limit. PgBouncer multiplexes thousands of client connections onto a small pool of real DB connections. In **Session mode**, a DB connection stays pinned for the client's whole session; in **Transaction mode**, the DB connection is returned to the pool right after `COMMIT`/`ROLLBACK`, multiplying concurrency (with the caveat that session-level `SET` or prepared statements require special care).",
    keyTakeaway: "PgBouncer Transaction Pooling lets thousands of app/serverless clients share a small, optimal set of real PostgreSQL connections."
  },
  {
    id: "backend-medium-064",
    number: 64,
    topic: "Connection Pooling & DB Scaling",
    question: "What happens if an app forgets to release a borrowed pool connection (`client.release()`) on an error path?",
    answer: "If `pool.connect()` is called without `try { ... } finally { client.release(); }`, an exception leaks that connection permanently. Once `max` connections leak, every subsequent DB call blocks waiting for a free connection until `connectionTimeoutMillis` triggers—taking the entire service down. Always release clients in `finally`.",
    keyTakeaway: "Always pair `pool.connect()` with `client.release()` inside a `finally` block to prevent connection leaks."
  },
  {
    id: "backend-medium-065",
    number: 65,
    topic: "Connection Pooling & DB Scaling",
    question: "Why should backend DB pools configure both `connectionTimeoutMillis` and `statement_timeout`?",
    answer: "Without `connectionTimeoutMillis`, requests wait indefinitely when the pool is saturated, piling up open HTTP sockets until the server runs out of memory. Without a DB `statement_timeout` (e.g., 5–10s), a runaway missing-index query can hold locks and consume CPU for hours. Failing fast lets circuit breakers trip and protects overall system stability.",
    code: `// Set per-session statement timeout (e.g., 5 seconds) in PostgreSQL pool
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 2000,
  options: "-c statement_timeout=5000 -c idle_in_transaction_session_timeout=10000"
});`,
    language: "javascript",
    keyTakeaway: "Set pool acquire timeouts and DB `statement_timeout` so slow queries fail fast instead of causing cascading stalls."
  },
  {
    id: "backend-medium-066",
    number: 66,
    topic: "Connection Pooling & DB Scaling",
    question: "How do Read Replicas scale read-heavy databases, and what is Replication Lag?",
    answer: "A primary database handles all writes (`INSERT`/`UPDATE`/`DELETE`) and streams WAL changes asynchronously to one or more Read Replicas that serve `SELECT` traffic (dashboards, search, public feeds). Because replication is asynchronous, a replica may trail the primary by milliseconds to seconds (**replication lag**)—meaning a write followed immediately by a replica read can temporarily return stale data.",
    keyTakeaway: "Read replicas offload read load from the primary, but asynchronous replication lag means reads can be slightly stale."
  },
  {
    id: "backend-medium-067",
    number: 67,
    topic: "Connection Pooling & DB Scaling",
    question: "How do you solve the 'read-your-own-writes' consistency bug when using Read Replicas?",
    answer: "If a user updates their profile on the primary and immediately reloads from a lagging replica, they see old data and think the save failed. Mitigate this by: (1) routing that user's reads to the primary for a short window (e.g., 5 seconds via a sticky cookie/cache flag) after a write, (2) returning the updated entity directly from the write response, or (3) tracking WAL LSN positions and waiting/routing until the replica catches up.",
    keyTakeaway: "Fix read-your-own-writes after mutations by pinning the user briefly to the primary or returning mutated state directly."
  },
  {
    id: "backend-medium-068",
    number: 68,
    topic: "Connection Pooling & DB Scaling",
    question: "What is database table partitioning (e.g., range partitioning by `created_at`), and when does it help?",
    answer: "Declarative partitioning splits one logical table (e.g., `audit_logs` with 500M rows) into smaller physical child tables by month or tenant hash while keeping a single queryable parent interface. Queries filtering by the partition key prune irrelevant partitions, indexes stay small enough to fit in RAM, and archiving old data becomes an instant `DROP TABLE` / `DETACH PARTITION` instead of an expensive `DELETE`.",
    keyTakeaway: "Partition huge time-series/log tables by date so queries prune old partitions and retention drops are instant."
  },
  {
    id: "backend-medium-069",
    number: 69,
    topic: "Connection Pooling & DB Scaling",
    question: "Why does Vertical Scaling eventually hit a wall compared to Read Replicas or Sharding?",
    answer: "Vertical scaling (bigger CPU/RAM/NVMe on a single DB node) is the simplest first step because it preserves single-node ACID joins and zero code changes. However, hardware hits physical and cost ceilings (nonlinear cloud pricing, single-node write I/O limits, longer failover recovery times, and no multi-region write locality), forcing horizontal techniques like read replicas, caching, or sharding.",
    keyTakeaway: "Scale vertically + optimize queries/caching first; introduce read replicas and sharding only when single-node limits are reached."
  },
  {
    id: "backend-medium-070",
    number: 70,
    topic: "Connection Pooling & DB Scaling",
    question: "What happens during a database failover from Primary to Standby, and why must app connection pools handle DNS/read-only errors?",
    answer: "When a primary fails and a standby is promoted, the endpoint DNS switches (within its TTL) or virtual IP moves, and existing TCP sockets to the old primary break—or worse, reconnect briefly to a read-only node returning `cannot execute INSERT in a read-only transaction`. App pools must keep DNS cache TTLs low, detect read-only/fatal connection errors, discard bad connections, and reconnect with bounded backoff.",
    keyTakeaway: "Ensure connection pools drop broken/read-only connections and re-resolve DNS cleanly during DB failovers."
  },
  {
    id: "backend-medium-071",
    number: 71,
    topic: "Redis Caching Patterns",
    question: "How does the Cache-Aside (Lazy Loading) pattern work, and what are its pros and cons?",
    answer: "In Cache-Aside, the application checks Redis first (`GET key`). On a cache hit, it returns the cached data immediately. On a cache miss, it queries the database, writes the result into Redis with a TTL (`SET key val EX 300`), and returns it. Pros: only requested data gets cached, and Redis failure falls back gracefully to the DB. Cons: first request incurs a cache-miss penalty, and cached data can go stale until TTL expires or explicit invalidation runs.",
    code: `async function getUserProfile(userId) {
  const key = \`user:\${userId}\`;
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  const user = await db.users.findById(userId);
  if (user) await redis.set(key, JSON.stringify(user), "EX", 300);
  return user;
}`,
    language: "javascript",
    keyTakeaway: "Cache-Aside loads data on demand on cache misses and pairs well with TTLs and explicit write invalidation."
  },
  {
    id: "backend-medium-072",
    number: 72,
    topic: "Redis Caching Patterns",
    question: "Compare Write-Through, Write-Behind (Write-Back), and Write-Around caching.",
    answer: "**Write-Through** updates the cache and database synchronously together on every write—keeping cache fresh at the cost of higher write latency and caching rarely read writes. **Write-Behind** writes to cache immediately and flushes asynchronously to the DB in batches—ultra-fast writes, but risks data loss if the cache crashes before flushing. **Write-Around** writes straight to the DB (and deletes/skips the cache), letting only read-hot items populate the cache via Cache-Aside.",
    keyTakeaway: "Write-Through favors freshness, Write-Behind favors write throughput (with durability risk), and Write-Around avoids polluting cache."
  },
  {
    id: "backend-medium-073",
    number: 73,
    topic: "Redis Caching Patterns",
    question: "Why is deleting (`DEL`) a cache key after a database update usually safer than overwriting (`SET`) the cache?",
    answer: "If two concurrent writes `W1` and `W2` update the DB (`W1` commits first, `W2` commits second), but their cache `SET` calls arrive out of order (`W2` writes cache first, then `W1` overwrites cache), the cache gets stuck holding stale `W1` data! Deleting the cache key (`DEL`) after DB commit forces the next reader to reload the latest committed value cleanly (or use versioned keys).",
    code: `async function updateUserEmail(userId, email) {
  await db.users.update(userId, { email });
  await redis.del(\`user:\${userId}\`); // Invalidate instead of overwriting to avoid race
}`,
    language: "javascript",
    keyTakeaway: "Prefer invalidating (`DEL`) cache keys on writes instead of `SET`ting new values to avoid out-of-order stale cache races."
  },
  {
    id: "backend-medium-074",
    number: 74,
    topic: "Redis Caching Patterns",
    question: "What is a Cache Stampede (Thundering Herd), and how do you prevent it?",
    answer: "A Cache Stampede occurs when a heavily requested cache key expires (or a cold cache starts) and hundreds of concurrent requests simultaneously see a cache miss and hammer the database with the exact same expensive query. Prevent it using: (1) request coalescing / single-flight locks (one worker recomputes while others wait briefly), (2) probabilistic early expiration (refreshing slightly before TTL), or (3) jittered TTLs.",
    code: `// Adding random jitter prevents thousands of keys from expiring at the exact same second
const baseTtl = 300;
const jitter = Math.floor(Math.random() * 60);
await redis.set(cacheKey, payload, "EX", baseTtl + jitter);`,
    language: "javascript",
    keyTakeaway: "Prevent cache stampedes with single-flight mutexes/coalescing, staggered jittered TTLs, or background refresh."
  },
  {
    id: "backend-medium-075",
    number: 75,
    topic: "Redis Caching Patterns",
    question: "What is Cache Penetration (Cache Miss Attack), and how do negative caching and Bloom filters stop it?",
    answer: "Cache Penetration happens when attackers or buggy clients repeatedly query nonexistent IDs (e.g., `/users/nonexistent-999999`). Because nothing exists in the DB, nothing gets cached, so every request bypasses Redis and hits the database! Stop it by **negative caching** (caching `\"NULL\"` markers with a short TTL like 30–60s) or checking a **Bloom Filter** in front of the cache to reject impossible keys in `O(1)` memory.",
    code: `const cached = await redis.get(key);
if (cached === "__NULL__") return null; // Negative cache hit prevents DB query
if (cached) return JSON.parse(cached);

const user = await db.users.findById(id);
await redis.set(key, user ? JSON.stringify(user) : "__NULL__", "EX", user ? 300 : 45);`,
    language: "javascript",
    keyTakeaway: "Cache misses for nonexistent keys (`negative caching`) or guard lookups with a Bloom filter to stop Cache Penetration."
  },
  {
    id: "backend-medium-076",
    number: 76,
    topic: "Redis Caching Patterns",
    question: "What is Cache Avalanche, and how does TTL jitter mitigate it?",
    answer: "Cache Avalanche occurs when a large batch of keys (e.g., seeded during a nightly warm-up) share the exact same expiration TTL and expire simultaneously—or when the Redis cluster restarts empty—sending a sudden tsunami of DB queries that crashes the database. Adding random jitter to TTLs (`base + rand(0, 60s)`), maintaining Redis persistence/replicas, and circuit-breaking DB load prevent avalanches.",
    keyTakeaway: "Add random jitter to cache TTLs so bulk-loaded keys don't all expire at the same instant."
  },
  {
    id: "backend-medium-077",
    number: 77,
    topic: "Redis Caching Patterns",
    question: "Which Redis eviction policies (`maxmemory-policy`) should you choose for a pure cache vs a session/rate-limit store?",
    answer: "For a pure cache where evicted items can be recomputed from the DB, `allkeys-lru` (or `allkeys-lfu` for skewed popularity) evicts least-recently/frequently used keys smoothly when `maxmemory` is reached. For a store holding critical non-recoverable data like user sessions alongside cache keys, use `volatile-lru` (only evicts keys with a TTL) or `noeviction` on a dedicated Redis instance so active sessions aren't silently dropped.",
    keyTakeaway: "Use `allkeys-lru`/`lfu` for pure caches, and isolate critical session/queue Redis instances with `noeviction`."
  },
  {
    id: "backend-medium-078",
    number: 78,
    topic: "Redis Caching Patterns",
    question: "Why should you NEVER run `KEYS *` in a production Redis instance, and what should you use instead?",
    answer: "Redis executes commands on a single main thread. `KEYS *` scans the *entire* keyspace in one blocking `O(N)` operation—freezing Redis for seconds on millions of keys and causing timeouts across all clients. Always use `SCAN` (cursor-based incremental iteration with `COUNT`), which yields between small batches without blocking the server.",
    code: `# Never: redis-cli KEYS "session:*"
# Always use SCAN to iterate safely without blocking Redis
redis-cli --scan --pattern "session:*"`,
    language: "bash",
    keyTakeaway: "Replace blocking `KEYS` commands in Redis with incremental `SCAN` iteration."
  },
  {
    id: "backend-medium-079",
    number: 79,
    topic: "Redis Caching Patterns",
    question: "How do Redis Pipelines and Lua Scripts improve performance and atomicity?",
    answer: "**Pipelining** batches multiple independent Redis commands into a single network round-trip (`RTT`), drastically boosting throughput when fetching or updating many keys. **Lua scripts** (`EVAL` / `EVALSHA`) execute multi-step read-check-write logic atomically inside Redis's single thread with zero race conditions and only one network round-trip.",
    keyTakeaway: "Use Redis pipelines to slash network round-trips, and Lua scripts for atomic multi-step Redis mutations."
  },
  {
    id: "backend-medium-080",
    number: 80,
    topic: "Redis Caching Patterns",
    question: "What are Redis persistence options (`RDB` vs `AOF`), and what happens if neither is enabled?",
    answer: "`RDB` takes periodic point-in-time binary snapshots (fast restarts, compact files, but loses writes since the last snapshot). `AOF` (Append-Only File) logs every write command (with `appendfsync everysec` losing at most ~1 second on crash). Pure caches often disable persistence for max speed; session/queue Redis instances usually enable `AOF` + `RDB` or replication.",
    keyTakeaway: "`RDB` gives fast point-in-time snapshots; `AOF` logs every write for minimal data loss."
  },
  {
    id: "backend-medium-081",
    number: 81,
    topic: "Redis Caching Patterns",
    question: "When should you use a Redis `Hash` vs a serialized JSON `String`?",
    answer: "A serialized JSON `String` is simple and great when you always read/write the whole object in one shot and compress or store nested structures. A Redis `Hash` (`HSET user:42 name Ada role admin`) shines when you need atomic field-level reads (`HGET`) or increments (`HINCRBY user:42 loginCount 1`) without deserializing, modifying, and re-serializing the entire JSON blob.",
    keyTakeaway: "Use JSON strings for whole-object reads; use Redis `Hash` when updating or reading individual fields atomically."
  },
  {
    id: "backend-medium-082",
    number: 82,
    topic: "Redis Caching Patterns",
    question: "What is a 'hot key' problem in Redis, and how can you mitigate it?",
    answer: "A hot key happens when one viral key (e.g., celebrity profile or global config) receives tens or hundreds of thousands of reads per second—saturating the single Redis shard owning that hash slot even though the rest of the cluster is idle. Mitigate it with a tiny in-process L1 memory cache (e.g., 1–5s TTL in Node) or by replicating the hot key across `N` suffixed keys (`key:0`..`key:9`) read randomly.",
    keyTakeaway: "Protect Redis shards from viral hot keys using short-lived local L1 in-memory caches or sharded key replicas."
  },
  {
    id: "backend-medium-083",
    number: 83,
    topic: "Rate Limiting Algorithms",
    question: "How does the Fixed Window Counter rate-limiting algorithm work, and what is its edge-burst flaw?",
    answer: "Fixed Window Counter divides time into discrete buckets (e.g., `12:00–12:01`) and increments a Redis counter `INCR key` with `EXPIRE 60`. It is simple and memory-efficient, but suffers from a boundary burst flaw: if the limit is 100 req/min, a client can send 100 requests at `12:00:59` and 100 more at `12:01:01`—achieving 200 requests in 2 seconds across the boundary.",
    keyTakeaway: "Fixed window counters are trivial with Redis `INCR`+`EXPIRE`, but allow 2x bursts across window boundaries."
  },
  {
    id: "backend-medium-084",
    number: 84,
    topic: "Rate Limiting Algorithms",
    question: "How does the Token Bucket algorithm work, and why is it widely used by APIs like Stripe and AWS?",
    answer: "A Token Bucket holds up to `capacity` tokens and refills at a steady `refillRate` tokens/second. Each incoming request consumes 1 (or more) tokens; if tokens are available, it succeeds, otherwise it is rejected (`429`). Token Bucket naturally permits controlled short bursts (up to `capacity`) while enforcing a long-term average rate, and stores only 2 numbers (`tokens`, `lastRefillTs`) per key.",
    code: `// Token Bucket refill math (execute atomically via Redis Lua in production)
function allowRequest(bucket, nowMs, capacity = 10, refillPerSec = 2) {
  const elapsedSec = (nowMs - bucket.lastRefillMs) / 1000;
  bucket.tokens = Math.min(capacity, bucket.tokens + elapsedSec * refillPerSec);
  bucket.lastRefillMs = nowMs;
  if (bucket.tokens < 1) return false;
  bucket.tokens -= 1;
  return true;
}`,
    language: "javascript",
    keyTakeaway: "Token Bucket enforces a steady average rate while gracefully allowing bounded bursts with `O(1)` state per user."
  },
  {
    id: "backend-medium-085",
    number: 85,
    topic: "Rate Limiting Algorithms",
    question: "How do Sliding Window Log and Sliding Window Counter fix the Fixed Window boundary burst problem?",
    answer: "**Sliding Window Log** stores every request timestamp in a Redis Sorted Set (`ZADD`/`ZREMRANGEBYSCORE`/`ZCARD`), giving exact accuracy at higher `O(N)` memory cost per user. **Sliding Window Counter** approximates the sliding window in `O(1)` memory by combining the previous window's count weighted by overlap percentage plus the current window's count (e.g., `prevCount * (1 - elapsedFraction) + currCount`).",
    keyTakeaway: "Sliding Window Counter prevents boundary bursts with `O(1)` memory using a weighted blend of current and previous windows."
  },
  {
    id: "backend-medium-086",
    number: 86,
    topic: "Rate Limiting Algorithms",
    question: "How does the Leaky Bucket algorithm differ from Token Bucket?",
    answer: "Token Bucket allows bursts up to bucket capacity as long as tokens exist, making it ideal for user-facing APIs. Leaky Bucket models a FIFO queue draining at a strictly constant outflow rate—smoothing spiky traffic into a flat, uniform stream (and dropping/rejecting requests once the queue is full). It is ideal for protecting fragile downstream systems or shaping outbound webhook delivery rates.",
    keyTakeaway: "Token Bucket permits controlled bursts; Leaky Bucket smooths bursts into a strictly constant output rate."
  },
  {
    id: "backend-medium-087",
    number: 87,
    topic: "Rate Limiting Algorithms",
    question: "Why must distributed rate limiters execute their read-check-increment logic in a Redis Lua script?",
    answer: "If two API servers simultaneously run `GET count`, see `99` (under limit `100`), and both run `INCR count`, both requests slip through (race condition). Putting the check-and-update inside a single Redis Lua script makes the operation atomic across all app instances.",
    keyTakeaway: "Use atomic Redis Lua scripts (or `INCR` first, then check) so concurrent servers don't race past rate limits."
  },
  {
    id: "backend-medium-088",
    number: 88,
    topic: "Rate Limiting Algorithms",
    question: "When rate-limiting in production, should you fail open or fail closed if Redis becomes unreachable?",
    answer: "For general API rate limiting, most teams **fail open** (bypass the rate limiter, log/alert loudly, and let requests hit the API) so a Redis hiccup doesn't cause a total site outage. For security-critical endpoints (like brute-force OTP/login protection or billing quotas), you may fall back to an in-memory per-instance limiter or **fail closed** depending on risk tolerance.",
    keyTakeaway: "Fail open (or fall back to local memory) for general traffic limits; protect critical auth endpoints carefully."
  },
  {
    id: "backend-medium-089",
    number: 89,
    topic: "Rate Limiting Algorithms",
    question: "Why is rate limiting solely by `req.ip` insufficient behind proxies, NATs, and authenticated APIs?",
    answer: "Behind a reverse proxy or CDN, `req.ip` is the proxy's IP unless `trust proxy` is configured carefully to read the trusted `X-Forwarded-For` hop (and spoofable headers must be stripped!). Additionally, thousands of mobile/office users share one NAT IP, while attackers rotate IPs easily. Always key authenticated rate limits by `userId` / `apiKeyId` / `tenantId`, reserving IP limits for unauthenticated routes.",
    keyTakeaway: "Configure `trust proxy` accurately and rate-limit authenticated routes by `userId` or `apiKeyId`, not just IP."
  },
  {
    id: "backend-medium-090",
    number: 90,
    topic: "Rate Limiting Algorithms",
    question: "What standard HTTP headers communicate rate-limit status to API clients?",
    answer: "APIs commonly return `X-RateLimit-Limit` (or IETF `RateLimit-Limit`), `X-RateLimit-Remaining`, and `X-RateLimit-Reset` (seconds or Unix epoch until reset) on every response, plus `Retry-After` on `429` responses. Exposing remaining quota lets SDKs throttle themselves proactively before hitting `429`.",
    keyTakeaway: "Include `RateLimit-Limit`, `RateLimit-Remaining`, `RateLimit-Reset`, and `Retry-After` headers for smooth client backoff."
  },
  {
    id: "backend-medium-091",
    number: 91,
    topic: "Logging, Validation & Security",
    question: "What is structured JSON logging (e.g., `pino` / `winston`), and why is it superior to plain text `console.log`?",
    answer: "Plain text logs (`\"User 42 failed checkout: timeout\"`) are hard to parse reliably across log aggregators. Structured logging emits single-line JSON objects containing consistent fields (`timestamp`, `level`, `requestId`, `userId`, `route`, `durationMs`, `statusCode`), enabling instant filtering, aggregation, and alerting in tools like Datadog, ELK, or CloudWatch.",
    code: `import pino from "pino";
const logger = pino({ redact: ["req.headers.authorization", "password"] });

logger.info({ requestId: "req_9a1", userId: "usr_42", durationMs: 38, status: 200 }, "request completed");`,
    language: "javascript",
    keyTakeaway: "Emit single-line JSON structured logs with correlation IDs and built-in key redaction for fast observability."
  },
  {
    id: "backend-medium-092",
    number: 92,
    topic: "Logging, Validation & Security",
    question: "Why should a `/health/live` endpoint NOT check external dependencies like PostgreSQL or Redis?",
    answer: "If `/health/live` (liveness probe) checks Postgres and returns `503` during a brief DB blip, Kubernetes will kill and restart *every* application pod simultaneously—creating a restart storm that hammers the recovering database even harder when pods boot! Keep liveness strictly for process/event-loop health, and put dependency checks in `/health/ready` (readiness probe).",
    keyTakeaway: "Never put external DB checks in liveness probes; keep dependency checks in readiness probes to avoid restart storms."
  },
  {
    id: "backend-medium-093",
    number: 93,
    topic: "Logging, Validation & Security",
    question: "How does schema validation (e.g., Zod, Joi, Ajv) protect backend APIs beyond checking required fields?",
    answer: "Schema validation enforces strict types, string formats, numeric bounds, array max lengths, and strips unknown extra properties (`strip` or `strict`) at the API boundary. This blocks mass assignment, prevents `NaN`/`Infinity`/unexpected object payloads from reaching database drivers (stopping NoSQL operator injection like `{ \"$ne\": null }`), and produces clear field-level `422` errors.",
    code: `import { z } from "zod";

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128)
}).strict(); // Rejects unexpected extra keys`,
    language: "javascript",
    keyTakeaway: "Validate and strip unknown fields at the route boundary with strict schemas to stop bad types and injection."
  },
  {
    id: "backend-medium-094",
    number: 94,
    topic: "Logging, Validation & Security",
    question: "What is NoSQL injection (e.g., MongoDB `$gt`/`$ne` injection) and how do you prevent it?",
    answer: "If an Express route passes unvalidated JSON `req.body` directly into `users.findOne({ email: req.body.email, password: req.body.password })`, an attacker sending `{\"email\": {\"$gt\": \"\"}, \"password\": {\"$ne\": \"\"}}` turns equality checks into MongoDB query operators, bypassing auth! Prevent it by validating inputs as strict primitive `string`s via Zod/Joi and sanitizing `$`/`.` keys.",
    keyTakeaway: "Strict type validation (`typeof x === 'string'`) stops NoSQL operator injection payloads like `{ \"$ne\": \"\" }`."
  },
  {
    id: "backend-medium-095",
    number: 95,
    topic: "Logging, Validation & Security",
    question: "What is SSRF (Server-Side Request Forgery), and how do you secure an endpoint that fetches user-provided URLs (like webhooks or avatar imports)?",
    answer: "SSRF occurs when a backend fetches a URL supplied by a user and an attacker passes `http://127.0.0.1:8080/admin` or `http://169.254.169.254/latest/meta-data/` (cloud metadata endpoint) to probe internal services or steal IAM credentials. Defend by allowing only `https://`, resolving DNS first and blocking all private/loopback/link-local IP ranges, disabling redirects (or re-validating every redirect target), and using a dedicated outbound proxy.",
    keyTakeaway: "Block private/loopback/link-local IPs after DNS resolution and disallow open redirects on any server-side `fetch(userUrl)`."
  },
  {
    id: "backend-medium-096",
    number: 96,
    topic: "Logging, Validation & Security",
    question: "What is ReDoS (Regular Expression Denial of Service), and how can it take down a Node.js API?",
    answer: "Regex engines using backtracking (including JavaScript's `RegExp`) can suffer catastrophic exponential backtracking (`O(2^N)`) on crafted input against nested quantifiers like `(a+)+$`. Because Node.js runs regexes synchronously on the main thread, a single malicious email/input string can freeze the entire server for seconds or minutes. Limit input string lengths, avoid nested quantifiers, or use linear-time `re2` engines.",
    keyTakeaway: "Guard regexes against catastrophic backtracking by capping input length and avoiding nested quantifiers."
  },
  {
    id: "backend-medium-097",
    number: 97,
    topic: "Logging, Validation & Security",
    question: "What is Prototype Pollution in JavaScript backends, and how do you prevent it?",
    answer: "Prototype Pollution happens when recursive merge/clone helpers assign untrusted keys like `__proto__`, `constructor`, or `prototype` onto objects, mutating `Object.prototype` across the entire Node.js process and potentially altering auth checks or RCE gadgets. Prevent it by validating input schemas, ignoring `__proto__`/`constructor`/`prototype` keys in merges, or using `Object.create(null)` / `Map` for lookup dictionaries.",
    keyTakeaway: "Block `__proto__` and `constructor` keys in deep merges and prefer `Map` or `Object.hasOwn` for dynamic dictionaries."
  },
  {
    id: "backend-medium-098",
    number: 98,
    topic: "Logging, Validation & Security",
    question: "How do `AsyncLocalStorage` contexts simplify request-scoped logging in Node.js?",
    answer: "`node:async_hooks`'s `AsyncLocalStorage` propagates an isolated store across asynchronous `await` boundaries without passing `req` into every service and repository function. Storing `{ requestId, userId, tenantId }` inside `als.run(ctx, next)` lets deep helper functions and loggers automatically attach the current request's metadata to every log line.",
    code: `import { AsyncLocalStorage } from "node:async_hooks";

export const reqContext = new AsyncLocalStorage();
app.use((req, _res, next) => {
  reqContext.run({ requestId: req.id }, next);
});`,
    language: "javascript",
    keyTakeaway: "`AsyncLocalStorage` carries request IDs and tenant context transparently through async calls for clean logging."
  },
  {
    id: "backend-medium-099",
    number: 99,
    topic: "Webhooks & Idempotency",
    question: "How should a backend verify incoming Webhook signatures (HMAC-SHA256) and prevent replay attacks?",
    answer: "Webhook providers sign the raw request body (and timestamp) using a shared secret via HMAC-SHA256 and send it in a header (e.g., `X-Signature`). Your server must compute the HMAC over the **exact raw unparsed body bytes**, compare using `crypto.timingSafeEqual`, and reject timestamps older than a short tolerance window (e.g., 5 minutes) to prevent replay attacks.",
    code: `import crypto from "node:crypto";

function verifyWebhook(rawBodyBuffer, timestamp, signatureHex, secret) {
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;
  const expected = crypto
    .createHmac("sha256", secret)
    .update(\`\${timestamp}.\`)
    .update(rawBodyBuffer)
    .digest("hex");
  const a = Buffer.from(signatureHex, "hex");
  const b = Buffer.from(expected, "hex");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}`,
    language: "javascript",
    keyTakeaway: "Verify webhook HMAC signatures over the raw byte buffer with `timingSafeEqual` and enforce a timestamp window."
  },
  {
    id: "backend-medium-100",
    number: 100,
    topic: "Webhooks & Idempotency",
    question: "Why must a webhook verification middleware capture `rawBody` before `express.json()` parses it?",
    answer: "Re-serializing `JSON.stringify(req.body)` can alter whitespace, key order, or Unicode escaping, producing a completely different HMAC digest than what the sender signed! Configure your body parser's `verify` hook (or `express.raw({ type: 'application/json' })`) to retain the exact raw `Buffer` before JSON parsing.",
    keyTakeaway: "Always compute webhook HMAC signatures against the untouched raw request bytes, never re-stringified JSON."
  },
  {
    id: "backend-medium-101",
    number: 101,
    topic: "Webhooks & Idempotency",
    question: "Why should webhook receivers acknowledge quickly (`200`/`202`) and process heavy work asynchronously?",
    answer: "Webhook senders enforce tight HTTP timeouts (often 3–10 seconds). If your receiver runs slow DB reports, PDF generation, or emails synchronously before responding, the sender times out, marks delivery failed, and retries repeatedly—causing duplicate processing and queue backlogs. Validate signature, persist/enqueue the event idempotently, and return `200` immediately.",
    keyTakeaway: "Verify, enqueue idempotently, and return `200` fast on webhook endpoints; do heavy processing in background workers."
  },
  {
    id: "backend-medium-102",
    number: 102,
    topic: "Webhooks & Idempotency",
    question: "Why must webhook handlers be idempotent, and how do you deduplicate duplicate deliveries?",
    answer: "Webhook delivery guarantees are almost always **at-least-once**, meaning network retries or provider failovers can deliver the same `event.id` multiple times (or out of order). Store processed `event_id` values in a database table with a `UNIQUE` constraint inside the same transaction as the state update (or check Redis/DB before executing), returning `200` cleanly if already seen.",
    keyTakeaway: "Deduplicate webhooks using a `UNIQUE` `event_id` table inside the processing transaction."
  },
  {
    id: "backend-medium-103",
    number: 103,
    topic: "Webhooks & Idempotency",
    question: "How do Idempotency Keys (`Idempotency-Key` header) make `POST` payment or order APIs safe to retry?",
    answer: "The client generates a unique UUID (`Idempotency-Key`) per logical action and sends it in the header. The server stores `{ key, requestHash, state, responseStatus, responseBody }` in Redis or a DB `UNIQUE` table. If the client retries after a timeout: if the key completed, return the exact cached response without re-running the charge; if still in-flight, return `409`; if the payload hash differs for the same key, reject with `422`.",
    code: `// High-level idempotency record check
const existing = await db.idempotency.find(userId, idemKey);
if (existing) {
  if (existing.payloadHash !== hash(req.body)) return res.status(422).json({ error: "Key reused with different payload" });
  if (existing.status === "processing") return res.status(409).json({ error: "Request in progress" });
  return res.status(existing.httpStatus).json(existing.responseBody);
}`,
    language: "javascript",
    keyTakeaway: "Track `Idempotency-Key` + payload hash + cached response atomically so retried `POST`s never double-execute."
  },
  {
    id: "backend-medium-104",
    number: 104,
    topic: "Webhooks & Idempotency",
    question: "How should an outbound webhook dispatcher handle failing customer endpoints?",
    answer: "Use exponential backoff with jitter across retries (e.g., 1m, 5m, 30m, 2h, 12h), set strict per-attempt timeouts (e.g., 5s), isolate slow subscribers into separate queues/workers so one slow customer doesn't starve everyone else, and automatically disable/pause endpoints with an alert after consecutive multi-day failures.",
    keyTakeaway: "Deliver outbound webhooks with timeouts, exponential backoff + jitter, per-tenant isolation, and circuit-breaking."
  },
  {
    id: "backend-medium-105",
    number: 105,
    topic: "Webhooks & Idempotency",
    question: "Why can webhooks arrive out of order (e.g., `invoice.paid` before `invoice.created`), and how do you handle it?",
    answer: "Distributed queues, retries on transient errors, and parallel dispatchers mean webhooks don't guarantee strict ordering. Design consumers to either: (1) check entity timestamps/version numbers before applying state transitions (ignoring stale events), or (2) treat the webhook as a lightweight notification trigger and fetch the current canonical resource state from the provider's API.",
    keyTakeaway: "Never assume webhook ordering; guard state machines with timestamps/versions or fetch canonical state on receipt."
  },
  {
    id: "backend-medium-106",
    number: 106,
    topic: "SQL & Databases",
    question: "When should you use database Triggers and Stored Procedures versus application-layer service logic?",
    answer: "Triggers and stored procedures run inside the DB engine—useful for strict cross-client audit trails or ultra-low-latency bulk data integrity when multiple disparate apps write to the same DB. However, they are harder to version-control, unit-test, and horizontally scale than application-layer services, so most modern backends keep business logic in app code.",
    language: "javascript",
    keyTakeaway: "Prefer application-layer logic for testability and versioning; reserve DB triggers for unavoidable cross-app invariants."
  },
  {
    id: "backend-medium-107",
    number: 107,
    topic: "SQL & Databases",
    question: "What are the tradeoffs of using an ORM (Prisma/Sequelize/TypeORM) or ODM (Mongoose) vs raw SQL/driver queries?",
    answer: "ORMs/ODMs speed up CRUD development, enforce model schemas/types, and protect against basic injection out of the box. The tradeoffs are abstraction leaks (hidden N+1 queries, suboptimal generated joins) and runtime hydration overhead—so performance-critical reporting queries often drop down to raw SQL or lean driver queries.",
    language: "javascript",
    keyTakeaway: "ORMs accelerate safe CRUD, but inspect generated SQL (`EXPLAIN`) and use raw queries for complex analytical joins."
  },
  {
    id: "backend-medium-108",
    number: 108,
    topic: "APIs & Protocols",
    question: "What are the core architectural differences between SOAP and REST APIs?",
    answer: "**SOAP** is a strict XML-based messaging protocol using WSDL contracts, built-in WS-Security, and formal envelope standards—still found in banking/legacy enterprise integrations. **REST** is a lightweight architectural style leveraging standard HTTP verbs, status codes, caching, and JSON payloads for modern web and mobile APIs.",
    language: "javascript",
    keyTakeaway: "SOAP enforces strict XML/WSDL contracts; REST embraces HTTP semantics and lightweight JSON."
  },
  {
    id: "backend-medium-109",
    number: 109,
    topic: "HTTP & REST",
    question: "What is the exact difference between HTTP `PUT` and `PATCH`?",
    answer: "`PUT` is **idempotent** and replaces the entire target resource with the full representation sent in the body (omitted optional fields are cleared/reset). `PATCH` applies **partial modifications** (only changed fields); depending on the patch operation (e.g. `$inc` vs `$set`), `PATCH` is not necessarily idempotent.",
    code: `// PUT replaces entire user
PUT /users/123   { "name": "Ada", "email": "ada@dev.io" }
// PATCH modifies only changed fields
PATCH /users/123 { "name": "Ada Lovelace" }`,
    language: "javascript",
    keyTakeaway: "`PUT` replaces the full resource idempotently; `PATCH` applies partial updates."
  },
  {
    id: "backend-medium-110",
    number: 110,
    topic: "Web Security",
    question: "How do you protect a web application against Clickjacking attacks?",
    answer: "Clickjacking tricks users into clicking hidden buttons inside an attacker's transparent `<iframe>`. Prevent it from the backend by sending `Content-Security-Policy: frame-ancestors 'none'` (or `'self'`) along with the legacy `X-Frame-Options: DENY` / `SAMEORIGIN` header.",
    code: `app.use((req, res, next) => {
  res.setHeader("Content-Security-Policy", "frame-ancestors 'none'");
  res.setHeader("X-Frame-Options", "DENY");
  next();
});`,
    language: "javascript",
    keyTakeaway: "Block unauthorized framing with `CSP: frame-ancestors 'none'` and `X-Frame-Options: DENY`."
  }
];
