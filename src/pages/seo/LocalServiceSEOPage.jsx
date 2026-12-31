import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle, ShieldCheck, ArrowRight, HelpCircle } from 'lucide-react';
import SEOHead from '../../components/SEOHead';
import { LOCAL_LANDING_PAGES } from '../../data/seo/localLandingPages';
import { trackWhatsAppClick } from '../../utils/analytics';

export default function LocalServiceSEOPage({ slug }) {
  const data = LOCAL_LANDING_PAGES[slug];
  if (!data) return null;

  const waUrl = data.ctaMessage
    ? `https://wa.me/917597451057?text=${encodeURIComponent(data.ctaMessage)}`
    : null;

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

  return (
    <div className="min-h-screen bg-[#F8F5EF] pt-28 pb-20 text-[#25231F]">
      <SEOHead
        title={data.seoTitle}
        description={data.metaDescription}
        canonical={`/${data.slug}`}
        schema={schemas}
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#C49A32]/35 bg-gradient-to-br from-[#1d1410] via-[#4a1219] to-[#19130f] p-8 sm:p-12 text-white shadow-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-200">
            <ShieldCheck className="h-3.5 w-3.5" />
            {data.badge}
          </span>
          <h1 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-white">
            {data.h1}
          </h1>
          <p className="mt-2 text-base sm:text-lg font-semibold text-amber-200">{data.caption}</p>
          <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-amber-50/90">
            {data.intro}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {data.ctaLink ? (
              <Link
                to={data.ctaLink}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#2b0b10] shadow-lg transition hover:bg-amber-300"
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
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white shadow-lg transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                {data.ctaLabel}
              </a>
            )}
            <Link
              to="/royal-journeys"
              className="inline-flex items-center gap-2 rounded-xl border border-amber-300/40 bg-white/10 px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-100 transition hover:bg-white/20"
            >
              View Fort Packages
            </Link>
          </div>
        </div>

        <section className="mt-10 rounded-3xl border border-[#EFE7D9] bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="font-serif text-2xl font-bold text-[#4a1219]">{data.highlightsTitle}</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {data.highlights.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 rounded-xl border border-[#EFE7D9] bg-[#F8F5EF]/60 px-4 py-3 text-sm font-medium text-[#25231F]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          {data.note && (
            <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs sm:text-sm font-medium text-amber-900">
              {data.note}
            </p>
          )}
        </section>

        {data.faqs?.length > 0 && (
          <section className="mt-10 rounded-3xl border border-[#EFE7D9] bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="flex items-center gap-2 font-serif text-2xl font-bold text-[#4a1219]">
              <HelpCircle className="h-5 w-5 text-[#C49A32]" />
              Frequently Asked Questions
            </h2>
            <div className="mt-5 space-y-4">
              {data.faqs.map((faq, idx) => (
                <div key={idx} className="rounded-xl border border-[#EFE7D9] bg-[#F8F5EF]/50 p-4">
                  <h3 className="font-bold text-[#25231F]">{faq.q}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-700">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

