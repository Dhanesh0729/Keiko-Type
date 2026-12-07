# Operations, security and recovery

## Identity and access

Clerk owns authentication; the app never handles Google passwords. Supabase trusts configured Clerk session JWTs. Its owner ID is the verified subject, not a browser-supplied parameter. RLS restricts reads; only scoped authenticated RPCs mutate progress. Keep helper/maintenance functions unavailable to client roles. Never grant anonymous execution to fix a permission error.

## Data lifecycle

Guest and each account have separate browser caches. Guest import is explicit. Up to 500 summaries remain; detailed graphs are kept for up to the newest 50 matches within 7/30/90 days, default 30, and at most 3600 detailed seconds per match. Cloud detail strips mistaken letters. Full custom passages are not stored. Downloaded local backups may include individual mistaken characters.

Revisions prevent stale overwrites; generation resets prevent deleted history returning from an old device. Local edits survive an in-flight save and retry after reconnect/focus. Preference conflicts favor locally edited settings. Account changes abort stale work and verify the token subject matches the cache scope.

## Backups

Three daily browser snapshots are convenience copies, not disaster recovery. Download JSON exports to separate storage. Current-profile reset clears local progress/preferences/snapshots and syncs a reset marker; other profiles and downloaded files are unaffected. Signing out does not erase an account cache on shared computers.

Use supabase/SETUP.sql for schema and daily pruning, and verify Cron execution as the project owner. Confirm your plan's backup capabilities; do not assume free managed remote backups exist. Establish encrypted administrator backups and test restoring into a separate project before relying on them. Apply retention to any external backup policy as well.

## Incident handling

Diagnostics contain categories and timestamps in tab memory, downloadable only by user action. They exclude passwords, tokens, emails, URLs, stacks and typed content. Ask for an onscreen Clerk reference when investigating signup. Do not paste private dashboard logs or tokens into public issues.

Revoke/rotate an accidentally exposed secret in its provider, remove it from code/history, rebuild and verify. Publishable keys are public configuration, but service-role/database/Clerk server secrets are not. vite.config.js rejects server credentials assigned to public VITE settings.

Automatic cleanup following external/admin deletion of a Clerk user is not implemented. A future verified user.deleted webhook needs server-side signature validation and server-only credentials; never simulate it from the client. Until implemented, clear Keiko data before deleting the login.

## Budget and maintenance

Monitor database size, egress, account limits and hosting quotas. Free tiers are bounded and may pause or change. Keep dependency updates reviewed with tests/build and actual auth/sync checks. No file upload server is currently necessary: the companion is original SVG and sounds are synthesized locally.
