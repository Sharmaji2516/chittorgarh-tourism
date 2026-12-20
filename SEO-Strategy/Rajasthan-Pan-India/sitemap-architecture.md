# Sitemap Architecture Audit

- **Current State:** `public/sitemap.xml` contains **285 valid HTTPS canonical URLs** (`www.visitchittorgarh.in`), including all 211 original Chittorgarh URLs + 74 Pan-India/Rajasthan/Package/Category/Tourist-Safety URLs.
- **Compliance:** Zero `noindex` pages (`/admin`, `/staff-verify`, `/verify/`, `/404`) are included.
- **Recommendation:** Keep a single unified `/sitemap.xml` while under 1,000 URLs (simpler for Google Search Console and Bing Webmaster Tools). Only split into a sitemap index (`/sitemap-rajasthan.xml`, `/sitemap-india.xml`, `/sitemap-packages.xml`, `/sitemap-blog.xml`) if total URLs exceed 1,000+.

