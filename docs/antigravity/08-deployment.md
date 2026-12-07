# Production hosting and domain

## Preparation

Use a Git repository without environment secrets. Run npm ci, npm test and npm run build locally. Verify public support contacts, Privacy text, real login and live account isolation before release. Existing host-side tests are not proof of deployed service configuration.

## Cloudflare Pages example

1. Create a Pages project from the intended repository and branch.
2. Set build command npm run build and output directory dist, with Node 22+ available.
3. Add public VITE environment values in the hosting build settings. Use the appropriate Clerk production key and the intended Supabase project. Rebuild after changing them.
4. Deploy and verify /, /about, /help, /contact, /privacy, /data and /progress on direct navigation and refresh. public/_redirects supplies the SPA fallback; assets and ads.txt must resolve as actual files.
5. Register the desired domain separately. Its availability and cost have not been checked; free hosting does not grant ownership of a .com. Add the custom domain in Pages before configuring DNS as directed. Verify HTTPS and choose a canonical www/apex URL.
6. Configure Clerk's production domain, DNS and Google OAuth requirements in the relevant dashboards. Development keys are for development. Connect the production Clerk issuer in Supabase; development and production identities/configuration are separate. Do not blindly swap a key without updating issuer trust.
7. Re-run real signup/sign-in, refresh, sign-out, two-user isolation and cross-device sync on the actual domain.

## Release and rollback

Keep the previous known-good deployment available. Verify Cron execution and support links. Roll back the static deployment if a release breaks input or auth; do not restore an old database snapshot over recent user data as a routine frontend rollback. Database changes require their own reviewed recovery plan.

Sources checked 4 December 2026: [Vite static deployment](https://vite.dev/guide/static-deploy), [Cloudflare custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/). Provider dashboards and plans can change. No deployment or purchase was performed by this documentation update.
