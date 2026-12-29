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

const BENEFITS = [
  { icon: Compass, title: 'Complete Tour Arrangement', desc: 'Your guide, Auto Rickshaw and applicable tickets coordinated together by our team.' },
  { icon: Car, title: 'Transportation Ready for You', desc: 'Booked Auto Rickshaw waits during planned sightseeing — no searching again and again.' },
  { icon: ShieldCheck, title: 'Your Guide Will Be Ready', desc: 'Assigned Government-Approved guide accompanies you on schedule.' },
  { icon: Clock, title: 'No Unnecessary Waiting', desc: 'Pre-coordinated schedule minimizes delays and confusion.' },
  { icon: Ticket, title: 'Pre-Arranged Monument Tickets', desc: 'Included fort entry tickets arranged in advance (subject to entry rules).' },
  { icon: Sparkles, title: 'Light & Sound Show Arrangement', desc: 'Arranged in advance when you choose the Full Premium 4-Service Package.' },
  { icon: CheckCircle2, title: 'No Forced Shopping Stops', desc: 'Pure heritage sightseeing — no unwanted detours or shopping pressure.' },
  { icon: ShieldCheck, title: 'Transparent Pricing', desc: 'Know your exact fixed package price before booking — zero surprises.' },
  { icon: Clock, title: 'Comfortable & Relaxed Sightseeing', desc: 'Explore Chittorgarh Fort at an easy, organized pace.' },
  { icon: Headphones, title: 'Booking Assistance & Coordination', desc: 'Guide, transport, meeting point & ticket details shared after advance verification.' },
];

export default function ZeroHassleFortSection() {
  return (
    <section className="bg-[#F8F5EF] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Header (Centered, No Photo, Luxury Card) */}
        <div className="overflow-hidden rounded-3xl border-2 border-[#C49A32]/50 bg-gradient-to-br from-[#1d1410] via-[#4a1219] to-[#19130f] px-6 py-10 text-center text-white shadow-2xl sm:px-12 sm:py-14">
          <div className="mx-auto max-w-3xl">
            <span className="inline-block rounded-full border border-amber-300/45 bg-amber-400/15 px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-200">
              Rajasthani Combo • Instant Trip Estimate
            </span>
            <h2 className="mt-4 font-serif text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
              Plan Your Trip &amp; Check Estimate Very Easily!
            </h2>
            <p className="mt-2.5 text-sm font-semibold text-amber-200 sm:text-base">
              Book Your Tour. Relax. Enjoy Chittorgarh!
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-amber-50/85">
              Build your own <strong>Rajasthani Combo</strong> in seconds — choose Tour Guide, Auto Rickshaw, Fort Entry Tickets, and Light &amp; Sound Show, and get your exact live price estimate before booking.
            </p>

            <div className="mx-auto mt-6 grid max-w-2xl grid-cols-2 gap-2.5 text-xs font-bold text-amber-100 sm:grid-cols-4">
              <div className="rounded-xl border border-white/15 bg-white/10 px-3 py-2.5">✓ Tour Guide</div>
              <div className="rounded-xl border border-white/15 bg-white/10 px-3 py-2.5">✓ Auto Rickshaw</div>
              <div className="rounded-xl border border-white/15 bg-white/10 px-3 py-2.5">✓ Fort Tickets</div>
              <div className="rounded-xl border border-amber-300/35 bg-amber-400/15 px-3 py-2.5 text-amber-200">✨ Light &amp; Sound</div>
            </div>

            <div className="mt-7 flex justify-center">
              <Link
                to="/royal-journeys"
                className="rounded-xl bg-amber-400 px-8 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#2b0b10] shadow-lg transition hover:bg-amber-300 sm:text-sm"
              >
                Open Rajasthani Combo Calculator
              </Link>
            </div>
          </div>
        </div>

        {/* 10 Benefits Grid */}
        <div className="mt-12">
          <h3 className="text-center font-serif text-2xl font-bold text-[#25231F] sm:text-3xl">
            Why Book Our Tour Package?
          </h3>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {BENEFITS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl border border-[#EFE7D9] bg-white p-4 shadow-sm transition hover:border-[#C49A32]"
              >
                <div className="mb-2.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#4a1219] text-amber-200">
                  <Icon className="h-4 w-4" />
                </div>
                <h4 className="text-xs font-extrabold text-[#4a1219]">{title}</h4>
                <p className="mt-1 text-[11px] leading-relaxed text-stone-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Choose Package + Separate Cab Note */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[#EFE7D9] bg-white p-6 shadow-sm">
            <h4 className="font-serif text-lg font-bold text-[#4a1219]">Full 3-Service Package</h4>
            <ul className="mt-2.5 space-y-1.5 text-sm text-stone-700">
              <li>✓ Tour Guide</li>
              <li>✓ Auto Rickshaw Transportation</li>
              <li>✓ Chittorgarh Fort Entry Tickets</li>
            </ul>
          </div>
          <div className="rounded-2xl border-2 border-[#C49A32]/60 bg-[#25231F] p-6 text-white shadow-sm">
            <h4 className="font-serif text-lg font-bold text-amber-300">Full Premium 4-Service Package</h4>
            <ul className="mt-2.5 space-y-1.5 text-sm text-amber-50">
              <li>✓ Tour Guide</li>
              <li>✓ Auto Rickshaw Transportation</li>
              <li>✓ Chittorgarh Fort Entry Tickets</li>
              <li>✓ Light &amp; Sound Show Tickets</li>
            </ul>
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-stone-600">
          <strong>Separate Cab / Taxi Service:</strong> Cab or Taxi transportation is not included in these two Auto Rickshaw packages. Customers who require a Cab or Taxi can request it separately with independent availability and pricing.
        </p>

        {/* Promise Bar */}
        <div className="mt-6 rounded-2xl border border-[#C49A32]/40 bg-white p-5 text-center shadow-sm">
          <p className="font-serif text-base font-bold text-[#4a1219] sm:text-lg">
            &ldquo;Your Visit Should Be About Enjoying Chittorgarh, Not Managing Travel Arrangements.&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
}

