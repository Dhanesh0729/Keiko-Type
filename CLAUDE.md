# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Keiko is a React 19 + Vite typing-practice app (plain JS/JSX, no TypeScript, no router library, no linter configured). Clerk provides optional auth; Supabase provides optional cloud sync. Guests have access to every typing feature, and that must keep working with no env configuration.

## Commands

```sh
npm install
npm run dev        # vite --host 0.0.0.0
npm run build      # production build to dist/
npm run preview
npm test           # node --test tests/*.test.js
node --test tests/session.test.js                          # single file
node --test --test-name-pattern="15-second" tests/session.test.js   # single test
node scripts/revert-god-mode.mjs --check                   # verify God Mode is still selectively reversible
```

Tests use Node's built-in `node:test` runner with JSDOM and `React.act`, not Jest or Vitest. Some tests bundle JSX on the fly with `esbuild` and mock modules through resolve plugins (see `tests/data-provider.test.js`). `tests/data.test.js` runs the real `supabase/` SQL against PGlite. Before you call a change done, run both `npm test` and `npm run build`.

## Architecture

- **`src/main.jsx`** is the app shell: typing engine, modes (time / words / quote / custom / untimed `free`), themes, keyboard, sounds, mascot, and the sidebar pages. Most UI work happens here. Code style is dense, often with one component per line.
- **`src/session.js`**: `useSessionClock` checks a wall-clock deadline (`Date.now() - startTime`) on a 50ms interval. It reconciles again on `focus` and `visibilitychange`, so background tabs expire correctly. Callbacks live in a ref so typing re-renders never restart the clock. Untimed (`mode==='free'`) ends after 5s idle, and the idle grace is excluded from the score. `buildTimeline` produces the per-second analytics shown in `MatchAnalytics.jsx`.
- **`src/sounds.js`**: `SOUND_PROFILES` are synthesized Web Audio recipes (oscillator tones plus optional filtered noise). Each profile must stay audibly distinct; `tests/sounds.test.js` checks that. God Mode overrides keystroke sound with `playGodKey`.
- **`src/navigation.js`**: hand-rolled routing via `PAGE_PATHS` and `history.pushState`. Routes: `/`, `/progress`, `/appearance`, `/data`, `/about`, `/help`, `/contact`, `/privacy`. It also handles reduced motion, both system and manual.
- **Data layer (`src/data/`)**:
  - `model.js` validates, dedupes and caps everything (500 summaries; detail kept for the latest 50 matches, limited by 7/30/90-day retention). `cleanSettings` is an allowlist, so **any new persisted setting must be added there** or it is silently dropped.
  - `ProgressProvider.jsx` keeps localStorage in separate scopes: `keiko:v2:guest` and `keiko:v2:<clerkId>`, plus `:backups` and `:guest-choice`. It also handles guest→account import consent, daily snapshots, and serialized cloud sync. Account switches during in-flight requests must never leak data across scopes.
  - `cloud.js` is the Supabase transport. It calls only the RPCs `keiko_read`, `keiko_write(expected_revision, expected_generation, …)` and `keiko_reset`, authorized by the Clerk session token. SQLSTATE `40001` means conflict: reload and reconcile. A reset bumps `generation` so stale devices cannot restore deleted data. Cloud payloads strip mistaken characters and passages.
- **`src/auth.jsx`**: optional Clerk provider. When `VITE_CLERK_PUBLISHABLE_KEY` is missing, the app falls back to guest mode.
- **Companion**: `companion.js` holds defaults and reaction logic, `Companion.jsx` holds the studio and face, `CompanionDivine.jsx` holds the divine costume, and `useCompanionPreview.js` handles previews, which must restore the prior state.
- **God Mode (`src/features/god-mode/`)** is deliberately isolated. Its integration points in `main.jsx` are recorded as exact string patches in `.feature-backups/god-mode/patches.json`, and `scripts/revert-god-mode.mjs` reverses them. If you edit the God Mode integration lines in `main.jsx` (marked `GOD_MODE_INTEGRATION`) or the code around them, the reversal breaks. Run `--check` after touching them, and only run `--apply` if the user asks to revert God Mode. `.feature-backups/untimed-companion/` is a similar record for the untimed and companion features. See `src/features/god-mode/README.md` for the activation rules: 5s, 25 correct characters, no mistakes, 1.5s above the threshold. The typing passage and caret must stay stationary.
- **`supabase/`**: `SETUP.sql` plus migrations. RLS checks `owner_id = auth.jwt()->>'sub'`. Direct mutations are revoked, and writes go only through security-definer RPCs with an empty `search_path`.

## Constraints

- `vite.config.js` fails the build if any `VITE_*` variable looks like a server secret (`sk_`, `sb_secret_`, service-role JWT, or names containing SERVICE_ROLE / SECRET_KEY / DATABASE_PASSWORD). Only public keys belong in `.env.local` (see `.env.example`).
- Behavior to preserve: guest access, exact timer deadlines, the 5-second untimed inactivity rule, companion customization, stationary typing input, and the isolated God Mode. Extend the existing interface rather than redesigning it unless asked.
- Accuracy counts every attempted character, including ones that were corrected. WPM is correct characters divided by 5, per elapsed minute. Paste is disabled in tests. Shift+Tab restarts a test.
- Passing JSDOM and PGlite tests does not prove live Clerk sign-in, a live Supabase deployment, or visual layout. Report those as unverified instead of claiming them.

## Further docs

`docs/antigravity/` contains the product plan, architecture (`03-architecture.md`), service setup, the verification matrix (`05-verification.md`), current status, and the skill guides for Clerk, cloud sync, and testing.
