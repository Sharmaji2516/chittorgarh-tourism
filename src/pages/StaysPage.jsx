import React, { useState, useMemo } from 'react';
import TouristSafetyBadge from '../components/TouristSafetyBadge';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import {
  Hotel,
  Building2,
  Coffee,
  Home,
  Utensils,
  Sparkles,
  ShieldCheck,
  MessageCircle,
  Phone,
  CheckCircle2,
  Users,
  Calendar,
  HeartHandshake,
  Compass,
  Award,
  Send,
  X,
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import WhatsAppConfirmation from '../components/WhatsAppConfirmation';
import { trackWhatsAppClick, trackPhoneCallClick } from '../utils/analytics';
import { useLanguage } from '../context/LanguageContext';
import { getLocalizedPath } from '../config/languages';
import { STAYS_TRANSLATIONS } from '../data/staysTranslations';

const WHATSAPP_NUMBER = '917597451057';

const STAYS_SCHEMA = [
  {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Stay in Chittorgarh – Heritage Properties, Hotels, B&B & Private Villas',
    description:
      'Discover handpicked accommodation options in Chittorgarh, from heritage properties and boutique stays to Bed & Breakfast accommodations and private villas.',
    url: 'https://www.visitchittorgarh.in/stays',
  },
];

const CATEGORY_META = {
  heritage: { headerTheme: 'dark', icon: Award },
  hotels: { headerTheme: 'terracotta', icon: Building2 },
  bnb: { headerTheme: 'terracotta', icon: Coffee },
  villas: { headerTheme: 'dark', icon: Home },
};

const WHY_ICONS = [
  HeartHandshake,
  Award,
  Users,
  Utensils,
  Home,
  Compass,
  MessageCircle,
  Sparkles,
];

const PILLAR_ICONS = [Award, Home, Utensils, ShieldCheck];

const COUNTRY_CODES = [
  { code: '+91', label: '🇮🇳 +91 (IN)' },
  { code: '+972', label: '🇮🇱 +972 (IL)' },
  { code: '+1', label: '🇺🇸 +1 (US/CA)' },
  { code: '+44', label: '🇬🇧 +44 (UK)' },
  { code: '+33', label: '🇫🇷 +33 (FR)' },
  { code: '+49', label: '🇩🇪 +49 (DE)' },
  { code: '+39', label: '🇮🇹 +39 (IT)' },
  { code: '+81', label: '🇯🇵 +81 (JP)' },
  { code: '+34', label: '🇪🇸 +34 (ES)' },
  { code: '+971', label: '🇦🇪 +971 (AE)' },
  { code: '+61', label: '🇦🇺 +61 (AU)' },
  { code: '+65', label: '🇸🇬 +65 (SG)' },
  { code: '+41', label: '🇨🇭 +41 (CH)' },
  { code: '+31', label: '🇳🇱 +31 (NL)' },
  { code: 'OTHER', label: '🌐 Other (+Code)' },
];

const StaysPage = () => {
  const { lang } = useLanguage();
  const location = useLocation();

  const activeLang = useMemo(() => {
    const seg = location.pathname.split('/').filter(Boolean)[0];
    if (seg && STAYS_TRANSLATIONS[seg]) return seg;
    return STAYS_TRANSLATIONS[lang] ? lang : 'en';
  }, [location.pathname, lang]);

  const isRTL = useMemo(() => ['he', 'ar'].includes(activeLang), [activeLang]);
  const ui = useMemo(() => STAYS_TRANSLATIONS[activeLang] || STAYS_TRANSLATIONS.en, [activeLang]);

  const [isStayModalOpen, setIsStayModalOpen] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const [submittedWaUrl, setSubmittedWaUrl] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState(null);

  const [formState, setFormState] = useState({
    fullName: '',
    countryCode: '+91',
    customCountryCode: '+',
    whatsapp: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    adults: '2',
    children: '0',
    preference: 'Heritage Property',
    specialRequirements: '',
  });

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    if (name === 'whatsapp' && phoneError) {
      setPhoneError('');
    }
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const openStayModal = (pref) => {
    if (pref) {
      setFormState((prev) => ({ ...prev, preference: pref }));
    }
    setSubmittedWaUrl('');
    setSubmittedSummary(null);
    setIsStayModalOpen(true);
  };

  const handleDirectWhatsApp = (categoryObj) => {
    let msg = '';
    if (categoryObj && typeof categoryObj === 'object') {
      msg =
        `🏨 *New Stay Enquiry — ${categoryObj.title}*\n` +
        `• *Category:* ${categoryObj.badge} (${categoryObj.tag})\n` +
        `• *Highlights:*\n${(categoryObj.points || []).map((p) => `  - ${p}`).join('\n')}\n` +
        `• *Page:* ${location.pathname}\n\n` +
        `Hello Visit Chittorgarh! I need stays in Chittorgarh under *${categoryObj.title}*. Please share suitable property details, availability, and custom packages on WhatsApp.`;
    } else if (typeof categoryObj === 'string' && categoryObj) {
      msg =
        `🏨 *New Stay & Hospitality Enquiry*\n` +
        `• *Section:* ${categoryObj}\n` +
        `• *Page:* ${location.pathname}\n\n` +
        `Hello Visit Chittorgarh! I need stays / dining assistance in Chittorgarh for *${categoryObj}*. Please share available options on WhatsApp.`;
    } else {
      msg =
        `🏨 *New Stay Enquiry — Visit Chittorgarh*\n` +
        `• *Page:* ${location.pathname}\n\n` +
        `Hello Visit Chittorgarh! I need stays in Chittorgarh. Please share available Heritage Properties, Hotels, B&B, or Private Villa options on WhatsApp.`;
    }
    const label = typeof categoryObj === 'object' ? categoryObj?.title : categoryObj || 'general';
    trackWhatsAppClick('stays_direct_wa', label);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  const handleEnquirySubmit = (e) => {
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
    const msg =
      `🏰 *Plan Your Stay in Chittorgarh — Enquiry*\n\n` +
      `👤 *Full Name:* ${formState.fullName.trim()}\n` +
      `📞 *WhatsApp Number:* ${fullPhone}\n` +
      `📅 *Check-in Date:* ${formState.checkIn}\n` +
      `📅 *Check-out Date:* ${formState.checkOut}\n` +
      `👥 *Number of Guests:* ${formState.guests}\n` +
      `🧑 *Adults:* ${formState.adults} | 🧒 *Children:* ${formState.children}\n` +
      `🏨 *Accommodation Preference:* ${formState.preference}\n` +
      (formState.specialRequirements
        ? `📝 *Special Requirements:* ${formState.specialRequirements}\n`
        : '') +
      `\nHello! I need stays in Chittorgarh. Please share suitable property details, availability, and customized options on WhatsApp. Thank you!`;

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    trackWhatsAppClick('stays_enquiry_form', formState.preference);
    setSubmittedWaUrl(waUrl);
    setSubmittedSummary({
      name: formState.fullName.trim(),
      phone: fullPhone,
      preference: formState.preference,
      dates: `${formState.checkIn} → ${formState.checkOut}`,
    });
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const adjustCount = (field, delta, min = 0) => {
    setFormState((prev) => {
      const nextVal = Math.max(min, Number(prev[field] || 0) + delta);
      const updated = { ...prev, [field]: String(nextVal) };
      if (field === 'adults' || field === 'children') {
        updated.guests = String(Number(updated.adults) + Number(updated.children));
      }
      return updated;
    });
  };

  const toggleRequirementChip = (chip) => {
    setFormState((prev) => {
      const current = prev.specialRequirements.trim();
      if (current.includes(chip)) {
        const cleaned = current
          .split(',')
          .map((s) => s.trim())
          .filter((s) => s && s !== chip)
          .join(', ');
        return { ...prev, specialRequirements: cleaned };
      }
      return {
        ...prev,
        specialRequirements: current ? `${current}, ${chip}` : chip,
      };
    });
  };

  const renderFormFields = () => {
    if (submittedWaUrl && submittedSummary) {
      return (
        <WhatsAppConfirmation
          name={submittedSummary.name}
          waUrl={submittedWaUrl}
          summary={[
            { label: 'WhatsApp', value: submittedSummary.phone },
            { label: 'Stay Preference', value: submittedSummary.preference },
            { label: 'Dates', value: submittedSummary.dates },
          ]}
          onReset={() => {
            setSubmittedWaUrl('');
            setSubmittedSummary(null);
          }}
        />
      );
    }

    return (
      <form onSubmit={handleEnquirySubmit} className="space-y-5 text-xs">
        <div className="bg-[#FCFAF6] rounded-2xl p-4 sm:p-5 border border-[#EFE7D9] space-y-3.5">
          <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#A65F3D] flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#C49A32]" /> {ui.sec1}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block font-bold text-[#25231F] mb-1.5">{ui.lblName}</label>
              <input
                type="text"
                name="fullName"
                required
                placeholder={ui.phName}
                value={formState.fullName}
                onChange={handleFormChange}
                className="w-full px-4 py-3 rounded-xl border border-[#E6DEC8] bg-white text-[#25231F] font-medium shadow-sm focus:outline-none focus:border-[#C49A32] focus:ring-2 focus:ring-[#C49A32]/20 transition-all"
              />
            </div>
            <div>
              <label className="block font-bold text-[#25231F] mb-1.5">{ui.lblWa}</label>
              <div className="flex gap-2">
                <select
                  name="countryCode"
                  aria-label="Country Code"
                  value={formState.countryCode}
                  onChange={handleFormChange}
                  className="px-2.5 py-3 rounded-xl border border-[#E6DEC8] bg-white text-[#25231F] font-bold text-[11px] shadow-sm focus:outline-none focus:border-[#C49A32] focus:ring-2 focus:ring-[#C49A32]/20 shrink-0"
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
                    aria-label="Custom Country Code"
                    required
                    placeholder="+66"
                    maxLength={5}
                    value={formState.customCountryCode}
                    onChange={handleFormChange}
                    className="w-16 px-2.5 py-3 rounded-xl border border-[#E6DEC8] bg-white text-[#25231F] font-bold text-center shadow-sm focus:outline-none focus:border-[#C49A32] focus:ring-2 focus:ring-[#C49A32]/20 shrink-0"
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
                  className={`w-full px-3.5 py-3 rounded-xl border bg-white text-[#25231F] font-medium shadow-sm focus:outline-none focus:ring-2 transition-all ${phoneError
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                      : 'border-[#E6DEC8] focus:border-[#C49A32] focus:ring-[#C49A32]/20'
                    }`}
                />
              </div>
              {phoneError && (
                <p className="text-[11px] font-semibold text-red-600 mt-1">{phoneError}</p>
              )}
            </div>
          </div>
        </div>

        <div className="bg-[#FCFAF6] rounded-2xl p-4 sm:p-5 border border-[#EFE7D9] space-y-4">
          <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#A65F3D] flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#C49A32]" /> {ui.sec2}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block font-bold text-[#25231F] mb-1.5">{ui.lblCheckIn}</label>
              <input
                type="date"
                name="checkIn"
                required
                value={formState.checkIn}
                onChange={handleFormChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DEC8] bg-white text-[#25231F] font-medium shadow-sm focus:outline-none focus:border-[#C49A32] focus:ring-2 focus:ring-[#C49A32]/20 transition-all"
              />
            </div>
            <div>
              <label className="block font-bold text-[#25231F] mb-1.5">{ui.lblCheckOut}</label>
              <input
                type="date"
                name="checkOut"
                required
                value={formState.checkOut}
                onChange={handleFormChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DEC8] bg-white text-[#25231F] font-medium shadow-sm focus:outline-none focus:border-[#C49A32] focus:ring-2 focus:ring-[#C49A32]/20 transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {[
              { key: 'guests', label: ui.lblGuests, min: 1 },
              { key: 'adults', label: ui.lblAdults, min: 1 },
              { key: 'children', label: ui.lblChildren, min: 0 },
            ].map((counter) => (
              <div
                key={counter.key}
                className="bg-white rounded-xl border border-[#E6DEC8] p-2.5 text-center shadow-sm"
              >
                <span className="text-[10px] font-bold text-[#25231F]/65 block mb-1.5">
                  {counter.label}
                </span>
                <div className="flex items-center justify-between gap-1">
                  <button
                    type="button"
                    onClick={() => adjustCount(counter.key, -1, counter.min)}
                    className="w-7 h-7 rounded-lg bg-[#F8F5EF] hover:bg-[#EFE7D9] text-[#25231F] font-black text-sm flex items-center justify-center transition-colors"
                  >
                    −
                  </button>
                  <span className="font-serif font-black text-sm text-[#25231F]">
                    {formState[counter.key]}
                  </span>
                  <button
                    type="button"
                    onClick={() => adjustCount(counter.key, 1, counter.min)}
                    className="w-7 h-7 rounded-lg bg-[#F8F5EF] hover:bg-[#C49A32] hover:text-[#1C1A17] text-[#25231F] font-black text-sm flex items-center justify-center transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#FCFAF6] rounded-2xl p-4 sm:p-5 border border-[#EFE7D9] space-y-3">
          <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#A65F3D] flex items-center gap-1.5">
            <Hotel className="w-3.5 h-3.5 text-[#C49A32]" /> {ui.sec3}
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {ui.categories.map((cat) => {
              const IconComp = CATEGORY_META[cat.id]?.icon || Hotel;
              const isSelected = formState.preference === cat.waLabel;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFormState((prev) => ({ ...prev, preference: cat.waLabel }))}
                  className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition-all ${isSelected
                      ? 'bg-[#25231F] text-white border-[#C49A32] shadow-md'
                      : 'bg-white text-[#25231F] border-[#E6DEC8] hover:border-[#C49A32]/60'
                    }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isSelected ? 'bg-[#C49A32] text-[#1C1A17]' : 'bg-[#F8F5EF] text-[#A65F3D]'
                      }`}
                  >
                    <IconComp className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-bold leading-tight">{cat.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-[#FCFAF6] rounded-2xl p-4 sm:p-5 border border-[#EFE7D9] space-y-3">
          <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#A65F3D] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#C49A32]" /> {ui.sec4}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {ui.chips.map((chip) => {
              const active = formState.specialRequirements.includes(chip);
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => toggleRequirementChip(chip)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-colors ${active
                      ? 'bg-[#C49A32] text-[#1C1A17] border-[#C49A32]'
                      : 'bg-white text-[#25231F]/75 border-[#E6DEC8] hover:border-[#C49A32]'
                    }`}
                >
                  {active ? '✓ ' : '+ '}
                  {chip}
                </button>
              );
            })}
          </div>
          <textarea
            name="specialRequirements"
            rows={2}
            placeholder={ui.phReq}
            value={formState.specialRequirements}
            onChange={handleFormChange}
            className="w-full px-4 py-2.5 rounded-xl border border-[#E6DEC8] bg-white text-[#25231F] shadow-sm focus:outline-none focus:border-[#C49A32] focus:ring-2 focus:ring-[#C49A32]/20 transition-all"
          />
        </div>

        <div className="space-y-2.5 pt-1">
          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-[#128C7E] via-[#0F7A6D] to-[#075E54] hover:brightness-110 text-white font-black rounded-2xl text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-xl transition-all active:scale-95"
          >
            <Send className="w-4 h-4" /> {ui.btnSubmit}
          </button>
          <div className="text-center text-[11px] text-[#25231F]/60 font-medium flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>{ui.formNote}</span>
          </div>
        </div>
      </form>
    );
  };

  return (
    <div
      className={`min-h-screen bg-[#F8F5EF] text-[#25231F] pt-28 pb-24 ${isRTL ? 'text-right' : 'text-left'}`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <SEOHead
        title={`${ui.h1} | Visit Chittorgarh`}
        description={ui.subtitle}
        canonical={getLocalizedPath('/stays', activeLang)}
        keywords="stay in Chittorgarh, Chittorgarh heritage stays, Bed and Breakfast Chittorgarh, private villas Chittorgarh, hotels in Chittorgarh"
        schema={STAYS_SCHEMA}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* ─── 1. Hero Card ──────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-gradient-to-b from-white via-[#FCFAF6] to-[#F8F5EF] rounded-3xl p-8 sm:p-14 border border-[#C49A32]/35 shadow-xl text-center"
        >
          <div className="inline-flex items-center gap-2 bg-[#C49A32]/10 border border-[#C49A32]/30 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] text-[#C49A32] mb-4">
            <Hotel className="w-4 h-4 text-[#C49A32]" />
            <span>{ui.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-black text-[#25231F] leading-tight mb-4 max-w-3xl mx-auto">
            {ui.h1}
          </h1>

          <p className="text-sm sm:text-base text-[#25231F]/75 leading-relaxed max-w-2xl mx-auto mb-8 font-light">
            {ui.subtitle}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 max-w-4xl mx-auto mb-8 text-left">
            {ui.pillars.map((pillar, idx) => {
              const IconComp = PILLAR_ICONS[idx] || Award;
              return (
                <div key={idx} className="p-4 bg-white rounded-2xl border border-[#EFE7D9] shadow-sm flex items-start gap-3">
                  <IconComp className="w-4 h-4 text-[#C49A32] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-[#25231F]">{pillar.title}</div>
                    <div className="text-[11px] text-[#25231F]/60">{pillar.subtitle}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={() => openStayModal()}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#E5C378] via-[#C49A32] to-[#B8860B] hover:brightness-110 text-[#1C1A17] rounded-2xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95"
            >
              <Calendar className="w-4 h-4" /> {ui.btnPlan}
            </button>
            <button
              onClick={() => handleDirectWhatsApp()}
              className="w-full sm:w-auto px-8 py-4 bg-[#128C7E] hover:bg-[#075E54] text-white rounded-2xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#128C7E]" /> {ui.btnWa}
            </button>
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              onClick={() => trackPhoneCallClick('stays_hero_call')}
              className="w-full sm:w-auto px-7 py-4 bg-white hover:bg-[#F8F5EF] text-[#25231F] border border-[#EFE7D9] rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-colors"
            >
              <Phone className="w-4 h-4 text-[#C49A32]" /> {ui.btnCall}
            </a>
          </div>
        </motion.div>

        {/* ─── 2. Accommodation Categories ───────────────────────── */}
        <section>
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C49A32] bg-[#EFE7D9] px-4 py-1 rounded-full inline-block mb-2">
              {ui.catKicker}
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-black text-[#25231F]">
              {ui.catHeading}
            </h2>
            <p className="text-xs sm:text-sm text-[#25231F]/70 mt-1.5">
              {ui.catSub}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch">
            {ui.categories.map((cat) => {
              const meta = CATEGORY_META[cat.id] || { headerTheme: 'dark', icon: Hotel };
              const IconComp = meta.icon;
              const isDark = meta.headerTheme === 'dark';
              return (
                <div
                  key={cat.id}
                  className="bg-white rounded-3xl border-2 border-[#C49A32]/40 shadow-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
                >
                  <div>
                    <div
                      className={`p-6 sm:p-7 text-white text-center relative overflow-hidden ${isDark
                          ? 'bg-gradient-to-br from-[#1C1A17] via-[#2A251F] to-[#1C1A17]'
                          : 'bg-gradient-to-br from-[#7A4126] via-[#945132] to-[#6B371F]'
                        }`}
                    >
                      <div className="flex flex-wrap items-center justify-center gap-2 mb-3 relative z-10">
                        <span
                          className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full whitespace-nowrap ${isDark
                              ? 'text-[#E5C378] bg-[#C49A32]/20 border border-[#C49A32]/40'
                              : 'text-[#FDE6B6] bg-white/15 border border-white/25'
                            }`}
                        >
                          <IconComp className="w-3.5 h-3.5" /> {cat.badge}
                        </span>
                        <span
                          className={`text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-sm whitespace-nowrap ${isDark
                              ? 'text-[#1C1A17] bg-gradient-to-r from-[#E5C378] to-[#C49A32]'
                              : 'text-[#25231F] bg-[#FDE6B6]'
                            }`}
                        >
                          {cat.tag}
                        </span>
                      </div>
                      <h3 className="text-2xl font-serif font-black text-white tracking-tight relative z-10">
                        {cat.title}
                      </h3>
                    </div>

                    <div className="p-5 sm:p-7 space-y-4">
                      <div className="bg-[#F8F5EF] rounded-2xl p-4 sm:p-5 border border-[#EFE7D9] space-y-2.5">
                        {cat.points.map((pt, pi) => (
                          <div key={pi} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#25231F]/85">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </div>
                        ))}
                      </div>

                      <div className="text-center text-[11px] font-semibold text-[#A65F3D] bg-[#FCFAF6] border border-[#C49A32]/30 rounded-xl px-3.5 py-2.5">
                        {ui.privateNote}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 sm:px-7 pb-6 sm:pb-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      onClick={() => handleDirectWhatsApp(cat)}
                      className="w-full py-3.5 bg-[#128C7E] hover:bg-[#075E54] text-white font-black rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all active:scale-95"
                    >
                      <MessageCircle className="w-4 h-4 fill-white text-[#128C7E]" /> {ui.btnWa}
                    </button>
                    <button
                      onClick={() => openStayModal(cat.waLabel)}
                      className="w-full py-3.5 bg-[#25231F] hover:bg-[#3a362f] text-white font-bold rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all"
                    >
                      <Calendar className="w-4 h-4 text-[#C49A32]" /> {ui.btnPlanThis}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ─── 3. Authentic Food & Dining Experience ───────────────── */}
        <section className="bg-white rounded-3xl p-7 sm:p-10 lg:p-12 border-2 border-[#C49A32]/35 shadow-xl text-center">
          <div className="max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#A65F3D] bg-[#EFE7D9] px-4 py-1.5 rounded-full mb-3">
              <Utensils className="w-4 h-4 text-[#C49A32]" /> {ui.foodKicker}
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-black text-[#25231F] mb-4">
              {ui.foodHeading}
            </h2>
            <p className="text-xs sm:text-base text-[#25231F]/80 leading-relaxed mb-4">
              {ui.foodP1}
            </p>
            <div className="bg-[#FCFAF6] border border-[#EFE7D9] rounded-2xl p-4 sm:p-5 text-xs sm:text-sm font-semibold text-[#25231F] mb-7">
              {ui.foodP2}
            </div>
            <button
              onClick={() => handleDirectWhatsApp('Authentic Rajasthani Food & Dining')}
              className="px-7 py-3.5 bg-[#C49A32] hover:bg-[#b08728] text-[#1C1A17] font-black rounded-2xl text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-md transition-transform hover:scale-[1.02]"
            >
              <MessageCircle className="w-4 h-4" /> {ui.foodBtn}
            </button>
          </div>
        </section>

        {/* ─── 4. Exclusive Facilities & Personalized Stay Packages ───── */}
        <section className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-[#25231F] via-[#322C24] to-[#1C1A17] text-white border-2 border-[#C49A32] shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-[#C49A32]/20 text-[#E5C378] border border-[#C49A32]/40 mb-4">
              <Sparkles className="w-4 h-4" /> {ui.exclKicker}
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-black text-white mb-5">
              {ui.exclHeading}
            </h2>
            <div className="space-y-3.5 text-xs sm:text-base text-white/85 leading-relaxed mb-8">
              <p>{ui.exclP1}</p>
              <p>{ui.exclP2}</p>
              <p className="text-[#E5C378] font-semibold">{ui.exclP3}</p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                onClick={() => openStayModal()}
                className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-[#E5C378] via-[#C49A32] to-[#B8860B] text-[#1C1A17] rounded-2xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95"
              >
                <Calendar className="w-4 h-4" /> {ui.btnPlan}
              </button>
              <button
                onClick={() => handleDirectWhatsApp('Exclusive Stay Options')}
                className="w-full sm:w-auto px-8 py-3.5 bg-[#128C7E] hover:bg-[#075E54] text-white rounded-2xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95"
              >
                <MessageCircle className="w-4 h-4 fill-white text-[#128C7E]" /> {ui.btnWa}
              </button>
              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                onClick={() => trackPhoneCallClick('stays_exclusive_call')}
                className="w-full sm:w-auto px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/25 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#E5C378]" /> {ui.btnCallNow}
              </a>
            </div>
          </div>
        </section>

        {/* ─── 5. Why Choose Visit Chittorgarh? ─────────────────────── */}
        <section>
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C49A32] bg-[#EFE7D9] px-4 py-1 rounded-full inline-block mb-2">
              {ui.whyKicker}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#25231F]">
              {ui.whyHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ui.whyItems.map((item, idx) => {
              const IconComp = WHY_ICONS[idx] || Sparkles;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-5 border border-[#EFE7D9] shadow-heritage hover:border-[#C49A32] hover:-translate-y-0.5 transition-all duration-200 flex flex-col"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F8F5EF] border border-[#EFE7D9] flex items-center justify-center text-[#C49A32] mb-3.5">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-serif font-bold text-[#25231F] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#25231F]/75 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* ─── Plan Your Stay Modal Popup ──────────────────────────── */}
      <AnimatePresence>
        {isStayModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setIsStayModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl w-full max-w-2xl border-2 border-[#C49A32]/50 shadow-2xl overflow-hidden my-auto"
              dir={isRTL ? 'rtl' : 'ltr'}
            >
              <div className="bg-gradient-to-r from-[#1C1A17] via-[#2A251F] to-[#1C1A17] px-6 py-5 text-white flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#E5C378] block">
                    {ui.formKicker}
                  </span>
                  <h3 className="text-xl font-serif font-black text-white">
                    {ui.formHeading}
                  </h3>
                </div>
                <button
                  onClick={() => setIsStayModalOpen(false)}
                  aria-label="Close stay form"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">{renderFormFields()}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8">
        <TouristSafetyBadge />
      </div>
    </div>
  );
};

export default StaysPage;
