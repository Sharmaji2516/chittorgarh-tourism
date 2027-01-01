import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { getLocalizedPath } from '../config/languages';

const COPY = {
  en: ['Planning your visit? Book a ', 'verified local guide', ', ', 'private AC taxi', ', or ', 'auto-rickshaw tour', '.'],
  hi: ['यात्रा की योजना बना रहे हैं? ', 'सत्यापित लोकल गाइड', ', ', 'प्राइवेट एसी टैक्सी', ' या ', 'ऑटो-रिक्शा टूर', ' बुक करें।'],
  fr: ['Vous planifiez votre visite ? Réservez un ', 'guide local vérifié', ', un ', 'taxi AC privé', ' ou un ', 'tour en auto-rickshaw', '.'],
  de: ['Planen Sie Ihren Besuch? Buchen Sie einen ', 'geprüften lokalen Guide', ', ein ', 'privates AC-Taxi', ' oder eine ', 'Auto-Rikscha-Tour', '.'],
  it: ['Stai pianificando la visita? Prenota una ', 'guida locale verificata', ', un ', 'taxi AC privato', ' o un ', 'tour in auto-rickshaw', '.'],
  es: ['¿Planificas tu visita? Reserva un ', 'guía local verificado', ', un ', 'taxi AC privado', ' o un ', 'tour en auto-rickshaw', '.'],
  ja: ['ご訪問を予定されていますか？', '認定現地ガイド', '、', '専用ACタクシー', '、または', 'オートリクシャー観光', 'をご予約ください。'],
  he: ['מתכננים ביקור? הזמינו ', 'מדריך מקומי מאומת', ', ', 'מונית ממוזגת פרטית', ' או ', 'סיור באוטו-ריקשה', '.'],
  ar: ['هل تخطط لزيارتك؟ احجز ', 'مرشدًا محليًا موثوقًا', ' أو ', 'تاكسي خاص مكيف', ' أو ', 'جولة أوتو ريكشو', '.'],
};

export default function InlineBookingTip() {
  const { lang } = useLanguage();
  const c = COPY[lang] || COPY.en;
  return (
    <p className="my-4 text-xs sm:text-sm leading-relaxed text-[#25231F]/85">
      {c[0]}
      <Link to={getLocalizedPath('/service/guide', lang)} className="font-bold text-[#4a1219] underline decoration-[#C49A32] underline-offset-2 hover:text-[#A65F3D]">
        {c[1]}
      </Link>
      {c[2]}
      <Link to={getLocalizedPath('/service/taxi', lang)} className="font-bold text-[#4a1219] underline decoration-[#C49A32] underline-offset-2 hover:text-[#A65F3D]">
        {c[3]}
      </Link>
      {c[4]}
      <Link to={getLocalizedPath('/chittorgarh-fort-auto-rickshaw', lang)} className="font-bold text-[#4a1219] underline decoration-[#C49A32] underline-offset-2 hover:text-[#A65F3D]">
        {c[5]}
      </Link>
      {c[6]}
    </p>
  );
}

