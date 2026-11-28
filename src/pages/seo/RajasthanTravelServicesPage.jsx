import React, { useState, useMemo } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Car,
  Compass,
  Hotel,
  MapPin,
  Plane,
  Users,
  Calendar,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  MessageCircle,
  Phone,
  ArrowRight,
  ChevronDown,
  Award,
  HeartHandshake,
  Send,
  X,
  BadgeInfo,
} from 'lucide-react';
import SEOHead from '../../components/SEOHead';
import WhatsAppConfirmation from '../../components/WhatsAppConfirmation';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedPath } from '../../config/languages';
import { trackWhatsAppClick, trackPhoneCallClick } from '../../utils/analytics';
import { RAJASTHAN_SERVICES_TRANSLATIONS } from '../../data/rajasthanServicesTranslations';

const WHATSAPP_NUMBER = '917597451057';

const SERVICE_ICONS = [
  Car,
  Award,
  Hotel,
  Sparkles,
  Compass,
  Plane,
  Users,
  Calendar,
  HeartHandshake,
];

const DEST_IMAGES = [
  { image: '/home-banner/fort-1.jpg', alt: 'Chittorgarh Fort UNESCO World Heritage Site — Chittorgarh Tourism Services' },
  { image: '/home-banner/udaipur-1.jpg', alt: 'Udaipur Lake Pichola and City Palace — Udaipur Taxi and Travel Services' },
  { image: '/assets/destinations/pushkar.jpg', alt: 'Pushkar Lake and Ghats in Rajasthan — Pushkar Travel Services' },
  { image: '/assets/destinations/ajmer.jpg', alt: 'Ajmer Sharif Dargah and Ana Sagar Lake — Ajmer Travel Services' },
  { image: '/assets/destinations/jaipur.jpg', alt: 'Jaipur Hawa Mahal and Amber Fort — Jaipur Tour and Taxi Services' },
  { image: '/assets/destinations/jodhpur.jpg', alt: 'Jodhpur Mehrangarh Fort above the Blue City — Jodhpur Travel Packages' },
  { image: '/assets/destinations/mount-abu.jpg', alt: 'Nakki Lake and Aravalli Hills in Mount Abu — Mount Abu Tour Services' },
  { image: '/assets/destinations/nathdwara.jpg', alt: 'Nathdwara heritage temple town — Nathdwara Sightseeing' },
  { image: '/assets/destinations/kumbhalgarh.jpg', alt: 'Kumbhalgarh Fort Great Wall in Aravalli hills — Rajasthan Sightseeing Packages' },
  { image: '/assets/destinations/ranakpur.jpg', alt: 'Ranakpur Jain Temple carved marble pillars in Rajasthan' },
  { image: '/assets/destinations/bhilwara.jpg', alt: 'Mandalgarh Fort in Bhilwara district, Rajasthan' },
  { image: '/assets/destinations/kota.jpg', alt: 'Kota Garh City Palace and Chambal Riverfront in Rajasthan' },
  { image: '/assets/destinations/jaisalmer.jpg', alt: 'Jaisalmer Golden Fort and Thar Desert sand dunes in Rajasthan' },
];

const COUNTRY_CODES = [
  { code: '+91', label: '🇮🇳 +91' },
  { code: '+972', label: '🇮🇱 +972' },
  { code: '+1', label: '🇺🇸 +1' },
  { code: '+44', label: '🇬🇧 +44' },
  { code: '+33', label: '🇫🇷 +33' },
  { code: '+49', label: '🇩🇪 +49' },
  { code: '+39', label: '🇮🇹 +39' },
  { code: '+81', label: '🇯🇵 +81' },
  { code: '+34', label: '🇪🇸 +34' },
  { code: '+971', label: '🇦🇪 +971' },
  { code: '+61', label: '🇦🇺 +61' },
  { code: '+65', label: '🇸🇬 +65' },
  { code: '+41', label: '🇨🇭 +41' },
  { code: '+31', label: '🇳🇱 +31' },
  { code: 'OTHER', label: '🌐 +...' },
];

const RajasthanTravelServicesPage = () => {
  const { lang } = useLanguage();
  const location = useLocation();

  const activeLang = useMemo(() => {
    const seg = location.pathname.split('/').filter(Boolean)[0];
    if (seg && RAJASTHAN_SERVICES_TRANSLATIONS[seg]) return seg;
    return RAJASTHAN_SERVICES_TRANSLATIONS[lang] ? lang : 'en';
  }, [location.pathname, lang]);

  const isRTL = useMemo(() => ['he', 'ar'].includes(activeLang), [activeLang]);
  const ui = useMemo(
    () => RAJASTHAN_SERVICES_TRANSLATIONS[activeLang] || RAJASTHAN_SERVICES_TRANSLATIONS.en,
    [activeLang]
  );

  const [openFaq, setOpenFaq] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const [submittedWaUrl, setSubmittedWaUrl] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState(null);

  const [formState, setFormState] = useState({
    fullName: '',
    countryCode: '+91',
    customCountryCode: '+',
    whatsapp: '',
    originCity: '',
    destinations: '',
    travelDate: '',
    days: '3',
    adults: '2',
    children: '0',
    selectedServices: ['Taxi & Car Rental'],
    notes: '',
  });

  const canonicalPath = getLocalizedPath('/rajasthan-travel-services', activeLang);

  const schemas = useMemo(() => {
    const siteUrl = 'https://www.visitchittorgarh.in';
    const pageUrl = `${siteUrl}${canonicalPath}`;
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'TravelAgency',
        name: 'Visit Chittorgarh — Rajasthan Travel & Concierge Services',
        description: ui.seoDescription,
        url: pageUrl,
        telephone: '+91-75974-51057',
        areaServed: { '@type': 'State', name: 'Rajasthan, India' },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Chittorgarh',
          addressRegion: 'Rajasthan',
          addressCountry: 'IN',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: ui.seoTitle, item: pageUrl },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: (ui.faqs || []).map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ];
  }, [canonicalPath, ui]);

  const handleWhatsApp = (topic = 'Rajasthan Travel & Concierge Services', details = '') => {
    const msg =
      `*Rajasthan Travel Enquiry — ${topic}*\n` +
      (details ? `*Details:* ${details}\n` : '') +
      `*Page:* ${location.pathname}\n\n` +
      `Hello Visit Chittorgarh! I would like to enquire about *${topic}* and get a custom quotation. Please share the details on WhatsApp.`;
    trackWhatsAppClick('rajasthan_services_wa', topic);
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const openTripModal = (prefDestination = '') => {
    if (prefDestination) {
      setFormState((prev) => ({ ...prev, destinations: prefDestination }));
    }
    setPhoneError('');
    setSubmittedWaUrl('');
    setSubmittedSummary(null);
    setIsModalOpen(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    if (name === 'whatsapp' && phoneError) setPhoneError('');
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const toggleService = (serviceLabel) => {
    setFormState((prev) => {
      const exists = prev.selectedServices.includes(serviceLabel);
      return {
        ...prev,
        selectedServices: exists
          ? prev.selectedServices.filter((s) => s !== serviceLabel)
          : [...prev.selectedServices, serviceLabel],
      };
    });
  };

  const adjustCount = (field, delta, min = 0) => {
    setFormState((prev) => ({
      ...prev,
      [field]: String(Math.max(min, Number(prev[field] || 0) + delta)),
    }));
  };

  const handleTripFormSubmit = (e) => {
    e.preventDefault();
    const cleanedDigits = formState.whatsapp.replace(/\D/g, '');
    if (!cleanedDigits || cleanedDigits.length < 7 || cleanedDigits.length > 15) {
      setPhoneError('Please enter a valid WhatsApp / phone number (7–15 digits).');
      return;
    }

    const activeCode =
      formState.countryCode === 'OTHER'
        ? formState.customCountryCode.trim() || '+'
        : formState.countryCode;

    if (formState.countryCode === 'OTHER' && !/^\+?\d{1,4}$/.test(activeCode)) {
      setPhoneError('Please enter a valid country code (e.g. +66).');
      return;
    }

    const formattedCode = activeCode.startsWith('+') ? activeCode : `+${activeCode}`;
    const fullPhone = `${formattedCode} ${formState.whatsapp.trim()}`;
    const servicesList =
      formState.selectedServices.length > 0
        ? formState.selectedServices.join(', ')
        : 'Complete Travel Assistance';

    const msg =
      `*Rajasthan Trip Enquiry — Custom Quotation*\n\n` +
      `*Full Name:* ${formState.fullName.trim()}\n` +
      `*WhatsApp:* ${fullPhone}\n` +
      `*Coming From:* ${formState.originCity.trim()}\n` +
      `*Destinations:* ${formState.destinations.trim()}\n` +
      `*Start Date:* ${formState.travelDate} (${formState.days} Days)\n` +
      `*Travelers:* ${formState.adults} Adults, ${formState.children} Children\n` +
      `*Services Needed:* ${servicesList}\n` +
      (formState.notes.trim() ? `*Notes:* ${formState.notes.trim()}\n` : '') +
      `*Page:* ${location.pathname}\n\n` +
      `Hello Visit Chittorgarh! Please share a custom quotation for my Rajasthan trip based on these details. Thank you!`;

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    trackWhatsAppClick('rajasthan_trip_form_submit', formState.destinations.trim());
    setSubmittedWaUrl(waUrl);
    setSubmittedSummary({
      name: formState.fullName.trim(),
      phone: fullPhone,
      route: `${formState.originCity.trim()} → ${formState.destinations.trim()}`,
      services: servicesList,
    });
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="min-h-screen bg-[#F8F5EF] text-[#25231F] pt-28 pb-24"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <SEOHead
        title={ui.seoTitle}
        description={ui.seoDescription}
        canonicalPath={canonicalPath}
        schemas={schemas}
      />

      {/* ─── 1. Premium Royal Hero ───────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#1C1A17] via-[#2B241D] to-[#171411] text-white p-7 sm:p-12 lg:p-16 border-2 border-[#C49A32]/70 shadow-2xl"
        >
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#C49A32]/15 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#A65F3D]/15 blur-3xl pointer-events-none" />

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-[0.2em] bg-[#C49A32]/20 text-[#E5C378] border border-[#C49A32]/40 mb-5">
              <Sparkles className="w-3.5 h-3.5" /> {ui.heroBadge}
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-serif font-black tracking-tight leading-[1.12] mb-5 text-white">
              {ui.heroTitle}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F3D792] via-[#C49A32] to-[#E5C378]">
                {ui.heroTitleHighlight}
              </span>
            </h1>

            <p className="text-sm sm:text-lg text-white/85 max-w-2xl mx-auto leading-relaxed mb-8">
              {ui.heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                onClick={() => openTripModal()}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#E5C378] via-[#C49A32] to-[#B8860B] hover:brightness-110 text-[#1C1A17] font-black rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl transition-transform active:scale-95"
              >
                <Calendar className="w-4 h-4" /> {ui.btnPlanTrip}
              </button>

              <button
                onClick={() => handleWhatsApp('Custom Rajasthan Quote')}
                className="w-full sm:w-auto px-8 py-4 bg-[#128C7E] hover:bg-[#075E54] text-white font-black rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl transition-transform active:scale-95"
              >
                <MessageCircle className="w-4 h-4 fill-white text-[#128C7E]" /> {ui.btnWaDirect}
              </button>

              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                onClick={() => trackPhoneCallClick('rajasthan_services_hero_call')}
                className="w-full sm:w-auto px-7 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#E5C378]" /> {ui.btnCallNow}
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ─── Pricing & Custom Quotation Notice Banner ────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        <div className="rounded-3xl bg-gradient-to-r from-[#FFF9EC] via-[#FDF4DF] to-[#FFF9EC] border-2 border-[#C49A32]/60 p-6 sm:p-8 shadow-lg flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#C49A32] text-[#1C1A17] flex items-center justify-center shrink-0 shadow-md">
              <BadgeInfo className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#A65F3D] block mb-1">
                {ui.pricingNoticeBadge}
              </span>
              <h2 className="text-lg sm:text-xl font-serif font-black text-[#25231F] mb-1.5">
                {ui.pricingNoticeTitle}
              </h2>
              <p className="text-xs sm:text-sm text-[#25231F]/80 leading-relaxed max-w-3xl">
                {ui.pricingNoticeDesc}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0 w-full lg:w-auto">
            <button
              onClick={() => openTripModal()}
              className="flex-1 lg:flex-initial px-6 py-3.5 bg-[#25231F] hover:bg-[#3A352E] text-white font-black rounded-xl text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <Calendar className="w-4 h-4 text-[#E5C378]" /> {ui.pricingNoticeBtn}
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* ─── 2. Introduction ───────────────────────────────────────── */}
        <section className="bg-white rounded-3xl p-7 sm:p-11 border border-[#EFE7D9] shadow-heritage">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#A65F3D] bg-[#EFE7D9] px-4 py-1.5 rounded-full inline-block mb-3">
              {ui.introBadge}
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-black text-[#25231F] mb-4">
              {ui.introTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#25231F]/80 leading-relaxed mb-3">
              {ui.introP1}
            </p>
            <p className="text-sm sm:text-base text-[#25231F]/80 leading-relaxed">
              {ui.introP2}
            </p>
          </div>
        </section>

        {/* ─── 3. Services Across Rajasthan ──────────────────────────── */}
        <section>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C49A32] bg-[#EFE7D9] px-4 py-1 rounded-full inline-block mb-2">
              {ui.servicesBadge}
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-black text-[#25231F] mb-2">
              {ui.servicesTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#25231F]/70">{ui.servicesSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ui.services.map((svc, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 border border-[#EFE7D9] shadow-heritage hover:border-[#C49A32] hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#F8F5EF] border border-[#EFE7D9] flex items-center justify-center text-[#C49A32] mb-4 group-hover:bg-[#C49A32] group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-serif font-bold text-[#25231F] mb-2">
                      {svc.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#25231F]/75 leading-relaxed mb-5">
                      {svc.desc}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-[#F4EFE6]">
                    <NavLink
                      to={getLocalizedPath(svc.link, activeLang)}
                      className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#A65F3D] hover:text-[#25231F] transition-colors"
                    >
                      {svc.linkLabel} <ArrowRight className="w-3.5 h-3.5" />
                    </NavLink>
                    <button
                      onClick={() => handleWhatsApp(svc.title, svc.desc)}
                      className="text-[11px] font-bold text-[#128C7E] hover:underline inline-flex items-center gap-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5" /> Quote
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ─── 4. Explore Popular Rajasthan Destinations ─────────────── */}
        <section>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C49A32] bg-[#EFE7D9] px-4 py-1 rounded-full inline-block mb-2">
              {ui.destinationsBadge}
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-black text-[#25231F] mb-2">
              {ui.destinationsTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#25231F]/70">{ui.destinationsSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ui.destinations.map((dest, idx) => {
              const imgObj = DEST_IMAGES[idx] || DEST_IMAGES[0];
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl overflow-hidden border border-[#EFE7D9] shadow-heritage hover:border-[#C49A32] hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  <div className="relative h-52 overflow-hidden bg-[#25231F]">
                    <img
                      src={imgObj.image}
                      alt={imgObj.alt}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <div className="absolute bottom-3.5 left-4 right-4 text-white">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#E5C378] block mb-0.5">
                        {dest.tag}
                      </span>
                      <h3 className="text-lg font-serif font-black leading-tight">{dest.name}</h3>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <p className="text-xs sm:text-sm text-[#25231F]/80 leading-relaxed mb-4">
                      {dest.desc}
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleWhatsApp(`${dest.name} Travel & Concierge`, `${dest.tag} — ${dest.desc}`)}
                        className="flex-1 py-2.5 px-3 bg-[#128C7E] hover:bg-[#075E54] text-white font-bold text-[11px] uppercase tracking-wider rounded-xl inline-flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" /> {ui.btnPlanDest} {dest.name}
                      </button>
                      <button
                        onClick={() => openTripModal(dest.name)}
                        title={ui.btnPlanTrip}
                        className="py-2.5 px-3 bg-[#F8F5EF] hover:bg-[#EFE7D9] text-[#25231F] border border-[#E6DEC8] font-bold text-[11px] rounded-xl inline-flex items-center justify-center transition-colors"
                      >
                        <Calendar className="w-3.5 h-3.5 text-[#C49A32]" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ─── 5. Specialized Overviews ──────────────────────────────── */}
        <section>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C49A32] bg-[#EFE7D9] px-4 py-1 rounded-full inline-block mb-2">
              {ui.overviewsBadge}
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-black text-[#25231F]">
              {ui.overviewsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ui.overviews.map((ov, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-7 border border-[#EFE7D9] shadow-heritage hover:border-[#C49A32]/70 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#A65F3D] bg-[#EFE7D9] px-3 py-1 rounded-full inline-block mb-3">
                    {ov.badge}
                  </span>
                  <h3 className="text-2xl font-serif font-black text-[#25231F] mb-2.5">
                    {ov.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#25231F]/80 leading-relaxed mb-5">
                    {ov.desc}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <NavLink
                    to={getLocalizedPath(ov.link, activeLang)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25231F] hover:bg-[#3A352E] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors"
                  >
                    {ov.linkLabel} <ArrowRight className="w-3.5 h-3.5" />
                  </NavLink>
                  <button
                    onClick={() => openTripModal()}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#F8F5EF] hover:bg-[#EFE7D9] text-[#25231F] border border-[#E6DEC8] font-bold text-xs rounded-xl transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#128C7E]" /> {ui.btnWaDirect}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── 6. Why Choose Chittorgarh Tourism? ───────────────────── */}
        <section>
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C49A32] bg-[#EFE7D9] px-4 py-1 rounded-full inline-block mb-2">
              {ui.whyBadge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#25231F]">
              {ui.whyTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ui.whyItems.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-[#EFE7D9] shadow-heritage flex flex-col"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F8F5EF] border border-[#EFE7D9] flex items-center justify-center text-[#C49A32] mb-3.5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-serif font-bold text-[#25231F] mb-1.5">{item.title}</h3>
                <p className="text-xs text-[#25231F]/75 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── 7. FAQs ──────────────────────────────────────────────── */}
        <section className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C49A32] bg-[#EFE7D9] px-4 py-1 rounded-full inline-block mb-2">
              {ui.faqBadge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#25231F]">
              {ui.faqTitle}
            </h2>
          </div>

          <div className="space-y-3">
            {ui.faqs.map((faq, idx) => {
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
                    <div className="px-6 pb-5 text-xs sm:text-sm text-[#25231F]/80 leading-relaxed border-t border-[#F4EFE6] pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ─── 8. Final WhatsApp & Trip Form CTA ────────────────────── */}
        <section className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-[#25231F] via-[#322C24] to-[#1C1A17] text-white border-2 border-[#C49A32] shadow-2xl text-center">
          <div className="max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-[#C49A32]/20 text-[#E5C378] border border-[#C49A32]/40 mb-4">
              <CheckCircle2 className="w-4 h-4" /> {ui.ctaBadge}
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-black text-white mb-4">
              {ui.ctaTitle}
            </h2>
            <p className="text-xs sm:text-base text-white/85 leading-relaxed mb-8">{ui.ctaDesc}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                onClick={() => openTripModal()}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#E5C378] via-[#C49A32] to-[#B8860B] text-[#1C1A17] rounded-2xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95"
              >
                <Calendar className="w-4 h-4" /> {ui.btnPlanTrip}
              </button>
              <button
                onClick={() => handleWhatsApp('Custom Rajasthan Quote')}
                className="w-full sm:w-auto px-8 py-4 bg-[#128C7E] hover:bg-[#075E54] text-white rounded-2xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95"
              >
                <MessageCircle className="w-4 h-4 fill-white text-[#128C7E]" /> {ui.ctaWaBtn}
              </button>
              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                onClick={() => trackPhoneCallClick('rajasthan_services_footer_call')}
                className="w-full sm:w-auto px-7 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/25 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#E5C378]" /> {ui.btnCallNow}
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* ─── Plan Your Rajasthan Trip Modal ──────────────────────────── */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl w-full max-w-3xl border-2 border-[#C49A32]/60 shadow-2xl overflow-hidden my-auto"
              dir={isRTL ? 'rtl' : 'ltr'}
            >
              <div className="bg-gradient-to-r from-[#1C1A17] via-[#2A251F] to-[#1C1A17] px-6 sm:px-8 py-5 text-white flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#E5C378] block mb-0.5">
                    {ui.formKicker}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif font-black text-white">{ui.formHeading}</h3>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close trip planner"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 sm:p-8 max-h-[84vh] overflow-y-auto">
                {submittedWaUrl && submittedSummary ? (
                  <WhatsAppConfirmation
                    name={submittedSummary.name}
                    waUrl={submittedWaUrl}
                    summary={[
                      { label: 'WhatsApp', value: submittedSummary.phone },
                      { label: 'Route', value: submittedSummary.route },
                      { label: 'Services', value: submittedSummary.services },
                    ]}
                    onReset={() => {
                      setSubmittedWaUrl('');
                      setSubmittedSummary(null);
                    }}
                  />
                ) : (
                  <form onSubmit={handleTripFormSubmit} className="space-y-6 text-xs">
                    {/* Section 1: Contact */}
                    <div className="bg-[#FCFAF6] rounded-2xl p-5 sm:p-6 border border-[#EFE7D9] space-y-4">
                      <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#A65F3D] flex items-center gap-2">
                        <Users className="w-4 h-4 text-[#C49A32]" /> {ui.sec1}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-[#25231F] mb-2">{ui.lblName}</label>
                          <input
                            type="text"
                            name="fullName"
                            required
                            placeholder={ui.phName}
                            value={formState.fullName}
                            onChange={handleFormChange}
                            className="w-full px-4 py-3.5 rounded-xl border border-[#E6DEC8] bg-white text-[#25231F] text-sm font-medium shadow-sm focus:outline-none focus:border-[#C49A32] focus:ring-2 focus:ring-[#C49A32]/20"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-[#25231F] mb-2">{ui.lblWa}</label>
                          <div className="flex gap-2">
                            <select
                              name="countryCode"
                              aria-label="Country Code"
                              value={formState.countryCode}
                              onChange={handleFormChange}
                              className="w-[88px] px-2 py-3.5 rounded-xl border border-[#E6DEC8] bg-white text-[#25231F] font-bold text-xs shadow-sm focus:outline-none focus:border-[#C49A32] shrink-0"
                            >
                              {COUNTRY_CODES.map((c) => (
                                <option key={c.code} value={c.code}>
                                  {c.label}
                                </option>
                              ))}
                            </select>
                            {formState.countryCode === 'OTHER' && (
                              <input
                                type="text"
                                name="customCountryCode"
                                required
                                placeholder="+66"
                                maxLength={5}
                                value={formState.customCountryCode}
                                onChange={handleFormChange}
                                className="w-14 px-2 py-3.5 rounded-xl border border-[#E6DEC8] bg-white text-[#25231F] font-bold text-center shadow-sm shrink-0"
                              />
                            )}
                            <input
                              type="tel"
                              name="whatsapp"
                              required
                              minLength={7}
                              pattern="[0-9\s\-]{7,15}"
                              placeholder="98765 43210"
                              value={formState.whatsapp}
                              onChange={handleFormChange}
                              className={`flex-1 min-w-0 px-3.5 py-3.5 rounded-xl border bg-white text-[#25231F] text-sm font-medium shadow-sm focus:outline-none focus:ring-2 ${
                                phoneError
                                  ? 'border-red-500 focus:ring-red-200'
                                  : 'border-[#E6DEC8] focus:border-[#C49A32] focus:ring-[#C49A32]/20'
                              }`}
                            />
                          </div>
                          {phoneError && (
                            <p className="text-[11px] font-semibold text-red-600 mt-1.5">{phoneError}</p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Section 2: Origin, Destinations, Dates & Travelers */}
                    <div className="bg-[#FCFAF6] rounded-2xl p-5 sm:p-6 border border-[#EFE7D9] space-y-4">
                      <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#A65F3D] flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#C49A32]" /> {ui.sec2}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-[#25231F] mb-2">{ui.lblOrigin}</label>
                          <input
                            type="text"
                            name="originCity"
                            required
                            placeholder={ui.phOrigin}
                            value={formState.originCity}
                            onChange={handleFormChange}
                            className="w-full px-4 py-3.5 rounded-xl border border-[#E6DEC8] bg-white text-[#25231F] text-sm font-medium shadow-sm focus:outline-none focus:border-[#C49A32] focus:ring-2 focus:ring-[#C49A32]/20"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-[#25231F] mb-2">{ui.lblDest}</label>
                          <input
                            type="text"
                            name="destinations"
                            required
                            placeholder={ui.phDest}
                            value={formState.destinations}
                            onChange={handleFormChange}
                            className="w-full px-4 py-3.5 rounded-xl border border-[#E6DEC8] bg-white text-[#25231F] text-sm font-medium shadow-sm focus:outline-none focus:border-[#C49A32] focus:ring-2 focus:ring-[#C49A32]/20"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-1">
                        <div className="sm:col-span-1">
                          <label className="block font-bold text-[#25231F] mb-2">{ui.lblDate}</label>
                          <input
                            type="date"
                            name="travelDate"
                            required
                            value={formState.travelDate}
                            onChange={handleFormChange}
                            className="w-full px-3.5 py-3 rounded-xl border border-[#E6DEC8] bg-white text-[#25231F] text-sm font-medium shadow-sm focus:outline-none focus:border-[#C49A32]"
                          />
                        </div>
                        <div className="sm:col-span-3 grid grid-cols-3 gap-3">
                          {[
                            { key: 'days', label: ui.lblDays, min: 1 },
                            { key: 'adults', label: ui.lblAdults, min: 1 },
                            { key: 'children', label: ui.lblChildren, min: 0 },
                          ].map((item) => (
                            <div key={item.key}>
                              <label className="block font-bold text-[#25231F] mb-2 text-center truncate">
                                {item.label}
                              </label>
                              <div className="flex items-center justify-between bg-white border border-[#E6DEC8] rounded-xl px-2.5 py-2.5 shadow-sm">
                                <button
                                  type="button"
                                  onClick={() => adjustCount(item.key, -1, item.min)}
                                  className="w-7 h-7 rounded-lg bg-[#F8F5EF] hover:bg-[#EFE7D9] font-black text-sm text-[#25231F] transition-colors"
                                >
                                  -
                                </button>
                                <span className="font-black text-sm">{formState[item.key]}</span>
                                <button
                                  type="button"
                                  onClick={() => adjustCount(item.key, 1, item.min)}
                                  className="w-7 h-7 rounded-lg bg-[#F8F5EF] hover:bg-[#EFE7D9] font-black text-sm text-[#25231F] transition-colors"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Section 3: Services Needed */}
                    <div className="bg-[#FCFAF6] rounded-2xl p-5 sm:p-6 border border-[#EFE7D9] space-y-4">
                      <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#A65F3D] flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#C49A32]" /> {ui.sec3}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {(ui.serviceOptions || []).map((opt) => {
                          const active = formState.selectedServices.includes(opt);
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => toggleService(opt)}
                              className={`px-4 py-3 rounded-xl font-bold text-xs border text-left flex items-center justify-between transition-all ${
                                active
                                  ? 'bg-[#25231F] text-[#E5C378] border-[#C49A32] shadow-md'
                                  : 'bg-white text-[#25231F]/85 border-[#E6DEC8] hover:border-[#C49A32]'
                              }`}
                            >
                              <span>{opt}</span>
                              <span
                                className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-black ${
                                  active ? 'bg-[#C49A32] text-[#1C1A17]' : 'bg-[#F8F5EF] text-[#25231F]/50'
                                }`}
                              >
                                {active ? '✓' : '+'}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      <div>
                        <label className="block font-bold text-[#25231F] mb-2">{ui.lblNotes}</label>
                        <textarea
                          name="notes"
                          rows={3}
                          placeholder={ui.phNotes}
                          value={formState.notes}
                          onChange={handleFormChange}
                          className="w-full px-4 py-3 rounded-xl border border-[#E6DEC8] bg-white text-[#25231F] text-sm font-medium shadow-sm focus:outline-none focus:border-[#C49A32] focus:ring-2 focus:ring-[#C49A32]/20"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-gradient-to-r from-[#128C7E] to-[#075E54] hover:brightness-110 text-white font-black rounded-2xl text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-xl transition-transform active:scale-[0.99]"
                    >
                      <Send className="w-4 h-4" /> {ui.btnSubmitForm}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RajasthanTravelServicesPage;
