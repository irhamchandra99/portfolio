# Deployment Checklist

Prepared in Phase 7 (2026-12-14). Nothing here has been deployed. No account, domain or external service has been connected. Do not put secrets or credentials in this file.

## 1. Before deploying

- [ ] Commit the work. Phases 3–7 are uncommitted in the working tree; the last commit is `6c8458a` (Phase 2).
- [ ] Decide on `AGENTS.md`. Next.js 16.5.1 `next dev` appended a `nextjs-agent-upgrade` block. Either commit it, or set `experimental.agentUpgrade: false` in `next.config.ts` and revert the block.
- [ ] Answer the open questions in `docs/CONTENT_INVENTORY.md`. The most important are the public contact channel and the production domain.
- [ ] `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm audit --omit=dev` all pass locally.

## 2. Domain and environment variables

The site reads one setting at build time. It needs no secrets: there is no API key, database or analytics key in this project.

| Variable | Required | Value | Used for |
|---|---|---|---|
| `SITE_URL` | Yes, unless Vercel's production domain is the final domain | Full origin, e.g. `https://your-domain.tld` (no path; a trailing slash is ignored) | `metadataBase`, canonical URLs, Open Graph and Twitter URLs, `robots.txt`, `sitemap.xml`, JSON-LD |
| `VERCEL_PROJECT_PRODUCTION_URL` | Set automatically by Vercel | The project's production domain | Fallback when `SITE_URL` is not set |

`.env.production` sets `SITE_URL` to `https://portofolio.irhamchandra99.workers.dev` for every production build; a value set in the host environment overrides it.

Resolution order lives in `src/content/site.ts`: `SITE_URL`, then `VERCEL_PROJECT_PRODUCTION_URL`, then `http://localhost:3000`.

**Safety default:** if neither variable is set, `robots.txt` returns `Disallow: /` so a build never gets indexed with localhost canonicals. A production build must therefore have one of the two variables set.

On Vercel, set `SITE_URL` for the **Production** environment only. Preview deployments then inherit the production canonical through `VERCEL_PROJECT_PRODUCTION_URL`, so preview URLs never compete with the real domain. Change the variable, then redeploy: the value is read at build time.

## 3. Deploying (Vercel, the platform this setup assumes)

1. Import the GitHub repository into a Vercel project. The framework preset is Next.js; keep the default build command (`next build`) and output.
2. Node.js 20.9 or newer, as Next.js 16 requires (the project was built locally with Node 24.11.1).
3. Add `SITE_URL` (Production) if a custom domain is used, then add the domain under the project's Domains settings and configure DNS as Vercel instructs.
4. Deploy a Preview first and run section 4 against it, then promote to Production.

The project uses `src/proxy.ts` (unknown `/projects/*` slugs return 404), Cache Components and Partial Prerendering. Other hosts must support Next.js 16 proxy (middleware) and streaming. A static export (`output: "export"`) is **not** compatible.

## 4. After each deployment

Routes (expected status):
- [ ] `/` 200
- [ ] `/projects/neurocart`, `/projects/dead-pool`, `/projects/ternak-creator` 200
- [ ] `/projects/unknown-project` 404 with the branded page
- [ ] `/robots.txt`: `Allow: /` and a `Sitemap:` line on the production domain
- [ ] `/sitemap.xml`: 4 URLs, all on the production domain, no 404 route
- [ ] `/opengraph-image` returns a 1200×630 PNG
- [ ] `/design-system` returns `noindex` (it is an internal page, not in the sitemap)

SEO:
- [ ] View source on each page: `<link rel="canonical">`, `og:url` and `og:image` use the production domain, not localhost or a preview URL.
- [ ] Homepage JSON-LD validates in Google's Rich Results Test or the Schema.org validator.
- [ ] Submit `sitemap.xml` in Google Search Console (needs the owner's account).

Social sharing:
- [ ] Check the homepage and each case study in a link-preview debugger (for example the LinkedIn Post Inspector or the Facebook Sharing Debugger). Case studies with a screenshot use it as the image (WebP); Ternak Creator uses the site card (PNG). If a platform does not render WebP previews, consider PNG or JPEG copies of the two cover images.

Behaviour:
- [ ] Mobile menu, anchors from a case study (`/#work` and so on), Back/Forward, and the live demo link to https://neurocart.vercel.app/.
- [ ] One pass on a real iPhone (Safari) and a real Android phone (Chrome). Phase 7 tested only headless Chrome.

## 5. Monitoring (optional, owner's choice)

- Vercel Web Analytics / Speed Insights give real-user Core Web Vitals. Each needs the owner to enable it and adds a small script; neither was added in Phase 7.
- Re-check the external links listed in `docs/CONTENT_INVENTORY.md` from time to time. The Dead-Pool demo domain already went offline once.
- Run `npm audit --omit=dev` before each release.
