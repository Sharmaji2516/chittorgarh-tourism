import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  ArrowRight,
  HelpCircle,
  ChevronDown,
  Phone,
  Sparkles,
  BadgeCheck,
} from 'lucide-react';
import SEOHead from '../../components/SEOHead';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedPath } from '../../config/languages';
import { LOCAL_LANDING_PAGES, LOCAL_LANDING_PAGES_HI } from '../../data/seo/localLandingPages';
import { LOCAL_SERVICE_UI, AUTO_RICKSHAW_I18N, SANWARIYA_I18N, EXTRA_LOCAL_PAGES_I18N } from '../../data/seo/localLandingPagesI18n';
import { trackWhatsAppClick, trackPhoneCallClick } from '../../utils/analytics';

export default function LocalServiceSEOPage({ slug }) {
  const { lang } = useLanguage();
  const [openFaq, setOpenFaq] = useState(0);
  const baseData = LOCAL_LANDING_PAGES[slug];
  if (!baseData) return null;

  const hiOverride = lang === 'hi' ? LOCAL_LANDING_PAGES_HI[slug] : null;
  const i18nOverride =
    slug === 'chittorgarh-fort-auto-rickshaw'
      ? AUTO_RICKSHAW_I18N[lang]
      : slug === 'chittorgarh-to-sanwariya-seth-taxi'
        ? SANWARIYA_I18N[lang]
        : EXTRA_LOCAL_PAGES_I18N[slug]?.[lang] || null;
  const data = i18nOverride
    ? { ...baseData, ...i18nOverride }
    : hiOverride
      ? { ...baseData, ...hiOverride }
      : baseData;
  const ui = LOCAL_SERVICE_UI[lang] || LOCAL_SERVICE_UI.en;
  const isRtl = lang === 'ar' || lang === 'he';

  const waUrl = data.ctaMessage
    ? `https://wa.me/917597451057?text=${encodeURIComponent(data.ctaMessage)}`
    : 'https://wa.me/917597451057?text=Namaste!%20I%20want%20to%20inquire%20about%20Chittorgarh%20services.';

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: data.h1,
      description: data.metaDescription,
      provider: {
        '@type': 'TravelAgency',
        name: 'Visit Chittorgarh',
        url: 'https://www.visitchittorgarh.in/',
        telephone: '+91-7597451057',
      },
      areaServed: 'Chittorgarh, Rajasthan, India',
    },
    ...(data.faqs?.length
      ? [
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: data.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      ]
      : []),
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.visitchittorgarh.in/' },
        { '@type': 'ListItem', position: 2, name: data.h1, item: `https://www.visitchittorgarh.in/${data.slug}` },
      ],
    },
  ];

  const trustPillars = ui.trust;

  return (
    <div className="min-h-screen bg-[#F8F5EF] pt-24 sm:pt-28 pb-24 text-[#25231F]" dir={isRtl ? 'rtl' : 'ltr'}>
      <SEOHead
        title={data.seoTitle}
        description={data.metaDescription}
        canonical={`/${data.slug}`}
        schema={schemas}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Premium Hero Card */}
        <div className="relative overflow-hidden rounded-3xl border-2 border-[#C49A32]/45 bg-gradient-to-br from-[#1b120e] via-[#4a1219] to-[#17110d] px-6 py-10 sm:px-12 sm:py-14 text-white shadow-2xl">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-amber-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#C49A32]/15 blur-3xl" />

          <div className="relative z-10 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/45 bg-amber-400/15 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-200">
              <Sparkles className="h-3.5 w-3.5" />
              {data.badge}
            </span>

            <h1 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-black leading-[1.15] text-white">
              {data.h1}
            </h1>
            <p className="mt-3 text-base sm:text-lg font-semibold text-amber-200">
              {data.caption}
            </p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-amber-50/90">
              {data.intro}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap gap-3">
              {data.ctaLink ? (
                <Link
                  to={getLocalizedPath(data.ctaLink, lang)}
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#2b0b10] shadow-lg transition hover:bg-amber-300 active:scale-[0.98]"
                >
                  {data.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick(`seo_${data.slug}`)}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white shadow-lg transition hover:bg-emerald-700 active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {data.ctaLabel}
                </a>
              )}
              <Link
                to={getLocalizedPath('/royal-journeys', lang)}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-300/40 bg-white/10 px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-100 backdrop-blur-sm transition hover:bg-white/20"
              >
                {ui.viewFortPackages}
              </Link>
            </div>
          </div>
        </div>

        {/* 3-Column Trust Strip */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {trustPillars.map((label, i) => (
            <div
              key={i}
              className="flex items-center justify-center gap-2.5 rounded-2xl border border-[#EFE7D9] bg-white px-4 py-3.5 text-xs sm:text-sm font-bold text-[#4a1219] shadow-sm"
            >
              {i === 0 && <BadgeCheck className="h-4 w-4 text-[#C49A32]" />}
              {i === 1 && <ShieldCheck className="h-4 w-4 text-emerald-700" />}
              {i === 2 && <MessageCircle className="h-4 w-4 text-emerald-600" />}
              <span>{label}</span>
            </div>
          ))}
        </div>

        {/* Highlights Grid */}
        <section className="mt-10 rounded-3xl border border-[#EFE7D9] bg-white p-6 sm:p-10 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 border-b border-[#EFE7D9] pb-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-black text-[#4a1219]">
              {data.highlightsTitle}
            </h2>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C49A32]">
              Visit Chittorgarh
            </span>
          </div>

          <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {data.highlights.map((item, idx) => (
              <div
                key={idx}
                className="group flex items-start gap-3 rounded-2xl border border-[#EFE7D9] bg-[#F8F5EF]/60 p-4 transition hover:-translate-y-0.5 hover:border-[#C49A32]/60 hover:bg-white hover:shadow-md"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#4a1219] text-xs font-extrabold text-amber-200">
                  {idx + 1}
                </span>
                <span className="text-sm font-semibold leading-snug text-[#25231F] pt-0.5">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {data.note && (
            <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-amber-300/60 bg-amber-50 px-4 py-3.5 text-xs sm:text-sm font-medium text-amber-950">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <span>{data.note}</span>
            </div>
          )}
        </section>

        {/* Interactive FAQ Accordion */}
        {data.faqs?.length > 0 && (
          <section className="mt-10 rounded-3xl border border-[#EFE7D9] bg-white p-6 sm:p-10 shadow-sm">
            <h2 className="flex items-center gap-2.5 font-serif text-2xl sm:text-3xl font-black text-[#4a1219]">
              <HelpCircle className="h-6 w-6 text-[#C49A32]" />
              {ui.faqTitle}
            </h2>
            <div className="mt-6 space-y-3">
              {data.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-2xl border border-[#EFE7D9] bg-[#F8F5EF]/50 transition hover:border-[#C49A32]/50"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-sm sm:text-base font-bold text-[#25231F]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#4a1219] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
                          }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#EFE7D9] bg-white px-5 py-4 text-sm leading-relaxed text-stone-700">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Bottom Support Banner */}
        <section className="mt-10 rounded-3xl border border-[#C49A32]/40 bg-[#25231F] px-6 py-8 sm:px-10 text-center text-white shadow-xl">
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-amber-200">
            {ui.readyTitle}
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-xs sm:text-sm text-amber-50/80">
            +91 75974 51057 • {ui.readySub}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick(`seo_footer_${data.slug}`)}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-white transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href="tel:+917597451057"
              onClick={() => trackPhoneCallClick(`seo_footer_${data.slug}`)}
              className="inline-flex items-center gap-2 rounded-xl border border-amber-300/40 bg-white/10 px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-100 transition hover:bg-white/20"
            >
              <Phone className="h-4 w-4" />
              +91 75974 51057
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
