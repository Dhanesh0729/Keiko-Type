# Personal laptop and development setup

Install Node.js 22 or newer (required by the installed Supabase SDK), npm, a browser, and optionally Git and an editor. Copy/clone the project including package-lock.json. Do not copy node_modules, dist or .npm-cache; run npm ci in the project root.

Create .env.local beside package.json from .env.example. Supply the same existing VITE_CLERK_PUBLISHABLE_KEY, VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY. Optional VITE_CONTACT_EMAIL and VITE_SUPPORT_URL control public contacts. Never use server secrets or a service-role key in VITE variables: they are public in browser builds. .gitignore excludes *.local, but already tracked files require separate Git cleanup.

Run npm run dev and open the printed URL. Restart after environment changes. npm test runs regressions; npm run build writes dist; npm run preview checks built output. Existing online Clerk/Supabase projects do not need to be recreated per laptop.

Guest history lives on its original browser: export it from Data & privacy and import the file on the new machine. Account sync requires a completed login. 127.0.0.1 refers to the current machine, not another computer.

## Troubleshooting

If PowerShell blocks npm.ps1, use npm.cmd. If enterprise controls prevent Node/esbuild from reading project paths, test on an authorized host shell or personal device; do not weaken organization policy. Signup action_blocked is a Clerk Protect decision. Record its reference and inspect the real event; do not assume a specific cause. A personal device on a personal network is a diagnostic comparison. Keep production protections enabled.

Missing cloud configuration leaves guest practice working. A cloud permission failure requires checking the native Clerk integration, JWT role authenticated, migrations and RLS. Use the Data & privacy sync status rather than assuming a login means data was saved remotely.
