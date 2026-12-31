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

        {/* Choose Package */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[#EFE7D9] bg-white p-6 shadow-sm">
            <h4 className="font-serif text-lg font-bold text-[#4a1219]">{z.pkg3}</h4>
            <ul className="mt-2.5 space-y-1.5 text-sm text-stone-700">
              <li>{z.pills[0]}</li>
              <li>{z.pills[1]}</li>
              <li>{z.pills[2]}</li>
            </ul>
          </div>
          <div className="rounded-2xl border-2 border-[#C49A32]/60 bg-[#25231F] p-6 text-white shadow-sm">
            <h4 className="font-serif text-lg font-bold text-amber-300">{z.pkg4}</h4>
            <ul className="mt-2.5 space-y-1.5 text-sm text-amber-50">
              <li>{z.pills[0]}</li>
              <li>{z.pills[1]}</li>
              <li>{z.pills[2]}</li>
              <li>{z.pills[3]}</li>
            </ul>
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
