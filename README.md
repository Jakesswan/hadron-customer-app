# Hadron Group — Customer Interface

A mobile-first web application for **Hadron Group**, a water-treatment company, and its customers. It has calculators and training that work without an account, and site, service and lab records for people who sign in. Installs to the home screen as a Progressive Web App (PWA) for a native-like experience on phones and tablets.

Live app: <https://app.hadrongrp.com>

---

## Features

- **Calculators** — chlorine, chlorine dioxide and coagulant dosage, LSI / RSI, cooling tower, boiler, softener, RO performance, pool, effluent, jar test and unit converters
- **Hadron Academy** — water-treatment courses with quizzes and certificates
- **Field service** — service reports with photos, location, signature and PDF, sites and equipment, QR codes, job cards and safety records
- **LIMS** — lab samples, results, worksheets, instruments and certificates of analysis
- **Order an RO plant** — a questionnaire that sends an enquiry to Hadron
- **Accounts and companies** — sign in with email or Google; each company sees only its own records
- **Installable PWA** — add to the home screen on iOS/Android and run fullscreen; works offline after the first launch
- **16 languages** for the main screens

## Tech stack

- HTML5 / CSS3 / vanilla JavaScript, no build step
- PWA: `manifest.webmanifest` + `sw.js` service worker for offline app-shell caching
- Supabase: database, sign-in and Edge Functions
- GitHub Pages for hosting
- GitHub Actions for automated deploys

## Project structure

```
hadron-customer-app/
├── index.html              # Main application
├── home.js, auth-ui.js …   # Home screen, sign-in and the shared interface
├── academy.js              # Academy: courses, quizzes, certificates
├── academy-content.js      # Academy: lesson texts
├── i18n.js                 # Translations
├── lims.js, lims-sync.js   # Lab records and their sync
├── ro-enquiry.js           # Order an RO plant
├── supabase-client.js      # Cloud connection and offline queue
├── supabase-schema.sql     # Database: the starting schema
├── supabase/migrations/    # Database: every change after that, in order
├── supabase/functions/     # Edge Functions
├── sw.js                   # Service worker
├── manifest.webmanifest    # PWA manifest
├── privacy.html            # Privacy policy
├── icons/, fonts/, brand/
├── docs/
└── .github/workflows/      # Deploy and uptime check
```

## Running locally

No build step is needed:

```bash
# Python 3
python -m http.server 8080

# Node
npx serve .
```

Then visit `http://localhost:8080`.

> Note: service workers require HTTPS or `localhost`. Opening `index.html` via `file://` disables the PWA install prompt.

## Deployment

Deployment happens automatically via GitHub Actions when you push to the `master` branch. See `DEPLOYMENT_GUIDE.md` for releases and first-time setup, and `SUPABASE_SETUP.md` for the database.

## Company

**Hadron Group**
- Plot 442, Mooiplaats, Boschkop Road, Pretoria, 0040
- 087 265 1711 · 082 375 9734
- Sales@hadrongrp.com · Jaco@hadrongrp.com · Ricardo@hadrongrp.com

## License

MIT — see [`LICENSE`](./LICENSE).

---

© 2026 Hadron Group. All rights reserved.
