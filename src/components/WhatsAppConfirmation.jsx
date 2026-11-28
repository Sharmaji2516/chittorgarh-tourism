import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, RotateCcw } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const CONFIRMATION_I18N = {
  en: {
    badge: 'Enquiry Sent Successfully',
    thankYou: 'Thank You',
    subtitle: 'Your enquiry has been sent to our WhatsApp concierge. Our team will respond shortly.',
    openWa: 'Open WhatsApp Chat',
    reset: 'Send Another Enquiry',
  },
  hi: {
    badge: 'पूछताछ सफलतापूर्वक भेजी गई',
    thankYou: 'धन्यवाद',
    subtitle: 'आपकी पूछताछ हमारे व्हाट्सएप कंसीयर्ज को भेज दी गई है। हमारी टीम शीघ्र उत्तर देगी।',
    openWa: 'व्हाट्सएप चैट खोलें',
    reset: 'एक और पूछताछ भेजें',
  },
  it: {
    badge: 'Richiesta Inviata con Successo',
    thankYou: 'Grazie',
    subtitle: 'La tua richiesta è stata inviata al nostro concierge WhatsApp. Il nostro team risponderà a breve.',
    openWa: 'Apri Chat WhatsApp',
    reset: 'Invia un’Altra Richiesta',
  },
  fr: {
    badge: 'Demande Envoyée avec Succès',
    thankYou: 'Merci',
    subtitle: 'Votre demande a été transmise à notre conciergerie WhatsApp. Notre équipe vous répondra rapidement.',
    openWa: 'Ouvrir WhatsApp',
    reset: 'Envoyer une Autre Demande',
  },
  de: {
    badge: 'Anfrage Erfolgreich Gesendet',
    thankYou: 'Vielen Dank',
    subtitle: 'Ihre Anfrage wurde an unseren WhatsApp-Concierge gesendet. Unser Team meldet sich in Kürze.',
    openWa: 'WhatsApp-Chat Öffnen',
    reset: 'Weitere Anfrage Senden',
  },
  es: {
    badge: 'Consulta Enviada con Éxito',
    thankYou: 'Gracias',
    subtitle: 'Tu consulta ha sido enviada a nuestro concierge de WhatsApp. Nuestro equipo responderá pronto.',
    openWa: 'Abrir Chat de WhatsApp',
    reset: 'Enviar Otra Consulta',
  },
  ja: {
    badge: 'お問い合わせ送信完了',
    thankYou: 'ありがとうございます',
    subtitle: 'お問い合わせ内容をWhatsAppコンシェルジュへ送信しました。担当者よりまもなくご連絡いたします。',
    openWa: 'WhatsAppチャットを開く',
    reset: '別のお問い合わせを送る',
  },
  he: {
    badge: 'הפנייה נשלחה בהצלחה',
    thankYou: 'תודה רבה',
    subtitle: 'הפנייה שלכם נשלחה לצוות הווטסאפ שלנו. נחזור אליכם בהקדם.',
    openWa: 'פתיחת צ\'אט בווטסאפ',
    reset: 'שליחת פנייה נוספת',
  },
  ar: {
    badge: 'تم إرسال الاستفسار بنجاح',
    thankYou: 'شكراً لك',
    subtitle: 'تم إرسال استفسارك إلى فريق الواتساب لدينا. سيتواصل معك فريقنا قريباً.',
    openWa: 'فتح محادثة واتساب',
    reset: 'إرسال استفسار آخر',
  },
};

/**
 * Reusable animated green-tick confirmation view for all WhatsApp enquiry forms.
 */
const WhatsAppConfirmation = ({
  name = '',
  waUrl = 'https://wa.me/917597451057',
  subtitle,
  summary = [],
  onReset,
  resetLabel,
  dark = false,
}) => {
  const { lang } = useLanguage();
  const location = useLocation();

  const activeLang = useMemo(() => {
    const seg = location.pathname.split('/').filter(Boolean)[0];
    if (seg && CONFIRMATION_I18N[seg]) return seg;
    return CONFIRMATION_I18N[lang] ? lang : 'en';
  }, [location.pathname, lang]);

  const ui = CONFIRMATION_I18N[activeLang] || CONFIRMATION_I18N.en;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="text-center py-5 sm:py-7 px-3 sm:px-5 space-y-5"
    >
      {/* Animated Green Tick */}
      <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: [1, 1.28, 1], opacity: [0.45, 0.12, 0.45] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 rounded-full bg-emerald-400"
        />
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 280, damping: 18, delay: 0.05 }}
          className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 text-white flex items-center justify-center shadow-xl shadow-emerald-600/30 relative z-10"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-9 h-9 stroke-white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <motion.path
              d="M5 13l4 4L19 7"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, delay: 0.2, ease: 'easeOut' }}
            />
          </svg>
        </motion.div>
      </div>

      {/* Heading & Message */}
      <div>
        <span
          className={`inline-block text-[10px] font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full mb-2.5 border ${
            dark
              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
          }`}
        >
          {ui.badge}
        </span>
        <h3
          className={`text-2xl font-serif font-black mb-1.5 ${
            dark ? 'text-white' : 'text-[#25231F]'
          }`}
        >
          {ui.thankYou}{name ? `, ${name}` : ''}!
        </h3>
        <p
          className={`text-xs sm:text-sm max-w-md mx-auto leading-relaxed ${
            dark ? 'text-white/75' : 'text-[#25231F]/75'
          }`}
        >
          {subtitle || ui.subtitle}
        </p>
      </div>

      {/* Summary Box */}
      {summary.length > 0 && (
        <div
          className={`rounded-2xl p-4 max-w-md mx-auto text-left text-xs space-y-2 border ${
            dark
              ? 'bg-white/5 border-white/10 text-white/85'
              : 'bg-[#FCFAF6] border-[#EFE7D9] text-[#25231F]'
          }`}
        >
          {summary.map((row, idx) => (
            <div key={idx} className="flex items-center justify-between gap-3">
              <span className={dark ? 'text-white/55' : 'text-[#25231F]/60'}>
                {row.label}:
              </span>
              <span className="font-bold text-right truncate max-w-[65%]">
                {row.value}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Clean Single-Line Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto px-6 py-3.5 bg-[#128C7E] hover:bg-[#075E54] text-white font-black rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95 whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 fill-white text-[#128C7E] shrink-0" />
          <span>{ui.openWa}</span>
        </a>
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className={`w-full sm:w-auto px-5 py-3.5 font-bold rounded-2xl text-xs uppercase tracking-wider border flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
              dark
                ? 'bg-white/5 hover:bg-white/15 text-white border-white/15'
                : 'bg-[#F8F5EF] hover:bg-[#EFE7D9] text-[#25231F] border-[#EFE7D9]'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span>{resetLabel || ui.reset}</span>
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default WhatsAppConfirmation;
