# Keiko → Antigravity handoff

End-to-end documentation for the Keiko typing-practice project. Read the guides in order; each one is self-contained.

## Reading order

| # | Guide | What it covers |
|---|-------|----------------|
| 01 | [Product idea](01-product-idea.md) | Vision, audience, core features and non-negotiables |
| 02 | [Total plan](02-total-plan.md) | Full implementation plan and phases |
| 03 | [Architecture](03-architecture.md) | Source map, local storage scopes, cloud data contract, backups |
| 04 | [Service setup](04-service-setup.md) | Clerk and Supabase project configuration |
| 05 | [Verification](05-verification.md) | Automated checks and live auth/cloud/UI/privacy gates |
| 06 | [Current status](06-current-status.md) | What is done, what is still pending |
| 07 | [Local development](07-local-development.md) | Laptop setup, env files, running and testing |
| 08 | [Deployment](08-deployment.md) | Production hosting and domain |
| 09 | [Google AdSense](09-google-adsense.md) | Site verification, ads.txt, consent/CMP, ad placement |
| 10 | [Operations](10-operations.md) | Security, monitoring and recovery |
| 11 | [Personalization](11-personalization.md) | Theme and sound catalog, God Mode visuals |
| 12 | [Release checklist](12-release-checklist.md) | Final go-live checks |

## Skill guides

Each skill is a separate workflow guide. They are project engineering workflows, not claims that host plugins were installed.

- [UI/UX design](skills/ui-ux-design/SKILL.md), with its reference files
- [Clerk authentication](skills/clerk-auth.md)
- [Clerk CLI operations](skills/clerk-cli.md)
- [Cloud sync and data safety](skills/cloud-sync.md)
- [Testing and release](skills/testing-launch.md)
- [Deployment](skills/deployment.md)
- [Google AdSense](skills/adsense.md)
- [Audio design](skills/audio-design.md)

## Prompt to paste into Antigravity

> Continue this existing Keiko React/Vite project. Read docs/antigravity/README.md, then guides 01 through 12 in order and every guide in docs/antigravity/skills/. Preserve guest access, exact typing deadlines, five-second untimed inactivity, companion customization, stationary typing input and labels, distinct sound profiles, and the isolated God Mode (activation, divine companion, palette, aura and sound; there is no letter breakup or scattering). Use the owner's intended Clerk, Supabase and AdSense accounts; never replace them, invent publisher IDs, or bypass protections. Never put secret keys in VITE variables. Run `npm test`, `npm run build` and `node scripts/revert-god-mode.mjs --check`. Record exactly which live checks remain pending. Adapt the established interface instead of redesigning it unless asked.

## Current product state (7 December 2026)

- Letter breakup/scattering has been removed completely: no runtime code, CSS or companion lines refer to it. God Mode keeps its threshold detection, divine companion, palette, aura, sound and session reset.
- 17 themes and 12 distinct synthesized sound profiles, plus Off.
- Ads are documented only. No ad script, publisher ID or ads.txt is configured.
- No private credentials or user histories belong in these docs.
