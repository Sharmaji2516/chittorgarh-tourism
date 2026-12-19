import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle2,
  Scale,
  Receipt,
  Ban,
  Compass,
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  AlertCircle,
  ChevronDown,
  Lock,
  ExternalLink,
  Car,
  UserCheck,
  Hotel,
  Sparkles,
  ArrowRight,
  FileCheck2,
  Send,
  Award,
  Headphones,
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';
import { getLocalizedPath } from '../config/languages';
import { SITE_URL, buildBreadcrumbSchema } from '../utils/seoHelpers';
import { trackWhatsAppClick, trackPhoneCallClick } from '../utils/analytics';

const VERIFIED_WHATSAPP_NUMBER = '917597451057';
const VERIFIED_PHONE_DISPLAY = '+91 75974 51057';
const VERIFIED_EMAIL = 'visitchittorgarh@gmail.com';

const COMPLAINT_CATEGORIES = [
  'Forced Shopping',
  'Overcharging',
  'Misleading Shopping Recommendations',
  'Unauthorized Commission Demands',
  'Fake or Misleading Guides',
  'Taxi-Related Complaints',
  'Hotel or Accommodation Concerns',
  'Misleading Tour Packages',
  'Harassment or Inappropriate Behaviour',
  'Other Tourism-Related Concerns',
];

const TOURIST_RIGHTS = [
  {
    num: '01',
    title: 'RIGHT TO REFUSE',
    desc: 'You can refuse any shopping recommendation from a driver, guide, or intermediary.',
    icon: Ban,
  },
  {
    num: '02',
    title: 'FREEDOM TO CHOOSE',
    desc: 'Select your own shopping destinations, markets, and local artisans at your pace.',
    icon: Compass,
  },
  {
    num: '03',
    title: 'PRICE TRANSPARENCY',
    desc: 'Ask for exact product and service prices clearly before confirming any purchase.',
    icon: Scale,
  },
  {
    num: '04',
    title: 'REQUEST A BILL',
    desc: 'Always ask for a proper purchase receipt with shop details and return terms.',
    icon: Receipt,
  },
  {
    num: '05',
    title: 'NO UNAPPROVED STOPS',
    desc: 'Your agreed sightseeing itinerary should not be diverted without your consent.',
    icon: MapPin,
  },
  {
    num: '06',
    title: 'NO UNAUTHORIZED PAYMENTS',
    desc: 'Confirm all taxi, guide, and package charges in advance before paying.',
    icon: Lock,
  },
];

const COMMITMENTS = [
  'We do not intentionally arrange forced shopping stops in agreed itineraries.',
  'We do not require customers to purchase from particular shops.',
  'We aim to provide transparent information about our travel services.',
  'We communicate agreed charges before booking confirmation.',
  "We respect customers' freedom of choice.",
  'We encourage feedback and complaints.',
  'We review concerns involving service providers associated with our arrangements.',
  'We cooperate with relevant authorities where appropriate.',
];

const SAFETY_FAQS = [
  {
    q: 'Do I have to purchase products from shops recommended by a driver or guide?',
    a: 'No. You are free to refuse any shopping recommendation. You are never obligated to visit or buy from any shop.',
  },
  {
    q: 'What should I do if someone pressures me into visiting a shop?',
    a: 'Clearly communicate that you do not wish to visit. If you feel unsafe, move to a safe public location and contact the appropriate authorities.',
  },
  {
    q: 'How can I avoid overpaying?',
    a: 'Compare prices, check product quality, confirm rates in advance, and request a proper bill before purchasing.',
  },
  {
    q: 'What if I experience a problem during a Visit Chittorgarh-arranged journey?',
    a: 'Contact our support team directly on WhatsApp (+91 7597451057) or email (visitchittorgarh@gmail.com) and share the relevant trip details.',
  },
  {
    q: 'Where can I report a consumer complaint?',
    a: 'Contact the National Consumer Helpline at 1915 or visit its official website at https://consumerhelpline.gov.in/.',
  },
  {
    q: 'What if I experience online payment fraud?',
    a: 'Contact 1930 immediately and report the incident through the official National Cyber Crime Reporting Portal at https://cybercrime.gov.in/.',
  },
];

const TouristSafetyPage = () => {
  const { lang } = useLanguage();
  const location = useLocation();
  const [openFaq, setOpenFaq] = useState(0);

  const [formData, setFormData] = useState({
    incidentDate: '',
    incidentLocation: '',
    category: COMPLAINT_CATEGORIES[0],
    description: '',
    providerDetails: '',
    amountInvolved: '',
    customerName: '',
    contactNumber: '',
  });
  const [formError, setFormError] = useState('');
  const [previewMessage, setPreviewMessage] = useState('');

  useEffect(() => {
    if (location.hash === '#report-concern') {
      const el = document.getElementById('report-concern');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
      }
    }
  }, [location.hash]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormError('');
  };

  const buildConcernMessage = () => {
    const lines = [
      '*Visit Chittorgarh — Tourist Safety Concern*',
      '',
      `*Incident Date:* ${formData.incidentDate}`,
      `*Location:* ${formData.incidentLocation.trim()}`,
      `*Category:* ${formData.category}`,
      `*Description:* ${formData.description.trim()}`,
    ];

    if (formData.providerDetails.trim()) {
      lines.push(`*Shop / Agency / Guide / Driver:* ${formData.providerDetails.trim()}`);
    }
    if (formData.amountInvolved.trim()) {
      lines.push(`*Approximate Amount:* ${formData.amountInvolved.trim()}`);
    }
    if (formData.customerName.trim()) {
      lines.push(`*Name:* ${formData.customerName.trim()}`);
    }
    if (formData.contactNumber.trim()) {
      lines.push(`*Contact Number:* ${formData.contactNumber.trim()}`);
    }

    lines.push('', '_Submitted via visitchittorgarh.in/tourist-safety_');
    return lines.join('\n');
  };

  const handlePreviewConcern = (e) => {
    e.preventDefault();
    if (!formData.incidentDate) {
      setFormError('Please select the incident date.');
      return;
    }
    if (!formData.incidentLocation.trim()) {
      setFormError('Please enter the incident location.');
      return;
    }
    if (!formData.description.trim() || formData.description.trim().length < 10) {
      setFormError('Please provide a brief description of the incident (at least 10 characters).');
      return;
    }
    setFormError('');
    setPreviewMessage(buildConcernMessage());
  };

  const handleOpenWhatsApp = () => {
    const msg = previewMessage || buildConcernMessage();
    trackWhatsAppClick('tourist_safety_concern_report');
    const url = `https://api.whatsapp.com/send?phone=${VERIFIED_WHATSAPP_NUMBER}&text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const breadcrumbItems = [
    { label: 'Home', to: getLocalizedPath('/', lang) },
    { label: 'Tourist Safety & Protection' },
  ];

  const pageSchema = [
    buildBreadcrumbSchema(breadcrumbItems),
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Tourist Safety in Chittorgarh | Visit Chittorgarh',
      url: `${SITE_URL}/tourist-safety`,
      description:
        'Planning to visit Chittorgarh Fort? Learn about tourist safety, forced shopping awareness, transparent travel services and how to report tourism-related concerns with Visit Chittorgarh.',
      publisher: {
        '@type': 'Organization',
        name: 'Visit Chittorgarh (A Subsidiary of ChittorTech)',
        url: SITE_URL,
        parentOrganization: {
          '@type': 'Organization',
          name: 'ChittorTech',
          url: 'https://chittortech.in/',
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: SAFETY_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#25231F] pt-20 sm:pt-24 pb-24">
      <SEOHead
        title="Tourist Safety in Chittorgarh | Visit Chittorgarh"
        description="Planning to visit Chittorgarh Fort? Learn about tourist safety, forced shopping awareness, transparent travel services and how to report tourism-related concerns with Visit Chittorgarh."
        canonical={getLocalizedPath('/tourist-safety', lang)}
        ogImage="/home-banner/fort-1.jpg"
        ogImageAlt="Chittorgarh Fort heritage ramparts — Safe and transparent tourism with Visit Chittorgarh"
        schema={pageSchema}
      />

      {/* Full-Bleed Heritage Hero */}
      <header className="relative overflow-hidden bg-[#1C1A17] text-white border-b-2 border-[#C49A32]/50">
        <img
          src="/home-banner/fort-1.jpg"
          alt="Chittorgarh Fort UNESCO World Heritage citadel welcoming travellers safely"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C1A17]/85 via-[#1C1A17]/75 to-[#1C1A17]" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-[11px] font-black uppercase tracking-[0.2em]">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Tourist Safety &amp; Protection Initiative</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black leading-tight max-w-4xl mx-auto">
            TRAVEL WITH TRUST.{' '}
            <span className="text-[#E5C378]">EXPLORE CHITTORGARH WITH CONFIDENCE.</span>
          </h1>

          <p className="text-xs sm:text-sm md:text-base font-bold uppercase tracking-[0.18em] text-white/85 max-w-2xl mx-auto">
            NO FORCED SHOPPING • NO HIDDEN CHARGES • YOUR JOURNEY, YOUR CHOICE
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            {[
              'Zero Compulsory Shopping',
              'Upfront Agreed Pricing',
              'Rajasthan Govt Approved Startup',
            ].map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-[11px] font-semibold text-white/95"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#E5C378]" /> {pill}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="#report-concern"
              className="px-6 py-3.5 bg-[#C49A32] hover:bg-[#b08728] text-[#1C1A17] rounded-xl text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 shadow-lg transition-all"
            >
              <AlertCircle className="w-4 h-4" />
              Report a Concern
            </a>
            <a
              href={`https://api.whatsapp.com/send?phone=${VERIFIED_WHATSAPP_NUMBER}&text=${encodeURIComponent(
                'Namaste Visit Chittorgarh Support Team, I need assistance regarding tourist safety / travel arrangements.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('tourist_safety_hero_wa')}
              className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 shadow-lg transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              Contact Support Team
            </a>
          </div>
        </div>
      </header>

      {/* Sticky-style Quick Jump Pills */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-5 relative z-20">
        <div className="bg-white rounded-2xl border border-[#EFE7D9] shadow-lg p-2.5 sm:p-3 flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
          <a href="#shopping-awareness" className="px-3.5 py-2 rounded-xl bg-[#F8F5EF] hover:bg-[#EFE7D9] text-[#25231F] transition-colors">
            Shopping Awareness
          </a>
          <a href="#tourist-rights" className="px-3.5 py-2 rounded-xl bg-[#F8F5EF] hover:bg-[#EFE7D9] text-[#25231F] transition-colors">
            Your 6 Rights
          </a>
          <a href="#our-commitments" className="px-3.5 py-2 rounded-xl bg-[#F8F5EF] hover:bg-[#EFE7D9] text-[#25231F] transition-colors">
            Our Commitments
          </a>
          <a href="#report-concern" className="px-3.5 py-2 rounded-xl bg-[#FFF8E7] border border-[#C49A32]/60 text-[#A65F3D] hover:bg-[#EFE7D9] transition-colors">
            Report a Concern
          </a>
          <a href="#official-helplines" className="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 hover:bg-emerald-100 transition-colors">
            Helplines (1915 / 1930)
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 space-y-12 sm:space-y-16">
        {/* Section 1 – Welcome */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-[#EFE7D9] shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4 text-center">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#A65F3D] bg-[#EFE7D9] px-3.5 py-1.5 rounded-full">
                <Award className="w-3.5 h-3.5" /> Official Commitment
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#25231F]">
                YOUR SAFETY. OUR COMMITMENT.
              </h2>
              <p className="text-sm sm:text-base text-[#25231F]/80 leading-relaxed">
                Visit Chittorgarh believes tourism should be safe, transparent and enjoyable for everyone. We are a tourism subsidiary of{' '}
                <a
                  href="https://chittortech.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#A65F3D] underline underline-offset-4 hover:text-[#C49A32]"
                >
                  ChittorTech
                </a>
                , a Rajasthan Government Approved Startup.
              </p>
              <p className="text-sm sm:text-base text-[#25231F]/80 leading-relaxed">
                We aim to promote responsible tourism, reliable travel arrangements and informed travel decisions. We encourage every traveller to understand common tourism-related risks and make independent choices.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#C49A32]/35 shadow-md bg-[#1C1A17] text-white">
                <img
                  src="/assets/images/fort_generated.webp"
                  alt="Authentic heritage sightseeing at Chittorgarh Fort with transparent local travel support"
                  loading="lazy"
                  className="w-full h-48 sm:h-56 object-cover"
                />
                <div className="p-4 flex items-center gap-3 bg-[#25231F]">
                  <img
                    src="/chittortech_logo.webp"
                    alt="ChittorTech Parent Company Logo"
                    loading="lazy"
                    className="w-10 h-10 rounded-lg object-contain bg-white p-1 shrink-0"
                  />
                  <div className="text-xs">
                    <p className="font-bold text-[#E5C378]">Visit Chittorgarh</p>
                    <p className="text-white/75">A Subsidiary of ChittorTech • Rajasthan Govt Approved Startup</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2 – Shopping Awareness */}
        <section id="shopping-awareness" className="scroll-mt-24 bg-white rounded-3xl p-6 sm:p-10 border-2 border-[#C49A32]/35 shadow-md space-y-6 text-center">
          <div className="max-w-3xl mx-auto space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A65F3D] bg-[#EFE7D9] px-3.5 py-1.5 rounded-full inline-block">
              Traveller Awareness
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#25231F]">
              BE AWARE OF FORCED SHOPPING &amp; OVERCHARGING.
            </h2>
            <p className="text-sm text-[#25231F]/80 leading-relaxed">
              Reported concerns in popular tourist destinations, including Chittorgarh, can involve:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-xs sm:text-sm text-[#25231F]/90">
            {[
              'Tourists being taken to selected commercial establishments.',
              'Pressure to purchase sarees, textiles, quilts and handicrafts.',
              'Potentially inflated product prices.',
              'Misleading product descriptions.',
              'Undisclosed commissions influencing recommendations.',
              'Customers feeling uncomfortable refusing purchases.',
            ].map((point, i) => (
              <div
                key={i}
                className="flex items-start gap-2.5 bg-[#F8F5EF] p-4 rounded-2xl border border-[#EFE7D9]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#A65F3D] shrink-0 mt-0.5" />
                <span className="leading-relaxed font-medium">{point}</span>
              </div>
            ))}
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#FFF8E7] to-[#FDF0D5] border-2 border-[#C49A32] text-[#25231F]">
            <p className="text-xs sm:text-base font-black uppercase tracking-wide text-[#25231F]">
              YOU ARE NOT REQUIRED TO BUY ANYTHING FROM A SHOP RECOMMENDED BY A DRIVER OR GUIDE.
            </p>
            <p className="text-xs sm:text-sm text-[#25231F]/80 mt-1.5 leading-relaxed">
              Always check product prices, quality, bills and return conditions before purchasing. Many local drivers, guides, and shopkeepers work honestly—make informed choices based on your own comfort.
            </p>
          </div>
        </section>

        {/* Section 3 – Your Tourist Rights */}
        <section id="tourist-rights" className="scroll-mt-24 space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-900 bg-emerald-100/80 border border-emerald-300 px-4 py-1.5 rounded-full inline-block mb-3">
              Know Your Rights
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-black text-[#25231F]">
              YOUR TOURIST RIGHTS
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TOURIST_RIGHTS.map((right) => {
              const Icon = right.icon;
              return (
                <div
                  key={right.title}
                  className="bg-white rounded-2xl p-6 border border-[#EFE7D9] border-t-4 border-t-[#C49A32] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-black text-[#C49A32] tracking-widest">{right.num}</span>
                  </div>
                  <h3 className="text-sm font-black uppercase tracking-wider text-[#25231F]">
                    {right.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#25231F]/75 leading-relaxed">
                    {right.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 4 – How Visit Chittorgarh Protects Your Travel Experience */}
        <section id="our-commitments" className="scroll-mt-24 bg-gradient-to-br from-[#1C1A17] via-[#25231F] to-[#2B241D] text-white rounded-3xl p-6 sm:p-10 border border-[#C49A32]/40 shadow-2xl space-y-6">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E5C378] block mb-2">
              Our 8-Point Service Commitment
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-white">
              HOW VISIT CHITTORGARH PROTECTS YOUR TRAVEL EXPERIENCE
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {COMMITMENTS.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#C49A32]/50 transition-colors"
              >
                <span className="w-7 h-7 rounded-full bg-[#C49A32] text-[#1C1A17] text-xs font-black flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>

          <p className="text-xs text-white/70 border-t border-white/10 pt-4 leading-relaxed">
            <strong className="text-[#E5C378]">Transparency Note:</strong> Visit Chittorgarh is a private tourism venture (a subsidiary of ChittorTech) and not a police department or government enforcement agency. For law-enforcement or statutory matters, travellers should contact local police or official government helplines directly.
          </p>
        </section>

        {/* Section 5 – Authentic Tourism Services */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-[#EFE7D9] shadow-sm space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4 text-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A65F3D] bg-[#EFE7D9] px-3.5 py-1.5 rounded-full inline-block">
                Transparent Travel Desk
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#25231F]">
                AUTHENTIC INFORMATION. TRANSPARENT SERVICES. RESPONSIBLE TOURISM.
              </h2>
              <p className="text-sm text-[#25231F]/80 leading-relaxed">
                Confirm service availability, provider credentials, and starting charges in advance before booking any of our local arrangements:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                {[
                  { label: 'Taxi & Transportation', to: '/service/taxi', icon: Car },
                  { label: 'Local Sightseeing & Fort Tours', to: '/chittorgarh-1-day-tour', icon: Compass },
                  { label: 'Tour Guides', to: '/service/guide', icon: UserCheck },
                  { label: 'Customized Tour Packages', to: '/royal-journeys', icon: Sparkles },
                  { label: 'Accommodation Assistance', to: '/stays', icon: Hotel },
                  { label: 'Intercity & Rajasthan Travel', to: '/destinations-and-routes', icon: MapPin },
                ].map((srv) => {
                  const Icon = srv.icon;
                  return (
                    <NavLink
                      key={srv.label}
                      to={getLocalizedPath(srv.to, lang)}
                      className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-[#F8F5EF] hover:bg-[#EFE7D9] border border-[#EFE7D9] hover:border-[#C49A32] font-semibold text-[#25231F] transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-[#A65F3D] shrink-0" />
                        {srv.label}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C49A32] shrink-0" />
                    </NavLink>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl overflow-hidden border border-[#EFE7D9] shadow-md">
                <img
                  src="/home-banner/fort-2.jpg"
                  alt="Safe tourist taxi and guided heritage experience in Chittorgarh"
                  loading="lazy"
                  className="w-full h-56 object-cover"
                />
              </div>
              <div className="p-4 rounded-2xl bg-[#FFF8E7] border border-[#C49A32]/50 text-xs text-[#25231F]/85 leading-relaxed">
                <strong className="text-[#25231F]">Booking Clarity:</strong> All rates are shared upfront as starting prices (tolls and parking extra as applicable), and provider credentials are confirmed prior to arrival.
              </div>
            </div>
          </div>
        </section>

        {/* Section 6 – FAQ */}
        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C49A32] bg-[#EFE7D9] px-4 py-1.5 rounded-full inline-block mb-3">
              Common Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#25231F]">
              Tourist Safety &amp; Rights FAQs
            </h2>
          </div>

          <div className="space-y-3">
            {SAFETY_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="bg-white rounded-2xl border border-[#EFE7D9] overflow-hidden shadow-sm">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 hover:bg-[#F8F5EF]/60 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <h3 className="text-sm sm:text-base font-serif font-bold text-[#25231F]">{faq.q}</h3>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C49A32] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-2 border-t border-[#EFE7D9]/70 text-xs sm:text-sm text-[#25231F]/80 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Part 5 – Report a Tourist Safety Concern */}
        <section id="report-concern" className="scroll-mt-24 bg-white rounded-3xl border-2 border-[#C49A32] shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-[#1C1A17] via-[#2B241D] to-[#1C1A17] px-6 py-5 sm:px-10 sm:py-6 border-b border-[#C49A32]/50 text-center space-y-1.5">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-emerald-300 mb-1">
                <FileCheck2 className="w-3.5 h-3.5 text-emerald-400" /> Direct Support Desk
              </span>
              <h2 className="text-xl sm:text-3xl font-serif font-black text-white">
                REPORT A TOURIST SAFETY CONCERN
              </h2>
            </div>
            <p className="text-xs text-[#E5C378] font-semibold">
              Preview your report before sending directly on WhatsApp.
            </p>
          </div>

          <div className="p-6 sm:p-10 space-y-6">
            <p className="text-xs sm:text-sm text-[#25231F]/80 text-center max-w-2xl mx-auto">
              Your experience matters. Help us promote safer and more responsible tourism by reporting genuine concerns.
            </p>

            <form onSubmit={handlePreviewConcern} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#25231F]/80 mb-1.5">
                  Incident Date *
                </label>
                <input
                  type="date"
                  name="incidentDate"
                  value={formData.incidentDate}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#EFE7D9] focus:border-[#C49A32] focus:outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#25231F]/80 mb-1.5">
                  Incident Location *
                </label>
                <input
                  type="text"
                  name="incidentLocation"
                  value={formData.incidentLocation}
                  onChange={handleChange}
                  placeholder="e.g., Near Chittorgarh Fort Gate / Market / Hotel"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#EFE7D9] focus:border-[#C49A32] focus:outline-none text-sm"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#25231F]/80 mb-1.5">
                  Complaint Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#EFE7D9] focus:border-[#C49A32] focus:outline-none text-sm"
                >
                  {COMPLAINT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#25231F]/80 mb-1.5">
                  Description of Incident *
                </label>
                <textarea
                  name="description"
                  rows={4}
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe what happened clearly so our support desk can review..."
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#EFE7D9] focus:border-[#C49A32] focus:outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#25231F]/80 mb-1.5">
                  Shop / Agency / Guide / Driver Details (Optional)
                </label>
                <input
                  type="text"
                  name="providerDetails"
                  value={formData.providerDetails}
                  onChange={handleChange}
                  placeholder="Name, vehicle number, or shop name if known"
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#EFE7D9] focus:border-[#C49A32] focus:outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#25231F]/80 mb-1.5">
                  Approximate Amount Involved (Optional)
                </label>
                <input
                  type="text"
                  name="amountInvolved"
                  value={formData.amountInvolved}
                  onChange={handleChange}
                  placeholder="e.g., ₹1,500"
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#EFE7D9] focus:border-[#C49A32] focus:outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#25231F]/80 mb-1.5">
                  Customer Name (Optional)
                </label>
                <input
                  type="text"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#EFE7D9] focus:border-[#C49A32] focus:outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#25231F]/80 mb-1.5">
                  Contact Number (Optional)
                </label>
                <input
                  type="tel"
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#EFE7D9] focus:border-[#C49A32] focus:outline-none text-sm"
                />
              </div>

              {formError && (
                <div className="md:col-span-2 p-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-semibold">
                  {formError}
                </div>
              )}

              <div className="md:col-span-2 flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2">
                <button
                  type="submit"
                  className="px-7 py-3.5 bg-[#25231F] hover:bg-[#3B3731] text-white rounded-xl text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 transition-colors shadow-md"
                >
                  <FileCheck2 className="w-4 h-4 text-[#DFBA5A]" />
                  Review Concern Message
                </button>
              </div>
            </form>

            {previewMessage && (
              <div className="p-5 rounded-2xl bg-[#F8F5EF] border-2 border-emerald-600/40 space-y-4">
                <h3 className="text-sm font-black uppercase tracking-wider text-emerald-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  Preview Your Message Before Sending
                </h3>
                <pre className="whitespace-pre-wrap text-xs sm:text-sm font-sans text-[#25231F] bg-white p-4 rounded-xl border border-[#EFE7D9]">
                  {previewMessage}
                </pre>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleOpenWhatsApp}
                    className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 shadow-md transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    Send via WhatsApp Support
                  </button>
                  <span className="text-[11px] text-[#25231F]/70">
                    Clicking above opens WhatsApp with your drafted message. It does not register an official police or government complaint.
                  </span>
                </div>
              </div>
            )}

            <div className="p-4 rounded-2xl bg-[#F8F5EF] border border-[#EFE7D9] text-xs text-[#25231F]/75 leading-relaxed flex items-start gap-3">
              <Lock className="w-4 h-4 text-[#A65F3D] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#25231F]">Privacy &amp; Data Notice:</strong> This form prepares a private message directly on your device for WhatsApp support—no personal details or allegations are stored in any public database or displayed on this website.
              </div>
            </div>
          </div>
        </section>

        {/* Part 6 – Official Support & Helplines */}
        <section id="official-helplines" className="scroll-mt-24 space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#A65F3D] bg-[#EFE7D9] px-4 py-1.5 rounded-full mb-3">
              <Headphones className="w-3.5 h-3.5" /> Support &amp; Statutory Channels
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#25231F]">
              Official Support &amp; Government Helplines
            </h2>
            <p className="text-xs sm:text-sm text-[#25231F]/75 mt-1.5">
              The appropriate reporting channel depends on the nature of your complaint. Visit Chittorgarh is not a police department or government enforcement agency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-center">
            <div className="bg-white rounded-2xl p-6 border border-[#EFE7D9] border-t-4 border-t-[#C49A32] shadow-sm space-y-3">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#A65F3D]">
                Travel Arrangement Support
              </span>
              <h3 className="text-lg font-serif font-bold text-[#25231F]">VISIT CHITTORGARH SUPPORT</h3>
              <div className="space-y-2 text-xs sm:text-sm text-[#25231F]/80">
                <a
                  href="tel:+917597451057"
                  onClick={() => trackPhoneCallClick('tourist_safety_support_call')}
                  className="flex items-center gap-2 font-bold hover:text-[#A65F3D]"
                >
                  <Phone className="w-4 h-4 text-[#C49A32]" /> {VERIFIED_PHONE_DISPLAY}
                </a>
                <a
                  href={`mailto:${VERIFIED_EMAIL}`}
                  className="flex items-center gap-2 font-semibold hover:text-[#A65F3D]"
                >
                  <Mail className="w-4 h-4 text-[#C49A32]" /> {VERIFIED_EMAIL}
                </a>
                <p className="text-xs text-[#25231F]/65 pt-1">
                  Website: https://www.visitchittorgarh.in/
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[#EFE7D9] border-t-4 border-t-emerald-600 shadow-sm space-y-3">
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-800">
                Consumer Disputes &amp; Overcharging
              </span>
              <h3 className="text-lg font-serif font-bold text-[#25231F]">NATIONAL CONSUMER HELPLINE</h3>
              <a href="tel:1915" className="text-3xl font-black text-emerald-700 block hover:underline">
                1915
              </a>
              <a
                href="https://consumerhelpline.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A65F3D] hover:underline"
              >
                https://consumerhelpline.gov.in/ <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[#EFE7D9] border-t-4 border-t-[#A65F3D] shadow-sm space-y-3">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#A65F3D]">
                Online &amp; UPI Payment Fraud
              </span>
              <h3 className="text-lg font-serif font-bold text-[#25231F]">CYBER FINANCIAL FRAUD HELPLINE</h3>
              <a href="tel:1930" className="text-3xl font-black text-[#A65F3D] block hover:underline">
                1930
              </a>
              <a
                href="https://cybercrime.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A65F3D] hover:underline"
              >
                https://cybercrime.gov.in/ <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default TouristSafetyPage;
