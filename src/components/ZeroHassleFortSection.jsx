import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Clock,
  Ticket,
  Sparkles,
  Headphones,
  CheckCircle2,
  Compass,
  Car,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getLocalizedPath } from '../config/languages';
import { ZERO_HASSLE_I18N } from '../data/zeroHassleTranslations';

const ICONS = [
  Compass,
  Car,
  ShieldCheck,
  Clock,
  Ticket,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Headphones,
];

export default function ZeroHassleFortSection() {
  const { lang } = useLanguage();
  const z = ZERO_HASSLE_I18N[lang] || ZERO_HASSLE_I18N.en;
  const isRtl = lang === 'ar' || lang === 'he';

  return (
    <section className="bg-[#F8F5EF] py-14 sm:py-20" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="mx-auto w-full max-w-[1800px] px-4 sm:px-6 lg:px-10">
        {/* Hero Header (Centered, No Photo, Luxury Card) */}
        <div className="overflow-hidden rounded-3xl border-2 border-[#C49A32]/50 bg-gradient-to-br from-[#1d1410] via-[#4a1219] to-[#19130f] px-6 py-10 text-center text-white shadow-2xl sm:px-12 sm:py-14">
          <div className="mx-auto max-w-3xl">
            <span className="inline-block rounded-full border border-amber-300/45 bg-amber-400/15 px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-200">
              {z.badge}
            </span>
            <h2 className="mt-4 font-serif text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
              {z.title}
            </h2>
            <p className="mt-2.5 text-sm font-semibold text-amber-200 sm:text-base">
              {z.subtitle}
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-amber-50/85">
              {z.desc}
            </p>

            <div className="mx-auto mt-6 grid max-w-2xl grid-cols-2 gap-2.5 text-xs font-bold text-amber-100 sm:grid-cols-4">
              {z.pills.map((pill, i) => (
                <div
                  key={i}
                  className={
                    i === 3
                      ? 'rounded-xl border border-amber-300/35 bg-amber-400/15 px-3 py-2.5 text-amber-200'
                      : 'rounded-xl border border-white/15 bg-white/10 px-3 py-2.5'
                  }
                >
                  {pill}
                </div>
              ))}
            </div>

            <div className="mt-7 flex justify-center">
              <Link
                to={getLocalizedPath('/royal-journeys', lang)}
                className="rounded-xl bg-amber-400 px-8 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#2b0b10] shadow-lg transition hover:bg-amber-300 sm:text-sm"
              >
                {z.cta}
              </Link>
            </div>
          </div>
        </div>

        {/* 10 Benefits Grid */}
        <div className="mt-12">
          <h3 className="text-center font-serif text-2xl font-bold text-[#25231F] sm:text-3xl">
            {z.whyTitle}
          </h3>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {z.benefits.map(([title, desc], idx) => {
              const Icon = ICONS[idx] || Compass;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#EFE7D9] bg-white p-4 shadow-sm transition hover:border-[#C49A32]"
                >
                  <div className="mb-2.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#4a1219] text-amber-200">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h4 className="text-xs font-extrabold text-[#4a1219]">{title}</h4>
                  <p className="mt-1 text-[11px] leading-relaxed text-stone-600">{desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Choose Package — Premium Royal Comparison Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {/* Card 1: Full 3-Service Package */}
          <div className="group flex flex-col justify-between rounded-3xl border-2 border-[#EFE7D9] bg-white p-7 sm:p-8 shadow-lg transition hover:-translate-y-1 hover:border-[#C49A32]/60 hover:shadow-xl">
            <div>
              <span className="inline-block rounded-full bg-[#EFE7D9] px-3.5 py-1 text-[10px] font-black uppercase tracking-widest text-[#4a1219]">
                3 Services
              </span>
              <h4 className="mt-3 font-serif text-2xl font-black text-[#4a1219]">{z.pkg3}</h4>
              <ul className="mt-5 space-y-2.5 text-sm font-semibold text-[#25231F]">
                {[z.pills[0], z.pills[1], z.pills[2]].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2.5 rounded-xl border border-[#EFE7D9] bg-[#F8F5EF]/70 px-4 py-2.5"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                    <span>{String(item).replace(/^[✓✨]\s*/, '')}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              to={getLocalizedPath('/royal-journeys', lang)}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#4a1219] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-amber-100 shadow-md transition hover:bg-[#5f1a23]"
            >
              {z.cta}
            </Link>
          </div>

          {/* Card 2: Full Premium 4-Service Package */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#C49A32] bg-gradient-to-br from-[#1d1410] via-[#3a1217] to-[#19130f] p-7 sm:p-8 text-white shadow-2xl transition hover:-translate-y-1">
            <div className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-amber-400/20 blur-3xl" />
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/50 bg-amber-400/20 px-3.5 py-1 text-[10px] font-black uppercase tracking-widest text-amber-200">
                <Sparkles className="h-3 w-3" />
                4 Services • Most Popular
              </span>
              <h4 className="mt-3 font-serif text-2xl font-black text-amber-300">{z.pkg4}</h4>
              <ul className="mt-5 space-y-2.5 text-sm font-semibold text-amber-50">
                {[z.pills[0], z.pills[1], z.pills[2], z.pills[3]].map((item, i) => (
                  <li
                    key={i}
                    className={`flex items-center gap-2.5 rounded-xl border px-4 py-2.5 ${
                      i === 3
                        ? 'border-amber-300/45 bg-amber-400/15 text-amber-200'
                        : 'border-white/15 bg-white/10'
                    }`}
                  >
                    {i === 3 ? (
                      <Sparkles className="h-4 w-4 shrink-0 text-amber-300" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    )}
                    <span>{String(item).replace(/^[✓✨]\s*/, '')}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              to={getLocalizedPath('/royal-journeys', lang)}
              className="relative z-10 mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#2b0b10] shadow-lg transition hover:bg-amber-300"
            >
              {z.cta}
            </Link>
          </div>
        </div>

        {/* Promise Bar */}
        <div className="mt-6 rounded-2xl border border-[#C49A32]/40 bg-white p-5 text-center shadow-sm">
          <p className="font-serif text-base font-bold text-[#4a1219] sm:text-lg">
            {z.promise}
          </p>
        </div>
      </div>
    </section>
  );
}
