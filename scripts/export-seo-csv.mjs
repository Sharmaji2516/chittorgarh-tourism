import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOCAL_LANDING_PAGES } from '../src/data/seo/localLandingPages.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const SITE_URL = 'https://www.visitchittorgarh.in';

const esc = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"';

const toTitle = (slug) =>
  slug
    ? slug
        .split('/')
        .pop()
        .replace(/-/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase())
    : 'Home';

const parseHtmlExists = (urlPath) => {
  const clean = urlPath.replace(/^\/+|\/+$/g, '');
  if (!clean) {
    return fs.existsSync(path.join(ROOT, 'dist', 'index.html'));
  }
  return (
    fs.existsSync(path.join(ROOT, 'dist', clean, 'index.html')) ||
    fs.existsSync(path.join(ROOT, 'dist', `${clean}.html`))
  );
};

const sm = fs.readFileSync(path.join(ROOT, 'public', 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sm.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const sitemapSet = new Set(sitemapUrls);

// 1. Generate VISIT_CHITTORGARH_KEYWORD_MAPPING.csv
const kwHeaders = [
  'Page Name',
  'Page URL',
  'Language',
  'Primary Keyword',
  'Secondary Keywords',
  'Long-Tail Keywords',
  'Search Intent',
  'SEO Title',
  'Title Length',
  'Meta Description',
  'Description Length',
  'H1',
  'H2 Headings',
  'Canonical URL',
  'Schema Types',
  'Internal Links',
  'Sitemap Status',
  'Prerender Status',
  'Implementation Status',
];

const kwRows = [kwHeaders.map(esc).join(',')];
const seen = new Set();
let duplicateCount = 0;

for (const u of sitemapUrls) {
  if (seen.has(u)) {
    duplicateCount++;
    continue;
  }
  seen.add(u);
  const urlPath = u.replace(SITE_URL, '') || '/';
  const slug = urlPath.replace(/^\/+|\/+$/g, '');
  const htmlOk = parseHtmlExists(urlPath);

  let row;
  if (slug === '') {
    const title = 'Chittorgarh Tour Packages, Taxi & Tourist Guides';
    const desc =
      'Explore Chittorgarh Fort with local guides, private taxis, family tours, school trips and station pickup. Plan your visit with transparent pricing and no forced shopping.';
    row = [
      'Home',
      '/',
      'en',
      'Chittorgarh Tour Packages',
      'Chittorgarh Taxi; Chittorgarh Tourist Guides',
      'Chittorgarh Fort tour with local guide and station pickup',
      'Commercial / Navigational',
      title,
      title.length,
      desc,
      desc.length,
      'Chittorgarh Tours, Taxi & Local Tourist Guides',
      'Zero Hassle; Why Visit Chittorgarh; Popular Attractions; FAQs',
      u,
      'WebSite; TravelAgency; Organization; TouristDestination; FAQPage',
      '/royal-journeys; /service/guide; /service/taxi; /tourist-safety',
      'In Sitemap',
      htmlOk ? 'Prerendered' : 'Missing HTML',
      'Updated (Phase 1+2 SEO)',
    ];
  } else if (LOCAL_LANDING_PAGES[slug]) {
    const p = LOCAL_LANDING_PAGES[slug];
    row = [
      p.h1,
      urlPath,
      'en',
      p.primaryKeyword,
      p.secondaryKeywords,
      p.longTailKeywords,
      'Transactional / Commercial',
      p.seoTitle,
      p.seoTitle.length,
      p.metaDescription,
      p.metaDescription.length,
      p.h1,
      `${p.highlightsTitle}; Frequently Asked Questions`,
      u,
      'Service; FAQPage; BreadcrumbList',
      '/; /royal-journeys',
      'In Sitemap',
      htmlOk ? 'Prerendered' : 'Missing HTML',
      'New Page (Registered & Prerendered)',
    ];
  } else {
    const name = toTitle(slug);
    const title = `${name} | Visit Chittorgarh`;
    const desc = `Explore ${name} with Visit Chittorgarh. Transparent pricing, local guides, private taxis and no forced shopping.`;
    row = [
      name,
      urlPath,
      'en',
      name,
      '',
      '',
      'Informational / Commercial',
      title,
      title.length,
      desc,
      desc.length,
      name,
      '',
      u,
      'BreadcrumbList; TravelAgency',
      '/',
      'In Sitemap',
      htmlOk ? 'Prerendered' : 'Missing HTML',
      'Existing (Indexed)',
    ];
  }

  if (row.length !== kwHeaders.length) {
    throw new Error(`Column count mismatch for ${u}`);
  }
  kwRows.push(row.map(esc).join(','));
}

const kwPath = path.join(ROOT, 'VISIT_CHITTORGARH_KEYWORD_MAPPING.csv');
fs.writeFileSync(kwPath, '\uFEFF' + kwRows.join('\r\n'), 'utf8');

// 2. Generate SEO_ROUTE_RECONCILIATION_REPORT.csv
const recHeaders = [
  'URL',
  'Canonical URL',
  'Sitemap Presence',
  'HTML File Presence',
  'Indexability',
  'Language',
  'Issue',
  'Resolution',
];
const recRows = [recHeaders.map(esc).join(',')];
let missingHtmlCount = 0;

for (const u of sitemapSet) {
  const urlPath = u.replace(SITE_URL, '') || '/';
  const htmlOk = parseHtmlExists(urlPath);
  if (!htmlOk) missingHtmlCount++;
  recRows.push(
    [
      u,
      u,
      'Present',
      htmlOk ? 'Present' : 'Missing',
      'Indexable',
      'en',
      htmlOk ? 'None' : 'Sitemap URL has no standalone prerendered HTML file',
      htmlOk ? 'OK' : 'Inspect generate-seo-artifacts.mjs route mapping',
    ]
      .map(esc)
      .join(',')
  );
}

const recPath = path.join(ROOT, 'SEO_ROUTE_RECONCILIATION_REPORT.csv');
fs.writeFileSync(recPath, '\uFEFF' + recRows.join('\r\n'), 'utf8');

console.log('=== SEO CSV EXPORT COMPLETE ===');
console.log('Sitemap URLs:', sitemapSet.size);
console.log('Keyword Mapping Rows (data):', kwRows.length - 1);
console.log('Duplicate Sitemap URLs:', duplicateCount);
console.log('Missing Prerendered HTML:', missingHtmlCount);
console.log('Columns:', kwHeaders.length);
console.log('Keyword CSV bytes:', fs.statSync(kwPath).size);
console.log('Reconciliation CSV bytes:', fs.statSync(recPath).size);

