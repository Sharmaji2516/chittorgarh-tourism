import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Award, MessageCircle } from 'lucide-react';
import { trackWhatsAppClick } from '../utils/analytics';

const VERIFIED_WA_LINK =
  'https://wa.me/917597451057?text=Namaste!%20I%20would%20like%20to%20plan%20a%20tour%20to%20Chittorgarh%20Fort.%20Please%20share%20details.';

const BANNER_IMAGES = [
  { src: '/home-banner/fort-1.jpg', alt: 'Chittorgarh Fort Panoramic View 1' },
  { src: '/home-banner/udaipur-1.jpg', alt: 'Udaipur Heritage View 1' },
  { src: '/home-banner/sanwariya-1.jpg', alt: 'Sanwariya Seth Temple Chittorgarh' },
  { src: '/home-banner/fort-2.jpg', alt: 'Chittorgarh Fort Heritage View 2' },
  { src: '/home-banner/udaipur-2.jpg', alt: 'Udaipur Heritage View 2' },
  { src: '/home-banner/fort-3.jpg', alt: 'Chittorgarh Fort Architecture View 3' },
  { src: '/home-banner/udaipur-3.jpg', alt: 'Udaipur Lake & Palace View 3' },
  { src: '/home-banner/fort-4.jpg', alt: 'Chittorgarh Fort View 4' },
  { src: '/home-banner/udaipur-4.jpg', alt: 'Udaipur Heritage View 4' },
  { src: '/home-banner/udaipur-5.jpg', alt: 'Udaipur Lake View 5' },
  { src: '/home-banner/udaipur-6.jpg', alt: 'Udaipur Royal View 6' },
];

const Hero = () => {
  const { t, lang } = useLanguage();
  const heroT = t.hero || {};
  const statsT = heroT.stats || {};
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-advance banner slider every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % BANNER_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="relative w-full bg-[#1C1A17] overflow-hidden pt-[68px] sm:pt-[96px]">
      {/* ─── 1. Full-Width Automatic Image Slider (No Text / No Dots / Full Uncropped) ─── */}
      <section
        aria-label="Home Page Banner Carousel"
        className="relative w-full h-[74vh] sm:h-[82vh] lg:h-[86vh] bg-[#1C1A17] overflow-hidden"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={BANNER_IMAGES[currentSlide].src}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Ambient blurred backdrop so portrait/landscape photos fill width cleanly without cropping */}
            <div
              aria-hidden="true"
              style={{ backgroundImage: `url('${BANNER_IMAGES[currentSlide].src}')` }}
              className="absolute inset-0 bg-cover bg-center blur-2xl scale-110 opacity-60"
            />
            <img
              src={BANNER_IMAGES[currentSlide].src}
              alt={BANNER_IMAGES[currentSlide].alt}
              draggable={false}
              fetchPriority={currentSlide === 0 ? 'high' : 'auto'}
              decoding="async"
              className="relative z-10 w-full h-full object-contain object-center select-none"
            />
          </motion.div>
        </AnimatePresence>
      </section>

      {/* ─── 2. Existing Homepage Hero Content (Below Image Slider) ─── */}
      <div className="relative w-full bg-gradient-to-b from-[#1C1A17] via-[#25231F] to-[#1C1A17] text-white border-t border-[#C49A32]/25">
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
          {/* Heritage Badge */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] mb-4 sm:mb-6 shadow-sm"
          >
            <Award className="w-3.5 h-3.5 text-[#DFBA5A] shrink-0" />
            <span className="truncate">
              {heroT.badge ||
                (lang === 'hi'
                  ? 'यूनेस्को विश्व धरोहर स्थल • राजस्थान'
                  : 'UNESCO World Heritage Site • Rajasthan')}
            </span>
          </motion.div>

          {/* Main H1 Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl xs:text-4xl sm:text-6xl md:text-7xl font-serif font-black tracking-tight leading-[1.1] mb-3 sm:mb-6 drop-shadow-lg"
          >
            {heroT.title || (lang === 'hi' ? 'चित्तौड़गढ़' : 'Visit Chittorgarh')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base xs:text-lg sm:text-2xl font-serif italic text-[#DFBA5A] mb-3 sm:mb-6 max-w-3xl mx-auto drop-shadow-sm"
          >
            {heroT.subtitle ||
              (lang === 'hi'
                ? 'शौर्य, बलिदान और अमर गौरव की पावन धरा'
                : 'The Citadel of Valor, Sacrifice & Eternal Glory')}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-xs xs:text-sm sm:text-base md:text-lg text-white/90 max-w-2xl mx-auto font-light leading-relaxed mb-6 sm:mb-10 drop-shadow-sm"
          >
            {heroT.desc ||
              (lang === 'hi'
                ? 'भारत के सबसे बड़े दुर्ग का भ्रमण करें राजस्थान सरकार अधिकृत गाइड, चुनिंदा हेरिटेज होटल, सैनिटाइज्ड निजी टैक्सी और प्रामाणिक मेवाड़ी आतिथ्य के साथ।'
                : "Experience India's largest fort with authorized Mewari historians, curated heritage stays, sanitized private taxi transfers & genuine local hospitality.")}
          </motion.p>

          {/* Prominent WhatsApp CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full max-w-md mx-auto"
          >
            <a
              href={VERIFIED_WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('hero_wa_btn')}
              className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold uppercase tracking-wider text-xs sm:text-sm rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2.5 border border-emerald-400/30 min-h-[48px]"
            >
              <MessageCircle className="w-5 h-5 fill-white/20" />
              <span>
                {heroT.cta ||
                  (lang === 'hi'
                    ? 'व्हाट्सएप टूर डेस्क पर पूछताछ करें'
                    : 'Inquire on WhatsApp Tour Desk')}
              </span>
            </a>
          </motion.div>

          {/* Trust Indicators Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 sm:mt-12 p-3 sm:p-5 rounded-2xl sm:rounded-3xl bg-black/35 backdrop-blur-md border border-white/15 grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 text-center max-w-3xl mx-auto"
          >
            <div className="flex flex-col items-center gap-0.5 p-1.5 rounded-xl bg-white/5">
              <span className="font-serif text-lg sm:text-2xl font-bold text-[#DFBA5A]">
                700+
              </span>
              <span className="text-[9px] sm:text-[11px] text-white/80 uppercase tracking-wider">
                {statsT.acres ||
                  (lang === 'hi' ? 'एकड़ दुर्ग' : 'Acres Citadel')}
              </span>
            </div>
            <div className="flex flex-col items-center gap-0.5 p-1.5 rounded-xl bg-white/5">
              <span className="font-serif text-lg sm:text-2xl font-bold text-[#DFBA5A]">
                100%
              </span>
              <span className="text-[9px] sm:text-[11px] text-white/80 uppercase tracking-wider">
                {statsT.guides ||
                  (lang === 'hi' ? 'अधिकृत गाइड' : 'Govt. Guides')}
              </span>
            </div>
            <div className="flex flex-col items-center gap-0.5 p-1.5 rounded-xl bg-white/5">
              <span className="font-serif text-lg sm:text-2xl font-bold text-[#DFBA5A]">
                24/7
              </span>
              <span className="text-[9px] sm:text-[11px] text-white/80 uppercase tracking-wider">
                {statsT.support ||
                  (lang === 'hi' ? 'स्थानीय सहायता' : 'Ground Support')}
              </span>
            </div>
            <div className="flex flex-col items-center gap-0.5 p-1.5 rounded-xl bg-white/5">
              <span className="font-serif text-lg sm:text-2xl font-bold text-[#DFBA5A]">
                4.9★
              </span>
              <span className="text-[9px] sm:text-[11px] text-white/80 uppercase tracking-wider">
                {statsT.rating ||
                  (lang === 'hi' ? 'पर्यटक रेटिंग' : 'Traveler Rating')}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
