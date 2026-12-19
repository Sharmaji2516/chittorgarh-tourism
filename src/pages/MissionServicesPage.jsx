import React from 'react';
import { ShieldCheck, HeartHandshake, Car, Map, Hotel, UtensilsCrossed, ChevronRight, Coffee, Camera, Award, Compass, MessageCircle, Phone } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { trackWhatsAppClick, trackPhoneCallClick } from '../utils/analytics';

import { useLanguage } from '../context/LanguageContext';
import { getLocalizedPath } from '../config/languages';

const MISSION_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Visit Chittorgarh — Tourism Services & Guide Council",
    "description": "Authorized local guides, certified tourist assistance, fort walkthroughs, sanitized cab fleet and curated Rajasthan experiences.",
    "url": "https://www.visitchittorgarh.in/mission-services",
    "image": "https://www.visitchittorgarh.in/Fort.webp",
    "telephone": "+91-7597451057",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Chittaurgarh",
      "addressRegion": "Rajasthan",
      "postalCode": "312021",
      "addressCountry": "IN"
    }
  }
];

const MissionServicesPage = () => {
    const { lang } = useLanguage();
    const triggerPlanTrip = () => {
        window.dispatchEvent(new CustomEvent('openTripPlannerModal'));
    };

    const coreServices = [
        { title: "Authorized Heritage Tour Guides", desc: "Govt. certified historians fluent in English & Hindi.", icon: Map, link: "/service/guide" },
        { title: "Private Cab & Taxi Transfers", desc: "Sanitized AC Sedans, Innova Crysta & Tempo Travellers.", icon: Car, link: "/service/taxi" },
        { title: "Heritage Haveli Accommodations", desc: "Curated palace-view boutique hotels and royal stays.", icon: Hotel, link: "/stays" },
        { title: "Mewari Dining Reservations", desc: "Authentic Dal Baati Churma cooked in pure desi ghee.", icon: UtensilsCrossed, link: "/flavors" },
        { title: "Fort Photo Sessions", desc: "Professional portraits against monumental sandstone arches.", icon: Camera, link: "/service/photographer" },
        { title: "Custom Tour Itineraries", desc: "Tailored 1-day, 2-day & pilgrimage road trip packages.", icon: Compass, link: "/royal-journeys" }
    ];

    return (
        <div id="about-us" className="min-h-screen bg-[#F8F5EF] text-[#25231F] pt-28 pb-24">
            <SEOHead
                title="About Us & Tourism Mission | Visit Chittorgarh"
                description="Learn about Visit Chittorgarh's mission: promoting authentic Mewar heritage, empowering certified local guides, and providing safe, transparent tourism experiences."
                canonical={getLocalizedPath('/about', lang)}
                keywords="About Visit Chittorgarh, Chittorgarh tourism mission, certified guides Chittorgarh, heritage tourism"
                schema={MISSION_SCHEMA}
            />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Hero Showcase Card with Official Logo */}
                <div className="bg-gradient-to-b from-white via-[#FCFAF6] to-[#F8F5EF] rounded-3xl p-8 sm:p-14 border border-[#C49A32]/35 shadow-xl mb-14 text-center">
                    {/* Official Emblem Logo */}
                    <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-5 p-2.5 bg-white rounded-3xl border border-[#EFE7D9] shadow-md flex items-center justify-center">
                        <img
                            src="/chittorgarh-tourism-logo.webp"
                            alt="Visit Chittorgarh Official Heritage Emblem"
                            width={80}
                            height={80}
                            className="w-full h-full object-contain filter contrast-105"
                        />
                    </div>

                    <div className="inline-flex items-center gap-2 bg-[#C49A32]/10 border border-[#C49A32]/30 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] text-[#C49A32] mb-4">
                        <Award className="w-4 h-4 text-[#C49A32]" />
                        <span>Official Tourism &amp; Heritage Portal</span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl font-serif font-black text-[#25231F] mb-4 max-w-2xl mx-auto">
                        Our Heritage Mission
                    </h1>

                    <p className="text-sm sm:text-base text-[#25231F]/75 leading-relaxed font-light max-w-2xl mx-auto mb-8">
                        Dedicated to preserving the dignified history of Chittorgarh, empowering certified local guides, and connecting travelers with genuine Mewari hospitality.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
                        <a
                            href="https://wa.me/917597451057?text=Namaste%20Visit%20Chittorgarh!%20I%20would%20like%20to%20know%20more%20about%20your%20services."
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackWhatsAppClick('about_whatsapp')}
                            className="w-full sm:w-auto px-7 py-3.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-2xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25 transition-transform active:scale-95"
                        >
                            <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
                            <span>Connect on WhatsApp</span>
                        </a>
                        <a
                            href="tel:+917597451057"
                            onClick={() => trackPhoneCallClick('about_call')}
                            className="w-full sm:w-auto px-7 py-3.5 bg-white hover:bg-[#F8F5EF] text-[#25231F] border border-[#EFE7D9] rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-colors"
                        >
                            <Phone className="w-4 h-4 text-[#C49A32]" />
                            <span>Call Concierge: +91 75974 51057</span>
                        </a>
                    </div>
                </div>

                {/* Mission Narrative Card */}
                <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#EFE7D9] shadow-heritage mb-16">
                    <div className="max-w-3xl mx-auto space-y-6 text-sm text-[#25231F]/80 leading-relaxed">
                        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#25231F]">
                            Preserving Stories of Courage, Honoring Local Hospitality
                        </h2>
                        <p>
                            Chittorgarh is revered across India as the cradle of Rajputana valor, the realm of Maharana Kumbha, Maharana Sanga, the poetess saint Meera Bai, and the supreme sacrifice of Queen Padmini. Yet for decades, travelers visiting the sprawling 700-acre fort struggled with unauthorized touts, fragmented transport, and unreliable information.
                        </p>
                        <p>
                            <strong>Visit Chittorgarh</strong> was created to offer a transparent, digital-first tourism platform. We bridge the gap between discerning cultural travelers and certified local professionals.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-center">
                            <div className="p-4 bg-[#F8F5EF] rounded-2xl border border-[#EFE7D9]">
                                <span className="font-serif text-2xl font-bold text-[#C49A32] block">100%</span>
                                <span className="text-xs text-[#25231F]/70">Verified Partners</span>
                            </div>
                            <div className="p-4 bg-[#F8F5EF] rounded-2xl border border-[#EFE7D9]">
                                <span className="font-serif text-2xl font-bold text-[#A65F3D] block">Zero</span>
                                <span className="text-xs text-[#25231F]/70">Hidden Commissions</span>
                            </div>
                            <div className="p-4 bg-[#F8F5EF] rounded-2xl border border-[#EFE7D9]">
                                <span className="font-serif text-2xl font-bold text-[#526B50] block">24/7</span>
                                <span className="text-xs text-[#25231F]/70">Local Ground Support</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PART OF THE CHITTORTECH BUSINESS GROUP */}
                <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#C49A32]/35 shadow-sm mb-16">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-6">
                        <div className="flex items-center gap-4">
                            <img
                                src="/chittortech_logo.webp"
                                alt="ChittorTech Parent Company Official Logo"
                                loading="lazy"
                                className="w-14 h-14 rounded-2xl object-contain bg-[#F8F5EF] p-2 border border-[#EFE7D9] shrink-0"
                            />
                            <div>
                                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A65F3D] block">
                                    PART OF THE CHITTORTECH BUSINESS GROUP
                                </span>
                                <h2 className="text-2xl font-serif font-bold text-[#25231F]">
                                    VISIT CHITTORGARH — A Subsidiary of ChittorTech
                                </h2>
                            </div>
                        </div>
                        <NavLink
                            to={getLocalizedPath('/tourist-safety', lang)}
                            className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold uppercase tracking-wider hover:border-[#C49A32] transition-colors shrink-0"
                        >
                            Tourist Safety Initiative →
                        </NavLink>
                    </div>

                    <div className="space-y-3 text-sm text-[#25231F]/80 leading-relaxed max-w-4xl">
                        <p>
                            Visit Chittorgarh is a tourism venture of <strong>ChittorTech</strong>, a business group focused on technology, innovation, business development and regional opportunities. Through Visit Chittorgarh, we aim to promote Rajasthan&apos;s heritage and responsible tourism.
                        </p>
                        <p>
                            Our wider business group also includes <strong>Rajasthan Organics</strong> (A Brand from the ChittorTech Business Group), dedicated to authentic Rajasthani homemade pickles, amla products and amla murabba, moringa powder, traditional spices and regional food products. Together, our ventures represent our commitment to customer trust, quality, innovation and the promotion of Rajasthan.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3 mt-5">
                        <a
                            href="https://chittortech.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2.5 rounded-xl bg-[#25231F] hover:bg-[#3B3731] text-white text-xs font-bold transition-colors"
                        >
                            Visit Parent Company: chittortech.in ↗
                        </a>
                        <a
                            href="https://www.rajasthanorganics.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2.5 rounded-xl bg-[#F8F5EF] hover:bg-[#EFE7D9] border border-[#EFE7D9] text-[#25231F] text-xs font-bold transition-colors"
                        >
                            Group Brand: rajasthanorganics.in ↗
                        </a>
                    </div>
                </div>

                {/* Services Grid */}
                <div className="mb-16">
                    <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#25231F] mb-8 text-center">
                        Comprehensive Tourism Services
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {coreServices.map((srv, idx) => (
                            <NavLink
                                key={idx}
                                to={srv.link}
                                className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EFE7D9] shadow-heritage hover:border-[#C49A32] transition-all flex flex-col justify-between group"
                            >
                                <div>
                                    <div className="w-12 h-12 rounded-2xl bg-[#C49A32]/10 border border-[#C49A32]/25 flex items-center justify-center text-[#C49A32] mb-5 group-hover:scale-110 transition-transform">
                                        <srv.icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-lg font-serif font-bold text-[#25231F] group-hover:text-[#A65F3D] transition-colors mb-2">
                                        {srv.title}
                                    </h3>
                                    <p className="text-xs text-[#25231F]/70 leading-relaxed mb-4">
                                        {srv.desc}
                                    </p>
                                </div>
                                <span className="text-xs font-bold text-[#C49A32] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                    Explore Service →
                                </span>
                            </NavLink>
                        ))}
                    </div>
                </div>

                {/* Direct Connect Callout */}
                <div className="bg-[#25231F] text-white rounded-3xl p-8 sm:p-12 text-center flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
                    <div className="text-center sm:text-left">
                        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#C49A32] block mb-1">
                            Visit Chittorgarh Desk
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">
                            Have Questions or Partnership Inquiries?
                        </h3>
                        <p className="text-xs sm:text-sm text-white/70 max-w-xl">
                            Reach our Chittorgarh concierge team directly via phone, WhatsApp, or email.
                        </p>
                    </div>

                    <div className="flex gap-3">
                        <a
                            href="tel:+917597451057"
                            onClick={() => trackPhoneCallClick('mission_call')}
                            className="px-6 py-3.5 bg-[#C49A32] hover:bg-[#b08728] text-white rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md"
                        >
                            <Phone className="w-4 h-4" /> Call Desk
                        </a>
                        <button
                            onClick={triggerPlanTrip}
                            className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 border border-white/20"
                        >
                            <Compass className="w-4 h-4" /> Plan Trip
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MissionServicesPage;
