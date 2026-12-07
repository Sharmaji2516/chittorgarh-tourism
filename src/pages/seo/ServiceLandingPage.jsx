import React, { useState, useMemo } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Car,
  CheckCircle2,
  XCircle,
  MessageCircle,
  Phone,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import SEOHead from '../../components/SEOHead';
import HowBookingWorks from '../../components/HowBookingWorks';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedPath } from '../../config/languages';
import { trackWhatsAppClick, trackPhoneCallClick } from '../../utils/analytics';

const WHATSAPP_NUMBER = '917597451057';

const ServiceLandingPage = ({ page }) => {
  const { lang } = useLanguage();
  const [openFaq, setOpenFaq] = useState(0);

  const schemas = useMemo(() => {
    const siteUrl = 'https://www.visitchittorgarh.in';
    const pageUrl = `${siteUrl}/${page.slug}`;
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: page.h1,
        description: page.metaDescription,
        url: pageUrl,
        provider: {
          '@type': 'TravelAgency',
          name: 'Visit Chittorgarh',
          telephone: '+91-75974-51057',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Chittorgarh',
            addressRegion: 'Rajasthan',
            addressCountry: 'IN',
          },
        },
        areaServed: 'Chittorgarh, Rajasthan, India',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: page.name, item: pageUrl },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: (page.faqs || []).map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ];
  }, [page]);

  const handleWa = (optionTitle = '') => {
    const topic = optionTitle ? `${page.name} — ${optionTitle}` : page.name;
    const msg =
      `*New Booking Enquiry — ${topic}*\n` +
      `• *Page:* /${page.slug}\n\n` +
      `Hello Visit Chittorgarh! I would like to enquire about *${topic}*. Please share availability and a custom quotation on WhatsApp.`;
    trackWhatsAppClick(`landing_${page.slug}_wa`, topic);
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#25231F] pt-28 pb-24">
      <SEOHead
        title={page.seoTitle}
        description={page.metaDescription}
        canonical={`/${page.slug}`}
        englishOnly={true}
        ogImage={page.heroImage}
        ogImageAlt={page.imageAlt}
        schema={schemas}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Hero Card */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl bg-gradient-to-br from-[#1C1A17] via-[#2B241D] to-[#171411] text-white p-7 sm:p-12 border-2 border-[#C49A32]/70 shadow-2xl"
        >
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-[0.2em] bg-[#C49A32]/20 text-[#E5C378] border border-[#C49A32]/40 mb-4">
              <Car className="w-3.5 h-3.5" /> {page.badge}
            </span>

            <h1 className="text-3xl sm:text-5xl font-serif font-black leading-tight mb-4 text-white">
              {page.h1}
            </h1>

            <p className="text-sm sm:text-base text-white/85 leading-relaxed mb-6">
              {page.subtitle}
            </p>

            <div className="inline-block bg-white/10 border border-[#C49A32]/50 rounded-2xl px-4 py-3 mb-7">
              <div className="text-sm sm:text-base font-serif font-black text-[#E5C378]">
                {page.startingPriceLabel}
              </div>
              <div className="text-[11px] text-white/75 font-medium">
                {page.priceDisclaimer}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3.5">
              <button
                onClick={() => handleWa()}
                className="px-7 py-4 bg-[#128C7E] hover:bg-[#075E54] text-white font-black rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95"
              >
                <MessageCircle className="w-4 h-4" /> Get Quote on WhatsApp
              </button>
              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                onClick={() => trackPhoneCallClick(`landing_${page.slug}_call`)}
                className="px-7 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#E5C378]" /> Call +91 75974 51057
              </a>
            </div>
          </div>
        </motion.section>

        {/* Vehicle / Package Options */}
        <section>
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#A65F3D] bg-[#EFE7D9] px-4 py-1.5 rounded-full inline-block mb-2">
              Options &amp; Starting Rates
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#25231F]">
              Choose Your Vehicle or Option
            </h2>
            <p className="text-xs text-[#25231F]/70 mt-1">{page.priceDisclaimer}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {page.options.map((opt, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 border border-[#EFE7D9] shadow-heritage hover:border-[#C49A32] transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#A65F3D] bg-[#EFE7D9]/70 px-3 py-1 rounded-full inline-block mb-3">
                    {opt.capacity}
                  </span>
                  <h3 className="text-lg font-serif font-bold text-[#25231F] mb-2">
                    {opt.title}
                  </h3>
                  <div className="text-xl font-serif font-black text-[#C49A32] mb-1">
                    {opt.price}
                  </div>
                  <div className="text-[10px] font-semibold text-[#25231F]/60 mb-3">
                    {page.priceDisclaimer}
                  </div>
                  <p className="text-xs text-[#25231F]/80 leading-relaxed mb-5">{opt.note}</p>
                </div>

                <button
                  onClick={() => handleWa(opt.title)}
                  className="w-full py-3 bg-[#128C7E] hover:bg-[#075E54] text-white font-bold text-xs uppercase tracking-wider rounded-xl inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> Book on WhatsApp
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Inclusions & Exclusions */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#EFE7D9] shadow-heritage">
            <h2 className="text-lg font-serif font-bold text-emerald-800 mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" /> What Is Included
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#25231F]/80">
              {page.inclusions.map((inc, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#EFE7D9] shadow-heritage">
            <h2 className="text-lg font-serif font-bold text-[#A65F3D] mb-4 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-[#A65F3D]" /> Not Included (Extra as Applicable)
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#25231F]/80">
              {page.exclusions.map((exc, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#A65F3D] font-bold">•</span>
                  <span>{exc}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4-Step How Booking Works + Taxi & Guide Combo */}
        <HowBookingWorks
          source={`landing_${page.slug}`}
          showCombo={true}
          isComboPage={page.slug === 'chittorgarh-taxi-and-guide-package'}
        />

        {/* FAQs */}
        <section className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#25231F] text-center mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {page.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-[#EFE7D9] shadow-sm overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-serif font-bold text-sm sm:text-base text-[#25231F]"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C49A32] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-2 text-xs sm:text-sm text-[#25231F]/80 leading-relaxed border-t border-[#F4EFE6]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Related Internal Links */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EFE7D9] shadow-heritage">
          <h2 className="text-lg font-serif font-bold text-[#25231F] mb-4 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#C49A32]" /> Explore Related Services &amp; Routes
          </h2>
          <div className="flex flex-wrap gap-3">
            {page.relatedLinks.map((lnk) => (
              <NavLink
                key={lnk.to}
                to={getLocalizedPath(lnk.to, lang)}
                className="px-4 py-2.5 rounded-xl bg-[#F8F5EF] hover:bg-[#EFE7D9] border border-[#E6DEC8] text-xs font-bold text-[#25231F] inline-flex items-center gap-1.5 transition-colors"
              >
                {lnk.label} <ArrowRight className="w-3.5 h-3.5 text-[#A65F3D]" />
              </NavLink>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ServiceLandingPage;

