import React from 'react';
import { NavLink } from 'react-router-dom';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getLocalizedPath } from '../config/languages';

/**
 * Compact, non-intrusive Tourist Safety badge linking to /tourist-safety
 */
const TouristSafetyBadge = ({ className = '', dark = false }) => {
  const { lang } = useLanguage();

  return (
    <div className={`flex justify-center ${className}`}>
      <NavLink
        to={getLocalizedPath('/tourist-safety', lang)}
        className={`inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full border text-[11px] font-bold tracking-wider uppercase transition-all shadow-sm ${
          dark
            ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200 hover:border-[#C49A32] hover:text-white'
            : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:border-[#C49A32] hover:bg-[#FFFDF8]'
        }`}
      >
        <ShieldCheck className={`w-4 h-4 shrink-0 ${dark ? 'text-emerald-400' : 'text-emerald-700'}`} />
        <span>NO FORCED SHOPPING | TRANSPARENT TRAVEL | TOURIST FIRST</span>
        <ArrowRight className={`w-3.5 h-3.5 shrink-0 ${dark ? 'text-[#DFBA5A]' : 'text-[#A65F3D]'}`} />
      </NavLink>
    </div>
  );
};

export default TouristSafetyBadge;

