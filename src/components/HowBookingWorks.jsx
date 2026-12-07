import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  MessageCircle,
  Phone,
  CheckCircle2,
  ClipboardList,
  Car,
  Award,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getLocalizedPath } from '../config/languages';
import { trackWhatsAppClick, trackPhoneCallClick } from '../utils/analytics';

const STEPS = [
  {
    num: '01',
    title: 'Share Your Trip Details',
    desc: 'Send your pickup point, destination, travel date, and number of travelers on WhatsApp or via our Trip Form.',
    icon: ClipboardList,
  },
  {
    num: '02',
    title: 'Get Clear Starting Quote',
    desc: 'Receive a transparent quote in rupees with vehicle options. Tolls & parking are clearly stated upfront as extra where applicable.',
    icon: Sparkles,
  },
  {
    num: '03',
    title: 'Instant WhatsApp Confirmation',
    desc: 'Confirm your pickup schedule directly with our local Chittorgarh desk—no middlemen or hidden app commissions.',
    icon: CheckCircle2,
  },
  {
    num: '04',
    title: 'Doorstep Pickup & Smooth Tour',
    desc: 'Your verified chauffeur or District Tourism Approved / Local Guide meets you on time at your hotel, station, or fort gate.',
    icon: Car,
  },
];

/**
 * Reusable 4-step booking reassurance + Taxi & Guide Combo upsell section.
 */
const HowBookingWorks = ({
  source = 'service_page',
  showCombo = true,
  isComboPage = false,
}) => {
  const { lang } = useLanguage();

  const handleComboWa = () => {
    const msg =
      `*Taxi + Guide Combo Package Enquiry*\n` +
      `• *Source:* ${source}\n\n` +
      `Hello Visit Chittorgarh! I would like a combined quote for a Private Cab + District Tourism Approved / Local Guide for my Chittorgarh trip. Please share starting rates and availability.`;
    trackWhatsAppClick(`${source}_combo_wa`, 'Taxi + Guide Combo');
    window.open(
      `https://wa.me/917597451057?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="space-y-10 my-10">
      {/* 4-Step How Booking Works */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-[#EFE7D9] shadow-heritage">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#A65F3D] bg-[#EFE7D9] px-4 py-1.5 rounded-full inline-block mb-2">
            Simple &amp; Transparent Process
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#25231F]">
            How Booking Works
          </h2>
          <p className="text-xs sm:text-sm text-[#25231F]/70 mt-1.5">
            Four clear steps from your first WhatsApp message to doorstep pickup in Chittorgarh.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((st) => {
            const Icon = st.icon;
            return (
              <div
                key={st.num}
                className="bg-[#FCFAF6] rounded-2xl p-5 border border-[#EFE7D9] flex flex-col justify-between relative"
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#EFE7D9] flex items-center justify-center text-[#C49A32] shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-black font-mono text-[#A65F3D] bg-[#EFE7D9]/70 px-2.5 py-1 rounded-lg">
                      STEP {st.num}
                    </span>
                  </div>
                  <h3 className="text-sm font-serif font-bold text-[#25231F] mb-1.5">
                    {st.title}
                  </h3>
                  <p className="text-xs text-[#25231F]/75 leading-relaxed">{st.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Taxi + Guide Combo Section */}
      {showCombo && (
        <section className="rounded-3xl bg-gradient-to-br from-[#1C1A17] via-[#2B241D] to-[#171411] text-white p-7 sm:p-10 border-2 border-[#C49A32]/70 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] bg-[#C49A32]/20 text-[#E5C378] border border-[#C49A32]/40">
                <Award className="w-3.5 h-3.5" /> Most Popular Sightseeing Bundle
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-black text-white">
                Taxi + District Tourism Approved / Local Guide Combo
              </h2>
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                Coordinate your private AC cab (or budget Auto Rickshaw) together with a knowledgeable{' '}
                <strong>District Tourism Approved / Local Guide</strong> through one WhatsApp desk—avoiding gate confusion across Chittorgarh Fort&apos;s 700-acre circuit.
              </p>
              <p className="text-[11px] font-semibold text-[#E5C378]">
                Starting Price – Tolls &amp; Parking Extra (as applicable). Entry tickets &amp; meals excluded unless requested.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <button
                onClick={handleComboWa}
                className="px-6 py-3.5 bg-[#128C7E] hover:bg-[#075E54] text-white font-black rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95"
              >
                <MessageCircle className="w-4 h-4" /> Book Combo on WhatsApp
              </button>
              <div className="flex items-center gap-2">
                {!isComboPage && (
                  <NavLink
                    to={getLocalizedPath('/chittorgarh-taxi-and-guide-package', lang)}
                    className="flex-1 px-4 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold rounded-xl text-[11px] uppercase tracking-wider inline-flex items-center justify-center gap-1.5"
                  >
                    View Combo <ArrowRight className="w-3.5 h-3.5" />
                  </NavLink>
                )}
                <a
                  href="tel:+917597451057"
                  onClick={() => trackPhoneCallClick(`${source}_combo_call`)}
                  className="flex-1 px-4 py-3 bg-[#C49A32] hover:bg-[#b08728] text-[#1C1A17] font-black rounded-xl text-[11px] uppercase tracking-wider inline-flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" /> Call Desk
                </a>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default HowBookingWorks;

