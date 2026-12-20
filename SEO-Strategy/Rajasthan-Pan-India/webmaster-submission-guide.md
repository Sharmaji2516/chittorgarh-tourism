# Phase 12: Webmaster Submission Guide (Post-Production Deploy)

> **Important:** Run these steps **only after** `feature/pan-india-expansion` is merged into `main` and deployed to `https://www.visitchittorgarh.in/`. Do **not** touch Google Business Profile (GMB).

## 1. Google Search Console (`https://search.google.com/search-console/`)
1. Select property `https://www.visitchittorgarh.in/`.
2. Open **Indexing → Sitemaps** → enter `https://www.visitchittorgarh.in/sitemap.xml` → click **Submit**.
3. Use **URL Inspection** to test live URL and **Request Indexing** for priority hubs:
   - `/rajasthan-tour-packages`
   - `/india-tour-packages`
   - `/tourist-safety`
   - `/travel-partner`
   - `/rajasthan-tour-packages/ranthambore`
   - `/rajasthan-tour-packages/kumbhalgarh`

## 2. Bing Webmaster Tools (`https://www.bing.com/webmasters/`)
1. Open your verified `visitchittorgarh.in` property.
2. Go to **Sitemaps → Submit Sitemap** → `https://www.visitchittorgarh.in/sitemap.xml`.
3. Optionally run `node scripts/submit-indexnow.mjs` after Production deploy.

