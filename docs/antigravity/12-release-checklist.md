# Release checklist

- Run npm ci, npm test and npm run build with Node 22+.
- Verify all text remains intact during God Mode, including headings, navigation and aura labels.
- Confirm God Mode costume, sound, effects, reactions, preview and reset still work.
- Compare all 12 audible profiles through headphones at a safe level. Check Off, zero volume, rapid typing and selected-sound preview during God Mode. Automated graph tests cannot replace listening.
- Check all 17 themes, custom accents and light/dark behavior at 320/390/768/1440 px. Inspect actual rendering, focus and modal scrolling.
- Verify timers, untimed Escape/five-second inactivity, corrected mistakes and per-second reports.
- Complete real Clerk signup/sign-in/sign-out and investigate any policy rejection without assuming its cause.
- Test two-user isolation, cross-device sync, offline edits, conflicts and deletion generations on the live configured backend. Verify scheduled pruning.
- Check JSON import validation, export/restore and separate account caches.
- Confirm actual support contacts, public privacy wording and direct-route refresh.
- Keep environment files out of source control; retain .env.example. Never commit actual histories or diagnostic details from private accounts.
- Ads stay disabled unless a separate monetization release supplies the actual account values, consent integration and Ready approval.
- Update 06-current-status.md with observed evidence. Do not claim live/visual/listening checks from mocked tests.
