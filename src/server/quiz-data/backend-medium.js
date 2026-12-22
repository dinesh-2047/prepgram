export const MCQS = [
  {
    id: "backend-medium-mcq-001",
    number: 1,
    refQuestionId: "backend-medium-001",
    topic: "JWT & Stateful Sessions",
    question: "What is the primary architectural trade-off of pure stateless JWTs compared to Redis-backed stateful sessions?",
    options: [
      "JWTs cannot carry user IDs",
      "JWTs avoid a store lookup per request, but cannot be immediately revoked before `exp` without extra state",
      "Redis sessions cannot work over HTTPS",
      "JWTs require sticky sessions on load balancers"
    ],
    correctIndex: 1,
    explanation: "Stateless JWTs validate locally via signature without a DB/Redis hit, but immediate logout/revocation requires a short TTL plus a blocklist or token version check."
  },
  {
    id: "backend-medium-mcq-002",
    number: 2,
    refQuestionId: "backend-medium-002",
    topic: "JWT & Stateful Sessions",
    question: "What does this snippet reveal about a standard signed JWT (JWS)?",
    code: `const [, payloadB64] = token.split(".");
const claims = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
console.log(claims.email);`,
    language: "javascript",
    options: [
      "It throws unless the server's HMAC secret is provided",
      "It verifies the signature automatically",
      "Anyone holding the JWT can Base64URL-decode and read its payload without the signing key",
      "It decrypts AES-256 encrypted claims"
    ],
    correctIndex: 2,
    explanation: "A JWS signs the header and payload for tamper-evidence; it does NOT encrypt them—never put secrets or sensitive PII in standard JWT claims."
  },
  {
    id: "backend-medium-mcq-003",
    number: 3,
    refQuestionId: "backend-medium-003",
    topic: "JWT & Stateful Sessions",
    question: "Why is `RS256` or `EdDSA` preferred over `HS256` when multiple independent microservices verify JWTs?",
    options: [
      "`HS256` tokens expire after 60 seconds",
      "`RS256` payloads are automatically encrypted",
      "`HS256` cannot include custom claims",
      "With `RS256`/`EdDSA`, downstream services verify using only the public key (JWKS) and cannot forge new tokens"
    ],
    correctIndex: 3,
    explanation: "Symmetric `HS256` shares the same signing secret with every verifier, allowing any compromised verifying service to mint arbitrary tokens."
  },
  {
    id: "backend-medium-mcq-004",
    number: 4,
    refQuestionId: "backend-medium-004",
    topic: "JWT & Stateful Sessions",
    question: "In an Access Token + Refresh Token architecture, why are access tokens kept short-lived (e.g., 5–15 minutes)?",
    options: [
      "To limit the damage window if a stateless access token leaks, while refresh tokens allow seamless renewal and server-side revocation",
      "Because JWT signatures mathematically expire every 15 minutes",
      "Because HTTP headers reject tokens older than 15 minutes",
      "To force users to re-enter their password every 15 minutes"
    ],
    correctIndex: 0,
    explanation: "Short-lived access tokens minimize exposure if intercepted, while revocable server-tracked refresh tokens keep users logged in smoothly."
  },
  {
    id: "backend-medium-mcq-005",
    number: 5,
    refQuestionId: "backend-medium-005",
    topic: "JWT & Stateful Sessions",
    question: "In Refresh Token Rotation with Reuse Detection, what happens if an attacker (or victim) replays an already-rotated refresh token `R1`?",
    code: `if (!stored || stored.revokedAt) {
  if (stored) await db.refreshTokens.revokeFamily(stored.familyId);
  throw new UnauthorizedError("Token reuse detected");
}`,
    language: "javascript",
    options: [
      "The server issues `R1` again",
      "The server detects reuse of a previously rotated token and immediately revokes the entire token family",
      "The server extends `R1`'s expiration by 30 days",
      "The server deletes the user's account"
    ],
    correctIndex: 1,
    explanation: "Replaying a rotated refresh token signals theft, so invalidating the entire token family cuts off both the attacker and compromised session."
  },
  {
    id: "backend-medium-mcq-006",
    number: 6,
    refQuestionId: "backend-medium-006",
    topic: "JWT & Stateful Sessions",
    question: "What critical attack is prevented by explicitly passing `algorithms: [\"RS256\"]` to `jwt.verify()`?",
    code: `const claims = jwt.verify(token, publicKey, {
  algorithms: ["RS256"],
  issuer: "https://auth.example.com"
});`,
    language: "javascript",
    options: [
      "SQL injection in `sub` claims",
      "Clock skew drift",
      "`alg: none` bypass and `RS256`-to-`HS256` algorithm confusion attacks using the public key as an HMAC secret",
      "CSRF attacks on cookies"
    ],
    correctIndex: 2,
    explanation: "Without an explicit `algorithms` allowlist, legacy verifiers trusted the token header's `alg`—allowing `alg: none` or `HS256` signed with the public RSA key."
  },
  {
    id: "backend-medium-mcq-007",
    number: 7,
    refQuestionId: "backend-medium-007",
    topic: "JWT & Stateful Sessions",
    question: "A user clicks 'Log out of all devices' after suspecting account compromise. How do you immediately invalidate all active stateless JWTs?",
    options: [
      "Delete the token from `localStorage` on the current browser only",
      "Change the database port number",
      "Wait 7 days for the JWTs to expire",
      "Bump the user's `token_version` (or `tokens_valid_after` timestamp) in Redis and reject JWTs with older `version`/`iat`"
    ],
    correctIndex: 3,
    explanation: "Checking a lightweight per-user `token_version` or `jti` blocklist in Redis lets you immediately invalidate every issued JWT for that user."
  },
  {
    id: "backend-medium-mcq-008",
    number: 8,
    refQuestionId: "backend-medium-008",
    topic: "JWT & Stateful Sessions",
    question: "How do you prevent **Session Fixation** attacks in cookie-based stateful authentication?",
    options: [
      "Generate a brand-new random session ID and invalidate the old pre-login session ID upon authentication",
      "Store the session ID in the URL query string",
      "Use sequential integer session IDs",
      "Disable `HttpOnly` on the session cookie"
    ],
    correctIndex: 0,
    explanation: "Regenerating the session ID at login ensures an attacker's pre-planted session ID never becomes authenticated."
  },
  {
    id: "backend-medium-mcq-009",
    number: 9,
    refQuestionId: "backend-medium-009",
    topic: "JWT & Stateful Sessions",
    question: "Why are `HttpOnly; Secure; SameSite=Lax` cookies safer for storing auth tokens in browsers than `localStorage`?",
    options: [
      "Cookies have unlimited 50 MB storage",
      "JavaScript cannot read `HttpOnly` cookies via `document.cookie`, shielding tokens from XSS exfiltration",
      "Cookies bypass TLS verification",
      "`localStorage` clears whenever a tab switches"
    ],
    correctIndex: 1,
    explanation: "Any XSS payload can read `localStorage.getItem('token')`, whereas `HttpOnly` cookies cannot be accessed by client JavaScript."
  },
  {
    id: "backend-medium-mcq-010",
    number: 10,
    refQuestionId: "backend-medium-012",
    topic: "JWT & Stateful Sessions",
    question: "How does including a `kid` (Key ID) in JWT headers paired with a `/.well-known/jwks.json` endpoint help operations?",
    options: [
      "It encrypts the JWT payload automatically",
      "It eliminates `exp` validation",
      "It enables zero-downtime asymmetric signing key rotation while old and new tokens verify concurrently",
      "It converts `RS256` into `HS256`"
    ],
    correctIndex: 2,
    explanation: "Verifiers match each token's `kid` against the cached JWKS public keys, letting the auth server roll out new keys before retiring old ones."
  },
  {
    id: "backend-medium-mcq-011",
    number: 11,
    refQuestionId: "backend-medium-015",
    topic: "JWT & Stateful Sessions",
    question: "A dashboard fires 5 concurrent API calls right as the access token expires, and all 5 simultaneously send the same refresh token `R1`. What happens if the backend enforces strict single-use rotation with zero grace window?",
    options: [
      "All 5 succeed and share `R2`",
      "The browser cancels 4 requests automatically",
      "The database deadlocks permanently",
      "Request 1 rotates `R1 -> R2`, while Requests 2–5 look like replay attacks and revoke the user's entire token family!"
    ],
    correctIndex: 3,
    explanation: "Concurrent client calls without promise deduplication—or a brief server grace window—trigger false-positive refresh token reuse alarms."
  },
  {
    id: "backend-medium-mcq-012",
    number: 12,
    refQuestionId: "backend-medium-017",
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "What does OpenID Connect (OIDC) add on top of OAuth 2.0?",
    options: [
      "User authentication via a standardized `id_token` (JWT) and `/userinfo` endpoint",
      "Password hashing with Argon2",
      "SQL database connection pooling",
      "Rate limiting headers"
    ],
    correctIndex: 0,
    explanation: "OAuth 2.0 is delegated authorization (Access Tokens); OIDC adds an identity/authentication layer with `id_token`."
  },
  {
    id: "backend-medium-mcq-013",
    number: 13,
    refQuestionId: "backend-medium-018",
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "In OAuth 2.0 Authorization Code + PKCE, how does the server verify the client exchanging the `code` is the same client that started `/authorize`?",
    code: `const codeChallenge = crypto
  .createHash("sha256")
  .update(codeVerifier)
  .digest("base64url");`,
    language: "javascript",
    options: [
      "By comparing IP addresses only",
      "The client sends the original `code_verifier` to `/token`, and the server checks `SHA256(code_verifier) === stored code_challenge`",
      "By decrypting the `client_secret` inside the browser",
      "By reading `document.referrer`"
    ],
    correctIndex: 1,
    explanation: "PKCE binds the `/authorize` and `/token` requests cryptographically so an intercepted `code` is useless without the secret `code_verifier`."
  },
  {
    id: "backend-medium-mcq-014",
    number: 14,
    refQuestionId: "backend-medium-019",
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "What attack does validating the OAuth 2.0 `state` parameter on the callback route prevent?",
    options: [
      "SQL Injection",
      "JWT signature spoofing",
      "Login CSRF (tricking a user into linking or logging into an attacker's OAuth account)",
      "Buffer overflow"
    ],
    correctIndex: 2,
    explanation: "Binding a random `state` token to the user's browser session stops attackers from feeding forged callback URLs into a victim's session."
  },
  {
    id: "backend-medium-mcq-015",
    number: 15,
    refQuestionId: "backend-medium-020",
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "Which OAuth 2.0 grant type is designed for headless machine-to-machine (M2M) service communication with no end user?",
    options: [
      "Authorization Code + PKCE",
      "Implicit Grant",
      "Device Authorization Grant",
      "`client_credentials`"
    ],
    correctIndex: 3,
    explanation: "The `client_credentials` grant authenticates a backend client/service directly using its own credentials to obtain an M2M access token."
  },
  {
    id: "backend-medium-mcq-016",
    number: 16,
    refQuestionId: "backend-medium-021",
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "Which authorization model is demonstrated by `return doc.ownerId === user.id && doc.status !== 'archived'`?",
    code: `function canEdit(user, doc) {
  if (user.roles.includes("admin")) return true;
  return doc.ownerId === user.id && doc.status !== "archived";
}`,
    language: "javascript",
    options: [
      "RBAC combined with ABAC (Attribute-Based Access Control)",
      "HTTP Basic Authentication",
      "OAuth Implicit Flow",
      "Token Introspection"
    ],
    correctIndex: 0,
    explanation: "Checking `user.roles.includes(\"admin\")` is RBAC, while evaluating dynamic attributes (`doc.ownerId`, `doc.status`) is ABAC."
  },
  {
    id: "backend-medium-mcq-017",
    number: 17,
    refQuestionId: "backend-medium-024",
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "In a multi-tenant SaaS API, where should the active `tenant_id` come from on authenticated requests?",
    options: [
      "A trustable `X-Tenant-Id` header without verification",
      "Derived and verified from the authenticated user's token/session membership, never blindly trusted from client input",
      "A `tenantId` query string only",
      "The `Referer` header"
    ],
    correctIndex: 1,
    explanation: "Trusting an unverified `X-Tenant-Id` header lets any authenticated user read or overwrite another tenant's data."
  },
  {
    id: "backend-medium-mcq-018",
    number: 18,
    refQuestionId: "backend-medium-028",
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "How does Mutual TLS (mTLS) differ from standard HTTPS TLS?",
    options: [
      "mTLS skips encryption to double throughput",
      "mTLS uses Base64 client passwords",
      "Both server AND client present and verify X.509 certificates during the TLS handshake",
      "mTLS only works for browsers"
    ],
    correctIndex: 2,
    explanation: "mTLS provides strong cryptographic identity in both directions, commonly used for internal service-to-service auth."
  },
  {
    id: "backend-medium-mcq-019",
    number: 19,
    refQuestionId: "backend-medium-030",
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "Why must an OAuth 2.0 authorization server validate `redirect_uri` with exact matching instead of `.startsWith('https://app.example.com')`?",
    options: [
      "Because `startsWith` is case-sensitive",
      "Because OAuth forbids HTTPS URLs",
      "Because query parameters require `POST`",
      "Prefix matching allows attackers to redirect codes to `https://app.example.com.evil.com` or open-redirect paths"
    ],
    correctIndex: 3,
    explanation: "Subdomain prefix tricks or open-redirect endpoints leak the authorization code if exact URI matching isn't enforced."
  },
  {
    id: "backend-medium-mcq-020",
    number: 20,
    refQuestionId: "backend-medium-031",
    topic: "Transactions & Isolation Levels",
    question: "Transaction A reads a row (`price = 10`), Transaction B updates `price = 20` and COMMITS, and Transaction A re-reads the same row and sees `20`. Which anomaly occurred?",
    options: [
      "Non-Repeatable Read",
      "Dirty Read",
      "Write Skew",
      "Deadlock"
    ],
    correctIndex: 0,
    explanation: "Seeing different values when re-reading the exact same committed row inside one transaction is a Non-Repeatable Read (prevented by `REPEATABLE READ`)."
  },
  {
    id: "backend-medium-mcq-021",
    number: 21,
    refQuestionId: "backend-medium-032",
    topic: "Transactions & Isolation Levels",
    question: "What is PostgreSQL's default transaction isolation level?",
    options: [
      "`READ UNCOMMITTED`",
      "`READ COMMITTED`",
      "`REPEATABLE READ`",
      "`SERIALIZABLE`"
    ],
    correctIndex: 1,
    explanation: "PostgreSQL defaults to `READ COMMITTED` (while MySQL InnoDB defaults to `REPEATABLE READ`)."
  },
  {
    id: "backend-medium-mcq-022",
    number: 22,
    refQuestionId: "backend-medium-033",
    topic: "Transactions & Isolation Levels",
    question: "How does MVCC (Multi-Version Concurrency Control) prevent `SELECT` readers from blocking `UPDATE` writers?",
    options: [
      "It buffers all writes in Redis for 5 minutes",
      "It drops isolation guarantees completely",
      "Writers create new row versions while readers continue reading their snapshot's consistent committed version",
      "It runs all queries sequentially on one CPU thread"
    ],
    correctIndex: 2,
    explanation: "MVCC maintains multiple row versions per snapshot so reads don't acquire shared locks that block writers."
  },
  {
    id: "backend-medium-mcq-023",
    number: 23,
    refQuestionId: "backend-medium-034",
    topic: "Transactions & Isolation Levels",
    question: "Two concurrent requests read `stock = 1`, check `if (stock > 0)` in JS, and both run `UPDATE products SET stock = stock - 1 WHERE id = $1` under `READ COMMITTED`. What happens?",
    options: [
      "PostgreSQL automatically throws a serialization error",
      "The second request automatically skips the update",
      "Node.js blocks the second request automatically",
      "Both updates execute, driving `stock` to `-1` (overselling) unless guarded by `WHERE stock >= 1` or `FOR UPDATE`"
    ],
    correctIndex: 3,
    explanation: "Checking `stock > 0` in app memory before updating is a classic check-then-act race; add `AND stock >= 1` in the `UPDATE` predicate or lock the row."
  },
  {
    id: "backend-medium-mcq-024",
    number: 24,
    refQuestionId: "backend-medium-035",
    topic: "Transactions & Isolation Levels",
    question: "What does `rowCount === 0` indicate in this optimistic locking SQL update?",
    code: `const { rowCount } = await pool.query(
  "UPDATE docs SET body = $1, version = version + 1 WHERE id = $2 AND version = $3",
  [newBody, docId, expectedVersion]
);`,
    language: "javascript",
    options: [
      "Either the row does not exist or another writer already incremented `version` (conflict -> return `409`)",
      "The SQL syntax failed",
      "The update succeeded with zero changes",
      "A deadlock occurred"
    ],
    correctIndex: 0,
    explanation: "Optimistic locking checks `AND version = $3`; if another concurrent transaction modified the row first, `rowCount` is `0`."
  },
  {
    id: "backend-medium-mcq-025",
    number: 25,
    refQuestionId: "backend-medium-036",
    topic: "Transactions & Isolation Levels",
    question: "Why does `FOR UPDATE SKIP LOCKED` make PostgreSQL effective for concurrent worker job queues?",
    code: `SELECT id FROM jobs
WHERE status = 'pending'
ORDER BY created_at ASC
LIMIT 5
FOR UPDATE SKIP LOCKED`,
    language: "bash",
    options: [
      "It disables all transaction locks",
      "Workers immediately skip rows currently locked by other workers instead of blocking or double-claiming",
      "It automatically deletes completed rows",
      "It converts Postgres into Redis"
    ],
    correctIndex: 1,
    explanation: "`SKIP LOCKED` lets parallel workers pull disjoint batches of unlocked rows concurrently without waiting on each other."
  },
  {
    id: "backend-medium-mcq-026",
    number: 26,
    refQuestionId: "backend-medium-037",
    topic: "Transactions & Isolation Levels",
    question: "Two transfers run concurrently: `A -> B` and `B -> A`. How can you prevent database deadlocks between them?",
    options: [
      "Use `READ UNCOMMITTED`",
      "Put `setTimeout` between SQL statements",
      "Always lock rows in a deterministic canonical order (e.g., `ORDER BY account_id ASC`)",
      "Avoid transactions completely"
    ],
    correctIndex: 2,
    explanation: "Acquiring locks in consistent ascending ID order breaks the circular wait condition required for deadlocks."
  },
  {
    id: "backend-medium-mcq-027",
    number: 27,
    refQuestionId: "backend-medium-038",
    topic: "Transactions & Isolation Levels",
    question: "Why is calling `await stripe.charges.create(...)` *inside* an open `BEGIN ... COMMIT` PostgreSQL transaction dangerous?",
    options: [
      "Stripe rejects requests originating inside SQL transactions",
      "PostgreSQL pauses external TCP sockets automatically",
      "The `pool` auto-commits after 100ms",
      "Slow/hanging external HTTP I/O holds DB connections and row locks open, exhausting the connection pool for all users"
    ],
    correctIndex: 3,
    explanation: "Keep database transactions fast and purely local; external API calls belong outside transactions (paired with idempotency keys or Outbox)."
  },
  {
    id: "backend-medium-mcq-028",
    number: 28,
    refQuestionId: "backend-medium-041",
    topic: "Transactions & Isolation Levels",
    question: "What critical bug exists in this `pg` transaction code?",
    code: `await pool.query("BEGIN");
await pool.query("UPDATE accounts SET balance = balance - 10 WHERE id = 1");
await pool.query("UPDATE accounts SET balance = balance + 10 WHERE id = 2");
await pool.query("COMMIT");`,
    language: "javascript",
    options: [
      "`pool.query()` can dispatch each statement to a different pool connection, breaking the transaction",
      "`BEGIN` is invalid in PostgreSQL",
      "`UPDATE` must use `$1` placeholders to start a transaction",
      "`COMMIT` returns `404`"
    ],
    correctIndex: 0,
    explanation: "Each `pool.query()` checks out an arbitrary connection; transactions MUST run on one dedicated `client = await pool.connect()`."
  },
  {
    id: "backend-medium-mcq-029",
    number: 29,
    refQuestionId: "backend-medium-042",
    topic: "Transactions & Isolation Levels",
    question: "What damage do abandoned 'idle in transaction' sessions cause in PostgreSQL?",
    options: [
      "They automatically drop tables",
      "They pin MVCC snapshots, preventing `VACUUM` from reclaiming dead tuples and holding row locks until timeout",
      "They disable TLS",
      "They flush Redis keys"
    ],
    correctIndex: 1,
    explanation: "Long-lived open transactions prevent autovacuum cleanup (causing table bloat) and hold locks that queue other writers."
  },
  {
    id: "backend-medium-mcq-030",
    number: 30,
    refQuestionId: "backend-medium-046",
    topic: "Database Indexing & Query Tuning",
    question: "Which query pattern is supported by a **B-Tree** index but NOT by a **Hash** index?",
    options: [
      "`WHERE email = 'ada@example.com'`",
      "`WHERE id = 42`",
      "`WHERE created_at >= '2026-01-01' ORDER BY created_at DESC`",
      "`WHERE status = 'paid'`"
    ],
    correctIndex: 2,
    explanation: "Hash indexes only support exact equality (`=`) comparisons; B-Trees maintain sorted keys for ranges (`>=`, `BETWEEN`), prefix `LIKE`, and `ORDER BY`."
  },
  {
    id: "backend-medium-mcq-031",
    number: 31,
    refQuestionId: "backend-medium-048",
    topic: "Database Indexing & Query Tuning",
    question: "For the query `WHERE org_id = $1 AND status = 'open' AND created_at > $2 ORDER BY created_at`, what is the optimal composite B-Tree index column order?",
    options: [
      "`(created_at, status, org_id)`",
      "`(status, created_at, org_id)`",
      "`(created_at, org_id)`",
      "`(org_id, status, created_at)`"
    ],
    correctIndex: 3,
    explanation: "Place equality columns (`org_id`, `status`) before range/sort columns (`created_at`) so matching rows are contiguous and already sorted."
  },
  {
    id: "backend-medium-mcq-032",
    number: 32,
    refQuestionId: "backend-medium-049",
    topic: "Database Indexing & Query Tuning",
    question: "What does adding `INCLUDE (name, email)` to `CREATE INDEX idx_users_org ON users (org_id) INCLUDE (name, email)` enable?",
    options: [
      "An Index-Only Scan for `SELECT name, email FROM users WHERE org_id = $1` without touching the table heap",
      "Enforcing `UNIQUE` on `name` and `email`",
      "Full-text search on `name`",
      "Automatic JSONB compression"
    ],
    correctIndex: 0,
    explanation: "A covering index stores extra non-key columns in leaf pages so queries can be satisfied entirely from the index."
  },
  {
    id: "backend-medium-mcq-033",
    number: 33,
    refQuestionId: "backend-medium-050",
    topic: "Database Indexing & Query Tuning",
    question: "99.5% of rows in a 50M-row `jobs` table have `status = 'done'`, and workers only query `WHERE status = 'pending'`. Which index design is best?",
    options: [
      "A full B-Tree index on `(status, id, payload)`",
      "A partial index: `CREATE INDEX idx_jobs_pending ON jobs (created_at) WHERE status = 'pending'`",
      "A Hash index on `payload`",
      "No index—always use `Seq Scan`"
    ],
    correctIndex: 1,
    explanation: "A partial index indexes only the tiny 0.5% `'pending'` subset, fitting easily in RAM and avoiding index updates on `'done'` rows."
  },
  {
    id: "backend-medium-mcq-034",
    number: 34,
    refQuestionId: "backend-medium-051",
    topic: "Database Indexing & Query Tuning",
    question: "How many database round-trips does this code execute when `posts` contains 40 items?",
    code: `const posts = await db.query("SELECT * FROM posts LIMIT 40");
for (const post of posts.rows) {
  const author = await db.query("SELECT name FROM users WHERE id = $1", [post.author_id]);
  post.authorName = author.rows[0]?.name;
}`,
    language: "javascript",
    options: [
      "1 query",
      "2 queries",
      "41 queries (classic N+1 query problem)",
      "40 queries"
    ],
    correctIndex: 2,
    explanation: "1 query fetches the 40 posts plus 40 per-item queries inside the loop = 41 queries. Batch with a `JOIN` or `WHERE id = ANY($1)`."
  },
  {
    id: "backend-medium-mcq-035",
    number: 35,
    refQuestionId: "backend-medium-053",
    topic: "Database Indexing & Query Tuning",
    question: "A table has `CREATE INDEX idx_users_email ON users (email)`. Why does `SELECT id FROM users WHERE LOWER(email) = 'ada@example.com'` run a Sequential Scan?",
    options: [
      "`LOWER()` requires `SERIALIZABLE` isolation",
      "PostgreSQL forbids indexes on `email` columns",
      "String literals must use double quotes",
      "Wrapping an indexed column in `LOWER(email)` mismatches the raw-value B-Tree unless a functional index on `(LOWER(email))` exists"
    ],
    correctIndex: 3,
    explanation: "The B-Tree indexes raw `email`, not `LOWER(email)`. Create an expression index `ON users (LOWER(email))` or normalize emails before storing."
  },
  {
    id: "backend-medium-mcq-036",
    number: 36,
    refQuestionId: "backend-medium-057",
    topic: "Database Indexing & Query Tuning",
    question: "Why should you use `CREATE INDEX CONCURRENTLY` when adding an index to a busy production PostgreSQL table?",
    options: [
      "It builds the index without holding a lock that blocks concurrent `INSERT`, `UPDATE`, and `DELETE` writes",
      "It uses zero disk space",
      "It builds the index 10x faster in a single pass",
      "It automatically drops unused indexes"
    ],
    correctIndex: 0,
    explanation: "Normal `CREATE INDEX` blocks all table writes until finished; `CONCURRENTLY` trades slightly longer build time for zero write blocking."
  },
  {
    id: "backend-medium-mcq-037",
    number: 37,
    refQuestionId: "backend-medium-062",
    topic: "Connection Pooling & DB Scaling",
    question: "You deploy 30 Node.js API containers against one PostgreSQL instance with `max_connections = 100`. What happens if each container configures `new Pool({ max: 20 })`?",
    options: [
      "Postgres automatically increases `max_connections` to 600",
      "Up to 600 connections can be requested, exhausting Postgres's 100-connection limit and causing connection failures",
      "The pools merge automatically across containers",
      "Node.js caps all pools at 1 connection"
    ],
    correctIndex: 1,
    explanation: "`30 * 20 = 600 > 100`. Keep per-instance pools small or place PgBouncer in front of PostgreSQL."
  },
  {
    id: "backend-medium-mcq-038",
    number: 38,
    refQuestionId: "backend-medium-063",
    topic: "Connection Pooling & DB Scaling",
    question: "How does PgBouncer **Transaction Pooling** mode multiply client concurrency compared to Session Pooling?",
    options: [
      "It caches all `SELECT` results in memory",
      "It disables ACID transactions",
      "It returns the underlying server DB connection to the pool immediately after each transaction finishes, rather than holding it for the client's whole TCP lifetime",
      "It compresses SQL strings with Brotli"
    ],
    correctIndex: 2,
    explanation: "Between transactions, idle client TCP connections consume zero real Postgres backend processes in Transaction Pooling mode."
  },
  {
    id: "backend-medium-mcq-039",
    number: 39,
    refQuestionId: "backend-medium-064",
    topic: "Connection Pooling & DB Scaling",
    question: "What happens if `doWork(client)` throws an error in this snippet?",
    code: `const client = await pool.connect();
await doWork(client);
client.release();`,
    language: "javascript",
    options: [
      "The pool reclaims `client` immediately",
      "Node.js exits automatically",
      "PostgreSQL rolls back and frees the pool slot in JS",
      "`client.release()` is skipped, permanently leaking that connection from the pool until the pool exhausts"
    ],
    correctIndex: 3,
    explanation: "Always wrap borrowed pool connections in `try { ... } finally { client.release(); }`."
  },
  {
    id: "backend-medium-mcq-040",
    number: 40,
    refQuestionId: "backend-medium-067",
    topic: "Connection Pooling & DB Scaling",
    question: "A user saves their new display name (written to Primary DB), then refreshes the page 50ms later (read from an async Read Replica) and still sees their old name. What caused this and how do you fix it?",
    options: [
      "Replication lag; fix by pinning that user's reads to the primary briefly after a write or returning the updated entity directly",
      "A broken B-Tree index; rebuild with `REINDEX`",
      "Browser `HttpOnly` cookie expiry; clear cookies",
      "JSON serialization truncation"
    ],
    correctIndex: 0,
    explanation: "Read-your-own-writes consistency breaks when asynchronous replica lag exceeds the user's reload time; route recent writers to the primary temporarily."
  },
  {
    id: "backend-medium-mcq-041",
    number: 41,
    refQuestionId: "backend-medium-071",
    topic: "Redis Caching Patterns",
    question: "In the **Cache-Aside** pattern, what happens on a cache miss?",
    options: [
      "The API returns `404 Not Found` immediately",
      "The app queries the database, writes the result to Redis with a TTL, and returns the data to the caller",
      "Redis automatically queries PostgreSQL itself",
      "The database pushes changes to Redis asynchronously"
    ],
    correctIndex: 1,
    explanation: "In Cache-Aside (lazy loading), the application orchestrates cache reads, DB fallback on miss, and cache population."
  },
  {
    id: "backend-medium-mcq-042",
    number: 42,
    refQuestionId: "backend-medium-072",
    topic: "Redis Caching Patterns",
    question: "Which caching strategy gives the lowest write latency by acknowledging writes in Redis immediately and flushing batches to the DB asynchronously—at the risk of losing unflushed writes on crash?",
    options: [
      "Cache-Aside",
      "Write-Through",
      "Write-Behind (Write-Back)",
      "Write-Around"
    ],
    correctIndex: 2,
    explanation: "Write-Behind buffers writes in cache and persists them asynchronously in batches—fast for write-heavy workloads, but risks data loss if cache fails before flush."
  },
  {
    id: "backend-medium-mcq-043",
    number: 43,
    refQuestionId: "backend-medium-074",
    topic: "Redis Caching Patterns",
    question: "Why does this snippet add random `jitter` to the Redis TTL?",
    code: `const baseTtl = 300;
const jitter = Math.floor(Math.random() * 60);
await redis.set(cacheKey, payload, "EX", baseTtl + jitter);`,
    language: "javascript",
    options: [
      "To encrypt the key",
      "Because Redis rejects identical TTLs",
      "To trigger `allkeys-lru` eviction faster",
      "To prevent thousands of bulk-cached keys from expiring at the exact same second (Cache Avalanche / Stampede)"
    ],
    correctIndex: 3,
    explanation: "Staggering TTLs with random jitter spreads cache expirations smoothly over time instead of hitting the DB with a synchronized wave."
  },
  {
    id: "backend-medium-mcq-044",
    number: 44,
    refQuestionId: "backend-medium-075",
    topic: "Redis Caching Patterns",
    question: "Attackers send 50,000 requests/sec for random nonexistent user IDs (`/users/does-not-exist-999`), hitting the DB on every single request because nothing is cached. What is this called, and how do you stop it?",
    options: [
      "Cache Penetration; stop it with negative caching (short-TTL null markers) or a Bloom filter in front of the cache",
      "Cache Stampede; stop it with Write-Through",
      "Hot Key saturation; stop it with `KEYS *`",
      "Write Skew; stop it with `SERIALIZABLE`"
    ],
    correctIndex: 0,
    explanation: "Cache Penetration bypasses cache completely for nonexistent keys; caching short-lived `\"NULL\"` markers or checking a Bloom filter shields the DB."
  },
  {
    id: "backend-medium-mcq-045",
    number: 45,
    refQuestionId: "backend-medium-077",
    topic: "Redis Caching Patterns",
    question: "If a single Redis instance holds BOTH expendable cached API responses (with TTLs) AND critical user session keys (with no TTL? Or critical TTLs—wait: assume sessions have TTLs too or no TTL), which `maxmemory-policy` prevents evicting non-TTL keys, or why isolate instances?",
    options: [
      "`allkeys-lru`",
      "`volatile-lru` (evicts only keys with an `EXPIRE` set), or better: isolate critical sessions on a separate `noeviction` Redis instance",
      "`allkeys-random`",
      "`volatile-ttl` with `KEYS *`"
    ],
    correctIndex: 1,
    explanation: "`allkeys-lru` can evict any key including critical state; `volatile-lru` restricts eviction to TTL keys, and isolating sessions onto a `noeviction` instance is safest."
  },
  {
    id: "backend-medium-mcq-046",
    number: 46,
    refQuestionId: "backend-medium-078",
    topic: "Redis Caching Patterns",
    question: "Why can running `KEYS session:*` on a production Redis server with 10 million keys trigger an immediate API outage?",
    options: [
      "`KEYS` deletes all matching keys",
      "`KEYS` bypasses authentication",
      "Redis is single-threaded, so `KEYS *` blocks all other clients for seconds during an `O(N)` full keyspace scan; use `SCAN` instead",
      "`KEYS` triggers an AOF rewrite on every read"
    ],
    correctIndex: 2,
    explanation: "`KEYS` blocks Redis's main event loop completely until all keys are scanned; `SCAN` iterates incrementally in small batches."
  },
  {
    id: "backend-medium-mcq-047",
    number: 47,
    refQuestionId: "backend-medium-083",
    topic: "Rate Limiting Algorithms",
    question: "A Fixed Window rate limiter allows 100 requests per minute (`12:00`–`12:01`). A user sends 100 requests at `12:00:58` and 100 more at `12:01:02`. How many requests succeed in those 4 seconds?",
    options: [
      "100 requests",
      "50 requests",
      "101 requests",
      "200 requests (the Fixed Window boundary burst flaw)"
    ],
    correctIndex: 3,
    explanation: "Fixed windows reset cleanly at minute boundaries, permitting up to 2x the limit across a boundary; Sliding Window or Token Bucket mitigates this."
  },
  {
    id: "backend-medium-mcq-048",
    number: 48,
    refQuestionId: "backend-medium-084",
    topic: "Rate Limiting Algorithms",
    question: "In this Token Bucket function, starting with `tokens = 10`, `capacity = 10`, `refillPerSec = 2`, if 10 requests arrive at `t = 0` and 1 request arrives at `t = 1500ms`, does the request at `1500ms` pass?",
    code: `function allowRequest(bucket, nowMs, capacity = 10, refillPerSec = 2) {
  const elapsedSec = (nowMs - bucket.lastRefillMs) / 1000;
  bucket.tokens = Math.min(capacity, bucket.tokens + elapsedSec * refillPerSec);
  bucket.lastRefillMs = nowMs;
  if (bucket.tokens < 1) return false;
  bucket.tokens -= 1;
  return true;
}`,
    language: "javascript",
    options: [
      "Yes—`1.5s * 2 = 3` tokens refilled, so `3 >= 1` passes and leaves `2` tokens",
      "No—the bucket is locked for 10 seconds",
      "Yes—and leaves `10` tokens",
      "No—`elapsedSec` must be an integer"
    ],
    correctIndex: 0,
    explanation: "At `t = 0`, all 10 tokens are consumed (`0` left). Over `1.5s`, `1.5 * 2 = 3` tokens refill, allowing the request (`2` remaining)."
  },
  {
    id: "backend-medium-mcq-049",
    number: 49,
    refQuestionId: "backend-medium-086",
    topic: "Rate Limiting Algorithms",
    question: "How does the **Leaky Bucket** algorithm differ from **Token Bucket**?",
    options: [
      "Leaky Bucket stores unlimited tokens",
      "Leaky Bucket smooths traffic into a strictly constant outflow rate, whereas Token Bucket permits controlled short bursts up to bucket capacity",
      "Token Bucket drops every request if `capacity` isn't full",
      "Leaky Bucket cannot be implemented in Redis"
    ],
    correctIndex: 1,
    explanation: "Leaky Bucket shapes bursty arrivals into a flat steady drip rate; Token Bucket accumulates tokens to allow short bursts."
  },
  {
    id: "backend-medium-mcq-050",
    number: 50,
    refQuestionId: "backend-medium-087",
    topic: "Rate Limiting Algorithms",
    question: "Why should a distributed Redis rate limiter execute its read-check-decrement logic inside a Lua script (`EVALSHA`)?",
    options: [
      "Lua compresses HTTP headers automatically",
      "Redis cannot store integers without Lua",
      "Redis executes a Lua script atomically as a single operation, preventing concurrent servers from racing past the limit",
      "Lua bypasses TCP latency completely even on different continents"
    ],
    correctIndex: 2,
    explanation: "Separate `GET` + `INCR` commands from multiple API instances race under concurrency; a Lua script runs atomically in Redis's single thread."
  },
  {
    id: "backend-medium-mcq-051",
    number: 51,
    refQuestionId: "backend-medium-089",
    topic: "Rate Limiting Algorithms",
    question: "Why is rate limiting authenticated APIs solely by `req.ip` flawed in production?",
    options: [
      "`req.ip` is always `undefined` in HTTPS",
      "Thousands of corporate/mobile users share one NAT IP while attackers rotate IPs; rate-limit authenticated calls by `userId` or `apiKeyId` instead",
      "IPv6 addresses cannot be stored in Redis",
      "Load balancers block `req.ip` headers"
    ],
    correctIndex: 1,
    explanation: "Shared NAT gateways cause false-positive blocks for legitimate users, and proxies require careful `trust proxy` configuration; key authenticated limits by identity."
  },
  {
    id: "backend-medium-mcq-052",
    number: 52,
    refQuestionId: "backend-medium-092",
    topic: "Logging, Validation & Security",
    question: "What happens if a Kubernetes **liveness** probe (`GET /health/live`) queries PostgreSQL and returns `503` during a brief 5-second DB hiccup?",
    options: [
      "Kubernetes shifts traffic temporarily without restarting pods",
      "PostgreSQL restarts automatically",
      "Kubernetes kills and restarts ALL app pods simultaneously, creating a restart storm that hammers the recovering DB",
      "Nothing—liveness probes ignore `503`"
    ],
    correctIndex: 2,
    explanation: "Put dependency checks in **readiness** probes (removing unhealthy pods from traffic), never in **liveness** probes (which trigger container restarts)."
  },
  {
    id: "backend-medium-mcq-053",
    number: 53,
    refQuestionId: "backend-medium-094",
    topic: "Logging, Validation & Security",
    question: "An attacker sends `{ \"email\": { \"$gt\": \"\" }, \"password\": { \"$ne\": \"\" } }` to a MongoDB login route that passes `req.body` unvalidated to `findOne`. What prevents this NoSQL injection?",
    options: [
      "Replacing `JSON.parse` with `eval`",
      "Using `HTTP PUT` instead of `POST`",
      "Wrapping the query in `try/catch`",
      "Validating `email` and `password` strictly as primitive `string`s (e.g., via Zod `z.string()`) at the API boundary"
    ],
    correctIndex: 3,
    explanation: "Ensuring input fields are strictly strings rejects nested operator objects (`$gt`, `$ne`) before they reach MongoDB."
  },
  {
    id: "backend-medium-mcq-054",
    number: 54,
    refQuestionId: "backend-medium-095",
    topic: "Logging, Validation & Security",
    question: "A webhook configuration endpoint lets users supply an avatar import URL, and the backend calls `fetch(req.body.url)`. An attacker submits `http://169.254.169.254/latest/meta-data/`. What vulnerability is this?",
    options: [
      "SSRF (Server-Side Request Forgery) targeting cloud instance metadata credentials",
      "XSS (Cross-Site Scripting)",
      "Clickjacking",
      "SQL Injection"
    ],
    correctIndex: 0,
    explanation: "Unvalidated server-side `fetch(userUrl)` lets attackers reach internal VPC services or cloud metadata (`169.254.169.254`). Resolve DNS and block private/link-local/loopback IPs."
  },
  {
    id: "backend-medium-mcq-055",
    number: 55,
    refQuestionId: "backend-medium-096",
    topic: "Logging, Validation & Security",
    question: "How can a poorly written RegExp with nested quantifiers like `/^(a+)+$/` take down an entire Node.js API server?",
    options: [
      "It corrupts the SQL database index",
      "Catastrophic backtracking (`O(2^N)`) freezes Node's single main event-loop thread on a crafted non-matching string (ReDoS)",
      "It triggers an automatic `SIGTERM`",
      "It leaks `.env` variables in stack traces"
    ],
    correctIndex: 1,
    explanation: "Synchronous regex catastrophic backtracking blocks the single JS thread completely; cap string lengths, avoid nested quantifiers, or use `re2`."
  },
  {
    id: "backend-medium-mcq-056",
    number: 56,
    refQuestionId: "backend-medium-098",
    topic: "Logging, Validation & Security",
    question: "What problem does Node.js `AsyncLocalStorage` solve cleanly for backend logging and tracing?",
    code: `export const reqContext = new AsyncLocalStorage();
app.use((req, _res, next) => {
  reqContext.run({ requestId: req.id }, next);
});`,
    language: "javascript",
    options: [
      "It persists logs to disk across crashes",
      "It shares global state across multiple server containers",
      "It propagates request-scoped metadata (`requestId`, `tenantId`) across async `await` boundaries without passing `req` into every function",
      "It replaces Redis caching"
    ],
    correctIndex: 2,
    explanation: "`AsyncLocalStorage` maintains an isolated async execution context per request so deep helper modules can read `requestId` automatically."
  },
  {
    id: "backend-medium-mcq-057",
    number: 57,
    refQuestionId: "backend-medium-099",
    topic: "Webhooks & Idempotency",
    question: "In this webhook signature verification function, why is checking `Math.abs(Date.now() / 1000 - Number(timestamp)) > 300` necessary alongside HMAC verification?",
    code: `if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;
const expected = crypto.createHmac("sha256", secret)
  .update(\`\${timestamp}.\`).update(rawBodyBuffer).digest("hex");`,
    language: "javascript",
    options: [
      "To convert UTC to local timezone",
      "Because SHA-256 keys expire every 5 minutes",
      "To reduce CPU usage of HMAC",
      "To prevent replay attacks where an attacker re-sends a validly signed old webhook payload days later"
    ],
    correctIndex: 3,
    explanation: "Including the timestamp inside the signed message and enforcing a short freshness window (e.g., 5 minutes) blocks replayed captures."
  },
  {
    id: "backend-medium-mcq-058",
    number: 58,
    refQuestionId: "backend-medium-100",
    topic: "Webhooks & Idempotency",
    question: "Why does verifying a webhook HMAC using `JSON.stringify(req.body)` frequently fail signature checks in production?",
    options: [
      "Parsing and re-stringifying JSON can alter whitespace, key ordering, or escaping, changing the byte stream that the sender signed",
      "`JSON.stringify` drops numbers",
      "HMAC-SHA256 only accepts XML",
      "`express.json()` encrypts `req.body`"
    ],
    correctIndex: 0,
    explanation: "Always capture and hash the exact untouched raw request `Buffer` before JSON parsing."
  },
  {
    id: "backend-medium-mcq-059",
    number: 59,
    refQuestionId: "backend-medium-101",
    topic: "Webhooks & Idempotency",
    question: "Your webhook receiver generates a 20-second PDF report before sending `200 OK`. Stripe times out at 10s and retries 5 times. What is the right architectural fix?",
    options: [
      "Increase Stripe's timeout via a response header",
      "Verify signature, idempotently persist/enqueue the event, return `200` immediately, and generate the PDF in a background worker",
      "Disable webhook signatures",
      "Return `500` on the first try intentionally"
    ],
    correctIndex: 1,
    explanation: "Acknowledge webhooks fast (`200`/`202`) after durable enqueueing so senders don't time out and multiply retries."
  },
  {
    id: "backend-medium-mcq-060",
    number: 60,
    refQuestionId: "backend-medium-103",
    topic: "Webhooks & Idempotency",
    question: "A client sends `POST /api/payments` twice with the same `Idempotency-Key: abc-123`—first with `{ amount: 500 }`, then with `{ amount: 900 }`. What should the server return on the second call?",
    code: `if (existing.payloadHash !== hash(req.body)) {
  return res.status(___).json({ error: "Idempotency key reused with different payload" });
}`,
    language: "javascript",
    options: [
      "The cached `201` response for `{ amount: 500 }`",
      "`204 No Content`",
      "`422 Unprocessable Content` (or `400`) rejecting mismatched payload reuse under the same key",
      "Process a second charge for `900`"
    ],
    correctIndex: 2,
    explanation: "Reusing an existing `Idempotency-Key` with a different request body is a client bug; reject with `422`/`400` rather than silently returning stale results or double-charging."
  },
  {
    id: "backend-medium-mcq-061",
    number: 61,
    refQuestionId: "backend-medium-010",
    topic: "JWT & Stateful Sessions",
    question: "Which registered JWT claim ensures a token issued for the `billing` API cannot be accepted by the `admin` API if both share the same auth provider?",
    options: [
      "`iat` (Issued At)",
      "`nbf` (Not Before)",
      "`jti` (JWT ID)",
      "`aud` (Audience)"
    ],
    correctIndex: 3,
    explanation: "Validating the `aud` claim restricts tokens to their intended recipient service."
  },
  {
    id: "backend-medium-mcq-062",
    number: 62,
    refQuestionId: "backend-medium-011",
    topic: "JWT & Stateful Sessions",
    question: "Why do security-sensitive apps combine **sliding** (idle) session expiration with a hard **absolute** expiration?",
    options: [
      "Idle sessions time out quickly if abandoned, while active compromised sessions are still forced to re-authenticate at the absolute cap",
      "Absolute expiration disables sliding expiration automatically",
      "Sliding expiration removes the need for cookies",
      "Databases require two timestamp columns"
    ],
    correctIndex: 0,
    explanation: "Sliding TTL gives smooth UX for active users, and absolute max lifetime ensures an indefinitely active attacker session still terminates."
  },
  {
    id: "backend-medium-mcq-063",
    number: 63,
    refQuestionId: "backend-medium-013",
    topic: "JWT & Stateful Sessions",
    question: "If your API authenticates users via `HttpOnly` cookies, which combination provides strong defense against CSRF?",
    options: [
      "`SameSite=None` without HTTPS",
      "`SameSite=Lax` (or `Strict`), avoiding mutating `GET` routes, plus custom CSRF token headers / non-simple `application/json` checks",
      "Storing JWTs in `localStorage` as well",
      "Setting `Access-Control-Allow-Origin: *`"
    ],
    correctIndex: 1,
    explanation: "`SameSite=Lax`/`Strict` blocks cross-site cookie submission on most mutations, and custom CSRF headers (or non-simple CORS-checked headers) add defense-in-depth."
  },
  {
    id: "backend-medium-mcq-064",
    number: 64,
    refQuestionId: "backend-medium-014",
    topic: "JWT & Stateful Sessions",
    question: "Tokens issued by the Auth service intermittently fail validation on API Server B with `jwt not active` (`nbf` in the future) for 2 seconds after login. What is the likely cause?",
    options: [
      "The token signature was corrupted by gzip",
      "API Server B has `RS256` disabled",
      "Clock skew between Auth server and Server B; fix via NTP sync and a small `clockTolerance` option",
      "Base64URL padding mismatch"
    ],
    correctIndex: 2,
    explanation: "Small system clock differences between servers make `iat`/`nbf` look slightly in the future; sync clocks via NTP and configure `clockTolerance` (e.g., 10s)."
  },
  {
    id: "backend-medium-mcq-065",
    number: 65,
    refQuestionId: "backend-medium-016",
    topic: "JWT & Stateful Sessions",
    question: "Why is stuffing 200 fine-grained user permissions and profile bio text inside a JWT an anti-pattern?",
    options: [
      "JWT libraries fail above 10 claims",
      "Base64URL forbids arrays",
      "`RS256` cannot sign objects",
      "Every HTTP request must transmit the bloated cookie/header (risking 4KB cookie/8KB header limits), and permissions go stale until `exp`"
    ],
    correctIndex: 3,
    explanation: "Keep JWTs compact (`sub`, roles/scopes, `exp`) to minimize per-request overhead and permission staleness."
  },
  {
    id: "backend-medium-mcq-066",
    number: 66,
    refQuestionId: "backend-medium-022",
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "Which access control model (inspired by Google Zanzibar) evaluates graph relationships like `user -> member -> team -> editor -> folder -> doc`?",
    options: [
      "ReBAC (Relationship-Based Access Control)",
      "Basic Auth",
      "MAC (Mandatory Access Control) only",
      "PKCE"
    ],
    correctIndex: 0,
    explanation: "ReBAC models permissions as traversable entity relationship graphs, excelling at hierarchical team/folder sharing."
  },
  {
    id: "backend-medium-mcq-067",
    number: 67,
    refQuestionId: "backend-medium-025",
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "In OpenID Connect, what is the role of the `nonce` parameter compared to `state`?",
    options: [
      "`nonce` replaces `client_secret`",
      "`state` protects the redirect flow from CSRF, while `nonce` is embedded inside the `id_token` to prevent `id_token` replay",
      "`nonce` encrypts the access token",
      "`nonce` selects the OAuth grant type"
    ],
    correctIndex: 1,
    explanation: "Verifying that `id_token.nonce` matches the session's stored nonce prevents an attacker from replaying a captured `id_token`."
  },
  {
    id: "backend-medium-mcq-068",
    number: 68,
    refQuestionId: "backend-medium-027",
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "Why do security-focused SPAs use the **Backend-for-Frontend (BFF)** pattern for OAuth 2.0?",
    options: [
      "To move React rendering into PostgreSQL",
      "To bypass CORS on third-party APIs without auth",
      "To keep OAuth access and refresh tokens strictly server-side behind `HttpOnly` same-origin cookies, never exposed to browser JS",
      "To avoid using PKCE"
    ],
    correctIndex: 2,
    explanation: "A BFF handles token storage and OAuth code exchange on a lightweight same-origin server so XSS cannot steal OAuth tokens from JS."
  },
  {
    id: "backend-medium-mcq-069",
    number: 69,
    refQuestionId: "backend-medium-029",
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "How should developer API keys (`sk_live_...`) be stored in your backend database?",
    options: [
      "In plaintext so support engineers can read them back to customers",
      "Base64-encoded in a `VARCHAR` column",
      "Encrypted with a hardcoded frontend key",
      "Show once on creation and store only a cryptographic hash (`SHA-256` / HMAC) for verification"
    ],
    correctIndex: 3,
    explanation: "Treat high-entropy API keys like secrets: display once at generation and persist only a one-way hash."
  },
  {
    id: "backend-medium-mcq-070",
    number: 70,
    refQuestionId: "backend-medium-039",
    topic: "Transactions & Isolation Levels",
    question: "Two doctors on call both check `COUNT(*) WHERE on_call = true` (sees `2`), and each sets `on_call = false` on their *own* distinct row—leaving `0` doctors on call! Which anomaly is this, and what isolation level stops it?",
    options: [
      "Write Skew; stopped by `SERIALIZABLE` isolation (or explicit table/parent locking)",
      "Dirty Read; stopped by `READ COMMITTED`",
      "Phantom Read; stopped by `READ UNCOMMITTED`",
      "Lost Update; stopped by `READ COMMITTED`"
    ],
    correctIndex: 0,
    explanation: "Write skew occurs under Snapshot Isolation (`REPEATABLE READ`) when concurrent transactions update disjoint rows that jointly violate an invariant; `SERIALIZABLE` catches it."
  },
  {
    id: "backend-medium-mcq-071",
    number: 71,
    refQuestionId: "backend-medium-040",
    topic: "Transactions & Isolation Levels",
    question: "In PostgreSQL, if an optional `INSERT` fails with a unique violation inside an active `BEGIN ... COMMIT` block without a `SAVEPOINT`, what happens to subsequent SQL statements in that same transaction?",
    options: [
      "They continue running normally",
      "PostgreSQL marks the entire transaction aborted (`25P02`) and rejects all further statements until `ROLLBACK`",
      "PostgreSQL auto-commits prior statements",
      "PostgreSQL restarts the connection pool"
    ],
    correctIndex: 1,
    explanation: "Postgres aborts the whole transaction on any SQL error unless you wrap risky statements in `SAVEPOINT` and `ROLLBACK TO SAVEPOINT`."
  },
  {
    id: "backend-medium-mcq-072",
    number: 72,
    refQuestionId: "backend-medium-044",
    topic: "Transactions & Isolation Levels",
    question: "What dual role does the Write-Ahead Log (WAL) serve in PostgreSQL and InnoDB?",
    options: [
      "It caches `SELECT` query results in RAM",
      "It stores JSON schemas for GraphQL",
      "It ensures crash-safe Durability via sequential appends AND streams replication changes to standbys/CDC",
      "It compresses B-Tree indexes"
    ],
    correctIndex: 2,
    explanation: "Writing sequential WAL records before flushing random table pages ensures fast durable commits and powers streaming replicas."
  },
  {
    id: "backend-medium-mcq-073",
    number: 73,
    refQuestionId: "backend-medium-045",
    topic: "Transactions & Isolation Levels",
    question: "When running transactions at `SERIALIZABLE` isolation in PostgreSQL, what must application code do when SQLSTATE `40001` (`serialization_failure`) is thrown?",
    options: [
      "Return `200 OK` immediately",
      "Drop down to `READ UNCOMMITTED`",
      "Ignore the error and keep the partial transaction",
      "Catch `40001` and safely retry the entire transaction from `BEGIN` (with bounded attempts and jitter)"
    ],
    correctIndex: 3,
    explanation: "Serializable Snapshot Isolation aborts conflicting transactions with `40001` rather than locking; callers must wrap them in a retry loop."
  },
  {
    id: "backend-medium-mcq-074",
    number: 74,
    refQuestionId: "backend-medium-047",
    topic: "Database Indexing & Query Tuning",
    question: "Given a composite index `ON orders (tenant_id, status, created_at)`, which query CANNOT efficiently use this index from the root?",
    options: [
      "`WHERE status = 'paid' ORDER BY created_at DESC` (omits leftmost `tenant_id`)",
      "`WHERE tenant_id = 5`",
      "`WHERE tenant_id = 5 AND status = 'paid'`",
      "`WHERE tenant_id = 5 AND status = 'paid' AND created_at > '2026-01-01'`"
    ],
    correctIndex: 0,
    explanation: "By the leftmost prefix rule, skipping `tenant_id` prevents efficient B-Tree seek because `status` values are partitioned inside each `tenant_id`."
  },
  {
    id: "backend-medium-mcq-075",
    number: 75,
    refQuestionId: "backend-medium-052",
    topic: "Database Indexing & Query Tuning",
    question: "Why should you be cautious when running `EXPLAIN ANALYZE DELETE FROM orders;` on a production database without wrapping it in a rolled-back transaction?",
    options: [
      "`EXPLAIN ANALYZE` only prints estimates and skips running the query",
      "`EXPLAIN ANALYZE` actually EXECUTES the `DELETE` statement on real data before reporting timings!",
      "`EXPLAIN ANALYZE` drops all indexes first",
      "`EXPLAIN ANALYZE` disables autovacuum permanently"
    ],
    correctIndex: 1,
    explanation: "`EXPLAIN` plans without running; `EXPLAIN ANALYZE` executes the query for real—always wrap write tests in `BEGIN; EXPLAIN ANALYZE ...; ROLLBACK;`."
  },
  {
    id: "backend-medium-mcq-076",
    number: 76,
    refQuestionId: "backend-medium-055",
    topic: "Database Indexing & Query Tuning",
    question: "An index exists on `orders.status`, yet `EXPLAIN ANALYZE` shows a `Seq Scan` for `WHERE status = 'completed'` where 92% of rows are `'completed'`. Why?",
    options: [
      "The index is corrupted",
      "PostgreSQL ignores indexes on string columns",
      "Reading 92% of rows sequentially is far faster than random index + heap pointer lookups (low selectivity)",
      "`Seq Scan` is a bug in the optimizer"
    ],
    correctIndex: 2,
    explanation: "When a filter matches a large fraction of the table, sequential I/O beats chasing scattered index pointers into the heap."
  },
  {
    id: "backend-medium-mcq-077",
    number: 77,
    refQuestionId: "backend-medium-056",
    topic: "Database Indexing & Query Tuning",
    question: "Which PostgreSQL index type best accelerates JSONB containment (`metadata @> '{\"tier\":\"pro\"}'`) and array overlap (`tags && ARRAY['node','api']`)?",
    options: [
      "Hash index",
      "BRIN index only",
      "B-Tree index on the whole JSONB column",
      "GIN (Generalized Inverted Index)"
    ],
    correctIndex: 3,
    explanation: "GIN indexes decompose composite values (JSONB keys/values, arrays, `tsvector`) into inverted postings lists for fast containment lookups."
  },
  {
    id: "backend-medium-mcq-078",
    number: 78,
    refQuestionId: "backend-medium-058",
    topic: "Database Indexing & Query Tuning",
    question: "Why can `SELECT COUNT(*) FROM huge_table;` without a `WHERE` clause take seconds in PostgreSQL/MySQL InnoDB?",
    options: [
      "Under MVCC, row visibility depends on each transaction's snapshot, so the engine must scan the table or index rather than reading a single global counter",
      "SQL lacks a `COUNT` optimizer",
      "`COUNT(*)` sorts the entire table first",
      "PostgreSQL locks the table before counting"
    ],
    correctIndex: 0,
    explanation: "MVCC visibility prevents a single global exact counter; use cursor `hasMore` pagination or `reltuples` estimates for large UIs."
  },
  {
    id: "backend-medium-mcq-079",
    number: 79,
    refQuestionId: "backend-medium-060",
    topic: "Database Indexing & Query Tuning",
    question: "Column `account_code` is `VARCHAR(20)` with a B-Tree index. Why does `WHERE account_code = 10492` (passing an integer) cause a slow Sequential Scan?",
    options: [
      "B-Trees cannot index digits inside strings",
      "Implicit casting converts the indexed column (`account_code::integer`) per row, preventing B-Tree lookup",
      "Integers trigger `SERIALIZABLE` scans",
      "PostgreSQL requires `LIKE` for numbers"
    ],
    correctIndex: 1,
    explanation: "Always pass parameter types matching the column type (`'10492'` string) so implicit casts don't invalidate indexes."
  },
  {
    id: "backend-medium-mcq-080",
    number: 80,
    refQuestionId: "backend-medium-065",
    topic: "Connection Pooling & DB Scaling",
    question: "Why should backend Postgres pools configure `statement_timeout` (e.g., 5–10s) alongside `connectionTimeoutMillis`?",
    options: [
      "To speed up `CREATE TABLE` DDL",
      "To cache query results in Node",
      "So runaway unindexed queries abort quickly instead of pinning DB CPU, locks, and pool slots indefinitely",
      "To disable MVCC snapshots"
    ],
    correctIndex: 2,
    explanation: "Bounding query execution time prevents one slow report query from saturating all pool connections and crashing the API."
  },
  {
    id: "backend-medium-mcq-081",
    number: 81,
    refQuestionId: "backend-medium-068",
    topic: "Connection Pooling & DB Scaling",
    question: "Why does monthly range-partitioning a 1-billion-row `audit_logs` table make deleting logs older than 12 months instantaneous?",
    options: [
      "Partitions bypass WAL logging on inserts",
      "Partitioning removes all primary keys",
      "`DELETE FROM` runs 100x faster on partitioned rows",
      "You simply run `DROP TABLE` / `DETACH PARTITION` on the expired monthly partition instead of a massive row-by-row `DELETE` and `VACUUM`"
    ],
    correctIndex: 3,
    explanation: "Dropping an expired partition unlinks the underlying table files instantly with zero MVCC dead-tuple bloat."
  },
  {
    id: "backend-medium-mcq-082",
    number: 82,
    refQuestionId: "backend-medium-073",
    topic: "Redis Caching Patterns",
    question: "Why is **invalidating (`DEL`)** a Redis key after updating the database usually safer than **overwriting (`SET`)** the new value into Redis?",
    options: [
      "Concurrent DB updates can finish out of order relative to cache `SET`s, leaving stale data cached until TTL; `DEL` forces a clean reload",
      "`SET` locks Redis for 1 second",
      "`DEL` automatically updates PostgreSQL too",
      "`SET` cannot overwrite existing keys"
    ],
    correctIndex: 0,
    explanation: "If Request A updates DB first, Request B updates DB second, and B writes cache before A writes cache, `SET` permanently caches stale A until TTL."
  },
  {
    id: "backend-medium-mcq-083",
    number: 83,
    refQuestionId: "backend-medium-079",
    topic: "Redis Caching Patterns",
    question: "You need to read 200 distinct cached user keys from Redis inside one request. Which approach minimizes network round-trip latency?",
    options: [
      "Await 200 sequential `redis.get(key)` calls in a `for` loop",
      "Batch them with `MGET` or a Redis **Pipeline** into a single network round-trip",
      "Run `KEYS *` once",
      "Open 200 separate TCP connections"
    ],
    correctIndex: 1,
    explanation: "Pipelining (or `MGET` if keys share a slot/non-cluster) collapses 200 RTTs into 1 RTT."
  },
  {
    id: "backend-medium-mcq-084",
    number: 84,
    refQuestionId: "backend-medium-080",
    topic: "Redis Caching Patterns",
    question: "Which Redis persistence mode appends every write command to a log (typically `fsync`ed every second) for minimal data loss on crash?",
    options: [
      "`RDB` snapshots only",
      "`volatile-lru`",
      "`AOF` (Append-Only File)",
      "`SCAN` persistence"
    ],
    correctIndex: 2,
    explanation: "`AOF` logs write commands sequentially with `appendfsync everysec` losing at most ~1s on crash, whereas `RDB` takes periodic snapshots."
  },
  {
    id: "backend-medium-mcq-085",
    number: 85,
    refQuestionId: "backend-medium-081",
    topic: "Redis Caching Patterns",
    question: "You only need to atomically increment a user's `unreadNotifications` counter and read `displayName` inside `user:42`. Which Redis data structure is cleanest?",
    options: [
      "A single JSON string requiring GET -> parse -> stringify -> SET",
      "A Redis `List` (`LPUSH`)",
      "A Pub/Sub channel",
      "A Redis `Hash` (`HINCRBY user:42 unread 1`, `HGET user:42 displayName`)"
    ],
    correctIndex: 3,
    explanation: "Redis Hashes allow atomic field-level increments and partial field reads without shipping or re-serializing an entire JSON string."
  },
  {
    id: "backend-medium-mcq-086",
    number: 86,
    refQuestionId: "backend-medium-082",
    topic: "Redis Caching Patterns",
    question: "One viral key (`config:homepage`) receives 150,000 reads/sec, pegging CPU on one Redis Cluster node to 100% while all other nodes sit at 5%. How do you relieve the hot key?",
    options: [
      "Add a tiny local L1 in-memory cache (e.g., 1–3s TTL in each app server) or shard read copies (`config:homepage:0..9`)",
      "Switch `allkeys-lru` to `noeviction`",
      "Run `BGSAVE` every second",
      "Replace `GET` with `KEYS`"
    ],
    correctIndex: 0,
    explanation: "A short-TTL L1 process cache absorbs almost all repeated hot-key reads locally before hitting Redis."
  },
  {
    id: "backend-medium-mcq-087",
    number: 87,
    refQuestionId: "backend-medium-085",
    topic: "Rate Limiting Algorithms",
    question: "How does the **Sliding Window Counter** algorithm eliminate Fixed Window boundary bursts while using only `O(1)` memory per user?",
    options: [
      "It stores every individual request timestamp in an array",
      "It weights the previous window's count by the remaining overlap fraction plus the current window's count",
      "It blocks all traffic for 10 seconds at every minute boundary",
      "It doubles the limit automatically"
    ],
    correctIndex: 1,
    explanation: "Sliding Window Counter blends `prevCount * overlapRatio + currCount` using just two counters per user."
  },
  {
    id: "backend-medium-mcq-088",
    number: 88,
    refQuestionId: "backend-medium-088",
    topic: "Rate Limiting Algorithms",
    question: "If Redis suffers a brief outage, what is the usual resilience default for general (non-auth) API rate limiting?",
    options: [
      "Return `500` on every API endpoint site-wide",
      "Shut down all Node.js containers",
      "Fail open (log/alert and allow traffic—or fall back to a local in-memory limiter) so Redis downtime doesn't break the whole product",
      "Disable HTTPS"
    ],
    correctIndex: 2,
    explanation: "Failing open (or degrading to an in-process fallback) keeps core user traffic alive when the rate-limiter store blips."
  },
  {
    id: "backend-medium-mcq-089",
    number: 89,
    refQuestionId: "backend-medium-090",
    topic: "Rate Limiting Algorithms",
    question: "Which response headers allow well-behaved API SDKs to pace themselves proactively before hitting `429`?",
    options: [
      "`ETag` and `If-None-Match`",
      "`X-Frame-Options` and `HSTS`",
      "`Set-Cookie` and `SameSite`",
      "`RateLimit-Limit`, `RateLimit-Remaining`, and `RateLimit-Reset` (plus `Retry-After` on `429`)"
    ],
    correctIndex: 3,
    explanation: "Advertising quota limits and reset timestamps lets client SDKs throttle or back off smoothly."
  },
  {
    id: "backend-medium-mcq-090",
    number: 90,
    refQuestionId: "backend-medium-091",
    topic: "Logging, Validation & Security",
    question: "Why does `pino` output single-line JSON (`{\"level\":30,\"requestId\":\"r1\",\"durationMs\":42,\"msg\":\"ok\"}`) instead of multi-line formatted text?",
    options: [
      "Log aggregators (ELK/Datadog/Loki) ingest single-line JSON as structured fields for instant filtering, aggregation, and dashboards",
      "JavaScript `console` cannot print spaces",
      "JSON logs bypass `stdout` buffers",
      "Multi-line text causes SQL injection"
    ],
    correctIndex: 0,
    explanation: "Single-line structured JSON prevents multi-line log splitting and makes every field queryable without brittle regex parsing."
  },
  {
    id: "backend-medium-mcq-091",
    number: 91,
    refQuestionId: "backend-medium-093",
    topic: "Logging, Validation & Security",
    question: "What extra protection does `.strict()` add to this Zod validation schema?",
    code: `const UpdateProfileSchema = z.object({
  displayName: z.string().min(1).max(60),
  bio: z.string().max(240).optional()
}).strict();`,
    language: "javascript",
    options: [
      "It encrypts `displayName`",
      "It rejects payloads containing unexpected extra keys (e.g., `role: \"admin\"`), blocking mass-assignment attempts",
      "It converts `bio` to uppercase",
      "It skips `max(240)` checks"
    ],
    correctIndex: 1,
    explanation: "`.strict()` fails validation if unknown properties are present (while Zod's default strips them), stopping mass assignment at the boundary."
  },
  {
    id: "backend-medium-mcq-092",
    number: 92,
    refQuestionId: "backend-medium-097",
    topic: "Logging, Validation & Security",
    question: "Which malicious JSON key can trigger **Prototype Pollution** when passed into an unsafe recursive `deepMerge(target, req.body)` helper?",
    options: [
      "`id`",
      "`$where`",
      "`__proto__` (or `constructor` / `prototype`)",
      "`Content-Type`"
    ],
    correctIndex: 2,
    explanation: "Merging untrusted `__proto__` or `constructor.prototype` keys can mutate `Object.prototype` globally; block those keys and use `Map`/`Object.create(null)`."
  },
  {
    id: "backend-medium-mcq-093",
    number: 93,
    refQuestionId: "backend-medium-102",
    topic: "Webhooks & Idempotency",
    question: "A payment webhook provider guarantees **at-least-once** delivery and occasionally delivers `evt_123` twice. How should your consumer guarantee `evt_123` only credits the account once?",
    options: [
      "Store `evt_123` in a local JS `Set` inside one server container",
      "Sleep 5 seconds before returning `200`",
      "Rely on HTTP `ETag` headers",
      "Insert `event_id` into a `processed_events` table with a `UNIQUE` constraint inside the same DB transaction as the account credit"
    ],
    correctIndex: 3,
    explanation: "A `UNIQUE` constraint on `event_id` inside the same ACID transaction guarantees atomic deduplication across all server instances and restarts."
  },
  {
    id: "backend-medium-mcq-094",
    number: 94,
    refQuestionId: "backend-medium-104",
    topic: "Webhooks & Idempotency",
    question: "When building an *outbound* webhook delivery worker, why should slow or failing subscriber endpoints be isolated from healthy customers?",
    options: [
      "So one customer's 30-second hanging server doesn't fill all worker slots and delay webhooks for every other customer",
      "Because HTTPS forbids concurrent deliveries to different domains",
      "To skip HMAC signing on slow endpoints",
      "Because JSON payloads grow over retries"
    ],
    correctIndex: 0,
    explanation: "Per-endpoint concurrency caps, strict timeouts, exponential backoff, and auto-circuit-breaking prevent noisy-neighbor head-of-line blocking."
  },
  {
    id: "backend-medium-mcq-095",
    number: 95,
    refQuestionId: "backend-medium-105",
    topic: "Webhooks & Idempotency",
    question: "Your webhook handler receives `invoice.paid` *before* `invoice.created` due to network retries. How do you make your webhook consumer resilient to out-of-order delivery?",
    options: [
      "Crash with `500` permanently",
      "Guard state transitions with entity versions/timestamps or treat the webhook as a trigger to fetch current canonical state from the provider's API",
      "Disable retries on the sender",
      "Assume TCP guarantees cross-request ordering across retries"
    ],
    correctIndex: 1,
    explanation: "Checking monotonic state/timestamps or fetching canonical state from the source API prevents stale events from regressing state."
  },
  {
    id: "backend-medium-mcq-096",
    number: 96,
    refQuestionId: "backend-medium-023",
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "Why is checking granular permissions (`requirePermission('invoices:refund')`) cleaner than checking role names (`if (role === 'admin' || role === 'support_lead')`) inside every route?",
    options: [
      "Role names cannot be stored in JWTs",
      "Routes execute faster without HTTP headers",
      "Adding or adjusting roles in one permission map updates access cleanly without editing dozens of route handlers",
      "`403` errors are converted into `200`"
    ],
    correctIndex: 2,
    explanation: "Decoupling capabilities from role names keeps business policies centralized and easy to evolve."
  },
  {
    id: "backend-medium-mcq-097",
    number: 97,
    refQuestionId: "backend-medium-026",
    topic: "OAuth 2.0, OIDC & Access Control",
    question: "When does a backend resource server use OAuth 2.0 Token Introspection (`RFC 7662`) instead of local JWT verification?",
    options: [
      "When tokens are Base64-encoded passwords",
      "When the client uses PKCE in the browser",
      "When `HS256` is configured locally",
      "When validating opaque tokens or requiring real-time revocation status directly from the authorization server"
    ],
    correctIndex: 3,
    explanation: "Opaque tokens have no self-contained claims, so resource servers query the auth server's introspection endpoint (often caching briefly)."
  },
  {
    id: "backend-medium-mcq-098",
    number: 98,
    refQuestionId: "backend-medium-043",
    topic: "Transactions & Isolation Levels",
    question: "When are PostgreSQL Advisory Locks (`pg_advisory_lock(key)`) a practical fit?",
    options: [
      "Coordinating mutual exclusion on an arbitrary application ID (e.g., per-tenant sync job) without needing a physical row or Redis",
      "Replacing `NOT NULL` constraints",
      "Preventing `SELECT *` queries",
      "Encrypting WAL files"
    ],
    correctIndex: 0,
    explanation: "Advisory locks give lightweight cooperative locking inside Postgres keyed by integer IDs when no table row exists to lock."
  },
  {
    id: "backend-medium-mcq-099",
    number: 99,
    refQuestionId: "backend-medium-054",
    topic: "Database Indexing & Query Tuning",
    question: "You add 12 B-Tree indexes on a write-heavy `events` table. What side effect should you expect?",
    options: [
      "Inserts and updates speed up 12x",
      "`INSERT`/`UPDATE`/`DELETE` latency worsens, WAL volume grows, and index RAM pressure increases",
      "Queries automatically skip `WHERE` clauses",
      "`SELECT COUNT(*)` becomes `O(1)`"
    ],
    correctIndex: 1,
    explanation: "Every index must be maintained on writes and competes for buffer pool RAM; index selectively for real query patterns."
  },
  {
    id: "backend-medium-mcq-100",
    number: 100,
    refQuestionId: "backend-medium-070",
    topic: "Connection Pooling & DB Scaling",
    question: "During an automated primary DB failover, existing pooled connections briefly return `cannot execute INSERT in a read-only transaction`. How must the app's DB pool recover?",
    options: [
      "Wait 24 hours for the pool to reset",
      "Switch all writes to `GET` requests",
      "Detect fatal/read-only connection errors, evict broken sockets, and re-resolve DNS (with low TTL) to connect to the newly promoted primary",
      "Increase `max` connections to 1,000"
    ],
    correctIndex: 2,
    explanation: "Evicting stale sockets to the demoted primary and honoring short DNS TTLs lets the pool reconnect cleanly to the new writer."
  }
];
