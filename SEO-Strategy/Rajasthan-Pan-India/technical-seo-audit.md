# Technical SEO Audit — Visit Chittorgarh (`feature/pan-india-expansion`)

## 1. Stack & Rendering
- **Framework:** React 19 + Vite 7 (`package.json`), `react-router-dom` v7, `react-helmet-async`.
- **Prerendering:** `scripts/generate-seo-artifacts.mjs` prerenders **284 static HTML pages** into `dist/` and generates `public/sitemap.xml` (**285 unique canonical URLs**).
- **Validation:** `npm run seo:validate` passes with 0 duplicate canonicals.

## 2. Issues & Opportunities Discovered
1. **Missing Dedicated Rajasthan Destination Pages:** Ranthambore, Bharatpur, Alwar, Sariska, Shekhawati, Mandawa, Neemrana, Banswara, Dungarpur, Jhalawar, Pratapgarh, Rajsamand currently route to the `/rajasthan-tour-packages` hub rather than individual destination pages.
2. **Cannibalization Watchlist:**
   - `/udaipur-to-chittorgarh-taxi` vs `/rajasthan-tour-packages/udaipur` (keep taxi route focused on cab fare/transfer; keep `/rajasthan-tour-packages/udaipur` focused on Udaipur sightseeing & packages).
   - `/jaipur-to-chittorgarh-taxi` vs `/rajasthan-tour-packages/jaipur` (same separation).
   - `/pushkar-travel-guide` vs `/rajasthan-tour-packages/pushkar` (canonicalize or cross-link cleanly).
3. **Existing Chittorgarh Protection:** All original 211 Chittorgarh canonical URLs remain intact and must not be altered.

