# Visit Chittorgarh – Complete Website Content, Services, Keyword Mapping & SEO Audit Report

> **Audit Mode:** Strictly Read-Only Codebase & Configuration Audit  
> **Source Root:** `e:\Chittortech Projects\Chittorgarh Tourism Website`  
> **Primary Domain:** `https://www.visitchittorgarh.in/`  
> **Audit Date:** December 31, 2026  
> **Note:** All existing facts below are extracted directly from the live local source code. All suggestions are isolated in **Section 9 (Recommendations)**. No source code, SEO config, URL, API, or integration was modified during this audit.

---

## 1. Website Overview

| Attribute | Verified Value (from Source Code) |
|---|---|
| **Website / Brand Name** | Visit Chittorgarh (`VisitChittorgarh.in` / `चित्तौड़गढ़ पर्यटन`) |
| **Tagline** | *"Discover Heritage. Experience Rajasthan. Explore India."* / *"HERITAGE TOURISM"* |
| **Parent Company** | ChittorTech (`https://chittortech.in/`) |
| **Business Status** | Rajasthan Government Approved Startup |
| **Headquarters** | Chittorgarh Fort Road, Chittaurgarh, Rajasthan 312021, India (`24.8887, 74.6269`) |
| **Primary Contact / WhatsApp** | `+91 7597451057` (`https://wa.me/917597451057`) |
| **Email** | `visitchittorgarh@gmail.com` |
| **Operating Hours** | Monday–Sunday, `06:00–21:00` (Schema.org `openingHoursSpecification`) |
| **Price Range** | `$$ (USD 20 - USD 150)` (`currenciesAccepted`: USD, EUR, GBP, AUD, INR) |
| **Payment Accepted** | Cash, Credit Card, UPI, PayPal, Bank Transfer |
| **Languages Supported (9)** | English (`en`), Hindi (`hi`), French (`fr`), German (`de`), Italian (`it`), Japanese (`ja`), Spanish (`es`), Hebrew (`he`, RTL), Arabic (`ar`, RTL) |
| **Social Profiles** | Instagram (`@visitchittorgarh`), Facebook (`visitchittorgarh`), YouTube (`@visitchittorgarh`) |
| **Aggregate Rating (Schema)** | `4.9` / `5` based on `184` reviews (in `index.html` JSON-LD) |
| **Primary Hub** | Chittorgarh, Rajasthan (Chittorgarh Fort, Sanwariya Seth Temple, Menal Waterfall, Bassi Wildlife Sanctuary) |
| **Primary Market** | Rajasthan (Chittorgarh, Udaipur, Jaipur, Jodhpur, Jaisalmer, Mount Abu, Pushkar, Ajmer, Nathdwara, Ranakpur, Bikaner, Kota, Bundi) |
| **Expansion Market** | Pan-India Customized Holidays (Kashmir, Manali, Shimla, Ladakh, Haridwar–Rishikesh, Kerala, Ooty, Coorg, Mysore, Goa, Mumbai, Darjeeling, Sikkim, Meghalaya, Ujjain, Khajuraho) |

### Business Objectives
- Direct tourist acquisition for Chittorgarh Fort sightseeing, authorized local tour guides, and private AC taxi transfers.
- Zero-hassle, transparent online trip estimation & booking via the **Rajasthani Combo** dynamic calculator and WhatsApp/Telegram concierge desk.
- Regional expansion across Rajasthan and Pan-India customized tour packages via verified local partners.
- B2B travel partner collaboration (travel agencies, tour operators, hotels, corporate & group tours).
- Tourist protection & trust building via the **Tourist Safety & Protection Initiative**.

### Target Audience
- Domestic Indian tourists (families, couples, solo travelers, pilgrims, school/college groups, corporate teams).
- International tourists (solo female travelers, European/US/Japanese/Israeli/Arab travelers) via 9-language localization.
- B2B partners: Travel agencies, tour operators, hotels, transport operators, corporate travel managers.

### Unique Selling Propositions (USPs)
1. **Rajasthan Government Approved Startup** (subsidiary of ChittorTech).
2. **No Forced Shopping / Zero Undisclosed Commissions** — transparent, ethical local tourism.
3. **Authorized / Verified Local Tour Guides** (RTDC / Ministry of Tourism approved credentials).
4. **Live Dynamic Pricing Calculator (`Rajasthani Combo`)** with exact slab-based estimates, child exemptions (`<15 yrs` free fort entry), and 25% advance + platform fee transparency.
5. **9-Language Native Website Experience** including RTL support for Hebrew (`he`) and Arabic (`ar`).
6. **Dedicated Tourist Safety & Protection Initiative** with concern-reporting and 24/7 WhatsApp/call assistance.
7. **Locked Luggage Storage & Polite, Verified Drivers** (no rushing, no harassment, road safety compliance).

### Existing Promotional Offers & Packages
- **Rajasthani Combo (Chittorgarh Fort Winter Special Tour Package)** at `/royal-journeys` — Indian Nationals Only, fixed discounted slab rates:
  - **Guide Charges:** ₹1,300 (1–4 pax) | ₹1,700 (5–8 pax) | ₹2,500 (9–30 pax)
  - **Auto Rickshaw Charges (max 6/auto):** ₹1,500 (1–4 pax) | ₹1,800 (5–8 pax) | ₹1,300 × `ceil(persons/6)` (9–30 pax)
  - **Chittorgarh Fort Entry Tickets:** ₹40/person (children below 15 yrs FREE)
  - **Light & Sound Show Tickets:** ₹185/person (100% advance; non-refundable once booked)
  - **Mandatory Convenience / Platform Fee:** `Math.ceil(persons / 4) * 100` (₹100 per group of up to 4 travellers, adults + children included, charged once per booking)
  - **Note on Evening Show + Auto:** Additional evening transportation charges may apply (displayed as minimum charge pending customer care confirmation).
- **Brochures & B2B Collateral (`public/`):**
  - `visit-chittorgarh-brochure.html` (EN/HI digital brochure)
  - `visit-chittorgarh-b2b-en.html` & `visit-chittorgarh-b2b-hi.html` (B2B partnership brochures — no public rate card)
  - `visit-chittorgarh-company-profile.pdf`

---

## 2. Complete Page Inventory

The application uses React Router with **9 language prefixes**: `''`, `/fr`, `/de`, `/it`, `/ja`, `/es`, `/he`, `/ar`, `/hi`.  
The latest production build generated **292 URLs in `sitemap.xml`** and **291 prerendered static HTML pages**.

### A. Core Public Pages

| Page Name | Route / URL | Component | Purpose & Services |
|---|---|---|---|
| **Home** | `/` | `HomePage.jsx` | Primary hub: Hero banner, Dual Concierge Mode, Zero Hassle Chittorgarh Fort section, Why Visit Chittorgarh, Popular Attractions, Private Tour Guide Services, Guest Testimonials, FAQs, Rajasthan & Pan-India expansion, B2B Travel Partner banner. *(Note: Section 6 Private Taxi & Fleet was removed from Homepage on user request; `/service/taxi` remains live.)* |
| **Chittorgarh Fort Packages (Rajasthani Combo)** | `/royal-journeys`, `/packages`, `/tour-packages` | `RoyalJourneysPage.jsx` + `WinterSpecialPackage.jsx` | Dynamic 5-step booking calculator (`Trip Details → Services → Extras → Contact → Review`), itemized bill, `localStorage` draft/submitted persistence, non-refundable ticket policy, WhatsApp + Telegram booking dispatch. |
| **Attractions / Destinations** | `/attractions`, `/attractions/:category`, `/destinations` | `AttractionsPage.jsx` | Directory of Chittorgarh & nearby heritage attractions with modal detail views. |
| **Flavors (Mewari Cuisine)** | `/flavors` | `FlavorsPage.jsx` | Local street food vendors, cafes, and authentic Mewari culinary guide. |
| **Stays (Heritage Hotels)** | `/stays` | `StaysPage.jsx` | Heritage hotels, resorts, and accommodation listings in Chittorgarh. |
| **Vocal for Local Artisans** | `/vocal-for-local` | `LocalVocalPage.jsx` | Local artisans, handicrafts, and authentic shopping directory. |
| **How to Reach** | `/how-to-reach` | `HowToReach.jsx` | Complete road, rail, and air connectivity guide to Chittorgarh. |
| **About / Mission & Services** | `/about`, `/mission-services` | `MissionServicesPage.jsx` | Brand mission, ChittorTech backing, startup approval, service standards. |
| **Blog & Travel Stories** | `/blog`, `/blog/:slug` | `BlogPage.jsx` | Multilingual travel blog articles (`src/data/blogData.js`, `src/data/localizedBlogs.js`). |
| **Contact** | `/contact` | `ContactPage.jsx` | WhatsApp, phone, email, address, inquiry form. |
| **Feedback & Reviews** | `/feedback` | `FeedbackPage.jsx` | Guest feedback and review submission page. |
| **Terms & Cancellation Policy** | `/terms` | `TermsPage.jsx` | Terms of service, booking policy, cancellation & refund rules. |
| **Tourist Safety** | `/tourist-safety` | `TouristSafetyPage.jsx` | Anti-tout, no forced shopping, transparent pricing, concern reporting & support desk. |
| **Guide Service** | `/service/guide`, `/private-guide` | `ServiceDetailsPage.jsx` | Authorized local tour guide service details & booking CTA. |
| **Taxi Service** | `/service/taxi`, `/private-taxi`, `/taxi-service` | `ServiceDetailsPage.jsx` | AC Sedan, SUV, Tempo Traveller taxi services, Udaipur Drop (₹2,600), parking/toll details. |

### B. Pan-India & Rajasthan Expansion Pages

| Page Name | Route / URL | Component |
|---|---|---|
| **Rajasthan Tour Packages** | `/rajasthan-tour-packages` | `RajasthanTourPackagesPage.jsx` |
| **Rajasthan Destination Detail** | `/rajasthan-tour-packages/:destinationSlug` | `IndiaDestinationPage.jsx` |
| **India Tour Packages** | `/india-tour-packages` | `IndiaTourPackagesPage.jsx` |
| **India Destination Detail** | `/india-tour-packages/:destinationSlug` | `IndiaDestinationPage.jsx` |
| **Tour Package Detail** | `/tour-packages/:packageSlug` | `TourPackageDetailPage.jsx` |
| **Pilgrimage Tours** | `/pilgrimage-tours` | `CategoryToursPage.jsx` |
| **Family & Honeymoon Tours** | `/family-honeymoon-tours` | `CategoryToursPage.jsx` |
| **Group & Corporate Tours** | `/group-corporate-tours` | `CategoryToursPage.jsx` |

### C. High-Intent Dedicated SEO Landing Pages

| Page Name | Route / URL | Component |
|---|---|---|
| **Udaipur to Chittorgarh Day Trip** | `/udaipur-to-chittorgarh-day-trip` | `UdaipurToChittorgarhDayTrip.jsx` |
| **Chittorgarh Fort Timings & Tickets** | `/chittorgarh-fort-timings-tickets`, `/chittorgarh-fort-timings-entry-fee-tickets` | `ChittorgarhFortTimingsTickets.jsx` |
| **Udaipur to Jaipur via Chittorgarh Tour** | `/udaipur-to-jaipur-via-chittorgarh-tour`, `/udaipur-jaipur-via-chittorgarh-tour` | `UdaipurToJaipurViaChittorgarhTour.jsx` |
| **Udaipur to Chittorgarh Taxi** | `/udaipur-to-chittorgarh-taxi` | `UdaipurToChittorgarhTaxi.jsx` |
| **Jaipur to Chittorgarh Taxi** | `/jaipur-to-chittorgarh-taxi` | `JaipurToChittorgarhTaxi.jsx` |
| **Chittorgarh 1-Day Tour** | `/chittorgarh-1-day-tour` | `ChittorgarhOneDayTour.jsx` |
| **Chittorgarh 2-Days Tour** | `/chittorgarh-2-days-tour` | `ChittorgarhTwoDaysTour.jsx` |
| **Chittorgarh 3-Days Tour** | `/chittorgarh-3-days-tour` | `ChittorgarhThreeDaysTour.jsx` |
| **Places to Visit in Chittorgarh** | `/places-to-visit-in-chittorgarh` | `PlacesToVisitPage.jsx` |
| **Chittorgarh Travel Guide** | `/chittorgarh-travel-guide` | `ChittorgarhTravelGuidePage.jsx` |
| **Pushkar Travel Guide** | `/pushkar-travel-guide` | `PushkarTravelGuidePage.jsx` |
| **Rajasthan Travel Services** | `/rajasthan-travel-services` | `RajasthanTravelServicesPage.jsx` |
| **B2B Travel Partner** | `/travel-partner` | `TravelPartnerPage.jsx` |
| **SEO Directory (All Routes & Guides)** | `/destinations-and-routes` | `SEODirectoryPage.jsx` |
| **Dynamic SEO Routes** | `/:seoSlug` | `SEODynamicPage.jsx` (templates: `AttractionSEOTemplate`, `CityRouteTemplate`, `CountryPageTemplate`, `PackageSEOTemplate`, `StatePageTemplate`, `ServiceLandingPage`) |

### D. Operational / Non-Indexed / Standalone Pages (Blocked in `robots.txt`)
- `/admin` (`AdminPage.jsx`) — Operational admin panel
- `/staff-verify` (`StaffVerificationPage.jsx`) — Staff verification
- `/verify/:id` (`VerificationPage.jsx`) — Verification portal
- `/landing/:campaignType` (`CampaignLandingPage.jsx`) — Paid Google Ads landing pages
- `*` (`NotFoundPage.jsx`) — 404 fallback

---

## 3. Complete SEO Keyword Analysis

### Verified Keyword Categories Targeted in Codebase

| Category | Verified Keywords (from `index.html`, `HomePage.jsx`, routes & `src/data/seo/`) | Primary Target Pages | Search Intent |
|---|---|---|---|
| **Branded** | `Visit Chittorgarh`, `VisitChittorgarh.in`, `चित्तौड़गढ़ पर्यटन` | `/`, all pages | Navigational |
| **Primary Local / Core** | `Chittorgarh Taxi`, `Chittorgarh Tour Guides`, `Chittorgarh Fort Tours`, `Chittorgarh Fort Packages`, `Rajasthani Combo` | `/`, `/royal-journeys`, `/service/taxi`, `/service/guide` | Commercial / Transactional |
| **Attraction / Heritage** | `Chittorgarh Fort`, `Vijay Stambha`, `Rani Padmini Palace`, `Sanwariya Seth Temple`, `Menal Waterfall`, `Bassi Wildlife Sanctuary`, `Kumbhalgarh`, `Ranakpur`, `Pushkar` | `/attractions`, `/places-to-visit-in-chittorgarh`, `/pushkar-travel-guide`, `/:seoSlug` | Informational / Commercial |
| **Route & Transfer** | `Udaipur to Chittorgarh taxi`, `Udaipur to Chittorgarh day trip`, `Udaipur to Jaipur via Chittorgarh tour`, `Jaipur to Chittorgarh taxi`, `How to reach Chittorgarh` | `/udaipur-to-chittorgarh-taxi`, `/udaipur-to-chittorgarh-day-trip`, `/udaipur-to-jaipur-via-chittorgarh-tour`, `/jaipur-to-chittorgarh-taxi`, `/how-to-reach` | Transactional / Commercial |
| **Itinerary & Planning** | `Chittorgarh 1 day tour`, `Chittorgarh 2 days tour`, `Chittorgarh 3 days tour`, `Chittorgarh travel guide`, `Chittorgarh Fort timings and entry fee tickets` | `/chittorgarh-1-day-tour`, `/chittorgarh-2-days-tour`, `/chittorgarh-3-days-tour`, `/chittorgarh-travel-guide`, `/chittorgarh-fort-timings-tickets` | Informational / Commercial |
| **Commercial / Trust** | `Authorized Mewari guides`, `no forced shopping Chittorgarh`, `tourist safety Chittorgarh`, `heritage hotels Chittorgarh`, `B2B travel partner Chittorgarh` | `/tourist-safety`, `/stays`, `/travel-partner`, `/service/guide` | Commercial |
| **Expansion (Rajasthan & Pan-India)** | `Rajasthan tour packages`, `India tour packages`, `pilgrimage tours`, `family honeymoon tours`, `group corporate tours` | `/rajasthan-tour-packages`, `/india-tour-packages`, `/pilgrimage-tours`, `/family-honeymoon-tours`, `/group-corporate-tours` | Commercial |
| **Multilingual (9 Languages)** | Localized equivalents for `Chittorgarh Fort Packages` (`चित्तौड़गढ़ दुर्ग पैकेज`, `Forfaits Fort de Chittorgarh`, `Chittorgarh Fort Pakete`, `Pacchetti Forte di Chittorgarh`, `Paquetes Fuerte de Chittorgarh`, `チットールガル城パッケージ`, `חבילות מבצר צ׳יטורגאר`, `باقات قلعة تشيتورغار`), plus full 9-language dictionaries for Footer, Zero Hassle, Winter Special booking modal, and Why Choose sections. | `/hi/*`, `/fr/*`, `/de/*`, `/it/*`, `/ja/*`, `/es/*`, `/he/*`, `/ar/*` | Multilingual / International |

---

## 4. Website Introduction & Homepage Content

- **Meta Title (`index.html`):** `Chittorgarh Taxi, Tour Guides & Fort Tours | Visit Chittorgarh`
- **Meta Description (`index.html`):** *"Plan your visit to Chittorgarh Fort — India's largest UNESCO citadel. Book verified Mewari guides, sanitized private cabs from Udaipur, heritage hotel stays & authentic tour packages."*
- **Desktop Header Navigation (Exact 8 Items):** `Home` | `Chittorgarh Fort Packages` (`/royal-journeys`) | `Guide` (`/service/guide`) | `Taxi` (`/service/taxi`) | `Stays` (`/stays`) | `Tourist Safety` (`/tourist-safety`) | `About` (`/about`) | `Contact` (`/contact`) + 9-language selector + `WhatsApp Us`.
- **Homepage Sections Active:**
  1. Hero Section (`Hero.jsx`)
  2. Dual Concierge Mode (Advance Trip Planning vs. Instant On-Spot Arrival)
  3. Zero Hassle Chittorgarh Fort Experience (`ZeroHassleFortSection.jsx`)
  4. Why Visit Chittorgarh (`WHY_CHOOSE_I18N`)
  5. Popular Attractions
  6. Private Tour Guide Services
  7. Guest Testimonials
  8. Essential Foreign & Domestic Traveler FAQs (5 FAQs with `FAQPage` JSON-LD)
  9. Explore Rajasthan & Pan-India Expansion
  10. B2B Travel Partner, Schools & Group Tours Banner
- **Homepage Schemas (`HomePage.jsx` + `index.html`):** `WebSite` (with `SearchAction`), `TravelAgency` / `LocalBusiness` (`aggregateRating: 4.9/184`), `FAQPage`, `Organization`, `TouristDestination`.

---

## 5. Complete Services & Listings Inventory

| Service | Page / URL | Verified Details / Pricing |
|---|---|---|
| **Chittorgarh Fort Combo (`Rajasthani Combo`)** | `/royal-journeys`, `/packages`, `/tour-packages` | Guide + Auto Rickshaw + Fort Entry Tickets + optional Light & Sound Show. Live 5-step calculator (`1–30 pax`), 25% advance (+100% Light & Sound advance), mandatory platform fee `ceil(pax/4)*100`. |
| **Authorized Tour Guide** | `/service/guide`, `/private-guide` | RTDC/Govt-approved local guides. In combo: ₹1,300 (1–4), ₹1,700 (5–8), ₹2,500 (9–30). |
| **Private Taxi & Cab Service** | `/service/taxi`, `/private-taxi`, `/taxi-service` | AC Sedan / SUV / Tempo Traveller; Udaipur Drop updated to ₹2,600; parking & toll included; Udaipur Round Trip removed. |
| **Auto Rickshaw (Fort Sightseeing)** | `/royal-journeys` | Max 6 pax/auto. ₹1,500 (1–4), ₹1,800 (5–8), ₹1,300 × `ceil(pax/6)` (9–30). |
| **Fort Entry Tickets & Light & Sound Show** | `/royal-journeys`, `/chittorgarh-fort-timings-tickets` | Fort Entry ₹40/person (`<15 yrs` free). Light & Sound ₹185/person. Non-refundable once booked. |
| **Heritage Hotels & Stays** | `/stays` | Curated Chittorgarh stay listings (`src/data/staysTranslations.js`). |
| **Mewari Cuisine & Street Food** | `/flavors` | Vendors and cafes directory. |
| **Local Artisans (Vocal for Local)** | `/vocal-for-local` | Local craft & shopping listings. |
| **Rajasthan & Pan-India Tour Packages** | `/rajasthan-tour-packages`, `/india-tour-packages`, `/tour-packages/:packageSlug` | Customized partner-based packages (quote-based). |
| **Category Tours** | `/pilgrimage-tours`, `/family-honeymoon-tours`, `/group-corporate-tours` | Specialized group, pilgrimage, family & honeymoon packages. |
| **B2B Travel Partner Program** | `/travel-partner` | Agency/operator/hotel/corporate collaboration (no public rates; custom quote on enquiry). |
| **Tourist Safety & Assistance** | `/tourist-safety` | Zero forced shopping commitment, concern reporting, 24/7 phone & WhatsApp support. |

---

## 6. Destination & Tourist Attraction Inventory

Verified from `public/llms.txt`, `src/data/seo/`, and route inventory:
- **Primary Hub (Chittorgarh & Mewar):** Chittorgarh Fort, Vijay Stambha, Sanwariya Seth Temple, Menal Waterfall, Bassi Wildlife Sanctuary.
- **Rajasthan Market:** Chittorgarh, Udaipur, Jaipur, Jodhpur, Jaisalmer, Mount Abu, Pushkar, Ajmer, Nathdwara, Ranakpur, Bikaner, Kota, Bundi.
- **Pan-India Expansion:** Kashmir, Manali, Shimla, Ladakh, Haridwar–Rishikesh, Kerala, Ooty, Coorg, Mysore, Goa, Mumbai, Darjeeling, Sikkim, Meghalaya, Ujjain, Khajuraho.
- **Dynamic SEO Data Modules (`src/data/seo/`):** `attractions.js`, `cityRoutes.js`, `countryPages.js`, `serviceLandingPages.js`, `statePages.js`, `tourPackages.js`, `popularSearchKeywords.js`.

---

## 7. Technical SEO Inventory

| Feature | Status | Verified Implementation |
|---|---|---|
| **Meta Titles & Descriptions** | ✅ Implemented | Dynamic per-page via `react-helmet-async` (`SEOHead.jsx`) + fallback in `index.html` |
| **Canonical URLs** | ✅ Implemented | Normalized to `https://www.visitchittorgarh.in/` in `SEOHead.jsx` & `index.html` |
| **Open Graph & Twitter Cards** | ✅ Implemented | Full OG + `summary_large_image` Twitter tags in `SEOHead.jsx` |
| **Hreflang / Multilingual SEO** | ✅ Implemented | 9 languages + `x-default` automatically emitted by `SEOHead.jsx`; RTL (`dir="rtl"`) for `he` & `ar` |
| **Sitemap.xml** | ✅ Implemented | Auto-generated during build (`scripts/generate-seo-artifacts.mjs`) — **292 URLs** |
| **Robots.txt** | ✅ Implemented | Blocks `/admin`, `/staff-verify`, `/verify/`, `/landing/`, `?print=`, `?debug=`; references sitemap |
| **LLMs.txt (GEO / AI Search)** | ✅ Implemented | Present at `public/llms.txt` with brand positioning, hubs, and key links |
| **Prerendered Static HTML** | ✅ Implemented | **291 prerendered HTML pages** generated in `dist/` on build |
| **Structured Data (JSON-LD)** | ✅ Implemented | `WebSite`, `TravelAgency`/`LocalBusiness`, `Organization`, `TouristDestination`, `FAQPage` |
| **Geo Meta Tags** | ✅ Implemented | `IN-RJ`, `Chittorgarh, Rajasthan, India`, `24.8887;74.6269` |
| **Google Analytics & Ads** | ✅ Implemented | Deferred GA4 + Ads tags in `index.html` (IDs intentionally omitted from public sharing) |
| **IndexNow / Search Verification** | ✅ Implemented | `google3fc9c5f66e3ce607.html`, Google/Pinterest verification meta tags, `887c5df342e941df9f516a8ab6a5d7e5.txt` |
| **Homepage Taxi Section** | ℹ️ Removed by choice | Section 6 removed from Homepage; `/service/taxi` remains live and indexed |

---

## 8. Keyword-to-Page Mapping Summary

| Page Name | URL | Primary Keyword | Secondary Keywords | Long-Tail Keywords | Search Intent | Services & Listings | Keyword Placement |
|---|---|---|---|---|---|---|---|
| Home | `/` | Chittorgarh Taxi & Tour Guides | Chittorgarh Fort tours, Mewari guides | Best verified tour guide in Chittorgarh Fort | Commercial / Navigational | Guide, Combo CTA, Safety, Stays link, FAQs | Title, Meta, H1/H2, Schema |
| Chittorgarh Fort Packages | `/royal-journeys` | Chittorgarh Fort Packages | Rajasthani Combo, fort auto tour | Chittorgarh fort guide auto ticket combo price | Transactional | 5-step combo calculator, tickets, Light & Sound | Title, Nav, H1, Body |
| Guide Service | `/service/guide` | Chittorgarh Tour Guide | Authorized RTDC guide, Mewari historian | Book government approved guide Chittorgarh Fort | Transactional | Guide service & booking CTA | Title, Nav, Body |
| Taxi Service | `/service/taxi` | Chittorgarh Taxi Service | AC sedan, Innova, Tempo Traveller | Udaipur to Chittorgarh private cab drop price | Transactional | Fleet, transfers, tolls/parking | Title, Nav, Body |
| Udaipur to Chittorgarh Taxi | `/udaipur-to-chittorgarh-taxi` | Udaipur to Chittorgarh taxi | One way cab Udaipur Chittorgarh | Private AC taxi from Udaipur airport to Chittorgarh Fort | Transactional | Cab transfer | URL, Title, Body |
| Fort Timings & Tickets | `/chittorgarh-fort-timings-tickets` | Chittorgarh Fort timings | Entry fee, Light and Sound show ticket | Chittorgarh Fort entry fee for Indian nationals and kids | Informational / Commercial | Timings, ticket rules | URL, Title, Body |
| Tourist Safety | `/tourist-safety` | Chittorgarh tourist safety | No forced shopping, verified guides | Safe solo female travel Chittorgarh Fort | Informational / Trust | Safety charter, concern desk | URL, Nav, H1, Body |
| Travel Partner (B2B) | `/travel-partner` | Chittorgarh B2B travel partner | Group tours, local DMC Chittorgarh | Ground handling partner Chittorgarh for travel agencies | Commercial (B2B) | Partnership enquiry, brochures | URL, H1, Body |
| Stays | `/stays` | Heritage hotels in Chittorgarh | Resorts, Chittorgarh stays | Best family heritage hotel near Chittorgarh Fort | Commercial | Hotel listings | URL, Nav, Body |
| Rajasthan / India Packages | `/rajasthan-tour-packages`, `/india-tour-packages` | Rajasthan tour packages | India tour packages, custom holidays | Customized Rajasthan heritage tour package quote | Commercial | Multi-day tour listings | URL, Title, Body |

### Notable Alias / Duplicate URLs to Monitor (Canonicalization Verified)
- `/royal-journeys`, `/packages`, `/tour-packages` → all render `RoyalJourneysPage` (watch for internal link consistency pointing to `/royal-journeys`).
- `/chittorgarh-fort-timings-tickets` and `/chittorgarh-fort-timings-entry-fee-tickets` → same component.
- `/udaipur-to-jaipur-via-chittorgarh-tour` and `/udaipur-jaipur-via-chittorgarh-tour` → same component.
- `/service/guide` and `/private-guide`; `/service/taxi`, `/private-taxi`, and `/taxi-service` → same component.

---

## 9. SEO & Content Recommendations *(Separated from Existing Inventory)*

1. **Internal Link Consolidation:** Standardize all internal links to point to the single canonical route for alias groups (e.g., always link to `/royal-journeys`, `/service/taxi`, `/chittorgarh-fort-timings-tickets`).
2. **Homepage → Taxi Service Bridge:** Since Section 6 (Private Taxi & Fleet) was removed from the Homepage, ensure a crisp, compact CTA button/link on the Homepage still routes high-intent cab searchers directly to `/service/taxi`.
3. **Structured Data Expansion:** Add `Product` / `Offer` or `TouristTrip` schema on `/royal-journeys` reflecting the live combo starting prices, and ensure `BreadcrumbList` schema is present on all sub-pages and SEO templates.
4. **Content & FAQ Expansion:** Add dedicated FAQs covering Light & Sound Show timing seasonality, parking/gate entry points, and child age verification (`<15 yrs`) on `/royal-journeys` and `/chittorgarh-fort-timings-tickets`.
5. **GEO / AI Search Visibility:** Keep `public/llms.txt` synced with the new **Rajasthani Combo** (`/royal-journeys`) name and updated Udaipur Drop pricing so AI assistants cite the exact current offering.
6. **B2B Landing Optimization:** Add a downloadable brochure CTA link directly to `visit-chittorgarh-b2b-en.html` / `visit-chittorgarh-b2b-hi.html` on `/travel-partner` with `event` tracking.

