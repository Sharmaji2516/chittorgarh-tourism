import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Compass,
  Car,
  Ticket,
  Sparkles,
  Users,
  Calendar,
  Clock,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  X,
  ChevronUp,
  ChevronDown,
  User,
  Phone,
  Mail,
  MapPin,
  Pencil,
} from 'lucide-react';
import {
  WINTER_SPECIAL_CONFIG,
  calculateWinterBooking,
  buildWinterBookingWhatsAppUrl,
} from '../data/winterSpecialConfig';
import { WINTER_COMBO_I18N } from '../data/winterSpecialTranslations';
import { ZERO_HEADACHE_I18N } from '../data/zeroHeadacheTranslations';
import { useLanguage } from '../context/LanguageContext';
import { saveBookingToFirebase } from '../lib/firebase';

const fmt = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;
const todayISO = () => new Date().toISOString().split('T')[0];

const STEPS = [
  { id: 1, label: 'Trip Details' },
  { id: 2, label: 'Services' },
  { id: 3, label: 'Extras' },
  { id: 4, label: 'Contact' },
  { id: 5, label: 'Review' },
];

const EXTRA_SERVICES = [
  'Breakfast',
  'Lunch',
  'Dinner',
  'Hotel / Stay',
  'Cab / Taxi Transfer',
];

const DRAFT_STORAGE_KEY = 'vc_rajasthani_combo_draft_v2';
const SUBMITTED_STORAGE_KEY = 'vc_rajasthani_combo_submitted_v2';

function readJson(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function readDraft() {
  return readJson(DRAFT_STORAGE_KEY);
}

function writeDraft(data) {
  try {
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore quota errors
  }
}

function readSubmitted() {
  return readJson(SUBMITTED_STORAGE_KEY);
}

function writeSubmitted(data) {
  try {
    localStorage.setItem(SUBMITTED_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore quota errors
  }
}

function clearBookingStorage() {
  try {
    localStorage.removeItem(DRAFT_STORAGE_KEY);
    localStorage.removeItem(SUBMITTED_STORAGE_KEY);
  } catch {
    // ignore
  }
}

const STEP_CTA_LABELS = {
  1: 'Continue to Services',
  2: 'Customize Experience',
  3: 'Continue to Contact Details',
  4: 'Review Booking',
  5: 'Submit Booking Request',
};

function CounterControl({ value, min, max, onChange, label }) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`Decrease ${label}`}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#4a1219]/25 bg-[#FBF7EF] text-lg font-bold text-[#4a1219] transition hover:bg-[#EFE7D9] disabled:opacity-35"
      >
        −
      </button>
      <span className="w-9 text-center text-base font-extrabold text-[#4a1219]">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`Increase ${label}`}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#4a1219]/25 bg-[#FBF7EF] text-lg font-bold text-[#4a1219] transition hover:bg-[#EFE7D9] disabled:opacity-35"
      >
        +
      </button>
    </div>
  );
}

function WinterBookingModal({ initialStep = 1, initialData, onClose }) {
  const { lang } = useLanguage();
  const c = WINTER_COMBO_I18N[lang] || WINTER_COMBO_I18N.en;
  const e = WINTER_COMBO_I18N.en;
  const isRtl = lang === 'ar' || lang === 'he';
  const scrollBodyRef = useRef(null);

  const [step, setStep] = useState(initialStep);
  const [tourDate, setTourDate] = useState(initialData.tourDate || '');
  const [tourTime, setTourTime] = useState(
    initialData.tourTime || WINTER_SPECIAL_CONFIG.timeSlots[0]
  );
  const [adults, setAdults] = useState(initialData.adults ?? 4);
  const [childrenBelow15, setChildrenBelow15] = useState(initialData.childrenBelow15 ?? 0);
  const [services, setServices] = useState(
    initialData.services || { guide: true, auto: true, tickets: true, lightAndSound: false }
  );
  const [extras, setExtras] = useState(initialData.extras || []);
  const [contact, setContact] = useState(
    initialData.contact || { name: '', phone: '', email: '', pickup: '', notes: '' }
  );
  const [acceptedPolicy, setAcceptedPolicy] = useState(false);
  const [policyOpen, setPolicyOpen] = useState(false);
  const [mobileBreakdownOpen, setMobileBreakdownOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedBooking, setSubmittedBooking] = useState(() => readSubmitted());

  const totalPersons = adults + childrenBelow15;
  const selectedCount = Object.values(services).filter(Boolean).length;

  // Lock background scroll & restore on close
  useEffect(() => {
    const scrollY = window.scrollY;
    const prevOverflow = document.body.style.overflow;
    const prevPosition = document.body.style.position;
    const prevTop = document.body.style.top;
    const prevWidth = document.body.style.width;

    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.position = prevPosition;
      document.body.style.top = prevTop;
      document.body.style.width = prevWidth;
      window.scrollTo(0, scrollY);
    };
  }, []);

  // Scroll to top of form when step changes
  useEffect(() => {
    if (scrollBodyRef.current) scrollBodyRef.current.scrollTop = 0;
  }, [step]);

  // Persist draft in localStorage
  useEffect(() => {
    writeDraft({ tourDate, tourTime, adults, childrenBelow15, services, extras, contact });
  }, [tourDate, tourTime, adults, childrenBelow15, services, extras, contact]);

  const calc = useMemo(
    () =>
      calculateWinterBooking({
        services,
        totalPersons,
        childrenBelow15,
      }),
    [services, totalPersons, childrenBelow15]
  );

  const waUrl = buildWinterBookingWhatsAppUrl(
    calc,
    tourDate,
    tourTime,
    extras,
    contact,
    submittedBooking?.refId || ''
  );

  const toggleService = (key) => {
    setServices((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleExtra = (label) => {
    setExtras((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const serviceCards = [
    {
      key: 'guide',
      title: c.s1Title || e.s1Title,
      desc: c.s1Desc || e.s1Desc,
      icon: Compass,
      price: fmt(calculateWinterBooking({ services: { guide: true, auto: false, tickets: false, lightAndSound: false }, totalPersons, childrenBelow15 }).guideCharge),
      meta: calc.slabLabel,
    },
    {
      key: 'auto',
      title: c.s2Title || e.s2Title,
      desc: c.s2Desc || e.s2Desc,
      icon: Car,
      price: fmt(calculateWinterBooking({ services: { guide: false, auto: true, tickets: false, lightAndSound: false }, totalPersons, childrenBelow15 }).autoCharge),
      meta: `${calc.autosRequired} Auto${calc.autosRequired > 1 ? 's' : ''} (max 6/auto)`,
    },
    {
      key: 'tickets',
      title: c.s3Title || e.s3Title,
      desc: c.s3Desc || e.s3Desc,
      icon: Ticket,
      price: fmt(adults * WINTER_SPECIAL_CONFIG.ticketRatePerAdult),
      meta: `${adults} × ₹40 • ${childrenBelow15} Free`,
    },
    {
      key: 'lightAndSound',
      title: c.s4Title || e.s4Title,
      desc: c.s4Desc || e.s4Desc,
      icon: Sparkles,
      price: fmt(totalPersons * WINTER_SPECIAL_CONFIG.lightAndSoundRatePerPerson),
      meta: `${totalPersons} × ₹185 (100% Adv.)`,
    },
  ];

  const handleConfirmWhatsApp = () => {
    if (isSubmitting || submittedBooking) return;
    setIsSubmitting(true);
    const refId = `VC-${Date.now().toString().slice(-6)}`;
    const record = {
      refId,
      name: contact.name || 'Guest',
      date: tourDate || 'To be confirmed',
      time: tourTime || 'To be confirmed',
      persons: calc.persons,
      adults: calc.adults15Plus,
      children: calc.children,
      combinationName: calc.combinationName,
      totalAmount: calc.totalAmount,
      advancePayable: calc.totalAdvancePayable,
      remainingBalance: calc.remainingBalance,
      hasExtendedAutoNotice: calc.hasExtendedAutoNotice,
      extras,
      submittedAt: new Date().toLocaleString('en-IN'),
    };

    const targetUrl = buildWinterBookingWhatsAppUrl(calc, tourDate, tourTime, extras, contact, refId);
    window.open(targetUrl, '_blank', 'noopener,noreferrer');

    saveBookingToFirebase({
      refId,
      source: 'Rajasthani Combo (Winter Special)',
      package: calc.combinationName,
      name: contact.name || 'Not provided',
      phone: contact.phone || 'Not provided',
      email: contact.email || 'Not provided',
      pickup: contact.pickup || 'Not provided',
      notes: contact.notes || 'None',
      persons: calc.persons,
      adults15Plus: calc.adults15Plus,
      childrenBelow15: calc.children,
      slab: calc.slabLabel,
      date: tourDate || 'Not selected',
      time: tourTime || 'Not selected',
      autosRequired: services.auto ? calc.autosRequired : 0,
      extras: extras.length > 0 ? extras.join(', ') : 'None',
      totalAmount: calc.totalAmount,
      advancePayable: calc.totalAdvancePayable,
      remainingBalance: calc.remainingBalance,
      extendedAutoNotice: calc.hasExtendedAutoNotice,
      language: lang,
    });

    writeSubmitted(record);
    setSubmittedBooking(record);
    setIsSubmitting(false);
  };

  const handleStartNewBooking = () => {
    clearBookingStorage();
    setSubmittedBooking(null);
    setAcceptedPolicy(false);
    setTourDate('');
    setTourTime(WINTER_SPECIAL_CONFIG.timeSlots[0]);
    setAdults(4);
    setChildrenBelow15(0);
    setServices({ guide: true, auto: true, tickets: true, lightAndSound: false });
    setExtras([]);
    setContact({ name: '', phone: '', email: '', pickup: '', notes: '' });
    setStep(1);
  };

  if (submittedBooking) {
    return (
      <div
        className="fixed inset-0 z-[120] flex flex-col bg-[#FBF7EF] text-[#221c16] sm:items-center sm:justify-center sm:bg-black/75 sm:p-4 sm:backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
      >
        <div className="relative flex h-[100dvh] w-full flex-col justify-between overflow-y-auto bg-[#FBF7EF] sm:h-auto sm:max-h-[92dvh] sm:max-w-lg sm:rounded-3xl sm:border-2 sm:border-[#C49A32]/50 sm:shadow-2xl">
          {/* Compact Royal Branded Confirmation Header */}
          <div className="flex flex-col items-center bg-gradient-to-br from-[#1d1410] via-[#4a1219] to-[#19130f] px-4 pb-3.5 pt-4 text-center text-white">
            <img
              src="/chittorgarh-tourism-logo.png"
              alt="Visit Chittorgarh"
              className="mb-2 h-11 w-11 rounded-xl border-2 border-amber-300/70 bg-white object-cover shadow-md"
            />
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-300/60 bg-emerald-500/20 text-emerald-300">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <span className="mt-2 inline-block rounded-full border border-amber-300/40 bg-amber-400/15 px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-amber-200">
              Request Received • Confirmation Pending
            </span>
            <h3 className="mt-1.5 font-serif text-base font-extrabold leading-snug text-white sm:text-lg">
              Thank You! Booking Request Submitted.
            </h3>
          </div>

          <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
            <div className="space-y-2.5">
              <p className="text-center text-[11px] leading-snug text-stone-600">
                Our Visit Chittorgarh customer care team will contact you shortly to confirm availability, final pricing, and payment details.
              </p>

          <div className="mt-5 space-y-2 rounded-2xl border border-[#E8DEC8] bg-white p-4 text-xs">
            <div className="flex justify-between">
              <span className="text-stone-500">Booking Reference</span>
              <strong className="text-[#4a1219]">{submittedBooking.refId}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Name</span>
              <strong>{submittedBooking.name}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Date &amp; Time</span>
              <strong>{submittedBooking.date} • {submittedBooking.time}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Travellers</span>
              <strong>{submittedBooking.persons} ({submittedBooking.adults} 15+, {submittedBooking.children} &lt;15)</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Selected Services</span>
              <strong className="text-right">{submittedBooking.combinationName}</strong>
            </div>
            <div className="flex justify-between border-t border-[#EFE7D9] pt-2 text-sm font-extrabold text-[#4a1219]">
              <span>{submittedBooking.hasExtendedAutoNotice ? 'Est. Min. Total' : 'Estimated Total'}</span>
              <span>{fmt(submittedBooking.totalAmount)}</span>
            </div>
          </div>

          {submittedBooking.hasExtendedAutoNotice && (
            <div className="mt-3 rounded-xl border border-amber-500/50 bg-amber-50 p-3 text-[11px] text-amber-950">
              <strong>Additional Transportation Charges Pending:</strong> Auto Rickshaw fare shown is the minimum charge. Final evening Light &amp; Sound waiting/return charge will be confirmed by customer care.
            </div>
          )}

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={handleStartNewBooking}
              className="flex-1 rounded-xl bg-[#4a1219] px-4 py-3 text-xs font-extrabold uppercase tracking-wide text-amber-200 hover:bg-[#320b10]"
            >
              Start New Booking
            </button>
            <a
              href="/"
              className="flex-1 rounded-xl border border-[#4a1219]/25 bg-white px-4 py-3 text-center text-xs font-bold uppercase tracking-wide text-[#4a1219] hover:bg-[#F4EBDA]"
            >
              Back to Home
            </a>
            <a
              href={`https://wa.me/${WINTER_SPECIAL_CONFIG.whatsappNumber}?text=${encodeURIComponent(`Namaste! Following up on Booking Reference ${submittedBooking.refId}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 rounded-xl bg-emerald-600 px-4 py-2.5 text-center text-[11px] font-extrabold uppercase tracking-wide text-white hover:bg-emerald-700"
            >
              Contact Care
            </a>
          </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[120] flex flex-col bg-[#FBF7EF] text-[#221c16] sm:items-center sm:justify-center sm:bg-black/75 sm:p-4 sm:backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-[#FBF7EF] sm:h-auto sm:max-h-[92dvh] sm:max-w-5xl sm:rounded-3xl sm:border-2 sm:border-[#C49A32]/50 sm:shadow-2xl"
      >
        {/* Fixed Header + Progress Timeline */}
        <header className="shrink-0 bg-gradient-to-r from-[#1d1410] via-[#4a1219] to-[#1d1410] px-4 pb-3 pt-3.5 text-white sm:px-7">
          <button
            type="button"
            onClick={handleStartNewBooking}
            title="Clear all entries"
            className="absolute left-3 top-3 z-20 rounded-full border border-white/25 bg-white/15 px-2.5 py-1 text-[10px] font-bold text-amber-100 hover:bg-white/25 sm:left-4 sm:top-4"
          >
            {c.clearBtn || 'Clear'}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking form"
            className="absolute right-3 top-3 z-20 rounded-full border border-white/25 bg-white/15 p-1.5 text-white hover:bg-white/25 sm:right-4 sm:top-4"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex flex-col items-center px-8 text-center">
            <img
              src="/chittorgarh-tourism-logo.png"
              alt="Visit Chittorgarh"
              className="mb-1.5 h-10 w-10 rounded-xl border border-amber-300/60 bg-white object-cover shadow-md"
            />
            <span className="inline-block rounded-full border border-amber-300/40 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-200">
              {c.modalBadge || e.modalBadge}
            </span>
            <h3 className="mt-1 font-serif text-lg font-extrabold leading-tight sm:text-2xl">
              {c.modalHeader || e.modalHeader}
            </h3>
          </div>

          <div className="relative mt-3.5 grid grid-cols-5 items-start gap-1">
            <div className="absolute left-[10%] right-[10%] top-3.5 h-0.5 bg-white/20" />
            {STEPS.map((s) => {
              const active = step === s.id;
              const done = step > s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    if (s.id <= 2 || selectedCount > 0) setStep(s.id);
                  }}
                  className="relative z-10 flex flex-col items-center gap-1 text-center"
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full border-2 text-[11px] font-extrabold transition ${
                      active
                        ? 'border-amber-300 bg-amber-400 text-[#2b0b10]'
                        : done
                        ? 'border-emerald-400 bg-emerald-500 text-white'
                        : 'border-white/30 bg-[#2e1014] text-amber-100/80'
                    }`}
                  >
                    {done ? '✓' : s.id}
                  </span>
                  <span
                    className={`text-[9.5px] font-bold leading-tight sm:text-[11px] ${
                      active ? 'text-amber-300' : done ? 'text-emerald-200' : 'text-amber-100/70'
                    }`}
                  >
                    {c[`step${s.id}`] || s.label}
                  </span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Single Smooth Scrollable Content Area */}
        <div
          ref={scrollBodyRef}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 pb-6 sm:p-6"
        >
          <div className="grid gap-6 lg:grid-cols-[1.45fr_0.95fr]">
            {/* Left Column: Active Step */}
            <div className="space-y-4">
              {step === 1 && (
                <div>
                  <h4 className="font-serif text-xl font-bold text-[#4a1219]">
                    {c.planTitle || 'Plan Your Visit'}
                  </h4>
                  <p className="mt-0.5 text-xs text-stone-600">
                    {c.planSub || 'Choose your travel date, number of travellers, and starting time.'}
                  </p>

                  <div className="mt-4 space-y-3">
                    <div className="rounded-2xl border border-[#E8DEC8] bg-white p-4">
                      <label className="block">
                        <span className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#4a1219]">
                          <Calendar className="h-4 w-4" /> {c.dateLabel || 'Travel Date'}
                        </span>
                        <input
                          type="date"
                          min={todayISO()}
                          value={tourDate}
                          onChange={(e) => setTourDate(e.target.value)}
                          className="w-full rounded-xl border border-[#C49A32]/50 bg-[#FBF7EF] px-3 py-2.5 text-sm font-bold text-[#221c16] focus:outline-none"
                        />
                      </label>
                    </div>

                    <div className="rounded-2xl border border-[#E8DEC8] bg-white p-4">
                      <div className="flex items-center justify-between border-b border-[#EFE7D9] pb-3">
                        <div>
                          <p className="flex items-center gap-1.5 text-sm font-bold text-[#221c16]">
                            <Users className="h-4 w-4 text-[#4a1219]" /> {c.adultsLabel || 'Adults (15+ yrs)'}
                          </p>
                          <p className="text-[11px] text-stone-500">{c.adultsSub || 'Chargeable entry ticket (₹40)'}</p>
                        </div>
                        <CounterControl
                          label="adults"
                          value={adults}
                          min={1}
                          max={30 - childrenBelow15}
                          onChange={setAdults}
                        />
                      </div>

                      <div className="flex items-center justify-between pt-3">
                        <div>
                          <p className="text-sm font-bold text-[#221c16]">{c.childrenLabel || 'Children (Below 15 yrs)'}</p>
                          <p className="text-[11px] font-semibold text-emerald-700">
                            {c.childrenSub || 'Fort entry ticket FREE (₹0)'}
                          </p>
                        </div>
                        <CounterControl
                          label="children"
                          value={childrenBelow15}
                          min={0}
                          max={30 - adults}
                          onChange={setChildrenBelow15}
                        />
                      </div>

                      <div className="mt-3 flex items-center justify-between rounded-xl bg-[#F4EBDA] px-3.5 py-2 text-xs font-bold text-[#4a1219]">
                        <span>{c.totalTravellersLabel || 'Total Travellers (Max 30)'}</span>
                        <span>
                          {totalPersons} • {calc.slabLabel}
                        </span>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[#E8DEC8] bg-white p-4">
                      <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#4a1219]">
                        <Clock className="h-4 w-4" /> {c.timeLabel || 'Preferred Starting Time (10:00 AM – 6:00 PM)'}
                      </p>
                      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                        {WINTER_SPECIAL_CONFIG.timeSlots.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTourTime(slot)}
                            className={`rounded-xl border px-2 py-2 text-[11px] font-bold transition ${
                              tourTime === slot
                                ? 'border-[#4a1219] bg-[#4a1219] text-amber-200'
                                : 'border-[#E8DEC8] bg-[#FBF7EF] text-[#221c16] hover:border-[#C49A32]'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h4 className="font-serif text-xl font-bold text-[#4a1219]">
                    {c.selectHeading || e.selectHeading}
                  </h4>
                  <p className="mt-0.5 text-xs text-stone-600">
                    {c.selectSub || e.selectSub}
                  </p>

                  <div className="mt-4 space-y-2.5">
                    {calc.hasExtendedAutoNotice && (
                      <div className="rounded-2xl border border-amber-500/60 bg-amber-50 p-3.5 text-xs text-amber-950">
                        <p className="font-extrabold text-[#4a1219]">
                          {(ZERO_HEADACHE_I18N[lang] || ZERO_HEADACHE_I18N.en).noticeTitle}
                        </p>
                        <p className="mt-1 leading-relaxed">
                          {(ZERO_HEADACHE_I18N[lang] || ZERO_HEADACHE_I18N.en).noticeBody}
                        </p>
                      </div>
                    )}
                    {serviceCards.map(({ key, title, desc, icon: Icon, price, meta }) => {
                      const checked = services[key];
                      return (
                        <label
                          key={key}
                          className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-3.5 transition ${
                            checked
                              ? 'border-[#4a1219] bg-[#fff9ec] shadow-sm'
                              : 'border-[#E8DEC8] bg-white hover:border-[#C49A32]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleService(key)}
                            className="mt-1 h-5 w-5 shrink-0 accent-[#4a1219]"
                          />
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                              checked
                                ? 'bg-[#4a1219] text-amber-200'
                                : 'bg-[#F4EBDA] text-[#4a1219]'
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-sm font-extrabold text-[#221c16]">{title}</span>
                              <span className="shrink-0 rounded-full bg-[#FBF3E3] px-2.5 py-0.5 text-xs font-extrabold text-[#4a1219]">
                                {price}
                              </span>
                            </div>
                            <span className="mt-0.5 block text-xs leading-snug text-stone-600">
                              {desc}
                            </span>
                            <span className="mt-1 block text-[11px] font-semibold text-emerald-800">
                              {meta}
                            </span>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h4 className="font-serif text-xl font-bold text-[#4a1219]">
                    Personalize Your Experience
                  </h4>
                  <p className="mt-0.5 text-xs text-stone-600">
                    Optional add-ons (quoted separately on WhatsApp). You can skip this step.
                  </p>

                  <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {EXTRA_SERVICES.map((item) => {
                      const active = extras.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleExtra(item)}
                          className={`flex items-center justify-between rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-bold transition ${
                            active
                              ? 'border-[#4a1219] bg-[#4a1219] text-amber-200'
                              : 'border-[#E8DEC8] bg-white text-[#221c16] hover:border-[#C49A32]'
                          }`}
                        >
                          <span>{item}</span>
                          <span className="text-xs font-extrabold">
                            {active ? '✓ Added' : '+ Add'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div>
                  <h4 className="font-serif text-xl font-bold text-[#4a1219]">
                    Traveller &amp; Contact Details
                  </h4>
                  <p className="mt-0.5 text-xs text-stone-600">
                    Optional fields help our team prepare your booking confirmation faster.
                  </p>

                  <div className="mt-4 space-y-3 rounded-2xl border border-[#E8DEC8] bg-white p-4">
                    <label className="block">
                      <span className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#4a1219]">
                        <User className="h-3.5 w-3.5" /> Full Name
                      </span>
                      <input
                        type="text"
                        placeholder="Your full name"
                        value={contact.name}
                        onChange={(e) => setContact((p) => ({ ...p, name: e.target.value }))}
                        className="w-full rounded-xl border border-[#E8DEC8] bg-[#FBF7EF] px-3 py-2.5 text-sm focus:border-[#C49A32] focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#4a1219]">
                        <Phone className="h-3.5 w-3.5" /> Mobile / WhatsApp Number
                      </span>
                      <input
                        type="tel"
                        placeholder="+91 98XXXXXXXX"
                        value={contact.phone}
                        onChange={(e) => setContact((p) => ({ ...p, phone: e.target.value }))}
                        className="w-full rounded-xl border border-[#E8DEC8] bg-[#FBF7EF] px-3 py-2.5 text-sm focus:border-[#C49A32] focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#4a1219]">
                        <Mail className="h-3.5 w-3.5" /> Email (Optional)
                      </span>
                      <input
                        type="email"
                        placeholder="name@example.com"
                        value={contact.email}
                        onChange={(e) => setContact((p) => ({ ...p, email: e.target.value }))}
                        className="w-full rounded-xl border border-[#E8DEC8] bg-[#FBF7EF] px-3 py-2.5 text-sm focus:border-[#C49A32] focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#4a1219]">
                        <MapPin className="h-3.5 w-3.5" /> Pickup Location (Optional)
                      </span>
                      <input
                        type="text"
                        placeholder="Hotel, Railway Station, or Fort Gate"
                        value={contact.pickup}
                        onChange={(e) => setContact((p) => ({ ...p, pickup: e.target.value }))}
                        className="w-full rounded-xl border border-[#E8DEC8] bg-[#FBF7EF] px-3 py-2.5 text-sm focus:border-[#C49A32] focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-xs font-bold text-[#4a1219]">
                        Special Requests (Optional)
                      </span>
                      <textarea
                        rows={2}
                        placeholder="Senior citizen assistance, guide language preference, etc."
                        value={contact.notes}
                        onChange={(e) => setContact((p) => ({ ...p, notes: e.target.value }))}
                        className="w-full rounded-xl border border-[#E8DEC8] bg-[#FBF7EF] px-3 py-2 text-sm focus:border-[#C49A32] focus:outline-none"
                      />
                    </label>
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="space-y-3">
                  {/* Premium Branded Itemized Bill */}
                  <div className="overflow-hidden rounded-2xl border-2 border-[#C49A32]/50 bg-white shadow-md">
                    {/* Bill Header (Centered Logo) */}
                    <div className="flex flex-col items-center gap-1.5 bg-gradient-to-r from-[#1d1410] via-[#4a1219] to-[#1d1410] px-4 py-4 text-center text-white">
                      <img
                        src="/chittorgarh-tourism-logo.png"
                        alt="Visit Chittorgarh"
                        className="h-11 w-11 rounded-xl border border-amber-300/60 bg-white object-cover shadow-md"
                      />
                      <p className="font-serif text-base font-extrabold leading-tight">Booking Summary</p>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-200">
                        Estimated Booking Bill
                      </p>
                      <span className="mt-0.5 rounded-full border border-amber-300/40 bg-white/10 px-2.5 py-0.5 text-[10px] font-bold text-amber-200">
                        Not a Paid Invoice
                      </span>
                    </div>

                    {/* Visit & Contact Info */}
                    <div className="grid gap-2 border-b border-[#EFE7D9] bg-[#FBF7EF] px-4 py-3 text-xs sm:grid-cols-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-stone-500">
                            Visit Date &amp; Time
                          </span>
                          <strong className="text-[#221c16]">
                            {tourDate
                              ? new Date(`${tourDate}T00:00:00`).toLocaleDateString('en-IN', {
                                  day: 'numeric',
                                  month: 'long',
                                  year: 'numeric',
                                })
                              : 'Date to be confirmed'}{' '}
                            • {tourTime}
                          </strong>
                        </div>
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="shrink-0 inline-flex items-center gap-0.5 text-[11px] font-bold text-[#4a1219] underline"
                        >
                          <Pencil className="h-3 w-3" /> Edit
                        </button>
                      </div>

                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-stone-500">
                            Travellers
                          </span>
                          <strong className="text-[#221c16]">
                            {totalPersons} Total ({adults} Adults, {childrenBelow15} Children &lt;15)
                          </strong>
                        </div>
                        {(contact.name || contact.phone) && (
                          <button
                            type="button"
                            onClick={() => setStep(4)}
                            className="shrink-0 inline-flex items-center gap-0.5 text-[11px] font-bold text-[#4a1219] underline"
                          >
                            <Pencil className="h-3 w-3" /> Edit
                          </button>
                        )}
                      </div>

                      {(contact.name || contact.phone || contact.pickup) && (
                        <div className="sm:col-span-2 border-t border-[#EFE7D9] pt-2 text-[11px] text-stone-700">
                          <strong>Guest:</strong> {[contact.name, contact.phone, contact.email, contact.pickup].filter(Boolean).join(' • ')}
                        </div>
                      )}
                    </div>

                    {/* Itemized Service Table */}
                    <div className="px-4 py-3">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#4a1219]">
                          Itemized Services
                        </span>
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#4a1219] underline"
                        >
                          <Pencil className="h-3 w-3" /> Edit Services
                        </button>
                      </div>

                      <div className="divide-y divide-[#EFE7D9] text-xs">
                        {services.guide && (
                          <div className="flex items-start justify-between gap-3 py-2">
                            <div>
                              <p className="font-bold text-[#221c16]">Professional Tour Guide</p>
                              <p className="text-[11px] text-stone-500">{calc.slabLabel}</p>
                            </div>
                            <span className="shrink-0 text-right font-extrabold text-[#221c16]">
                              {fmt(calc.guideCharge)}
                            </span>
                          </div>
                        )}
                        {services.auto && (
                          <div className="flex items-start justify-between gap-3 py-2">
                            <div>
                              <p className="font-bold text-[#221c16]">
                                {calc.hasExtendedAutoNotice
                                  ? 'Minimum Transportation Charge'
                                  : 'Auto Rickshaw Transportation'}
                              </p>
                              <p className="text-[11px] text-stone-500">
                                {calc.autosRequired} vehicle{calc.autosRequired > 1 ? 's' : ''}, parking included
                              </p>
                            </div>
                            <span className="shrink-0 text-right font-extrabold text-[#221c16]">
                              {fmt(calc.autoCharge)}{calc.hasExtendedAutoNotice ? ' onwards' : ''}
                            </span>
                          </div>
                        )}
                        {services.tickets && (
                          <div className="flex items-start justify-between gap-3 py-2">
                            <div>
                              <p className="font-bold text-[#221c16]">Chittorgarh Fort Entry Tickets</p>
                              <p className="text-[11px] text-stone-500">
                                {calc.adults15Plus} × ₹40{childrenBelow15 > 0 ? ` • ${childrenBelow15} child FREE` : ''}
                              </p>
                            </div>
                            <span className="shrink-0 text-right font-extrabold text-[#221c16]">
                              {fmt(calc.ticketCharge)}
                            </span>
                          </div>
                        )}
                        {services.lightAndSound && (
                          <div className="flex items-start justify-between gap-3 py-2">
                            <div>
                              <p className="font-bold text-[#221c16]">Light &amp; Sound Show Tickets</p>
                              <p className="text-[11px] text-stone-500">
                                {calc.persons} × ₹185 (100% advance)
                              </p>
                            </div>
                            <span className="shrink-0 text-right font-extrabold text-[#221c16]">
                              {fmt(calc.lightAndSoundCharge)}
                            </span>
                          </div>
                        )}
                        <div className="flex items-start justify-between gap-3 py-2 bg-[#FBF7EF]/60">
                          <div>
                            <p className="font-bold text-[#4a1219]">Convenience / Platform Fee</p>
                            <p className="text-[10px] text-stone-500">
                              ₹100 applies for every group of up to 4 travellers
                            </p>
                          </div>
                          <span className="shrink-0 text-right font-extrabold text-[#4a1219]">
                            {fmt(calc.platformFee)}
                          </span>
                        </div>
                      </div>

                      {/* Amber Notice for Auto + Light & Sound */}
                      {calc.hasExtendedAutoNotice && (
                        <div className="mt-2.5 rounded-xl border border-amber-500/60 bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-950">
                          <strong>Additional Evening Charge Notice:</strong> Additional evening transportation charges may apply when Light &amp; Sound Show tickets are included. The displayed Auto Rickshaw fare is the minimum charge. Our customer care team will confirm the final transportation charges.
                        </div>
                      )}

                      {/* Optional Extras */}
                      {extras.length > 0 && (
                        <div className="mt-3 rounded-xl border border-[#E8DEC8] bg-[#FBF7EF] p-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-extrabold text-[#4a1219]">
                              Additional Services Requested — Separate Quotation
                            </span>
                            <button
                              type="button"
                              onClick={() => setStep(3)}
                              className="text-[10px] font-bold text-[#4a1219] underline"
                            >
                              Edit
                            </button>
                          </div>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {extras.map((item) => (
                              <span
                                key={item}
                                className="rounded-full border border-[#C49A32]/40 bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#4a1219]"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                          <p className="mt-1.5 text-[10px] text-stone-500">
                            Not included in the calculated total above — quoted separately by customer care.
                          </p>
                        </div>
                      )}

                      {/* Prominent Total Box */}
                      <div className="mt-3 rounded-xl bg-gradient-to-r from-[#FBF3E3] to-[#F4EBDA] p-3.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-xs font-extrabold uppercase tracking-wide text-[#4a1219]">
                            {calc.hasExtendedAutoNotice ? 'Estimated Minimum Total' : 'Estimated Total'}
                            <span className="ml-1 font-semibold normal-case text-stone-600">
                              ({totalPersons} travellers)
                            </span>
                          </span>
                          <span className="text-lg font-extrabold text-[#4a1219]">
                            {fmt(calc.totalAmount)}
                          </span>
                        </div>
                        <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#C49A32]/30 pt-2 text-[11px]">
                          <div>
                            <span className="block text-stone-600">
                              {services.lightAndSound ? 'Advance (25% + Show)' : 'Advance (25%)'}
                            </span>
                            <strong className="text-emerald-800">{fmt(calc.totalAdvancePayable)}</strong>
                          </div>
                          <div className="text-right">
                            <span className="block text-stone-600">Remaining (75%)</span>
                            <strong className="text-[#221c16]">{fmt(calc.remainingBalance)}</strong>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Compact Expandable Policy + Mandatory Checkbox */}
                  <div className="rounded-xl border border-[#E8DEC8] bg-white px-3.5 py-2.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setPolicyOpen((v) => !v)}
                      className="flex w-full items-center justify-between font-bold text-[#4a1219]"
                    >
                      <span>Booking &amp; Non-Refundable Ticket Policy</span>
                      {policyOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </button>
                    {policyOpen && (
                      <p className="mt-1.5 border-t border-[#EFE7D9] pt-1.5 text-[11px] leading-relaxed text-stone-600">
                        {WINTER_SPECIAL_CONFIG.nonRefundablePolicyShort}
                      </p>
                    )}
                  </div>

                  <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#C49A32]/50 bg-[#FFF9EC] p-3 text-xs font-semibold text-[#221c16]">
                    <input
                      type="checkbox"
                      checked={acceptedPolicy}
                      onChange={(e) => setAcceptedPolicy(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#4a1219]"
                    />
                    <span>{WINTER_SPECIAL_CONFIG.nonRefundableCheckboxLabel}</span>
                  </label>
                </div>
              )}
            </div>

            {/* Right Column: Desktop Sticky Live Price Summary */}
            <aside className="hidden h-fit rounded-2xl border-2 border-[#C49A32]/40 bg-white p-5 shadow-md lg:sticky lg:top-0 lg:block">
              <div className="flex items-center justify-between border-b border-[#EFE7D9] pb-2.5">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#4a1219]">
                  {c.summaryTitle || e.summaryTitle}
                </span>
                <span className="rounded-full bg-[#F4EBDA] px-2.5 py-0.5 text-[10px] font-bold text-[#4a1219]">
                  {calc.slabLabel}
                </span>
              </div>

              <div className="mt-3 space-y-2 text-xs">
                <div className="font-bold text-[#221c16]">{calc.combinationName}</div>
                <div className="flex justify-between text-stone-600">
                  <span>{c.travellersLabel || e.travellersLabel}</span>
                  <span className="font-bold text-[#221c16]">{calc.persons} Persons</span>
                </div>
                {services.guide && (
                  <div className="flex justify-between text-stone-600">
                    <span>Tour Guide</span>
                    <span className="font-bold text-[#221c16]">{fmt(calc.guideCharge)}</span>
                  </div>
                )}
                {services.auto && (
                  <div className="flex justify-between text-stone-600">
                    <span>Auto Rickshaw ({calc.autosRequired})</span>
                    <span className="font-bold text-[#221c16]">{fmt(calc.autoCharge)}</span>
                  </div>
                )}
                {services.tickets && (
                  <div className="flex justify-between text-stone-600">
                    <span>Fort Tickets ({calc.adults15Plus} × ₹40)</span>
                    <span className="font-bold text-[#221c16]">{fmt(calc.ticketCharge)}</span>
                  </div>
                )}
                {services.lightAndSound && (
                  <div className="flex justify-between text-stone-600">
                    <span>Light &amp; Sound ({calc.persons} × ₹185)</span>
                    <span className="font-bold text-[#221c16]">{fmt(calc.lightAndSoundCharge)}</span>
                  </div>
                )}
                <div className="flex justify-between text-stone-600">
                  <span>Platform Fee</span>
                  <span className="font-bold text-[#4a1219]">{fmt(calc.platformFee)}</span>
                </div>

                <div className="flex justify-between border-t border-[#EFE7D9] pt-2.5 text-base font-extrabold text-[#4a1219]">
                  <span>{calc.hasExtendedAutoNotice ? 'Est. Min. Total' : c.totalLabel || e.totalLabel}</span>
                  <span>{fmt(calc.totalAmount)}</span>
                </div>
                <div className="flex justify-between text-[11px] font-semibold text-stone-600">
                  <span>{c.perPersonLabel || e.perPersonLabel}</span>
                  <span>{fmt(calc.perPerson)} / person</span>
                </div>
                <div className="rounded-xl bg-emerald-50 p-2.5 text-[11px]">
                  <div className="flex justify-between font-bold text-emerald-900">
                    <span>
                      {services.lightAndSound
                        ? c.advanceWithShowLabel || e.advanceWithShowLabel
                        : c.advanceLabel || e.advanceLabel}
                    </span>
                    <span>{fmt(calc.totalAdvancePayable)}</span>
                  </div>
                  <div className="mt-1 flex justify-between text-stone-700">
                    <span>{c.balanceLabel || e.balanceLabel}</span>
                    <span className="font-bold">{fmt(calc.remainingBalance)}</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* Sticky Bottom Bar (Collapsible Price Summary on Mobile + Always-Accessible Actions) */}
        <footer className="shrink-0 border-t border-[#E8DEC8] bg-white px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-6px_24px_rgba(34,28,22,0.08)] sm:px-6">
          {/* Mobile Expandable Breakdown */}
          {mobileBreakdownOpen && (
            <div className="mb-3 space-y-1.5 rounded-xl border border-[#E8DEC8] bg-[#FBF7EF] p-3 text-xs lg:hidden">
              {services.guide && (
                <div className="flex justify-between"><span>Tour Guide</span><strong>{fmt(calc.guideCharge)}</strong></div>
              )}
              {services.auto && (
                <div className="flex justify-between"><span>Auto Rickshaw ({calc.autosRequired})</span><strong>{fmt(calc.autoCharge)}</strong></div>
              )}
              {services.tickets && (
                <div className="flex justify-between"><span>Fort Tickets ({calc.adults15Plus} × ₹40)</span><strong>{fmt(calc.ticketCharge)}</strong></div>
              )}
              {services.lightAndSound && (
                <div className="flex justify-between"><span>Light &amp; Sound ({calc.persons} × ₹185)</span><strong>{fmt(calc.lightAndSoundCharge)}</strong></div>
              )}
              <div className="flex justify-between"><span>Platform Fee</span><strong className="text-[#4a1219]">{fmt(calc.platformFee)}</strong></div>
              <div className="flex justify-between border-t border-[#E8DEC8] pt-1.5 font-bold text-emerald-800">
                <span>Advance Payable</span><span>{fmt(calc.totalAdvancePayable)}</span>
              </div>
              <div className="flex justify-between text-stone-700">
                <span>Remaining Balance</span><span>{fmt(calc.remainingBalance)}</span>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-3">
            {/* Price toggle on mobile */}
            <button
              type="button"
              onClick={() => setMobileBreakdownOpen((v) => !v)}
              className="flex flex-col text-left lg:hidden"
            >
              <span className="text-[10px] font-bold uppercase tracking-wide text-stone-500">
                Total ({totalPersons} pax)
              </span>
              <span className="flex items-center gap-1 text-base font-extrabold text-[#4a1219]">
                {fmt(calc.totalAmount)}
                {mobileBreakdownOpen ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronUp className="h-4 w-4" />
                )}
              </span>
            </button>

            <div className="hidden text-xs font-semibold text-stone-600 lg:block">
              <strong className="text-[#4a1219]">{calc.combinationName}</strong> • {totalPersons} Travellers
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  className="inline-flex h-11 shrink-0 items-center gap-1 whitespace-nowrap rounded-xl border border-[#4a1219]/25 bg-[#FBF7EF] px-3.5 text-xs font-bold text-[#4a1219] transition hover:bg-[#EFE7D9]"
                >
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0" /> {c.backBtn || e.backBtn}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-11 shrink-0 items-center gap-1 whitespace-nowrap rounded-xl border border-[#4a1219]/25 bg-[#FBF7EF] px-3.5 text-xs font-bold text-[#4a1219] transition hover:bg-[#EFE7D9]"
                >
                  {c.closeBtn || 'Close'}
                </button>
              )}

              {step < 5 ? (
                <button
                  type="button"
                  disabled={step === 2 && selectedCount === 0}
                  onClick={() => setStep((s) => Math.min(5, s + 1))}
                  className="inline-flex h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#4a1219] px-4 text-xs font-extrabold uppercase tracking-wide text-amber-200 shadow-sm transition hover:bg-[#330b11] disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-500"
                >
                  {c.continueBtn || e.continueBtn} <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!acceptedPolicy || isSubmitting}
                  onClick={handleConfirmWhatsApp}
                  className="inline-flex h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#4a1219] to-[#2c0b10] px-4 text-xs font-extrabold uppercase tracking-wide text-amber-200 shadow-md transition hover:brightness-110 disabled:cursor-not-allowed disabled:bg-stone-300 disabled:from-stone-300 disabled:to-stone-300 disabled:text-stone-500"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>{isSubmitting ? '...' : STEP_CTA_LABELS[5]}</span>
                </button>
              )}
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export function WinterSpecialPackagesSection() {
  const { lang } = useLanguage();
  const c = WINTER_COMBO_I18N[lang] || WINTER_COMBO_I18N.en;
  const isRtl = lang === 'ar' || lang === 'he';

  const saved = useMemo(() => readDraft(), []);
  const [plannerDate, setPlannerDate] = useState(saved?.tourDate || '');
  const [plannerAdults, setPlannerAdults] = useState(saved?.adults ?? 4);
  const [plannerChildren, setPlannerChildren] = useState(saved?.childrenBelow15 ?? 0);
  const [plannerTime, setPlannerTime] = useState(
    saved?.tourTime || WINTER_SPECIAL_CONFIG.timeSlots[0]
  );
  const [modalOpen, setModalOpen] = useState(() => Boolean(readSubmitted()));
  const [modalInitialStep, setModalInitialStep] = useState(1);

  const totalTravellers = plannerAdults + plannerChildren;

  const openPlannerIntoBooking = (startStep = 2) => {
    setModalInitialStep(startStep);
    setModalOpen(true);
  };

  return (
    <section className="mx-auto mb-12 max-w-6xl px-2 sm:px-4" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="mb-6 text-center">
        <span className="inline-block rounded-full border border-[#C49A32]/50 bg-[#EFE7D9] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#4a1219]">
          {c.kicker}
        </span>
        <h2 className="mt-2 font-serif text-2xl font-extrabold text-[#25231F] sm:text-3xl">
          {c.heading}
        </h2>
        <p className="mx-auto mt-1 max-w-2xl text-xs text-stone-600 sm:text-sm">
          {c.subheading}
        </p>
      </div>

      {/* Unified Royal Rajasthani Combo Card */}
      <div className="mx-auto max-w-2xl">
        <div className="flex flex-col items-center rounded-3xl border-2 border-[#C49A32] bg-gradient-to-br from-[#1d1410] via-[#4a1219] to-[#19130f] p-7 text-center text-white shadow-2xl sm:p-10">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="rounded-full bg-amber-400 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#2b0b10]">
              {c.cardBadge}
            </span>
            <span className="rounded-full border border-amber-300/40 bg-white/10 px-3 py-1 text-[11px] font-bold text-amber-200">
              {c.autoOnly}
            </span>
          </div>

          <h3 className="mt-4 font-serif text-3xl font-extrabold text-white sm:text-4xl">
            {c.cardTitle}
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-amber-100/90">
            {c.cardDesc}
          </p>

          <ul className="mt-5 grid w-full max-w-lg gap-2.5 text-sm text-amber-50 sm:grid-cols-2">
            <li className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-amber-300" /> {c.featGuide}</li>
            <li className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-amber-300" /> {c.featAuto}</li>
            <li className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-amber-300" /> {c.featTickets}</li>
            <li className="flex items-center justify-center gap-2 rounded-xl border border-amber-300/35 bg-amber-400/10 px-3 py-2 font-bold text-amber-300"><Sparkles className="h-4 w-4 shrink-0 text-amber-300" /> {c.featLightSound}</li>
          </ul>

          <div className="mt-6 w-full max-w-sm border-t border-white/15 pt-5">
            <span className="block text-[11px] font-medium uppercase tracking-wider text-amber-200/85">{c.rateLabel}</span>
            <span className="mt-0.5 block text-2xl font-extrabold text-white sm:text-3xl">{c.fromLabel} <span className="text-xs font-semibold text-amber-200/80">{c.perPerson}</span></span>
            <button
              type="button"
              onClick={() => openPlannerIntoBooking(1)}
              className="mt-4 w-full rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-[#2b0b10] shadow-lg transition hover:bg-amber-300"
            >
              {c.bookNow}
            </button>
          </div>
        </div>
      </div>

      {/* Zero Headache Promise */}
      <div className="mx-auto mt-10 max-w-5xl rounded-3xl border border-[#C49A32]/40 bg-white p-6 shadow-xl sm:p-8">
        <div className="mb-6 text-center">
          <span className="inline-block rounded-full bg-[#4a1219] px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-200">
            {c.zeroBadge || 'Zero Headache Promise'}
          </span>
          <h3 className="mt-2 font-serif text-xl font-extrabold text-[#4a1219] sm:text-2xl">
            {c.zeroTitle || 'No Stress. No Worry. We Handle Everything For You!'}
          </h3>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {(ZERO_HEADACHE_I18N[lang] || ZERO_HEADACHE_I18N.en).cards.map(([title, desc]) => (
            <div
              key={title}
              className="rounded-2xl border border-[#EFE7D9] border-t-4 border-t-[#C49A32] bg-[#FBF7EF] p-4 shadow-sm"
            >
              <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#4a1219]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                {title}
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-stone-700">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {modalOpen && (
        <WinterBookingModal
          initialStep={modalInitialStep}
          initialData={{
            tourDate: plannerDate,
            tourTime: plannerTime,
            adults: plannerAdults,
            childrenBelow15: plannerChildren,
            services: saved?.services || { guide: true, auto: true, tickets: true, lightAndSound: false },
            extras: saved?.extras || [],
            contact: saved?.contact || { name: '', phone: '', email: '', pickup: '', notes: '' },
          }}
          onClose={() => setModalOpen(false)}
        />
      )}
    </section>
  );
}
