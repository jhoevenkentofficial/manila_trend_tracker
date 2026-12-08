# Manila Trend Trackers — Production SEO & Security Checklist

This preview build is a static React + Vite editorial website. Before deploying to a public custom domain, complete the following steps:

## 1. Content & Domain Configuration (`src/data/siteConfig.ts`)
- Replace provisional draft copy and preview concept photography in `src/data/articles.ts` and `src/data/siteConfig.ts`.
- Set `SITE_CONFIG.seo.canonicalBaseUrl` to your confirmed `https://` domain.
- Set `SITE_CONFIG.seo.allowIndexing` to `true` once ready for search engines.
- Populate `SITE_CONFIG.seo.googleSiteVerification` (and the `<meta name="google-site-verification">` tag in `index.html`) with your Search Console verification token.
- Add confirmed social profile URLs to `SITE_CONFIG.socialLinks`.

## 2. Static HTML Prerendering (Required for Production SEO)
- Because this preview uses client-side routing (`react-router-dom`), search crawlers that do not wait for client JavaScript benefit from static HTML prerendering.
- Before production launch, enable build-time prerendering (e.g., `vite-ssg` or your static host's prerender pipeline) across `/`, `/trends`, `/trends/:slug`, `/about`, and `/contact` so every route serves pre-rendered `<title>`, Open Graph tags, JSON-LD, and article copy directly in HTML.
- Update `public/robots.txt` (allow crawling and point to your full Sitemap URL) and prepend your confirmed domain to `public/sitemap.xml`.

## 3. Security Headers (`public/_headers`)
- Hosting-level security headers are prepared in `public/_headers` (compatible with Cloudflare Pages / Netlify, or mirror in Vercel `vercel.json` / Nginx).
- These headers are templates for deployment and must be verified with `curl -I` on the live production host after deployment.
