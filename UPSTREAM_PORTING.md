# Upstream Porting Plan

Daemun tracks `gethomepage/homepage` from the supported baseline recorded in
`tools/release-gate/upstream-baseline.json`. Candidate changes are reviewed from
upstream's `dev` branch, but the baseline only advances after the corresponding
Hono and static-rendering contracts are covered locally.

## Current Review

- Supported baseline: `c393e8a4` (`v1.13.2`, captured 2026-08-06); unchanged pending local contract coverage.
- Reviewed upstream head: `666869ca` (`dev`, 2026-10-02); `main` at `6b692610` is its ancestor.
- Ported from this review: Qui; Pulse v6; Duplicati's pre-first-job 404; What's Up Docker bearer tokens; Jellyfin album counts.
- Deferred: Feed (XML parser dependency and feed presentation), Bookorbit (new API proxy), and Custom API info (separate endpoint and UI from the existing service widget).

The upstream baseline remains pinned until the corresponding Hono and static-rendering contracts are covered locally.

- Synced `main` at `6b692610` (`v2.4.0`) into the integration branch, retaining
  Daemun's Hono/auth/static-rendering core. `dev` remains fetched at `8ec79250`
  for review; the supported baseline remains `c393e8a4` pending contract coverage.
- The October sync candidate targets `main` at `2e5f10134ae3`, the revision from
  failed workflow run `40354867053`: NetBird, the Prometheus four-metric rendering
  fix, and locale updates. NetBird's Vite loader and `Token` authorization are
  ported into Daemun-owned adapters; later syncs retain those local adapters.

- December widget sync: merge `ba7db55c` (`main`, v2.9.1) with its original ancestry. Includes Arcane v3, BookOrbit API keys, Beszel and Pi-hole session renewal, Glances chart bounds, iCal recurrence/timezone fixes, QNAP volume matching, qBittorrent counts, widget docs and translations. Retain Daemun’s typed Docker adapter and D3 charts instead of parallel SWR/Recharts implementations. Non-widget server and deployment changes are outside this sync; the supported baseline is unchanged.

## Ongoing Sync

- Keep `origin` for Daemun and `upstream` for `gethomepage/homepage`; sync from
  `upstream/main`, and review newer `upstream/dev` changes separately.
- Integrate upstream in one sync branch/merge, not one cherry-pick per upstream
  commit. Resolve by ownership: take upstream widget behavior and tests, retain
  Daemun's Hono server, API routing, authentication, static rendering, and
  deployment runtime. Adapt widget/API contract changes at the Hono seam.
- Do not use a blanket `ours` strategy: it can silently discard widget changes.
  Do not mark an upstream revision integrated until its widget changes are
  either ported or deliberately deferred and recorded below.
- Check `pnpm gate:widgets`, `pnpm gate:upstream-contracts`, focused tests, and
  an actual server smoke before completing a sync.
- The scheduled `Upstream Widget Sync` workflow opens or updates
  `automation/upstream-widgets` as a PR; it does not merge into `main`.
  Repository Actions settings must allow GitHub Actions to create pull requests
  (`can_approve_pull_request_reviews: true`). Keep default token permissions
  read-only; the workflow requests its own contents/PR write permissions.
  Conflict enumeration uses `git --no-optional-locks diff` because Bash process
  substitution runs alongside checkout; a read-only diff must not refresh and
  lock the index while the resolver writes it.
- Before committing a candidate, normalize Markdown links to Starlight routes
  and map `memory-cache` imports to `utils/cache`. When Feed is imported, add
  its `sax` and `xml-js` dependencies to the candidate manifest and lockfile.
  Retain the frozen install, widget/docs/API gates, tests, and build validation.

## Tasks

1. **Portable widget changes — complete**
   - Add the Pulse widget and documentation.
   - Add Dockhand token authentication.
   - Add qBittorrent API-key authentication.
   - Accept Dispatcharr v24 `channel_name` responses.
   - Confirm the Seerr fallback fix is already present.
   - Add the Duplicati, Maintainerr, Sportarr, and Syncthing widgets with
     docs, tests, locale keys, and registry entries.
   - Ignore archived drives in Scrutiny, accept the OMV v8 auth response,
     expand date-only recurring iCal events, correct the WMO 80-82 shower
     icons, simplify qBittorrent API-key handling, and prefer the `status`
     field in Radarr/Sonarr queue details.
2. **Shared proxy behavior — complete**
   - Confirm explicit cookie replacement and redirect/login callers are already
     present with tests in Daemun.
3. **Homepage authentication — complete**
   - Port password and OIDC (authorization-code with PKCE) authentication with
     Hono-signed server sessions and upstream-compatible environment variables.
   - Protect the Hono root and API routes while preserving healthcheck and
     token-authorized MCP access.
   - Cover redirects, signed cookies, healthcheck bypass, and static-home order.
   - Compare passwords by SHA-256 digest (constant-time, multibyte-safe).
4. **MCP endpoint — complete**
   - Port the read-only JSON-RPC tools and config resources independently of
     Next.js; write operations remain deliberately unavailable.
   - Mount Hono transport with opt-in enablement and constant-time bearer /
     header token checks; require a token or an authenticated session.
   - Cover protocol tool exposure and endpoint authorization.
5. **Baseline promotion — complete**
   - Recompared `main` at `c393e8a4` (v1.13.2): no new widgets vs. the
     previous baseline; the Dispatcharr v24 and Seerr fixes were already
     ported. Ported the remaining `main` changes: reduced `/api/validate`
     error output and the Docker HEALTHCHECK `-Y off` fix.
   - Updated the baseline and contract map after all newly introduced tests
     have local equivalents.

Dependency-only, CI-only, MkDocs, and `next-i18next` import churn are excluded;
Daemun owns those layers separately.

## Verification

For each portable batch, run the focused tests first, followed by:

```bash
pnpm lint
pnpm test
pnpm build
pnpm gate:widgets
pnpm gate:upstream-contracts
pnpm gate:docs-parity
```
