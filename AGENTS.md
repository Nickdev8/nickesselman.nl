# Repository notes

- Verified 2026-11-09: CV redesigned as a traditional freelance full-stack resume: profile, client experience with delivery bullets, technical projects/skills, education and hackathons. EN/NL build passed; 320/390/768/1440px overflow checks and one-page A4 PDF checks passed. Content/layout remain in `src/data/cv.js`, `src/components/CvPage.jsx`, `src/styles/cv.css`.
- Verified 2026-11-09: shared React `PhotoCredit.jsx` renders name-only bottom-right difference-blend credits on credited project images (home/work/case studies); CV portrait has no credit per Nick’s preference. Per-image `credit` fields live in `src/data/projects.js`; shared styles in `src/styles/photo-credit.css`. Build and desktop/home + mobile/home/case/CV checks passed.
- Verified 2026-11-09: CV uses Edith van Aken’s optimized portrait without a credit; enlarged desktop/mobile/print sizes and subtle rounded corners. Build, desktop/mobile overflow checks and one-page A4 PDF visual check passed.

- Verified 2026-10-31: consent-gated GA4 `G-F6V07ZW9PS` connected through `src/analytics.js`; nginx CSP updated. Accept loads GA, Reject blocks it; withdrawal clears GA cookies and reloads. Build, diff check and stubbed browser consent/EN/NL mobile checks passed. Live deployment verified: Google tag HTTP 200, consented page_view to region1.google-analytics.com for this stream HTTP 204; GA cookies present. nginx syntax validated.

- Verified 2026-10-24: local SVG icons replace Devicon font; homepage portrait prioritized; dependency audit clean. Build, nginx syntax/headers and desktop/mobile EN/NL smoke checks passed. Local mobile Lighthouse median 99, LCP 2.03s, CLS 0. No deployment/push. Evidence and HTTPS redirect gap: `AUDIT-2026-10-24.md`.

- React/Vite site. `npm run build` produces the client, SSR bundle, and prerendered pages.
- Production serves `dist/` through `docker/nginx.conf`; Docker Compose maps port 3012.
- The CV print button posts to `/api/cv-download`. Production nginx adds connection and proxy IP headers before forwarding to ntfy; the Vite dev proxy forwards browser details only. See README for private ntfy configuration.
- Verified 2026-10-03: `npm run build` and `nginx -t` with `nginx:1.27-alpine` passed after the CV notification change.
- Verified 2026-10-06: `npm run build` passed with today's laptop/phone screen time replacing calories; prefer `todayMinutes`, falling back to hours. Device-state and phone-state refresh every minute in `FitbitWidget.jsx`.
- Commit messages must not add Copilot as an author, co-author, contributor, or trailer. Use only human author information provided by Nick.
- Verified 2026-10-09: shorter English/Dutch CV copy and compact layout; `npm run build` passed. Browser checked mobile overflow and print layout. CV content: `src/data/cv.js`; layout: `src/components/CvPage.jsx`, `src/styles/cv.css`.
- Verified 2026-10-09: Bloesem, Edith and Jayden have English/Dutch project pages. Cards link to project + website/game; source links live on project pages. `npm run build`, six prerender/sitemap checks, mobile layout and keyboard/carousel checks passed. Stories: `src/data/projectContent.js`; link labels: `src/data/projectLinks.js`.

- 2026-11-27: Local-only CV notification migration to self-hosted ntfy; topic `nickesselman-nickcvdownload`. Private `.env.ntfy` supplies NTFY_TOKEN to Vite and Compose; nginx config is now a runtime template. Transfer ignored `.env.ntfy` separately before rebuild/deploy. No production changes. Production build and nginx template validation passed; delivery not yet tested.

- Verified 2026-12-01: all Unicode link arrows replaced by shared decorative `src/components/LinkArrow.jsx` SVG to avoid iOS emoji rendering. Production build and all prerendered page arrow checks passed.
