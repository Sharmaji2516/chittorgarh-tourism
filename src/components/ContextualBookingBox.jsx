import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ShieldCheck, ArrowRight, BadgeCheck, Car, Compass } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getLocalizedPath } from '../config/languages';
import { trackWhatsAppClick } from '../utils/analytics';

const I18N = {
  en: {
    badge: '100% Travel Enjoyment • Zero Unnecessary Hassle',
    title: 'Ready to Book Your Chittorgarh Experience?',
    subtitle: 'Transparent pricing, verified local guides & drivers, and strict no forced shopping.',
    guide: 'Book Guide',
    taxi: 'Book Taxi',
    auto: 'Book Auto',
    combo: 'Fort Packages',
    wa: 'WhatsApp Quote',
    trust: ['No Forced Shopping', 'Transparent Pricing', 'Subsidiary of ChittorTech'],
  },
  hi: {
    badge: '100% यात्रा का आनंद • बिना किसी परेशानी के',
    title: 'अपनी चित्तौड़गढ़ यात्रा बुक करने के लिए तैयार?',
    subtitle: 'पारदर्शी किराया, सत्यापित लोकल गाइड व ड्राइवर और कोई जबरदस्ती शॉपिंग नहीं।',
    guide: 'गाइड बुक करें',
    taxi: 'टैक्सी बुक करें',
    auto: 'ऑटो बुक करें',
    combo: 'किला पैकेज',
    wa: 'व्हाट्सएप कोट',
    trust: ['कोई जबरदस्ती शॉपिंग नहीं', 'पारदर्शी किराया', 'ChittorTech की सहायक कंपनी'],
  },
  fr: {
    badge: '100% Plaisir • Zéro Tracas',
    title: 'Prêt à réserver votre visite à Chittorgarh ?',
    subtitle: 'Tarifs transparents, guides et chauffeurs vérifiés, aucun shopping forcé.',
    guide: 'Réserver Guide',
    taxi: 'Réserver Taxi',
    auto: 'Réserver Auto',
    combo: 'Forfaits Fort',
    wa: 'Devis WhatsApp',
    trust: ['Aucun shopping forcé', 'Tarifs transparents', 'Filiale de ChittorTech'],
  },
  de: {
    badge: '100% Reisevergnügen • Ohne Stress',
    title: 'Bereit, Ihren Chittorgarh-Besuch zu buchen?',
    subtitle: 'Transparente Preise, geprüfte Guides & Fahrer, kein Einkaufszwang.',
    guide: 'Guide buchen',
    taxi: 'Taxi buchen',
    auto: 'Auto buchen',
    combo: 'Fort-Pakete',
    wa: 'WhatsApp-Angebot',
    trust: ['Kein Einkaufszwang', 'Transparente Preise', 'Tochter von ChittorTech'],
  },
  it: {
    badge: '100% Divertimento • Zero Stress',
    title: 'Pronto a prenotare la tua visita a Chittorgarh?',
    subtitle: 'Prezzi trasparenti, guide e autisti verificati, nessuno shopping forzato.',
    guide: 'Prenota Guida',
    taxi: 'Prenota Taxi',
    auto: 'Prenota Auto',
    combo: 'Pacchetti Forte',
    wa: 'Preventivo WhatsApp',
    trust: ['Nessuno shopping forzato', 'Prezzi trasparenti', 'Sussidiaria di ChittorTech'],
  },
  es: {
    badge: '100% Disfrute • Cero Complicaciones',
    title: '¿Listo para reservar tu visita a Chittorgarh?',
    subtitle: 'Precios transparentes, guías y conductores verificados, sin compras forzadas.',
    guide: 'Reservar Guía',
    taxi: 'Reservar Taxi',
    auto: 'Reservar Auto',
    combo: 'Paquetes Fuerte',
    wa: 'Cotizar WhatsApp',
    trust: ['Sin compras forzadas', 'Precios transparentes', 'Filial de ChittorTech'],
  },
  ja: {
    badge: '100% 快適な旅 • 手間ゼロ',
    title: 'チットールガル観光を予約しますか？',
    subtitle: '明朗会計、認定ガイド＆ドライバー、無理なお土産立ち寄りなし。',
    guide: 'ガイド予約',
    taxi: 'タクシー予約',
    auto: 'オート予約',
    combo: '城塞パッケージ',
    wa: 'WhatsApp見積り',
    trust: ['無理な買い物なし', '明朗会計', 'ChittorTech子会社'],
  },
  he: {
    badge: '100% הנאה מהטיול • אפס דאגות',
    title: 'מוכן להזמין את הביקור בצ׳יטורגאר?',
    subtitle: 'מחירים שקופים, מדריכים ונהגים מאומתים, ללא קניות כפויות.',
    guide: 'הזמן מדריך',
    taxi: 'הזמן מונית',
    auto: 'הזמן ריקשה',
    combo: 'חבילות מבצר',
    wa: 'הצעה ב-WhatsApp',
    trust: ['ללא קניות כפויות', 'מחירים שקופים', 'חברת בת של ChittorTech'],
  },
  ar: {
    badge: 'متعة السفر 100% • بدون عناء',
    title: 'هل أنت جاهز لحجز رحلتك في تشيتورغار؟',
    subtitle: 'أسعار شفافة، مرشدون وسائقون موثوقون، وبدون تسوق إجباري.',
    guide: 'احجز مرشدًا',
    taxi: 'احجز تاكسي',
    auto: 'احجز أوتو',
    combo: 'باقات القلعة',
    wa: 'عرض واتساب',
    trust: ['بدون تسوق إجباري', 'أسعار شفافة', 'إحدى شركات ChittorTech'],
  },
};

export default function ContextualBookingBox({ source = 'content_page' }) {
  const { lang } = useLanguage();
  const t = I18N[lang] || I18N.en;
  const isRtl = lang === 'ar' || lang === 'he';

  const trackCta = (cta) => {
    try {
      if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        window.gtag('event', 'contextual_cta_click', {
          source_page: source,
          cta_name: cta,
          language: lang || 'en',
        });
      }
    } catch {
      // non-blocking analytics
    }
  };

  const VARIANT_TITLES = {
    sanwariya: {
      en: 'Peaceful Darshan, Comfortable Journey — Let Us Manage Your Travel',
      hi: 'शांत दर्शन, आरामदायक यात्रा — व्यवस्था हम संभालेंगे',
      fr: 'Darshan paisible, trajet confortable — nous gérons tout',
      de: 'Ruhiges Darshan, bequeme Reise — wir organisieren alles',
      it: 'Darshan sereno, viaggio comodo — pensiamo a tutto noi',
      es: 'Darshan tranquilo, viaje cómodo — gestionamos todo',
      ja: '穏やかな参拝と快適な移動をお手伝いします',
      he: 'דרשן שליו ונסיעה נוחה — אנחנו דואגים להכל',
      ar: 'زيارة هادئة ورحلة مريحة — نحن نرتب لك كل شيء',
    },
    bassi: {
      en: 'Explore Bassi Wildlife Sanctuary With Comfortable Travel',
      hi: 'आरामदायक यात्रा के साथ बस्सी वन्यजीव अभयारण्य घूमें',
      fr: 'Explorez la réserve de Bassi en tout confort',
      de: 'Entdecken Sie das Bassi-Wildschutzgebiet bequem',
      it: 'Esplora la riserva di Bassi in totale comfort',
      es: 'Explora el santuario de Bassi con comodidad',
      ja: '快適な移動でバッシー野生動物保護区を巡る',
      he: 'גלו את שמורת הטבע באסי בנוחות',
      ar: 'استكشف محمية باسي للحياة البرية براحة',
    },
    flavors: {
      en: 'Experience Authentic Mewari Food at Your Own Pace',
      hi: 'अपनी पसंद से प्रामाणिक मेवाड़ी स्वाद का आनंद लें',
      fr: 'Savourez la cuisine mewari authentique à votre rythme',
      de: 'Authentische Mewari-Küche in Ihrem eigenen Tempo',
      it: 'Gusta l’autentica cucina mewari al tuo ritmo',
      es: 'Disfruta la auténtica comida mewari a tu ritmo',
      ja: '自分のペースで本場のメワール料理を満喫',
      he: 'טעמו מהמטבח המווארי האותנטי בקצב שלכם',
      ar: 'تذوق المأكولات الميوارية الأصيلة على راحتك',
    },
    fort_timings: {
      en: 'Enjoy Chittorgarh Fort Without the Hassle',
      hi: 'बिना परेशानी के चित्तौड़गढ़ दुर्ग घूमें',
      fr: 'Visitez le Fort de Chittorgarh sans tracas',
      de: 'Besuchen Sie das Fort Chittorgarh stressfrei',
      it: 'Visita il Forte di Chittorgarh senza pensieri',
      es: 'Disfruta el Fuerte de Chittorgarh sin complicaciones',
      ja: '手間なく快適にチットールガル城を観光',
      he: 'תהנו ממבצר צ׳יטורגאר ללא דאגות',
      ar: 'استمتع بقلعة تشيتورغار بدون أي عناء',
    },
  };

  const getVariantTitle = () => {
    const s = String(source || '').toLowerCase();
    if (s.includes('sanwariya')) return VARIANT_TITLES.sanwariya[lang] || t.title;
    if (s.includes('bassi')) return VARIANT_TITLES.bassi[lang] || t.title;
    if (s.includes('flavors')) return VARIANT_TITLES.flavors[lang] || t.title;
    if (s.includes('fort_timings')) return VARIANT_TITLES.fort_timings[lang] || t.title;
    return t.title;
  };

  return (
    <section
      dir={isRtl ? 'rtl' : 'ltr'}
      className="my-10 overflow-hidden rounded-3xl border-2 border-[#C49A32]/50 bg-gradient-to-br from-[#1d1410] via-[#4a1219] to-[#19130f] p-6 sm:p-8 text-white shadow-xl"
    >
      <div className="mx-auto max-w-4xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/15 px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-amber-200">
          <ShieldCheck className="h-3.5 w-3.5" />
          {t.badge}
        </span>
        <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-black text-white">
          {getVariantTitle()}
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-amber-50/85">{t.subtitle}</p>

        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          {String(source || '').toLowerCase().includes('sanwariya') ? (
            <>
              <Link
                to={getLocalizedPath('/chittorgarh-to-sanwariya-seth-taxi', lang)}
                onClick={() => trackCta('sanwariya_taxi')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-[#2b0b10] hover:bg-amber-300"
              >
                <Car className="h-3.5 w-3.5" />
                {t.taxi}
              </Link>
              <Link
                to={getLocalizedPath('/chittorgarh-railway-station-taxi', lang)}
                onClick={() => trackCta('station_pickup')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300/40 bg-white/10 px-4 py-2.5 text-xs font-bold text-amber-100 hover:bg-white/20"
              >
                {lang === 'hi' ? 'रेलवे स्टेशन पिकअप' : 'Station Pickup'}
              </Link>
              <Link
                to={getLocalizedPath('/chittorgarh-bus-stand-taxi', lang)}
                onClick={() => trackCta('bus_pickup')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300/40 bg-white/10 px-4 py-2.5 text-xs font-bold text-amber-100 hover:bg-white/20"
              >
                {lang === 'hi' ? 'बस स्टैंड पिकअप' : 'Bus Stand Pickup'}
              </Link>
            </>
          ) : (
            <>
              <Link
                to={getLocalizedPath('/service/guide', lang)}
                onClick={() => trackCta('guide')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300/40 bg-white/10 px-4 py-2.5 text-xs font-bold text-amber-100 hover:bg-white/20"
              >
                <Compass className="h-3.5 w-3.5" />
                {t.guide}
              </Link>
              <Link
                to={getLocalizedPath('/service/taxi', lang)}
                onClick={() => trackCta('taxi')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300/40 bg-white/10 px-4 py-2.5 text-xs font-bold text-amber-100 hover:bg-white/20"
              >
                <Car className="h-3.5 w-3.5" />
                {t.taxi}
              </Link>
              <Link
                to={getLocalizedPath('/chittorgarh-fort-auto-rickshaw', lang)}
                onClick={() => trackCta('auto')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300/40 bg-white/10 px-4 py-2.5 text-xs font-bold text-amber-100 hover:bg-white/20"
              >
                {t.auto}
              </Link>
              <Link
                to={getLocalizedPath('/royal-journeys', lang)}
                onClick={() => trackCta('combo')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-[#2b0b10] hover:bg-amber-300"
              >
                {t.combo}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </>
          )}
          <a
            href={`https://wa.me/917597451057?text=${encodeURIComponent(`Namaste! I am inquiring from ${source} (${lang}) on VisitChittorgarh.in.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackCta('whatsapp');
              trackWhatsAppClick(`contextual_${source}`);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-700"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            {t.wa}
          </a>
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-[11px] font-semibold text-amber-200/90">
          {t.trust.map((item, i) => (
            <span key={i} className="inline-flex items-center gap-1">
              <BadgeCheck className="h-3.5 w-3.5" />
              {item}
            </span>
          ))}
        </div>

        {/* Legal Auto Capacity & Key Zero-Headache Note (All 9 Languages) */}
        <p className="mx-auto mt-3 max-w-2xl text-[10px] sm:text-[11px] text-amber-50/75 leading-relaxed">
          {({
            en: 'Verified drivers • Entry ticket & parking assistance • Restroom & refreshment breaks • Family & senior-friendly. Multiple auto-rickshaws are arranged as required per legally permitted passenger capacity. Tickets/parking/tolls apply per selected package.',
            hi: 'सत्यापित ड्राइवर • प्रवेश टिकट व पार्किंग सहायता • उचित विराम • परिवार व वरिष्ठ नागरिकों के अनुकूल। आवश्यकतानुसार कानूनी रूप से अनुमत क्षमता के अनुसार एकाधिक ऑटो-रिक्शा की व्यवस्था की जाती है। टिकट/पार्किंग/टोल शुल्क पैकेज में अलग से स्पष्ट किए जाते हैं।',
            fr: 'Chauffeurs vérifiés • Assistance billets & parking • Pauses toilettes & rafraîchissements • Adapté aux familles et seniors. Plusieurs auto-rickshaws sont prévus selon la capacité légale autorisée. Billets/parking/péages selon le forfait choisi.',
            de: 'Geprüfte Fahrer • Hilfe bei Tickets & Parken • Toiletten- & Erfrischungspausen • Familien- & seniorenfreundlich. Bei Bedarf werden mehrere Auto-Rikschas gemäß gesetzlich zulässiger Kapazität bereitgestellt. Tickets/Parken/Maut je nach Paket.',
            it: 'Autisti verificati • Assistenza biglietti & parcheggio • Pause bagno e ristoro • Adatto a famiglie e anziani. Più auto-rickshaw vengono predisposti secondo la capacità legale consentita. Biglietti/parcheggio/pedaggi in base al pacchetto.',
            es: 'Conductores verificados • Asistencia en entradas y aparcamiento • Pausas de descanso • Apto para familias y mayores. Se disponen varios auto-rickshaws según la capacidad legal permitida. Entradas/parking/peajes según el paquete.',
            ja: '認定ドライバー • 入場券・駐車場サポート • 休憩対応 • ご家族・シニア歓迎。法定乗車定員に基づき必要に応じて複数台のオートリクシャーを手配します。チケット・駐車料金・通行料は選択プランによります。',
            he: 'נהגים מאומתים • סיוע בכרטיסים וחניה • הפסקות שירותים ורענון • מתאים למשפחות ומבוגרים. ריבוי אוטו-ריקשות יתואם לפי הקיבולת החוקית המותרת. כרטיסים/חניה/אגרות בהתאם לחבילה.',
            ar: 'سائقون موثوقون • مساعدة في التذاكر والمواقف • استراحات للراحة والمرطبات • مناسب للعائلات وكبار السن. يتم ترتيب عدة مركبات أوتو ريكشو حسب السعة القانونية المسموح بها. التذاكر/المواقف/الرسوم حسب الباقة المختارة.',
          })[lang] ||
            'Verified drivers • Entry ticket & parking assistance • Restroom & refreshment breaks • Family & senior-friendly. Multiple auto-rickshaws are arranged as required per legally permitted passenger capacity. Tickets/parking/tolls apply per selected package.'}
        </p>
      </div>
    </section>
  );
}

