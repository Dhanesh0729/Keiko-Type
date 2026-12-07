# Google AdSense: end-to-end owner setup

AdSense pays publishers for eligible ads. Google Ads is the advertiser product for buying campaigns. This project currently loads neither an ad script nor marketing analytics. Do not describe it as monetized or approved.

## Before applying

Publish a useful, original public site on a domain you control. Keep About, Help, Contact and accurate Privacy pages accessible. Add substantial original typing guides where useful; a few utility screens alone do not guarantee approval. Use original/licensed assets, real public support details and a stable mobile experience. Resolve the existing real-login verification gap. Review current Google publisher policies and account eligibility; approval and earnings are not guaranteed.

## Account and site review

1. The owner creates/signs into AdSense and completes the account, payment and verification information Google requests. Do not store this information in the repository.
2. Add the actual public site in Sites. Choose one of the verification methods Google offers: code, meta tag or ads.txt. Copy the exact account-specific values; never ship placeholder publisher IDs.
3. If using the AdSense script, integrate it once at the document level using the owner-provided ca-pub ID. Define how consent controls will govern ad requests before enabling serving. Do not inject scripts on every React render.
4. If Google supplies an ads.txt record, put that exact record in public/ads.txt and verify https://your-domain/ads.txt returns plain text, not the SPA HTML. Do not copy another publisher's record.
5. Request review. Check Sites for approval and ads.txt status. Serve ads only after the site is Ready and all applicable requirements are met.

## Consent and privacy

Review Google's current EU user consent policy and certified CMP requirements for EEA/UK/Switzerland visitors. Configure an appropriate Google-certified CMP where required, including withdrawal/change choices. A cosmetic banner or a simple local boolean is not a complete consent integration. Update Privacy with the actual providers, data uses and controls before activation. Have the site owner review regional requirements for its audience; this document is not a compliance certification.

## Placement for Keiko

Start with a manual reserved-size slot on a substantive public typing guide. Keep ads away from the active typing field, keyboard controls, dialogs and sign-in forms. Do not interrupt a test or allow an ad to shift the caret. Audit any Auto ads settings so overlays/anchors cannot interfere. No ad UI should cover the companion or God Mode. Avoid accidental clicks; never click your own ads or ask others to click.

In React, mount an approved ad unit only when its container is visible and permitted to request ads. Initialize each slot once; avoid duplicate pushes during rerenders/Strict Mode or route transitions. Test no-fill, consent denied, ad blockers, slow networks, route changes and narrow screens. Preserve layout height where needed without showing fake advertisements.

## Operations

Check Policy center, ads.txt status, consent errors, page performance and invalid-traffic reports. Keep ads optional to core typing functionality. Revenue depends on real traffic and ad demand; do not promise a fixed return. Treat monetization as a separately reviewed release with the real publisher ID and approval, not a requirement for running this code.

## Official references (checked 4 December 2026)

- [Connect a site](https://support.google.com/adsense/answer/7584263)
- [Site approval and management](https://support.google.com/adsense/answer/12131223)
- [ads.txt troubleshooting](https://support.google.com/adsense/answer/12171244)
- [CMP configuration](https://support.google.com/adsense/answer/7670013)
- [Eligibility](https://support.google.com/adsense/answer/9724)

No publisher ID, ad account, consent provider, ads.txt record or approval was supplied or configured in this update.
