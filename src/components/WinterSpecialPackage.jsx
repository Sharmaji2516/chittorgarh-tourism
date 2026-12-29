import React, { useEffect, useMemo, useState } from 'react';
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
} from 'lucide-react';
import {
  WINTER_SPECIAL_CONFIG,
  calculateWinterBooking,
  buildWinterBookingWhatsAppUrl,
} from '../data/winterSpecialConfig';
import { WINTER_COMBO_I18N } from '../data/winterSpecialTranslations';
import { useLanguage } from '../context/LanguageContext';
import { saveBookingToFirebase } from '../lib/firebase';

const fmt = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;

const STEPS = [
  { id: 1, label: 'Services' },
  { id: 2, label: 'Travellers' },
  { id: 3, label: 'Date & Time' },
  { id: 4, label: 'Details' },
  { id: 5, label: 'Review' },
];

const SERVICE_LIST = [
  {
    key: 'guide',
    title: '1. Tour Guide',
    desc: 'Government-Approved Guide with authentic Chittorgarh history & heritage stories.',
    icon: Compass,
  },
  {
    key: 'auto',
    title: '2. Auto Rickshaw Transportation',
    desc: 'Auto Rickshaw inside fort (max 6 persons/auto) with parking included. No Cab/Taxi.',
    icon: Car,
  },
  {
    key: 'tickets',
    title: '3. Chittorgarh Fort Entry Tickets',
    desc: 'Pre-arranged monument entry tickets at ₹40/person (FREE for children below 15 yrs).',
    icon: Ticket,
  },
  {
    key: 'lightAndSound',
    title: '4. Light & Sound Show Tickets',
    desc: 'Evening Fort Light & Sound Show tickets at ₹185/person (100% advance required).',
    icon: Sparkles,
  },
];

const EXTRA_SERVICES = [
  'Breakfast',
  'Lunch',
  'Dinner',
  'Hotel / Stay',
  'Cab / Taxi Transfer',
];

const DRAFT_STORAGE_KEY = 'vc_rajasthani_combo_draft';

function readDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function WinterBookingModal({ initialServices, onClose }) {
  const { lang } = useLanguage();
  const c = WINTER_COMBO_I18N[lang] || WINTER_COMBO_I18N.en;
  const e = WINTER_COMBO_I18N.en;
  const isRtl = lang === 'ar' || lang === 'he';

  const saved = useMemo(() => readDraft(), []);
  const [step, setStep] = useState(saved?.step || 1);
  const [services, setServices] = useState(
    saved?.services || initialServices || { guide: true, auto: true, tickets: true, lightAndSound: false }
  );
  const [extras, setExtras] = useState(saved?.extras || []);
  const [totalPersons, setTotalPersons] = useState(saved?.totalPersons || 4);
  const [childrenBelow15, setChildrenBelow15] = useState(saved?.childrenBelow15 || 0);
  const [tourDate, setTourDate] = useState(saved?.tourDate || '');
  const [tourTime, setTourTime] = useState(saved?.tourTime || WINTER_SPECIAL_CONFIG.timeSlots[1]);
  const [acceptedPolicy, setAcceptedPolicy] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({
          step,
          services,
          extras,
          totalPersons,
          childrenBelow15,
          tourDate,
          tourTime,
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [step, services, extras, totalPersons, childrenBelow15, tourDate, tourTime]);

  const selectedCount = Object.values(services).filter(Boolean).length;

  const calc = useMemo(
    () =>
      calculateWinterBooking({
        services,
        totalPersons,
        childrenBelow15,
      }),
    [services, totalPersons, childrenBelow15]
  );

  const waUrl = buildWinterBookingWhatsAppUrl(calc, tourDate, tourTime, extras);

  const toggleExtra = (label) => {
    setExtras((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const toggleService = (key) => {
    setServices((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const updatePersons = (val) => {
    const n = Math.max(1, Math.min(30, parseInt(val, 10) || 1));
    setTotalPersons(n);
    if (childrenBelow15 > n) setChildrenBelow15(n);
  };

  const updateChildren = (val) => {
    const c = Math.max(0, Math.min(totalPersons, parseInt(val, 10) || 0));
    setChildrenBelow15(c);
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-2 backdrop-blur-sm sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      <div dir={isRtl ? 'rtl' : 'ltr'} className="relative flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border-2 border-[#C49A32]/50 bg-[#FBF7EF] text-[#221c16] shadow-2xl">
        {/* Header + Clean Non-Scrolling Progress Timeline */}
        <div className="shrink-0 bg-gradient-to-r from-[#1d1410] via-[#4a1219] to-[#1d1410] px-4 py-3.5 text-white sm:px-7">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 z-20 rounded-full border border-white/25 bg-white/15 p-1.5 text-white hover:bg-white/25 sm:right-4 sm:top-4"
            aria-label="Close booking form"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="pr-10">
            <span className="inline-block rounded-full border border-amber-300/40 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-200">
              {c.modalBadge || e.modalBadge}
            </span>
            <h3 className="mt-1 font-serif text-lg font-extrabold leading-tight text-white sm:text-2xl">
              {c.modalHeader || e.modalHeader}
            </h3>
          </div>

          {/* Responsive 5-Step Progress Timeline (Zero Horizontal Scroll) */}
          <div className="relative mt-4 grid grid-cols-5 items-start gap-1">
            <div className="absolute left-[10%] right-[10%] top-3.5 h-0.5 bg-white/20" />
            {STEPS.map((s) => {
              const active = step === s.id;
              const done = step > s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    if (s.id === 1 || selectedCount > 0) setStep(s.id);
                  }}
                  className="relative z-10 flex flex-col items-center gap-1 text-center"
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full border-2 text-[11px] font-extrabold transition ${active
                      ? 'border-amber-300 bg-amber-400 text-[#2b0b10]'
                      : done
                        ? 'border-emerald-400 bg-emerald-500 text-white'
                        : 'border-white/30 bg-[#2e1014] text-amber-100/80'
                      }`}
                  >
                    {done ? '✓' : s.id}
                  </span>
                  <span
                    className={`text-[9px] font-bold leading-tight sm:text-[11px] ${active ? 'text-amber-300' : done ? 'text-emerald-200' : 'text-amber-100/70'
                      }`}
                  >
                    {c[`step${s.id}`] || s.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="grid min-h-0 flex-1 gap-5 overflow-y-auto overscroll-contain p-4 sm:p-6 lg:grid-cols-[1.45fr_0.95fr]">
          {/* Left Form Area */}
          <div className="flex flex-col justify-between">
            <div>
              {step === 1 && (
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#4a1219]">
                    {c.selectHeading || e.selectHeading}
                  </h4>
                  <p className="mt-0.5 text-xs text-stone-600">
                    {c.selectSub || e.selectSub}
                  </p>

                  <div className="mt-4 space-y-2.5">
                    {SERVICE_LIST.map(({ key, title, desc, icon: Icon }, idx) => {
                      const checked = services[key];
                      const localizedTitle = c[`s${idx + 1}Title`] || title;
                      const localizedDesc = c[`s${idx + 1}Desc`] || desc;
                      return (
                        <label
                          key={key}
                          className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-3.5 transition ${checked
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
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${checked
                              ? 'bg-[#4a1219] text-amber-200'
                              : 'bg-[#F4EBDA] text-[#4a1219]'
                              }`}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <span className="block text-sm font-extrabold text-[#221c16]">
                              {localizedTitle}
                            </span>
                            <span className="mt-0.5 block text-xs leading-snug text-stone-600">
                              {localizedDesc}
                            </span>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#4a1219]">
                    Enter Number of Travellers
                  </h4>
                  <p className="mt-0.5 text-xs text-stone-600">
                    Max 30 persons. Children below 15 yrs get FREE Fort entry tickets.
                  </p>

                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between rounded-2xl border border-[#E8DEC8] bg-white p-4">
                      <div>
                        <p className="flex items-center gap-1.5 text-sm font-bold text-[#221c16]">
                          <Users className="h-4 w-4 text-[#4a1219]" /> Total Persons
                        </p>
                        <p className="text-[11px] text-stone-500">Min 1 • Max 30 ({calc.slabLabel})</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updatePersons(totalPersons - 1)}
                          className="h-9 w-9 rounded-full border border-[#4a1219]/25 bg-[#FBF7EF] text-lg font-bold text-[#4a1219]"
                        >
                          −
                        </button>
                        <input
                          type="number"
                          min={1}
                          max={30}
                          value={totalPersons}
                          onChange={(e) => updatePersons(e.target.value)}
                          className="w-14 rounded-lg border border-[#C49A32]/50 bg-white py-1.5 text-center text-base font-extrabold text-[#4a1219]"
                        />
                        <button
                          type="button"
                          onClick={() => updatePersons(totalPersons + 1)}
                          className="h-9 w-9 rounded-full border border-[#4a1219]/25 bg-[#FBF7EF] text-lg font-bold text-[#4a1219]"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between rounded-2xl border border-[#E8DEC8] bg-white p-4">
                      <div>
                        <p className="text-sm font-bold text-[#221c16]">Children Below 15 Yrs</p>
                        <p className="text-[11px] font-semibold text-emerald-700">
                          Fort entry ticket FREE (₹0)
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateChildren(childrenBelow15 - 1)}
                          className="h-9 w-9 rounded-full border border-[#4a1219]/25 bg-[#FBF7EF] text-lg font-bold text-[#4a1219]"
                        >
                          −
                        </button>
                        <input
                          type="number"
                          min={0}
                          max={totalPersons}
                          value={childrenBelow15}
                          onChange={(e) => updateChildren(e.target.value)}
                          className="w-14 rounded-lg border border-[#C49A32]/50 bg-white py-1.5 text-center text-base font-extrabold text-[#4a1219]"
                        />
                        <button
                          type="button"
                          onClick={() => updateChildren(childrenBelow15 + 1)}
                          className="h-9 w-9 rounded-full border border-[#4a1219]/25 bg-[#FBF7EF] text-lg font-bold text-[#4a1219]"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#4a1219]">
                    Select Tour Date &amp; Time
                  </h4>
                  <div className="mt-4 space-y-4">
                    <label className="block rounded-2xl border border-[#E8DEC8] bg-white p-4">
                      <span className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#4a1219]">
                        <Calendar className="h-4 w-4" /> Preferred Tour Date
                      </span>
                      <input
                        type="date"
                        value={tourDate}
                        onChange={(e) => setTourDate(e.target.value)}
                        className="w-full rounded-xl border border-[#C49A32]/50 bg-[#FBF7EF] px-3 py-2.5 text-sm font-bold text-[#221c16] focus:outline-none"
                      />
                    </label>

                    <div className="rounded-2xl border border-[#E8DEC8] bg-white p-4">
                      <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#4a1219]">
                        <Clock className="h-4 w-4" /> Preferred Time Slot
                      </p>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {WINTER_SPECIAL_CONFIG.timeSlots.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTourTime(slot)}
                            className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${tourTime === slot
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

              {step === 4 && (
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#4a1219]">
                    Selected Service Details
                  </h4>
                  <p className="mt-0.5 text-xs text-stone-600">
                    Showing only the details for your selected services.
                  </p>

                  <div className="mt-4 space-y-3">
                    {services.guide && (
                      <div className="rounded-2xl border border-[#E8DEC8] bg-white p-4">
                        <h5 className="text-sm font-extrabold text-[#4a1219]">Tour Guide</h5>
                        <p className="mt-1 text-xs text-stone-600">
                          Government-Approved Guide coordinated for your scheduled time slot. Charge: <strong>{fmt(calc.guideCharge)}</strong> ({calc.slabLabel}).
                        </p>
                      </div>
                    )}
                    {services.auto && (
                      <div className="rounded-2xl border border-[#E8DEC8] bg-white p-4">
                        <h5 className="text-sm font-extrabold text-[#4a1219]">Auto Rickshaw Transportation</h5>
                        <p className="mt-1 text-xs text-stone-600">
                          <strong>{calc.autosRequired} Auto Rickshaw{calc.autosRequired > 1 ? 's' : ''}</strong> (max 6/auto, parking included). Charge: <strong>{fmt(calc.autoCharge)}</strong>. Cab/Taxi is separate.
                        </p>
                      </div>
                    )}
                    {services.tickets && (
                      <div className="rounded-2xl border border-[#E8DEC8] bg-white p-4">
                        <h5 className="text-sm font-extrabold text-[#4a1219]">Chittorgarh Fort Entry Tickets</h5>
                        <p className="mt-1 text-xs text-stone-600">
                          <strong>{calc.adults15Plus}</strong> chargeable tickets × ₹40 = <strong>{fmt(calc.ticketCharge)}</strong>. Children below 15 yrs ({calc.children}): <strong>FREE</strong>.
                        </p>
                      </div>
                    )}
                    {services.lightAndSound && (
                      <div className="rounded-2xl border border-[#E8DEC8] bg-white p-4">
                        <h5 className="text-sm font-extrabold text-[#4a1219]">Light &amp; Sound Show Tickets</h5>
                        <p className="mt-1 text-xs text-stone-600">
                          <strong>{calc.persons}</strong> tickets × ₹185 = <strong>{fmt(calc.lightAndSoundCharge)}</strong> (100% advance payment required).
                        </p>
                      </div>
                    )}

                    {/* Optional Extra Services (Quoted Separately) */}
                    <div className="rounded-2xl border border-[#C49A32]/40 bg-[#FFF9EC] p-4">
                      <h5 className="text-sm font-extrabold text-[#4a1219]">
                        Need Any Extra Services? (Optional)
                      </h5>
                      <p className="mt-0.5 text-[11px] text-stone-600">
                        Select if needed — our team will share separate pricing on WhatsApp.
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {EXTRA_SERVICES.map((item) => {
                          const active = extras.includes(item);
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => toggleExtra(item)}
                              className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                                active
                                  ? 'border-[#4a1219] bg-[#4a1219] text-amber-200'
                                  : 'border-[#C49A32]/40 bg-white text-[#4a1219] hover:border-[#4a1219]'
                              }`}
                            >
                              {active ? '✓ ' : '+ '}
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 5 && (
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#4a1219]">
                    Review &amp; Confirm Booking
                  </h4>
                  <div className="mt-3 rounded-2xl border border-[#E8DEC8] bg-white p-4 text-xs leading-relaxed text-stone-700">
                    <p className="font-bold text-[#4a1219]">Non-Refundable Ticket Policy</p>
                    <p className="mt-1">{WINTER_SPECIAL_CONFIG.nonRefundablePolicyShort}</p>
                  </div>

                  <label className="mt-3 flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#C49A32]/50 bg-[#FFF9EC] p-3 text-xs font-semibold text-[#221c16]">
                    <input
                      type="checkbox"
                      checked={acceptedPolicy}
                      onChange={(e) => setAcceptedPolicy(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#4a1219]"
                    />
                    <span>{WINTER_SPECIAL_CONFIG.nonRefundableCheckboxLabel}</span>
                  </label>

                  <div className="mt-4">
                    {acceptedPolicy ? (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                          saveBookingToFirebase({
                            source: 'Rajasthani Combo (Winter Special)',
                            package: calc.combinationName,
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
                            language: lang,
                          });
                        }}
                        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-5 py-3.5 text-center text-xs font-extrabold uppercase tracking-wider text-white shadow-lg shadow-emerald-900/20 transition hover:from-emerald-700 hover:to-emerald-600 active:scale-[0.99] sm:text-sm"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" />
                        <span>Book on WhatsApp • {fmt(calc.totalAmount)}</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="w-full cursor-not-allowed rounded-xl bg-stone-300 px-5 py-3.5 text-xs font-bold uppercase tracking-wide text-stone-600"
                      >
                        Accept Policy Checkbox to Continue
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Navigation (Continue ALWAYS at the bottom) */}
            <div className="mt-6 flex flex-col-reverse gap-2.5 border-t border-[#E8DEC8] pt-4 sm:flex-row sm:items-center sm:justify-between">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#E8DEC8] bg-white px-5 py-3 text-xs font-bold text-[#4a1219] sm:w-auto"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> {c.backBtn || e.backBtn}
                </button>
              ) : (
                <div />
              )}

              {step < 5 && (
                <button
                  type="button"
                  disabled={selectedCount === 0}
                  onClick={() => setStep((s) => Math.min(5, s + 1))}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#4a1219] px-6 py-3 text-xs font-extrabold uppercase tracking-wide text-amber-200 shadow-sm transition hover:bg-[#330b11] disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-500 sm:w-auto"
                >
                  {c.continueBtn || e.continueBtn} <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Right: Live Price Summary */}
          <aside className="h-fit rounded-2xl border-2 border-[#C49A32]/40 bg-white p-4 shadow-md">
            <div className="flex items-center justify-between border-b border-[#EFE7D9] pb-2.5">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#4a1219]">
                Live Price Summary
              </span>
              <span className="rounded-full bg-[#F4EBDA] px-2.5 py-0.5 text-[10px] font-bold text-[#4a1219]">
                {calc.slabLabel}
              </span>
            </div>

            <div className="mt-2.5 space-y-2 text-xs">
              <div className="font-bold text-[#221c16]">{calc.combinationName}</div>
              <div className="flex justify-between text-stone-600">
                <span>Travellers</span>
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

              <div className="flex justify-between border-t border-[#EFE7D9] pt-2.5 text-sm font-extrabold text-[#4a1219]">
                <span>Total Amount</span>
                <span>{fmt(calc.totalAmount)}</span>
              </div>
              <div className="flex justify-between text-[11px] font-semibold text-stone-600">
                <span>Approx. Per Person</span>
                <span>{fmt(calc.perPerson)} / person</span>
              </div>
              <div className="rounded-xl bg-emerald-50 p-2.5 text-[11px]">
                <div className="flex justify-between font-bold text-emerald-900">
                  <span>{services.lightAndSound ? 'Advance (25% + 100% Show)' : '25% Advance'}</span>
                  <span>{fmt(calc.totalAdvancePayable)}</span>
                </div>
                <div className="mt-1 flex justify-between text-stone-700">
                  <span>Remaining Balance (75%)</span>
                  <span className="font-bold">{fmt(calc.remainingBalance)}</span>
                </div>
              </div>
            </div>

            <p className="mt-2.5 text-[10px] text-emerald-800 font-semibold">
              Plan your trip &amp; get your instant estimate in seconds.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}

export function WinterSpecialPackagesSection() {
  const { lang } = useLanguage();
  const c = WINTER_COMBO_I18N[lang] || WINTER_COMBO_I18N.en;
  const isRtl = lang === 'ar' || lang === 'he';
  const [modalInitialServices, setModalInitialServices] = useState(null);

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

          <p className="mt-4 w-full max-w-lg rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-[11px] text-amber-100/90">
            {c.extrasNote}
          </p>

          <div className="mt-6 w-full max-w-sm border-t border-white/15 pt-5">
            <span className="block text-[11px] font-medium uppercase tracking-wider text-amber-200/85">{c.rateLabel}</span>
            <span className="mt-0.5 block text-2xl font-extrabold text-white sm:text-3xl">{c.fromLabel} <span className="text-xs font-semibold text-amber-200/80">{c.perPerson}</span></span>
            <button
              type="button"
              onClick={() =>
                setModalInitialServices({ guide: true, auto: true, tickets: true, lightAndSound: false })
              }
              className="mt-4 w-full rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-[#2b0b10] shadow-lg transition hover:bg-amber-300"
            >
              {c.bookNow}
            </button>
          </div>
        </div>
      </div>

      {/* Benefits of Booking Rajasthani Combo — Zero Headache Promise */}
      <div className="mx-auto mt-10 max-w-5xl rounded-3xl border border-[#C49A32]/40 bg-white p-6 shadow-xl sm:p-8">
        <div className="mb-6 text-center">
          <span className="inline-block rounded-full bg-[#4a1219] px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-200">
            Zero Headache Promise
          </span>
          <h3 className="mt-2 font-serif text-xl font-extrabold text-[#4a1219] sm:text-2xl">
            No Stress. No Worry. We Handle Everything For You!
          </h3>
          <p className="mx-auto mt-1 max-w-xl text-xs text-stone-600 sm:text-sm">
            From your guide and auto to your entry tickets — just relax and enjoy Chittorgarh Fort.
          </p>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['Zero Headache — Full Coordination', 'Guide, Auto, Fort Tickets & Light Show — all managed smoothly by our team.'],
            ['Polite & Supportive Drivers', 'No arguing, no rushing, no harassment — respectful, non-alcoholic drivers on duty.'],
            ['No Bargaining or Waiting', 'Pre-arranged guide & auto ready on time. No searching at the gate again & again.'],
            ['Fixed Transparent Price', 'Exact live estimate before booking — zero hidden charges or surprise demands.'],
            ['No Forced Shopping Stops', 'Pure heritage sightseeing with zero unwanted detours or shopping pressure.'],
            ['Below 15 yrs FREE + 24/7 Support', 'Kids under 15 enter free. Driver, guide details & tickets shared on visit morning.'],
          ].map(([title, desc]) => (
            <div
              key={title}
              className="rounded-2xl border border-[#EFE7D9] border-t-4 border-t-[#C49A32] bg-[#FBF7EF] p-4 shadow-sm transition hover:shadow-md"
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

      {modalInitialServices && (
        <WinterBookingModal
          initialServices={modalInitialServices}
          onClose={() => setModalInitialServices(null)}
        />
      )}
    </section>
  );
}
