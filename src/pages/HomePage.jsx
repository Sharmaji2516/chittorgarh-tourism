import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import {
  Compass,
  MessageCircle,
  Phone,
  Award,
  ArrowRight,
  Clock,
  CheckCircle2,
  Landmark,
  Sparkles,
  ChevronRight,
  HeartHandshake,
  ShieldCheck,
  Car,
  Droplets,
  UserCheck,
  HelpCircle,
  ChevronDown,
  CreditCard,
  Luggage,
  Ban,
  Scale,
  AlertCircle,
} from 'lucide-react';

import Hero from '../components/Hero';
import SEOHead from '../components/SEOHead';
import QuickCallbackForm from '../components/QuickCallbackForm';
import { useLanguage } from '../context/LanguageContext';
import { WHY_CHOOSE_I18N } from '../data/whyChooseTranslations';
import ZeroHassleFortSection from '../components/ZeroHassleFortSection';
import { trackWhatsAppClick, trackPhoneCallClick } from '../utils/analytics';
import { getLocalizedPath } from '../config/languages';
import { getSafetyHomeContent } from '../data/touristSafetyHomeContent';

const VERIFIED_WA_LINK =
  'https://wa.me/917597451057?text=Namaste!%20I%20am%20inquiring%20about%20Chittorgarh%20Fort%20Tour%20and%20Taxi%20from%20VisitChittorgarh.in';

const HOME_FAQS = [
  {
    q: 'How to buy Chittorgarh Fort ASI entry tickets without payment failures?',
    a: 'Avoid online payment gateway errors and long monument ticket queues! Simply connect directly with our Visit Chittorgarh Concierge Desk on WhatsApp or Call (+91 75974 51057). Our authorized local team will arrange all your official ASI monument entry tickets, evening Sound & Light show passes, certified guide, and private cab seamlessly before you arrive.',
    tag: 'Ticket Assistance',
  },
  {
    q: 'Can we safely store our suitcases/luggage in the car during the fort tour?',
    a: 'Yes, 100%. All our Sedans, Innova Crystas, and Tempo Travellers feature dedicated locked boot space for international luggage. Your private chauffeur remains stationed with the vehicle at all times across all monument stops while you explore the citadel unburdened.',
    tag: 'Luggage Storage',
  },
  {
    q: 'Is Chittorgarh Fort safe for solo female and foreign travelers?',
    a: 'Yes, Chittorgarh Fort is recognized as one of the safest UNESCO heritage sites in Rajasthan, monitored by ASI monument marshals and Rajasthan Tourist Police. To ensure complete peace of mind, foreign and solo female travelers book through our verified Mewari concierge for licensed guides, GPS-tracked private AC cabs, and a strict zero-tout / zero-harassment guarantee.',
    tag: 'Safety & Security',
  },
  {
    q: 'Can we do a day stopover in Chittorgarh between Udaipur and Jaipur?',
    a: 'Yes! This is the most popular private transfer route in Rajasthan. Your private AC chauffeur collects you from your Udaipur hotel, drives you to Chittorgarh for a 3 to 4-hour guided fort tour with authentic Rajasthani lunch, and drops you at your Jaipur hotel doorstep by evening.',
    tag: 'Udaipur ⇄ Jaipur',
  },
  {
    q: 'Do your private drivers speak English and follow Western safety standards?',
    a: 'Yes. Our verified chauffeurs speak conversational English, maintain valid commercial tourist permits, and strictly follow Western road safety standards including functional front and rear seatbelts, dual air-conditioning, complimentary bottled mineral water, and zero forced shopping stops.',
    tag: 'Western Standards',
  },
];

const HOME_SCHEMAS = [
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Visit Chittorgarh',
    url: 'https://www.visitchittorgarh.in/',
    logo: 'https://www.visitchittorgarh.in/chittorgarh-tourism-logo.png',
    email: 'visitchittorgarh@gmail.com',
    telephone: '+91-7597451057',
    sameAs: [
      'https://www.instagram.com/visitchittorgarh',
      'https://www.facebook.com/visitchittorgarh',
      'https://www.youtube.com/@visitchittorgarh',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Visit Chittorgarh',
    url: 'https://www.visitchittorgarh.in/',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'TouristDestination',
    name: 'Chittorgarh Fort & Heritage City',
    description:
      'UNESCO World Heritage Site in Rajasthan, India. Home to the legendary Chittorgarh Fort, Vijay Stambha, and rich Rajputana heritage.',
    url: 'https://www.visitchittorgarh.in/',
    image: 'https://www.visitchittorgarh.in/Fort.webp',
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '24.8887',
      longitude: '74.6269',
    },
    touristType: [
      'Heritage Tourist',
      'Cultural Tourist',
      'Pilgrimage Tourist',
      'Family Traveler',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Visit Chittorgarh',
    image: 'https://www.visitchittorgarh.in/Fort.webp',
    url: 'https://www.visitchittorgarh.in/',
    telephone: '+91-7597451057',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Chittaurgarh',
      addressRegion: 'Rajasthan',
      postalCode: '312021',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '24.8887',
      longitude: '74.6269',
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '08:00',
      closes: '20:00',
    },
  },
];

const ATTRACTION_IMAGES = [
  '/assets/images/vijay-stambh-new.webp',
  '/assets/images/padmini-palace-new.webp',
  '/assets/images/gaumukh-reservoir4.webp',
  '/assets/images/kumbha-palace-new.webp',
  '/assets/images/Kirti Stambh.webp',
  '/assets/images/Sanvliya-ji-Temple.webp',
];

const HomePage = () => {
  const { lang, t } = useLanguage();
  const [openFaq, setOpenFaq] = useState(0);

  const conciergeT = t.concierge || {};
  const card1 = conciergeT.card1 || {};
  const card2 = conciergeT.card2 || {};
  const whyVisitT = t.whyVisit || {};
  const attractionsT = t.attractions || {};
  const guideT = t.guide || {};
  const taxiT = t.taxi || {};
  const testimonialsT = t.testimonials || {};
  const safetyT = getSafetyHomeContent(lang);

  const triggerPlanTrip = (focusedDetail = null) => {
    if (focusedDetail && focusedDetail.itemName) {
      window.dispatchEvent(
        new CustomEvent('openTripPlannerModal', {
          detail: {
            mode: 'focused',
            itemName: focusedDetail.itemName,
            itemDuration: focusedDetail.itemDuration || '',
            category: focusedDetail.category || 'Package',
          },
        })
      );
    } else {
      window.dispatchEvent(new CustomEvent('openTripPlannerModal'));
    }
  };

  const topAttractions = (attractionsT.items || []).map((att, idx) => ({
    ...att,
    image: att.image || ATTRACTION_IMAGES[idx] || '/assets/images/vijay-stambh-new.webp',
  }));

  const whyVisitIcons = [Landmark, Award, Sparkles, HeartHandshake];

  const getHref = (path) => getLocalizedPath(path, lang);

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#25231F] overflow-x-hidden selection:bg-[#C49A32] selection:text-white pb-24 md:pb-0">
      <SEOHead
        title={t.seo?.homeTitle || 'Chittorgarh Tour Packages, Taxi & Tourist Guides'}
        description={
          t.seo?.homeDesc ||
          'Explore Chittorgarh Fort with local guides, private taxis, family tours, school trips and station pickup. Plan your visit with transparent pricing and no forced shopping.'
        }
        canonical="/"
        ogImage="https://www.visitchittorgarh.in/Fort.webp"
        schema={HOME_SCHEMAS}
      />

      {/* SECTION 1: Premium Hero Section */}
      <Hero />

      {/* Above-the-Fold Quick Booking Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-2">
        <div className="rounded-2xl bg-white border border-[#EFE7D9] shadow-md px-3 py-3 sm:px-5 sm:py-4">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {[
              { label: lang === 'hi' ? 'टैक्सी बुक करें' : 'Book Taxi', to: '/service/taxi', style: 'bg-[#4a1219] text-amber-100 hover:bg-[#5f1a23]' },
              { label: lang === 'hi' ? 'ऑटो बुक करें' : 'Book Auto', to: '/chittorgarh-fort-auto-rickshaw', style: 'bg-[#F8F5EF] text-[#25231F] border border-[#C49A32]/40 hover:bg-[#EFE7D9]' },
              { label: lang === 'hi' ? 'गाइड बुक करें' : 'Book Guide', to: '/service/guide', style: 'bg-[#F8F5EF] text-[#25231F] border border-[#C49A32]/40 hover:bg-[#EFE7D9]' },
              { label: lang === 'hi' ? 'फोर्ट पैकेज' : 'Fort Packages', to: '/royal-journeys', style: 'bg-amber-400 text-[#2b0b10] hover:bg-amber-300' },
              { label: lang === 'hi' ? 'सांवरिया सेठ' : 'Sanwariya Seth', to: '/chittorgarh-to-sanwariya-seth-taxi', style: 'bg-[#F8F5EF] text-[#25231F] border border-[#C49A32]/40 hover:bg-[#EFE7D9]' },
              { label: lang === 'hi' ? 'होटल बुक करें' : 'Book Hotel', to: '/stays', style: 'bg-[#F8F5EF] text-[#25231F] border border-[#C49A32]/40 hover:bg-[#EFE7D9]' },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={getHref(item.to)}
                className={`px-3.5 py-2 rounded-xl text-[11px] sm:text-xs font-bold uppercase tracking-wide transition-all active:scale-95 whitespace-nowrap ${item.style}`}
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={VERIFIED_WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('home_quick_strip')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] sm:text-xs font-bold uppercase tracking-wide transition-all active:scale-95 whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              {lang === 'hi' ? 'व्हाट्सएप कोट' : 'WhatsApp Quote'}
            </a>
          </div>
        </div>
      </section>

      {/* Rajasthan Government Approved Startup Recognition Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 sm:pb-12">
        <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#1C1A17] via-[#2B241D] to-[#1C1A17] border-2 border-[#C49A32]/65 px-5 py-4 sm:px-8 sm:py-5 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#C49A32]/20 border border-[#C49A32]/50 flex items-center justify-center text-[#E5C378] shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#E5C378] block">
                Official Government Recognition
              </span>
              <h2 className="text-sm sm:text-base font-serif font-bold text-white">
                We Are a Rajasthan Government Approved Startup — Authorized Heritage &amp; Travel Concierge
              </h2>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold text-white">
              <ShieldCheck className="w-3.5 h-3.5 text-[#E5C378]" /> Govt. Approved
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold text-white">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#E5C378]" /> Verified Local Desk
            </span>
          </div>
        </div>

        <ZeroHassleFortSection />

        {/* Why Choose Visit Chittorgarh */}
        {(() => {
          const whyT = WHY_CHOOSE_I18N[lang] || WHY_CHOOSE_I18N.en;
          return (
            <div className="mt-6 rounded-3xl bg-white border-2 border-[#C49A32]/50 shadow-xl overflow-hidden" dir={lang === 'ar' || lang === 'he' ? 'rtl' : 'ltr'}>
              <div className="bg-gradient-to-r from-[#1C1A17] via-[#2B241D] to-[#1C1A17] px-6 py-6 sm:px-10 text-center border-b border-[#C49A32]/40">
                <span className="inline-block text-[10px] font-black uppercase tracking-[0.25em] text-[#E5C378] bg-white/10 border border-[#C49A32]/40 px-4 py-1 rounded-full mb-3">
                  {whyT.badge}
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-black text-white">
                  {whyT.heading}
                </h2>
                <p className="text-xs sm:text-sm text-white/80 max-w-3xl mx-auto mt-3 leading-relaxed">
                  {whyT.intro}
                </p>
              </div>

              <div className="p-6 sm:p-8 lg:p-10 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {whyT.points.map((item) => (
                    <div key={item.num} className="rounded-2xl bg-[#FCFAF6] border border-[#EFE7D9] p-5 hover:border-[#C49A32]/60 transition-colors">
                      <div className="flex items-center gap-2.5 mb-2">
                        <span className="w-7 h-7 rounded-lg bg-[#25231F] text-[#E5C378] text-xs font-black flex items-center justify-center shrink-0">
                          {item.num}
                        </span>
                        <h3 className="text-sm font-serif font-black text-[#25231F] leading-snug">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-xs text-[#25231F]/80 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-gradient-to-br from-[#FFF8E7] via-[#FDF0D5] to-[#FFFDF8] border border-[#C49A32]/50 p-6 text-center space-y-2">
                  <h3 className="text-base sm:text-lg font-serif font-black text-[#25231F]">
                    {whyT.promiseTitle}
                  </h3>
                  <p className="text-xs sm:text-sm font-bold text-[#A65F3D] max-w-2xl mx-auto">
                    {whyT.promiseMain}
                  </p>
                  <p className="text-xs text-[#25231F]/80">
                    {whyT.promiseSub}
                  </p>
                  <p className="text-sm font-serif font-black text-[#25231F] pt-1">
                    {whyT.brandLine}
                  </p>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#C49A32]">
                    {whyT.motto}
                  </p>
                </div>
              </div>
            </div>
          );
        })()}

        {/* IMPORTANT TRAVELLER SAFETY NOTICE — Highlighted Royal Design */}
        <div className="mt-7 rounded-3xl bg-white border-2 border-[#C49A32] shadow-2xl overflow-hidden">
          {/* Highlighted Dark Heritage Top Strip */}
          <div className="bg-gradient-to-r from-[#1C1A17] via-[#2B241D] to-[#1C1A17] px-6 py-4 sm:px-10 sm:py-5 border-b border-[#C49A32]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em]">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> {safetyT.badge}
              </span>
            </div>
            <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.18em] text-[#E5C378]">
              {safetyT.slogan}
            </span>
          </div>

          <div className="p-6 sm:p-8 lg:p-10 space-y-5 bg-gradient-to-br from-[#FFFDF9] via-white to-[#FFF8E7]/50 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-black text-[#25231F] leading-tight">
                {safetyT.headline}
              </h2>
              <p className="text-sm sm:text-base font-bold text-[#A65F3D] mt-2">
                {safetyT.subheadline}
              </p>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-[#25231F]/85 leading-relaxed max-w-3xl mx-auto">
              <p>{safetyT.p1}</p>
              <p className="p-3.5 rounded-xl bg-[#FFF8E7] border border-[#C49A32]/60 font-medium text-[#25231F]">
                {safetyT.p2}
              </p>
            </div>

            <div className="rounded-2xl bg-[#F8F5EF] border border-[#C49A32]/35 p-4 sm:p-5 space-y-3 shadow-inner text-left">
              <h3 className="text-xs font-black uppercase tracking-[0.18em] text-[#25231F] flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                {safetyT.commitTitle}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#25231F]/90">
                {safetyT.commitments.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-white/80 px-3 py-2 rounded-lg border border-[#EFE7D9]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs font-black text-[#A65F3D] pt-1 text-center">
                {safetyT.closing}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <NavLink
                to={getLocalizedPath('/tourist-safety', lang)}
                className="px-5 py-3.5 bg-[#25231F] hover:bg-[#3B3731] text-white rounded-xl text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 transition-all shadow-md"
              >
                <ShieldCheck className="w-4 h-4 text-[#DFBA5A]" />
                {safetyT.ctaExplore}
              </NavLink>
              <NavLink
                to={`${getLocalizedPath('/tourist-safety', lang)}#report-concern`}
                className="px-5 py-3.5 bg-[#FFF8E7] hover:bg-[#EFE7D9] text-[#25231F] border-2 border-[#C49A32] rounded-xl text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 transition-all"
              >
                <AlertCircle className="w-4 h-4 text-[#A65F3D]" />
                {safetyT.ctaReport}
              </NavLink>
              <a
                href={VERIFIED_WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('home_safety_notice_wa')}
                className="px-5 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 transition-all shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                {safetyT.ctaSupport}
              </a>
            </div>
          </div>
        </div>

        {/* YOUR SAFETY IS OUR PRIORITY — 6 Cards */}
        <div className="mt-8 rounded-3xl bg-gradient-to-b from-[#EFE7D9]/70 to-[#F8F5EF] border border-[#C49A32]/35 p-6 sm:p-10 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-900 bg-emerald-100/80 border border-emerald-300 px-4 py-1.5 rounded-full inline-block mb-3">
              {safetyT.cardsBadge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#25231F]">
              {safetyT.cardsTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#25231F]/80 mt-2">
              {safetyT.cardsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {safetyT.cards.map((card, idx) => {
              const icons = [Ban, Scale, UserCheck, Landmark, MessageCircle, ShieldCheck];
              const Icon = icons[idx] || ShieldCheck;
              return (
                <div
                  key={card.title}
                  className="bg-white rounded-2xl p-6 border border-[#EFE7D9] shadow-sm hover:border-[#C49A32] hover:shadow-md transition-all space-y-2.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#25231F]">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#25231F]/75 leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-7 text-center">
            <NavLink
              to={getLocalizedPath('/tourist-safety', lang)}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#25231F] hover:bg-[#3B3731] text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-md transition-colors"
            >
              {safetyT.cardsCta}
              <ArrowRight className="w-4 h-4 text-[#DFBA5A]" />
            </NavLink>
          </div>
        </div>
      </section>

      {/* SECTION 2: Dual Concierge Mode (Advance Trip Planning vs Instant On-Spot Arrival) */}
      <section className="relative z-20 -mt-6 sm:-mt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C49A32] bg-[#EFE7D9] px-4 py-1.5 rounded-full inline-block">
            {conciergeT.kicker || 'Flexible Heritage Concierge'}
          </span>
          <h2 className="text-xl sm:text-3xl font-serif font-black text-[#25231F] mt-2">
            {conciergeT.heading ||
              "Plan in Advance or on Arrival — We've Got You Covered!"}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Card 1: Advance Trip Planning */}
          <div className="bg-white rounded-2xl sm:rounded-3xl border-2 border-[#C49A32]/40 p-6 sm:p-8 shadow-heritage hover:border-[#C49A32] transition-all flex flex-col justify-between relative group">
            <span className="self-start bg-[#C49A32] text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-sm mb-4">
              {card1.badge || 'RECOMMENDED FOR BEST EXPERIENCE'}
            </span>

            <div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#25231F] mb-4 flex items-center gap-2">
                {card1.title || '🏡 Plan Your Custom Trip from Home'}
              </h3>

              <div className="space-y-3 sm:space-y-3.5 text-xs sm:text-sm text-[#25231F]/80 mb-6">
                <div className="flex items-start gap-2.5">
                  <span className="text-base shrink-0">🛋️</span>
                  <div>
                    <strong className="text-[#25231F] block">
                      {card1.itineraryLabel || 'End-to-End Itinerary:'}
                    </strong>
                    <span>
                      {card1.itineraryText ||
                        'Customized schedule for Chittorgarh Fort + Sanwaliya Seth + Menal Waterfall.'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="text-base shrink-0">🚗</span>
                  <div>
                    <strong className="text-[#25231F] block">
                      {card1.cabLabel || 'Confirmed Cab & Hotel:'}
                    </strong>
                    <span>
                      {card1.cabText ||
                        'Railway station/airport transfers with pre-verified heritage hotel stays.'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="text-base shrink-0">📜</span>
                  <div>
                    <strong className="text-[#25231F] block">
                      {card1.guideLabel || 'Govt. Approved Historian:'}
                    </strong>
                    <span>
                      {card1.guideText ||
                        'Prior-booked authorized Mewari historian for an insightful fortress tour.'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="text-base shrink-0">💰</span>
                  <div>
                    <strong className="text-[#25231F] block">
                      {card1.priceLabel || 'Zero Hidden Charges:'}
                    </strong>
                    <span>
                      {card1.priceText ||
                        'Upfront transparent quotation and customized package directly on WhatsApp.'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() =>
                triggerPlanTrip({
                  itemName: 'Advance Trip Planning',
                  category: 'Advance Tour',
                })
              }
              className="w-full py-3.5 bg-[#C49A32] hover:bg-[#b08728] text-white rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95 min-h-[46px]"
            >
              <Compass className="w-4 h-4" />
              {card1.cta || 'Plan Full Trip From Home (WhatsApp)'}
            </button>
          </div>

          {/* Card 2: Instant 15-Minute Assistance */}
          <div className="bg-gradient-to-br from-[#25231F] via-[#2F2C27] to-[#1C1A17] text-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-heritage flex flex-col justify-between relative group border border-emerald-500/30">
            <span className="self-start bg-emerald-600 text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-sm mb-4 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-ping"></span>
              {card2.badge || '15-MINUTE FAST ON-SPOT DISPATCH'}
            </span>

            <div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mb-4 flex items-center gap-2">
                {card2.title ||
                  '⚡ Already in Chittorgarh? Get Instant Guide & Cab!'}
              </h3>

              <div className="space-y-3 sm:space-y-3.5 text-xs sm:text-sm text-white/80 mb-6">
                <div className="flex items-start gap-2.5">
                  <span className="text-base shrink-0">📍</span>
                  <div>
                    <strong className="text-emerald-400 block">
                      {card2.dispatchLabel || '15-20 Min Quick Dispatch:'}
                    </strong>
                    <span>
                      {card2.dispatchText ||
                        'Sanitized cab and licensed guide dispatched directly to Chittorgarh Station, Bus Stand, or Fort Gate.'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="text-base shrink-0">🛡️</span>
                  <div>
                    <strong className="text-emerald-400 block">
                      {card2.protectionLabel || 'Tout & Trap Protection:'}
                    </strong>
                    <span>
                      {card2.protectionText ||
                        'Stay 100% safe from unlicensed touts and aggressive vendors at fort parking.'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="text-base shrink-0">🎟️</span>
                  <div>
                    <strong className="text-emerald-400 block">
                      {card2.ticketsLabel || 'Ticket & Light Show Help:'}
                    </strong>
                    <span>
                      {card2.ticketsText ||
                        'Fast assistance with monument entry tickets and evening Sound & Light show timings.'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="text-base shrink-0">📞</span>
                  <div>
                    <strong className="text-white block">
                      {card2.callLabel || '1-Tap Direct Call / WhatsApp:'}
                    </strong>
                    <span>
                      {card2.callText ||
                        'Coordinate directly with local concierge desk without middlemen.'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <a
                href="tel:+917597451057"
                onClick={() => trackPhoneCallClick('instant_card_call')}
                className="py-3 px-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95 min-h-[44px]"
              >
                <Phone className="w-4 h-4 text-[#DFBA5A]" />
                {card2.callBtn || 'Call Concierge Desk'}
              </a>
              <a
                href={VERIFIED_WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('instant_card_wa')}
                className="py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" />
                {card2.waBtn || 'Instant WhatsApp'}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Why Visit Chittorgarh */}
      <section className="py-12 sm:py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#A65F3D] bg-[#EFE7D9] px-4 py-1.5 rounded-full inline-block mb-3">
            {whyVisitT.kicker || 'The Mewar Legacy'}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#25231F]">
            {whyVisitT.heading || 'Why Visit Chittorgarh?'}
          </h2>
          <p className="text-xs sm:text-sm text-[#25231F]/70 mt-3 leading-relaxed">
            {whyVisitT.desc ||
              'Chittorgarh is not merely a destination on a map — it is the soul of Rajput pride, an expansive 700-acre open-air museum where history was written in sacrifice and valor.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {(whyVisitT.cards || []).map((card, idx) => {
            const Icon = whyVisitIcons[idx] || Landmark;
            return (
              <div
                key={idx}
                className="bg-white p-7 rounded-3xl border border-[#EFE7D9] shadow-heritage hover:border-[#C49A32] transition-all group"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#C49A32]/10 border border-[#C49A32]/25 flex items-center justify-center mb-5 text-[#C49A32] group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-serif font-bold text-[#25231F] mb-2">
                  {card.title}
                </h3>
                <p className="text-xs text-[#25231F]/70 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: Popular Attractions */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#EFE7D9]/50 border-y border-[#EFE7D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C49A32] bg-white/70 px-3.5 py-1 rounded-full border border-[#EFE7D9]">
              {attractionsT.kicker || 'Citadel Monuments & Sacred Sites'}
            </span>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#25231F] mt-2.5">
              {attractionsT.heading || 'Popular Attractions'}
            </h2>
            <NavLink
              to={getHref('/attractions')}
              className="mt-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A65F3D] hover:text-[#25231F] transition-colors"
            >
              {attractionsT.exploreAll || 'Explore All 15+ Monuments'}{' '}
              <ArrowRight className="w-4 h-4" />
            </NavLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {topAttractions.map((att) => (
              <div
                key={att.id}
                className="bg-white rounded-2xl sm:rounded-3xl border border-[#EFE7D9] overflow-hidden shadow-heritage hover:border-[#C49A32] hover:-translate-y-1 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="h-48 sm:h-56 relative overflow-hidden bg-[#EFE7D9]">
                    <img
                      src={att.image}
                      alt={att.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute top-3 left-3 bg-[#25231F]/80 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                      {att.badge}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-serif font-bold text-[#25231F] group-hover:text-[#A65F3D] transition-colors mb-2">
                      {att.name}
                    </h3>
                    <p className="text-xs text-[#25231F]/70 leading-relaxed mb-4">
                      {att.desc}
                    </p>
                    <div className="flex items-center gap-1.5 text-[11px] text-[#A65F3D] font-medium">
                      <Clock className="w-3.5 h-3.5" />
                      <span>
                        {attractionsT.bestTimeLabel || 'Best Time: '}
                        {att.bestTime}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 pt-0 border-t border-[#EFE7D9]/60 flex items-center justify-between text-xs mt-4">
                  <NavLink
                    to={getHref('/attractions')}
                    className="font-bold text-[#C49A32] hover:text-[#A65F3D] transition-colors flex items-center gap-1"
                  >
                    {attractionsT.viewDetails || 'View Details'}{' '}
                    <ChevronRight className="w-4 h-4" />
                  </NavLink>
                  <button
                    onClick={triggerPlanTrip}
                    className="text-[11px] font-bold text-[#25231F] bg-[#F8F5EF] hover:bg-[#EFE7D9] px-3 py-1.5 rounded-lg border border-[#EFE7D9] transition-colors"
                  >
                    {attractionsT.inquireGuide || 'Inquire Guide'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Private Tour Guide Services */}
      <section className="py-12 sm:py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-white via-[#F8F5EF] to-white rounded-2xl sm:rounded-3xl border border-[#EFE7D9] p-6 sm:p-12 shadow-heritage max-w-3xl mx-auto text-center flex flex-col items-center">
          <div className="space-y-4 sm:space-y-6 w-full flex flex-col items-center">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C49A32] bg-[#EFE7D9] px-4 py-1.5 rounded-full inline-block">
                {guideT.kicker || 'Authorized Mewari Historians'}
              </span>
              <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />{' '}
                {guideT.badge || 'Rajasthan Government Approved Guide'}
              </span>
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#25231F] leading-tight">
              {guideT.heading || 'Private Tour Guide in Chittorgarh'}
            </h2>
            <p className="text-xs sm:text-sm text-[#25231F]/75 leading-relaxed max-w-2xl mx-auto">
              {guideT.desc ||
                "Don't just look at stones — experience the living saga of Rajasthan. Our certified local guides are passionate historians who bring the architecture, legends of Padmini, and heroism of Maharana Kumbha to life at your own pace."}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-2 text-left w-full max-w-2xl">
              {(guideT.features || []).map((feat, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 text-xs text-[#25231F]/85 bg-white/70 p-2.5 rounded-xl border border-[#EFE7D9]/60"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row justify-center gap-3 w-full sm:w-auto">
              <NavLink
                to={getHref('/service/guide')}
                className="px-7 py-3.5 bg-[#25231F] hover:bg-[#A65F3D] text-white text-xs font-bold uppercase tracking-wider rounded-2xl shadow-md transition-all text-center min-h-[46px] flex items-center justify-center"
              >
                {guideT.learnDetails || 'Learn Guide Details'}
              </NavLink>
              <button
                onClick={() =>
                  triggerPlanTrip({
                    itemName: 'Private Licensed Tour Guide',
                    category: 'Guide',
                  })
                }
                className="px-7 py-3.5 bg-[#C49A32] hover:bg-[#b08728] text-white text-xs font-bold uppercase tracking-wider rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 min-h-[46px]"
              >
                <Compass className="w-4 h-4" />
                {guideT.bookGuide || 'Book Private Guide'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: Guest Testimonials */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#EFE7D9]/50 border-y border-[#EFE7D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C49A32]">
              {testimonialsT.kicker || 'Verified Traveler Experiences'}
            </span>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl font-serif font-black text-[#25231F] mt-2">
              {testimonialsT.heading || 'What Our Guests Say'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {(testimonialsT.items || []).map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-[#EFE7D9] shadow-heritage flex flex-col justify-between"
              >
                <div>
                  <div className="flex text-[#C49A32] text-sm mb-3 sm:mb-4">
                    {'★'.repeat(5)}
                  </div>
                  <p className="text-xs sm:text-sm text-[#25231F]/80 italic leading-relaxed mb-4 sm:mb-6 font-serif">
                    "{item.text}"
                  </p>
                </div>
                <div className="pt-4 border-t border-[#EFE7D9] flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-[#25231F]">
                      {item.name}
                    </h4>
                    <span className="text-[11px] text-[#25231F]/60">
                      {item.origin}
                    </span>
                  </div>
                  <span className="text-[10px] font-semibold text-[#A65F3D] bg-[#F8F5EF] px-2.5 py-1 rounded-md border border-[#EFE7D9]">
                    {item.service}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: Essential Foreign & Domestic Traveler FAQs */}
      <section className="py-12 sm:py-16 lg:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C49A32] bg-[#EFE7D9] px-4 py-1.5 rounded-full inline-block mb-3">
            Foreign &amp; Domestic Traveler Assistance
          </span>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl font-serif font-black text-[#25231F]">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-[#25231F]/70 mt-2">
            Essential facts on international credit card ticketing, luggage storage, safety standards &amp; day trips.
          </p>
        </div>

        <div className="space-y-3.5">
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#EFE7D9] overflow-hidden shadow-sm transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 hover:bg-[#F8F5EF]/60 transition-colors"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#A65F3D] bg-[#F8F5EF] px-2.5 py-1 rounded-md border border-[#EFE7D9] shrink-0">
                      {faq.tag}
                    </span>
                    <h3 className="text-sm sm:text-base font-serif font-bold text-[#25231F]">
                      {faq.q}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#C49A32] shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''
                      }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 border-t border-[#EFE7D9]/60 mt-1">
                    <p className="text-xs sm:text-sm text-[#25231F]/80 leading-relaxed pt-3">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 p-5 rounded-2xl bg-gradient-to-r from-[#25231F] to-[#3B3731] text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-heritage">
          <div>
            <h4 className="text-sm font-bold font-serif text-[#DFBA5A]">
              Have a Specific Travel Query or Custom Requirement?
            </h4>
            <p className="text-xs text-white/70 mt-0.5">
              Chat directly with our Mewar Travel Desk on WhatsApp for fast answers within 5 minutes.
            </p>
          </div>
          <a
            href={VERIFIED_WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('home_faq_banner')}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider shrink-0 transition-all shadow-sm flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            Chat On WhatsApp
          </a>
        </div>
      </section>

      {/* SECTION 9: Explore Rajasthan & Pan-India Expansion */}
      <section className="pb-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-white rounded-3xl border border-[#EFE7D9] shadow-sm p-6 sm:p-10 text-center space-y-5">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#EFE7D9] text-[#A65F3D] text-[11px] font-black uppercase tracking-[0.2em]">
            Discover Heritage • Experience Rajasthan • Explore India
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#25231F]">
            Explore Rajasthan &amp; Pan-India Tour Packages
          </h2>
          <p className="text-xs sm:text-sm text-[#25231F]/75 max-w-2xl mx-auto">
            Starting from our primary hub in Chittorgarh, explore 16 Rajasthan destinations and customized domestic holidays across Kashmir, Manali, Ladakh, Kerala, Goa, Sikkim &amp; Ujjain.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <NavLink
              to={getLocalizedPath('/rajasthan-tour-packages', lang)}
              className="px-5 py-3 bg-[#25231F] hover:bg-[#3B3731] text-white rounded-xl text-xs font-black uppercase tracking-wider inline-flex items-center gap-2"
            >
              Explore Rajasthan Tours <ArrowRight className="w-4 h-4 text-[#DFBA5A]" />
            </NavLink>
            <NavLink
              to={getLocalizedPath('/india-tour-packages', lang)}
              className="px-5 py-3 bg-[#FFF8E7] hover:bg-[#EFE7D9] text-[#25231F] border border-[#C49A32] rounded-xl text-xs font-black uppercase tracking-wider inline-flex items-center gap-2"
            >
              Explore India Packages <ArrowRight className="w-4 h-4 text-[#A65F3D]" />
            </NavLink>
            <NavLink
              to={getLocalizedPath('/pilgrimage-tours', lang)}
              className="px-4 py-3 bg-[#F8F5EF] hover:bg-[#EFE7D9] text-[#25231F] border border-[#EFE7D9] rounded-xl text-xs font-bold"
            >
              Pilgrimage Tours
            </NavLink>
            <NavLink
              to={getLocalizedPath('/family-honeymoon-tours', lang)}
              className="px-4 py-3 bg-[#F8F5EF] hover:bg-[#EFE7D9] text-[#25231F] border border-[#EFE7D9] rounded-xl text-xs font-bold"
            >
              Family &amp; Honeymoon
            </NavLink>
          </div>
        </div>

        <QuickCallbackForm sourcePage="/" />
      </section>

      {/* SECTION 10: B2B Travel Partner, Schools & Group Tours Banner */}
      <section className="pb-14 sm:pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-[#EFE7D9] shadow-heritage p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#A65F3D] bg-[#EFE7D9] px-3.5 py-1.5 rounded-full mb-3">
              <HeartHandshake className="w-3.5 h-3.5" /> B2B Ground Handling &amp; Group Tours
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#25231F]">
              Travel Agencies, Schools, Colleges &amp; Large Groups?
            </h2>
            <p className="text-xs sm:text-sm text-[#25231F]/75 mt-2 leading-relaxed">
              Partner with Visit Chittorgarh for complete local ground handling — tourist buses, Tempo Travellers, District Tourism Approved / Local Guides, group hotel coordination, and customized B2B quotations (10 to 100+ persons, subject to advance booking).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <NavLink
              to={getLocalizedPath('/travel-partner', lang)}
              className="px-6 py-3.5 bg-[#25231F] hover:bg-[#3B3731] text-[#F8F5EF] rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors shadow-sm"
            >
              Travel Partner &amp; Group Quotes
              <ArrowRight className="w-4 h-4 text-[#DFBA5A]" />
            </NavLink>
            <a
              href="/visit-chittorgarh-company-profile.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 bg-[#F8F5EF] hover:bg-[#EFE7D9] text-[#25231F] border border-[#EFE7D9] rounded-xl text-xs sm:text-sm font-bold transition-colors"
            >
              Company Profile PDF
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
