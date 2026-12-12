# Canopy website

Marketing and documentation site for **Canopy — Work Item Trees for Jira** (Atlassian Marketplace app).
Astro + Starlight, static, no server.

## Run

```
npm install
npm run dev        # http://localhost:4321/canopy-site/
npm run build      # output in dist/
npm run check      # fails while TODO placeholders remain (run after build)
```

## Where things are

| What | Where |
|---|---|
| Vendor data, support email, Marketplace links | `src/config.ts` |
| Home, Features, Pricing, Security, Support, Compare, Changelog, Legal | `src/pages/` |
| Documentation (from `docs/user-guide.md` in the app repo) | `src/content/docs/docs/` |
| Styles (palette from the app) | `src/styles/` |

Page URLs are linked from the Marketplace listing and from the app: do not rename them.

## Deploy

GitHub Pages via `.github/workflows/deploy.yml` on every push to `main`.
Once a custom domain is set, add repository variables `SITE_URL=https://<domain>` and `BASE_PATH=root`, and a `public/CNAME` file.
