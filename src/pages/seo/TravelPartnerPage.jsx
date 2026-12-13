import React, { useState, useMemo, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Briefcase,
  GraduationCap,
  Users,
  Bus,
  Car,
  Award,
  Hotel,
  Landmark,
  Ticket,
  ClipboardCheck,
  MessageCircle,
  Phone,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Send,
  ShieldCheck,
  Sparkles,
  FileText,
  Download,
  Eye,
} from 'lucide-react';
import SEOHead from '../../components/SEOHead';
import WhatsAppConfirmation from '../../components/WhatsAppConfirmation';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedPath } from '../../config/languages';
import { trackWhatsAppClick, trackPhoneCallClick } from '../../utils/analytics';
import { saveBookingToFirebase } from '../../lib/firebase';

const WHATSAPP_NUMBER = '917597451057';

const COUNTRY_CODES = [
  { code: '+91', label: '🇮🇳 +91' },
  { code: '+972', label: '🇮🇱 +972' },
  { code: '+1', label: '🇺🇸 +1' },
  { code: '+44', label: '🇬🇧 +44' },
  { code: '+33', label: '🇫🇷 +33' },
  { code: '+49', label: '🇩🇪 +49' },
  { code: '+39', label: '🇮🇹 +39' },
  { code: '+81', label: '🇯🇵 +81' },
  { code: '+34', label: '🇪🇸 +34' },
  { code: '+971', label: '🇦🇪 +971' },
  { code: '+61', label: '🇦🇺 +61' },
  { code: '+65', label: '🇸🇬 +65' },
  { code: 'OTHER', label: '🌐 +...' },
];

const SERVICES = [
  {
    title: 'Transportation & Tourist Vehicles',
    icon: Car,
    points: [
      'Sedan Cars & SUV Vehicles (Ertiga / Innova)',
      'Tempo Travellers & Tourist Buses',
      'Group Transportation & Local Pickup/Drop',
      'Customized Vehicle Arrangements',
    ],
  },
  {
    title: 'Professional Tour Guides',
    icon: Award,
    points: [
      'District Tourism Approved / Local Guides',
      'Historical Chittorgarh Fort Tours',
      'Educational & Student Group Guides',
      'Private & Group Guide Arrangements',
    ],
  },
  {
    title: 'Hotel & Accommodation',
    icon: Hotel,
    points: [
      'Budget, Standard & Premium Hotels',
      'Group Hotel Bookings & Family Stays',
      'School & College Group Accommodation',
      'Customized Stay Arrangements',
    ],
  },
  {
    title: 'Chittorgarh Sightseeing',
    icon: Landmark,
    points: [
      'Chittorgarh Fort & Heritage Attractions',
      'Vijay Stambh & Kirti Stambh',
      'Rana Kumbha Palace & Padmini Palace',
      'Other Local Tourist Attractions',
    ],
  },
  {
    title: 'Monument Tickets & Booking Assistance',
    icon: Ticket,
    points: [
      'Fort Monument Entry Tickets Info',
      'Online Ticket Booking Assistance',
      'Group Ticket Coordination',
      'Smooth Gate Entry Guidance',
    ],
  },
  {
    title: 'Complete Group Tour Management',
    icon: ClipboardCheck,
    points: [
      'Transportation & Sightseeing Planning',
      'Tour Guide & Hotel Coordination',
      'Group Pickup and Drop',
      'Complete Local Ground Handling',
    ],
  },
];

const FAQS = [
  {
    q: 'Do you publish fixed B2B travel partner rates publicly?',
    a: 'No. We do not publish fixed B2B rates publicly. Verified travel agencies, tour operators, and DMCs can register via Form A or message us on WhatsApp to receive customized B2B quotations.',
  },
  {
    q: 'Can you arrange tours for large groups of 30 to 100+ people?',
    a: 'Yes, subject to advance booking and availability confirmation. We coordinate multiple vehicles, Tempo Travellers, tourist buses, group stays, local guides, and monument ticket assistance.',
  },
  {
    q: 'Do you handle school, college, and university educational trips?',
    a: 'Yes. We organize student group transportation, educational heritage guides, group accommodation, and monument entry coordination for schools, colleges, and universities.',
  },
  {
    q: 'How do enquiries reach your team?',
    a: 'Every form submission generates a unique Enquiry ID, logs your request, and opens WhatsApp directly with all your trip or partnership details so our local Chittorgarh desk can respond promptly.',
  },
];

const FORM_TABS = [
  { id: 'partner', label: 'A. Travel Partner (B2B)', icon: Briefcase, prefix: 'VC-B2B' },
  { id: 'school', label: 'B. School / College Tour', icon: GraduationCap, prefix: 'VC-EDU' },
  { id: 'family', label: 'C. Family & Group Tour', icon: Users, prefix: 'VC-FAM' },
  { id: 'large', label: 'D. Large Group (30–100+)', icon: Bus, prefix: 'VC-GRP' },
];

const PARTNER_SERVICES_LIST = [
  'Transportation / Vehicles',
  'Local Tour Guides',
  'Hotel / Stay Assistance',
  'Sightseeing & Tickets',
  'Complete Ground Handling',
];

const TravelPartnerPage = () => {
  const { lang } = useLanguage();
  const formSectionRef = useRef(null);

  const [activeTab, setActiveTab] = useState('partner');
  const [openFaq, setOpenFaq] = useState(0);
  const [showPdfPreview, setShowPdfPreview] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const [dupError, setDupError] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [lastSubmittedKey, setLastSubmittedKey] = useState('');
  const [submittedWaUrl, setSubmittedWaUrl] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState(null);

  // Common phone country state
  const [countryCode, setCountryCode] = useState('+91');
  const [customCountryCode, setCustomCountryCode] = useState('+');

  // Form A: B2B Partner
  const [partnerForm, setPartnerForm] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    whatsapp: '',
    city: '',
    state: '',
    website: '',
    businessType: 'Travel Agency',
    gstNumber: '',
    monthlyBookings: '1–5 Bookings',
    servicesRequired: ['Complete Ground Handling'],
    message: '',
  });

  // Form B: School / Educational
  const [schoolForm, setSchoolForm] = useState({
    institutionName: '',
    contactPerson: '',
    mobile: '',
    email: '',
    cityState: '',
    travelDate: '',
    students: '40',
    teachers: '4',
    totalGroup: '44',
    transportRequired: 'Yes — Tourist Bus / Tempo Traveller',
    guideRequired: 'Yes — Educational Tour Guide',
    hotelRequired: 'No (Same-Day Excursion)',
    notes: '',
  });

  // Form C: Family & Group
  const [familyForm, setFamilyForm] = useState({
    fullName: '',
    mobile: '',
    email: '',
    city: '',
    travelDate: '',
    adults: '8',
    children: '2',
    totalGroup: '10',
    groupType: 'Family',
    vehicleRequired: 'SUV / Tempo Traveller',
    hotelRequired: 'Yes — Need Stay Assistance',
    guideRequired: 'Yes — Local Guide',
    notes: '',
  });

  // Form D: Large Group (30–100+)
  const [largeForm, setLargeForm] = useState({
    orgName: '',
    contactPerson: '',
    mobile: '',
    email: '',
    cityState: '',
    travelDate: '',
    groupSize: '30–40 Persons',
    vehiclesCount: '',
    hotelRequired: 'Yes — Group Accommodation',
    guidesRequired: 'Yes — Multiple Group Guides',
    tourDetails: '',
  });

  const schemas = useMemo(() => {
    const siteUrl = 'https://www.visitchittorgarh.in';
    const pageUrl = `${siteUrl}/travel-partner`;
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'TravelAgency',
        name: 'Visit Chittorgarh — B2B Travel Partner & Group Tour Desk',
        description:
          'Looking for Chittorgarh group tours, school trips, family tours or B2B travel partnerships? Get transportation, guides, hotels and complete local tourism arrangements with Visit Chittorgarh.',
        url: pageUrl,
        telephone: '+91-75974-51057',
        areaServed: 'Chittorgarh, Rajasthan, India',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Chittorgarh',
          addressRegion: 'Rajasthan',
          addressCountry: 'IN',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Travel Partner & Group Tours', item: pageUrl },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ];
  }, []);

  const jumpToForm = (tabId) => {
    setActiveTab(tabId);
    setPhoneError('');
    setDupError('');
    setSubmittedWaUrl('');
    setSubmittedSummary(null);
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleQuickWa = (topic) => {
    const msg =
      `*B2B & Group Tour Enquiry — ${topic}*\n` +
      `• *Page:* /travel-partner\n\n` +
      `Hello Visit Chittorgarh! I would like to discuss *${topic}* arrangements in Chittorgarh. Please share details and a customized quote on WhatsApp.`;
    trackWhatsAppClick('travel_partner_direct_wa', topic);
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const togglePartnerService = (svc) => {
    setPartnerForm((prev) => {
      const exists = prev.servicesRequired.includes(svc);
      return {
        ...prev,
        servicesRequired: exists
          ? prev.servicesRequired.filter((s) => s !== svc)
          : [...prev.servicesRequired, svc],
      };
    });
  };

  const validatePhone = (rawNumber) => {
    const cleaned = String(rawNumber || '').replace(/\D/g, '');
    if (!cleaned || cleaned.length < 7 || cleaned.length > 15) {
      setPhoneError('Please enter a valid WhatsApp / mobile number (7–15 digits).');
      return null;
    }
    const activeCode = countryCode === 'OTHER' ? customCountryCode.trim() || '+' : countryCode;
    if (countryCode === 'OTHER' && !/^\+?\d{1,4}$/.test(activeCode)) {
      setPhoneError('Please enter a valid country code (e.g. +66).');
      return null;
    }
    const formattedCode = activeCode.startsWith('+') ? activeCode : `+${activeCode}`;
    setPhoneError('');
    return `${formattedCode} ${String(rawNumber).trim()}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (honeypot) return; // Spam bot caught

    let rawPhone = '';
    let contactName = '';
    let email = '';
    let summaryItems = [];
    let bodyLines = [];
    const tabMeta = FORM_TABS.find((t) => t.id === activeTab) || FORM_TABS[0];

    if (activeTab === 'partner') {
      rawPhone = partnerForm.whatsapp;
      contactName = partnerForm.contactPerson.trim();
      email = partnerForm.email.trim();
      bodyLines = [
        `*Enquiry Type:* Travel Partner Registration (B2B)`,
        `*Company:* ${partnerForm.companyName.trim()}`,
        `*Contact Person:* ${contactName}`,
        `*Business Email:* ${email}`,
        `*City / State:* ${partnerForm.city.trim()}, ${partnerForm.state.trim()}`,
        partnerForm.website ? `*Website:* ${partnerForm.website.trim()}` : '',
        `*Business Type:* ${partnerForm.businessType}`,
        partnerForm.gstNumber ? `*GST:* ${partnerForm.gstNumber.trim()}` : '',
        `*Expected Monthly Bookings:* ${partnerForm.monthlyBookings}`,
        `*Services Required:* ${partnerForm.servicesRequired.join(', ') || 'Complete Ground Handling'}`,
        partnerForm.message ? `*Message:* ${partnerForm.message.trim()}` : '',
      ];
      summaryItems = [
        { label: 'Company', value: partnerForm.companyName.trim() },
        { label: 'Type', value: partnerForm.businessType },
      ];
    } else if (activeTab === 'school') {
      rawPhone = schoolForm.mobile;
      contactName = schoolForm.contactPerson.trim();
      email = schoolForm.email.trim();
      bodyLines = [
        `*Enquiry Type:* School / Educational Tour`,
        `*Institution:* ${schoolForm.institutionName.trim()}`,
        `*Contact Person:* ${contactName}`,
        `*Email:* ${email}`,
        `*City & State:* ${schoolForm.cityState.trim()}`,
        `*Travel Date:* ${schoolForm.travelDate}`,
        `*Students / Teachers:* ${schoolForm.students} Students, ${schoolForm.teachers} Teachers (Total: ${schoolForm.totalGroup})`,
        `*Transport:* ${schoolForm.transportRequired}`,
        `*Guide:* ${schoolForm.guideRequired}`,
        `*Hotel:* ${schoolForm.hotelRequired}`,
        schoolForm.notes ? `*Notes:* ${schoolForm.notes.trim()}` : '',
      ];
      summaryItems = [
        { label: 'Institution', value: schoolForm.institutionName.trim() },
        { label: 'Group Size', value: `${schoolForm.totalGroup} (${schoolForm.travelDate})` },
      ];
    } else if (activeTab === 'family') {
      rawPhone = familyForm.mobile;
      contactName = familyForm.fullName.trim();
      email = familyForm.email.trim();
      bodyLines = [
        `*Enquiry Type:* Family & Group Tour (${familyForm.groupType})`,
        `*Full Name:* ${contactName}`,
        `*Email:* ${email}`,
        `*City:* ${familyForm.city.trim()}`,
        `*Travel Date:* ${familyForm.travelDate}`,
        `*Travelers:* ${familyForm.adults} Adults, ${familyForm.children} Children (Total: ${familyForm.totalGroup})`,
        `*Vehicle:* ${familyForm.vehicleRequired}`,
        `*Hotel:* ${familyForm.hotelRequired}`,
        `*Guide:* ${familyForm.guideRequired}`,
        familyForm.notes ? `*Notes:* ${familyForm.notes.trim()}` : '',
      ];
      summaryItems = [
        { label: 'Group Type', value: familyForm.groupType },
        { label: 'Travelers', value: `${familyForm.totalGroup} (${familyForm.travelDate})` },
      ];
    } else {
      rawPhone = largeForm.mobile;
      contactName = largeForm.contactPerson.trim();
      email = largeForm.email.trim();
      bodyLines = [
        `*Enquiry Type:* Large Group Tour (${largeForm.groupSize})`,
        `*Organisation / Group:* ${largeForm.orgName.trim()}`,
        `*Contact Person:* ${contactName}`,
        `*Email:* ${email}`,
        `*City & State:* ${largeForm.cityState.trim()}`,
        `*Travel Date:* ${largeForm.travelDate}`,
        `*Group Size:* ${largeForm.groupSize}`,
        largeForm.vehiclesCount ? `*Vehicles Needed:* ${largeForm.vehiclesCount}` : '',
        `*Hotel:* ${largeForm.hotelRequired}`,
        `*Guides:* ${largeForm.guidesRequired}`,
        largeForm.tourDetails ? `*Full Tour Details:* ${largeForm.tourDetails.trim()}` : '',
      ];
      summaryItems = [
        { label: 'Organisation', value: largeForm.orgName.trim() },
        { label: 'Group Size', value: largeForm.groupSize },
      ];
    }

    const fullPhone = validatePhone(rawPhone);
    if (!fullPhone) return;

    const dedupeKey = `${activeTab}|${contactName}|${fullPhone}|${email}`;
    if (lastSubmittedKey === dedupeKey) {
      setDupError('This enquiry was just submitted. Click "Send Another Enquiry" below if you want to edit and resend.');
      return;
    }
    setDupError('');

    const enquiryId = `${tabMeta.prefix}-${Date.now().toString().slice(-6)}`;
    const waMessage =
      `*NEW ENQUIRY — ${enquiryId}*\n\n` +
      `• *Page:* /travel-partner\n\n` +
      `• *Phone:* ${fullPhone}\n\n` +
      `------------------------\n\n` +
      bodyLines.filter(Boolean).map((line) => `• ${line}`).join('\n\n') +
      `\n\n------------------------\n\n` +
      `Hello Visit Chittorgarh! Please review our details and share a customized quote on WhatsApp.`;

    const waUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(waMessage)}`;

    await saveBookingToFirebase({
      enquiryId,
      category: tabMeta.label,
      name: contactName,
      phone: fullPhone,
      email,
      pillarTitle: `${tabMeta.label} (${enquiryId})`,
      source: 'travel_partner_page',
    });

    trackWhatsAppClick(`travel_partner_${activeTab}_submit`, enquiryId);
    setLastSubmittedKey(dedupeKey);
    setSubmittedWaUrl(waUrl);
    setSubmittedSummary({
      name: contactName,
      items: [
        { label: 'Enquiry ID', value: enquiryId },
        { label: 'WhatsApp', value: fullPhone },
        ...summaryItems,
      ],
    });
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const renderPhoneInput = (value, onChange) => (
    <div>
      <div className="flex gap-2">
        <select
          aria-label="Country Code"
          value={countryCode}
          onChange={(e) => setCountryCode(e.target.value)}
          className="w-[88px] px-2 py-3 rounded-xl border border-[#E6DEC8] bg-white text-[#25231F] font-bold text-xs shadow-sm focus:outline-none focus:border-[#C49A32] shrink-0"
        >
          {COUNTRY_CODES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.label}
            </option>
          ))}
        </select>
        {countryCode === 'OTHER' && (
          <input
            type="text"
            required
            placeholder="+66"
            maxLength={5}
            value={customCountryCode}
            onChange={(e) => setCustomCountryCode(e.target.value)}
            className="w-14 px-2 py-3 rounded-xl border border-[#E6DEC8] bg-white text-[#25231F] font-bold text-center shadow-sm shrink-0"
          />
        )}
        <input
          type="tel"
          required
          minLength={7}
          pattern="[0-9\s\-]{7,15}"
          placeholder="98765 43210"
          value={value}
          onChange={(e) => {
            if (phoneError) setPhoneError('');
            onChange(e.target.value);
          }}
          className={`flex-1 min-w-0 px-3.5 py-3 rounded-xl border bg-white text-[#25231F] text-sm font-medium shadow-sm focus:outline-none focus:ring-2 ${
            phoneError
              ? 'border-red-500 focus:ring-red-200'
              : 'border-[#E6DEC8] focus:border-[#C49A32] focus:ring-[#C49A32]/20'
          }`}
        />
      </div>
      {phoneError && <p className="text-[11px] font-semibold text-red-600 mt-1">{phoneError}</p>}
    </div>
  );

  const inputCls =
    'w-full px-4 py-3 rounded-xl border border-[#E6DEC8] bg-white text-[#25231F] text-sm font-medium shadow-sm focus:outline-none focus:border-[#C49A32] focus:ring-2 focus:ring-[#C49A32]/20';
  const labelCls = 'block text-xs font-bold text-[#25231F] mb-1.5';

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#25231F] pt-28 pb-24">
      <SEOHead
        title="Travel Partner & Group Tours in Chittorgarh | Visit Chittorgarh"
        description="Looking for Chittorgarh group tours, school trips, family tours or B2B travel partnerships? Get transportation, guides, hotels and complete local tourism arrangements with Visit Chittorgarh."
        canonical="/travel-partner"
        englishOnly={true}
        ogImage="/home-banner/fort-1.jpg"
        ogImageAlt="Chittorgarh Fort — B2B Travel Partner and Group Tours by Visit Chittorgarh"
        schema={schemas}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-[#25231F]/65 flex items-center gap-2">
          <NavLink to={getLocalizedPath('/', lang)} className="hover:text-[#C49A32] font-semibold">
            Home
          </NavLink>
          <span>/</span>
          <span className="font-bold text-[#25231F]">Travel Partner &amp; Group Tours</span>
        </nav>

        {/* ─── 1. Hero Section ─────────────────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#1C1A17] via-[#2B241D] to-[#171411] text-white border-2 border-[#C49A32]/70 shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-7 sm:p-12">
            <div className="lg:col-span-7 space-y-5 relative z-10">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-[0.2em] bg-[#C49A32]/20 text-[#E5C378] border border-[#C49A32]/40">
                <Briefcase className="w-3.5 h-3.5" /> B2B Ground Handling &amp; Group Tours
              </span>

              <h1 className="text-3xl sm:text-5xl font-serif font-black leading-[1.12] text-white">
                Your Trusted Travel &amp; Tourism Partner in{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F3D792] via-[#C49A32] to-[#E5C378]">
                  Chittorgarh, Rajasthan
                </span>
              </h1>

              <p className="text-base sm:text-lg font-serif font-bold text-[#E5C378]">
                Complete Travel Arrangements for Travel Agencies, Schools, Colleges, Families and Large Groups.
              </p>

              <p className="text-xs sm:text-sm text-white/85 leading-relaxed max-w-2xl">
                Planning a group visit to Chittorgarh? Whether you are a travel agency, school, college, family or tour operator, Visit Chittorgarh provides complete local tourism arrangements, including transportation, professional guides, accommodation, sightseeing and customized group travel assistance.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => jumpToForm('partner')}
                  className="px-6 py-3.5 bg-gradient-to-r from-[#E5C378] via-[#C49A32] to-[#B8860B] hover:brightness-110 text-[#1C1A17] font-black rounded-2xl text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-lg transition-transform active:scale-95"
                >
                  <Briefcase className="w-4 h-4" /> Become a Travel Partner
                </button>
                <button
                  onClick={() => jumpToForm('large')}
                  className="px-6 py-3.5 bg-[#128C7E] hover:bg-[#075E54] text-white font-black rounded-2xl text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-lg transition-transform active:scale-95"
                >
                  <Users className="w-4 h-4" /> Plan Your Group Tour
                </button>
                <button
                  onClick={() => handleQuickWa('Customised B2B / Group Quote')}
                  className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold rounded-2xl text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#E5C378]" /> Get a Customised Quote
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <img
                src="/home-banner/fort-1.jpg"
                alt="Chittorgarh Fort UNESCO World Heritage Site — Group Tours & Ground Handling"
                className="w-full h-56 sm:h-72 object-cover rounded-2xl border border-[#C49A32]/40 shadow-lg"
              />
              <img
                src="/home-banner/fort-3.jpg"
                alt="Chittorgarh Fort Architecture for School Educational & B2B Group Tours"
                className="w-full h-56 sm:h-72 object-cover rounded-2xl border border-[#C49A32]/40 shadow-lg mt-4"
              />
            </div>
          </div>
        </motion.section>

        {/* ─── 2. Our Services Section (6 Cards) ───────────────────────── */}
        <section>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#A65F3D] bg-[#EFE7D9] px-4 py-1.5 rounded-full inline-block mb-2">
              Local Destination Management
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-black text-[#25231F]">
              Complete Ground Handling Services in Chittorgarh
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc, idx) => {
              const Icon = svc.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 border border-[#EFE7D9] shadow-heritage hover:border-[#C49A32] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#F8F5EF] border border-[#EFE7D9] flex items-center justify-center text-[#C49A32] mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-serif font-bold text-[#25231F] mb-3">{svc.title}</h3>
                    <ul className="space-y-2 text-xs text-[#25231F]/80">
                      {svc.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#C49A32] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ─── 3. School & Educational Tours ───────────────────────────── */}
        <section className="bg-white rounded-3xl p-7 sm:p-10 border-2 border-[#C49A32]/40 shadow-heritage">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#A65F3D] bg-[#EFE7D9] px-3.5 py-1 rounded-full">
                <GraduationCap className="w-4 h-4 text-[#C49A32]" /> Schools, Colleges &amp; Universities
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#25231F]">
                Educational Tours &amp; School Trips to Chittorgarh
              </h2>
              <p className="text-xs sm:text-sm text-[#25231F]/80 leading-relaxed">
                Give students an opportunity to explore the history, heritage and cultural importance of Chittorgarh. Visit Chittorgarh provides local arrangements for schools, colleges, universities and educational institutions planning historical and educational visits.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => jumpToForm('school')}
                  className="px-6 py-3.5 bg-[#25231F] hover:bg-[#3A352E] text-white font-black rounded-xl text-xs uppercase tracking-wider inline-flex items-center gap-2"
                >
                  Plan Your School Tour <ArrowRight className="w-4 h-4 text-[#E5C378]" />
                </button>
                <button
                  onClick={() => handleQuickWa('School / College Educational Tour')}
                  className="px-6 py-3.5 bg-[#128C7E] hover:bg-[#075E54] text-white font-bold rounded-xl text-xs uppercase tracking-wider inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp School Desk
                </button>
              </div>
            </div>
            <div className="lg:col-span-5 bg-[#FCFAF6] rounded-2xl p-5 border border-[#EFE7D9]">
              <h3 className="text-sm font-serif font-bold text-[#25231F] mb-3">
                Our Educational Tour Services
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#25231F]/80">
                {[
                  'School Educational Trips',
                  'College & University Tours',
                  'Historical Learning Tours',
                  'Student Group Transportation',
                  'Professional Tour Guides',
                  'Monument Ticket Assistance',
                  'Group Accommodation',
                  'Customized Tour Planning',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ─── 4. Family Tours & Large Group Tours (30–100+) ───────────── */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Family Tours */}
          <div className="bg-white rounded-3xl p-7 border border-[#EFE7D9] shadow-heritage flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#A65F3D] bg-[#EFE7D9] px-3.5 py-1 rounded-full">
                <Users className="w-4 h-4 text-[#C49A32]" /> Multi-Family &amp; Private Groups
              </span>
              <h2 className="text-2xl font-serif font-black text-[#25231F]">
                Plan Your Family Trip to Chittorgarh
              </h2>
              <p className="text-xs sm:text-sm text-[#25231F]/80 leading-relaxed">
                Travelling with your family or a group of families? Whether you are 10, 20, 30 or 40 family members, our team assists with suitable vehicles, guides, sightseeing and accommodation arrangements.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#25231F]/80 pt-1">
                {[
                  'Private Family Tours',
                  'Multi-Family Group Tours',
                  'Family Transportation',
                  'Local Tour Guides',
                  'Hotel & Stay Arrangements',
                  'Customized Sightseeing',
                ].map((s) => (
                  <li key={s} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C49A32] shrink-0" /> {s}
                  </li>
                ))}
              </ul>
            </div>
            <button
              onClick={() => jumpToForm('family')}
              className="w-full py-3.5 bg-[#C49A32] hover:bg-[#b08728] text-[#1C1A17] font-black rounded-xl text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2"
            >
              Get a Family Tour Quote <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Large Group Tours */}
          <div className="bg-white rounded-3xl p-7 border border-[#EFE7D9] shadow-heritage flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#A65F3D] bg-[#EFE7D9] px-3.5 py-1 rounded-full">
                <Bus className="w-4 h-4 text-[#C49A32]" /> 30 to 100+ Persons
              </span>
              <h2 className="text-2xl font-serif font-black text-[#25231F]">
                Complete Tourism Arrangements for Groups of 30 to 100+ People
              </h2>
              <p className="text-xs sm:text-sm text-[#25231F]/80 leading-relaxed">
                Coordinate multiple Tempo Travellers, tourist buses, guides, group sightseeing, hotels, and monument ticket assistance for corporate, religious, or wholesale groups.{' '}
                <strong className="text-[#A65F3D]">
                  Large groups require advance booking and availability confirmation.
                </strong>
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {['30–40 Persons', '40–50 Persons', '50–75 Persons', '75–100 Persons', '100+ Persons'].map((sz) => (
                  <span
                    key={sz}
                    className="px-3 py-1 rounded-full bg-[#F8F5EF] border border-[#E6DEC8] text-[11px] font-bold text-[#25231F]"
                  >
                    {sz}
                  </span>
                ))}
              </div>
            </div>
            <button
              onClick={() => jumpToForm('large')}
              className="w-full py-3.5 bg-[#25231F] hover:bg-[#3A352E] text-white font-black rounded-xl text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2"
            >
              Request a Large Group Quote <ArrowRight className="w-4 h-4 text-[#E5C378]" />
            </button>
          </div>
        </section>

        {/* ─── 5. B2B Travel Partner Section ───────────────────────────── */}
        <section className="rounded-3xl bg-gradient-to-br from-[#1C1A17] via-[#2B241D] to-[#171411] text-white p-7 sm:p-11 border-2 border-[#C49A32] shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-[#C49A32]/20 text-[#E5C378] border border-[#C49A32]/40">
                <ShieldCheck className="w-4 h-4" /> Travel Partners Bring the Customers. We Manage the Local Experience.
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-black text-white">
                Become Our Travel Partner
              </h2>
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                Are you a travel agent, wholesale tour operator, DMC, or travel company looking for a reliable ground-handling partner in Chittorgarh? Partner with Visit Chittorgarh for customized B2B arrangements—no fixed public B2B tariffs, only tailored partner quotes.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  onClick={() => jumpToForm('partner')}
                  className="px-7 py-3.5 bg-gradient-to-r from-[#E5C378] via-[#C49A32] to-[#B8860B] text-[#1C1A17] font-black rounded-2xl text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-lg"
                >
                  Register as a B2B Partner <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="/visit-chittorgarh-company-profile.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold rounded-2xl text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                >
                  <Eye className="w-4 h-4 text-[#E5C378]" /> View Company Profile PDF
                </a>
                <a
                  href="/visit-chittorgarh-company-profile.pdf"
                  download="Visit-Chittorgarh-Company-Profile.pdf"
                  className="px-5 py-3.5 bg-[#128C7E] hover:bg-[#075E54] text-white font-bold rounded-2xl text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-md transition-colors"
                >
                  <Download className="w-4 h-4" /> Download PDF
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/5 border border-white/15 rounded-2xl p-6 space-y-4">
              <h3 className="text-sm font-serif font-bold text-[#E5C378]">
                Benefits of Partnership
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-white/90">
                {[
                  'Competitive B2B Rates (Custom)',
                  'Dedicated Booking Support',
                  'Local Ground Handling',
                  'Transportation Coordination',
                  'Professional Guide Arrangements',
                  'Hotel Booking Assistance',
                  'Group Tour Management',
                  'Long-Term Partnership Focus',
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#E5C378] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-white/15 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-white/85">
                  <FileText className="w-4 h-4 text-[#E5C378] shrink-0" />
                  <span>7-Page Company Profile Brochure</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPdfPreview((v) => !v)}
                  className="text-[11px] font-bold text-[#E5C378] hover:underline shrink-0"
                >
                  {showPdfPreview ? 'Hide Preview' : 'Preview Here'}
                </button>
              </div>
            </div>
          </div>

          {showPdfPreview && (
            <div className="mt-6 pt-6 border-t border-white/15">
              <div className="bg-white rounded-2xl overflow-hidden border border-[#C49A32]/50 shadow-xl">
                <iframe
                  src="/visit-chittorgarh-company-profile.pdf"
                  title="Visit Chittorgarh Company Profile PDF"
                  className="w-full h-[520px]"
                />
              </div>
            </div>
          )}
        </section>

        {/* ─── 6. Unified 4-Tab Enquiry Form System ────────────────────── */}
        <section
          ref={formSectionRef}
          id="partner-enquiry-form"
          className="bg-white rounded-3xl border-2 border-[#C49A32]/60 shadow-2xl overflow-hidden"
        >
          <div className="bg-gradient-to-r from-[#1C1A17] via-[#2A251F] to-[#1C1A17] p-6 sm:p-8 text-white">
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#E5C378] block mb-1">
              DIRECT WHATSAPP ENQUIRY DESK
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-white">
              Submit Your B2B Partner or Group Tour Enquiry
            </h2>
            <p className="text-xs sm:text-sm text-white/80 mt-1">
              Select your category below. Every submission generates a unique Enquiry ID and sends your complete details straight to our WhatsApp (+91 75974 51057).
            </p>

            {/* Form Tabs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mt-6">
              {FORM_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => jumpToForm(tab.id)}
                    className={`px-3.5 py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all ${
                      active
                        ? 'bg-[#C49A32] text-[#1C1A17] border-[#E5C378] shadow-md'
                        : 'bg-white/10 text-white border-white/15 hover:bg-white/20'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-6 sm:p-8">
            {submittedWaUrl && submittedSummary ? (
              <WhatsAppConfirmation
                name={submittedSummary.name}
                waUrl={submittedWaUrl}
                summary={submittedSummary.items}
                onReset={() => {
                  setSubmittedWaUrl('');
                  setSubmittedSummary(null);
                  setLastSubmittedKey('');
                }}
              />
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Spam honeypot */}
                <input
                  type="text"
                  name="company_website_hp"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                />

                {dupError && (
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-semibold">
                    {dupError}
                  </div>
                )}

                {activeTab === 'partner' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelCls}>Company Name *</label>
                      <input type="text" required className={inputCls} placeholder="e.g. Royal Rajasthan Travels" value={partnerForm.companyName} onChange={(e) => setPartnerForm({ ...partnerForm, companyName: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Owner / Contact Person *</label>
                      <input type="text" required className={inputCls} placeholder="Full Name" value={partnerForm.contactPerson} onChange={(e) => setPartnerForm({ ...partnerForm, contactPerson: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Business Email *</label>
                      <input type="email" required className={inputCls} placeholder="info@agency.com" value={partnerForm.email} onChange={(e) => setPartnerForm({ ...partnerForm, email: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>WhatsApp Number *</label>
                      {renderPhoneInput(partnerForm.whatsapp, (val) => setPartnerForm({ ...partnerForm, whatsapp: val }))}
                    </div>
                    <div>
                      <label className={labelCls}>City *</label>
                      <input type="text" required className={inputCls} placeholder="e.g. Jaipur / Mumbai / Delhi" value={partnerForm.city} onChange={(e) => setPartnerForm({ ...partnerForm, city: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>State *</label>
                      <input type="text" required className={inputCls} placeholder="e.g. Rajasthan / Maharashtra" value={partnerForm.state} onChange={(e) => setPartnerForm({ ...partnerForm, state: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Website (Optional)</label>
                      <input type="text" className={inputCls} placeholder="https://..." value={partnerForm.website} onChange={(e) => setPartnerForm({ ...partnerForm, website: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Business Type *</label>
                      <select className={inputCls} value={partnerForm.businessType} onChange={(e) => setPartnerForm({ ...partnerForm, businessType: e.target.value })}>
                        <option>Travel Agency</option>
                        <option>Wholesale Tour Operator</option>
                        <option>Destination Management Company (DMC)</option>
                        <option>Tour Planner / Travel Consultant</option>
                        <option>International Travel Agency</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>GST Number (Optional)</label>
                      <input type="text" className={inputCls} placeholder="GSTIN if applicable" value={partnerForm.gstNumber} onChange={(e) => setPartnerForm({ ...partnerForm, gstNumber: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Expected Monthly Bookings</label>
                      <select className={inputCls} value={partnerForm.monthlyBookings} onChange={(e) => setPartnerForm({ ...partnerForm, monthlyBookings: e.target.value })}>
                        <option>1–5 Bookings</option>
                        <option>5–15 Bookings</option>
                        <option>15–30 Bookings</option>
                        <option>30+ Bookings</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelCls}>Services Required</label>
                      <div className="flex flex-wrap gap-2">
                        {PARTNER_SERVICES_LIST.map((svc) => {
                          const active = partnerForm.servicesRequired.includes(svc);
                          return (
                            <button
                              key={svc}
                              type="button"
                              onClick={() => togglePartnerService(svc)}
                              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                                active ? 'bg-[#25231F] text-[#E5C378] border-[#C49A32]' : 'bg-[#FCFAF6] text-[#25231F] border-[#E6DEC8]'
                              }`}
                            >
                              {active ? '✓ ' : '+ '} {svc}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelCls}>Additional Message</label>
                      <textarea rows={3} className={inputCls} placeholder="Share your typical Rajasthan routes or partnership requirements..." value={partnerForm.message} onChange={(e) => setPartnerForm({ ...partnerForm, message: e.target.value })} />
                    </div>
                  </div>
                )}

                {activeTab === 'school' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelCls}>School / Institution Name *</label>
                      <input type="text" required className={inputCls} placeholder="e.g. St. Xavier's High School" value={schoolForm.institutionName} onChange={(e) => setSchoolForm({ ...schoolForm, institutionName: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Contact Person *</label>
                      <input type="text" required className={inputCls} placeholder="Coordinator / Principal Name" value={schoolForm.contactPerson} onChange={(e) => setSchoolForm({ ...schoolForm, contactPerson: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Mobile / WhatsApp Number *</label>
                      {renderPhoneInput(schoolForm.mobile, (val) => setSchoolForm({ ...schoolForm, mobile: val }))}
                    </div>
                    <div>
                      <label className={labelCls}>Email *</label>
                      <input type="email" required className={inputCls} placeholder="coordinator@school.edu" value={schoolForm.email} onChange={(e) => setSchoolForm({ ...schoolForm, email: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>City &amp; State *</label>
                      <input type="text" required className={inputCls} placeholder="e.g. Kota, Rajasthan" value={schoolForm.cityState} onChange={(e) => setSchoolForm({ ...schoolForm, cityState: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Expected Travel Date *</label>
                      <input type="date" required className={inputCls} value={schoolForm.travelDate} onChange={(e) => setSchoolForm({ ...schoolForm, travelDate: e.target.value })} />
                    </div>
                    <div className="grid grid-cols-3 gap-2 sm:col-span-2">
                      <div>
                        <label className={labelCls}>Students *</label>
                        <input type="number" min={1} required className={inputCls} value={schoolForm.students} onChange={(e) => setSchoolForm({ ...schoolForm, students: e.target.value })} />
                      </div>
                      <div>
                        <label className={labelCls}>Teachers *</label>
                        <input type="number" min={1} required className={inputCls} value={schoolForm.teachers} onChange={(e) => setSchoolForm({ ...schoolForm, teachers: e.target.value })} />
                      </div>
                      <div>
                        <label className={labelCls}>Total Group *</label>
                        <input type="number" min={1} required className={inputCls} value={schoolForm.totalGroup} onChange={(e) => setSchoolForm({ ...schoolForm, totalGroup: e.target.value })} />
                      </div>
                    </div>
                    <div>
                      <label className={labelCls}>Transportation Required</label>
                      <select className={inputCls} value={schoolForm.transportRequired} onChange={(e) => setSchoolForm({ ...schoolForm, transportRequired: e.target.value })}>
                        <option>Yes — Tourist Bus / Tempo Traveller</option>
                        <option>Only Local Fort Transfers</option>
                        <option>No — Own School Bus</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>Guide Required</label>
                      <select className={inputCls} value={schoolForm.guideRequired} onChange={(e) => setSchoolForm({ ...schoolForm, guideRequired: e.target.value })}>
                        <option>Yes — Educational Tour Guide</option>
                        <option>Multiple Guides for Large Batch</option>
                        <option>No</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>Hotel Required</label>
                      <select className={inputCls} value={schoolForm.hotelRequired} onChange={(e) => setSchoolForm({ ...schoolForm, hotelRequired: e.target.value })}>
                        <option>No (Same-Day Excursion)</option>
                        <option>Yes — Student Group Accommodation</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>Additional Requirements</label>
                      <input type="text" className={inputCls} placeholder="Monument ticket assistance, lunch stop, etc." value={schoolForm.notes} onChange={(e) => setSchoolForm({ ...schoolForm, notes: e.target.value })} />
                    </div>
                  </div>
                )}

                {activeTab === 'family' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelCls}>Full Name *</label>
                      <input type="text" required className={inputCls} placeholder="Your Full Name" value={familyForm.fullName} onChange={(e) => setFamilyForm({ ...familyForm, fullName: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Mobile / WhatsApp Number *</label>
                      {renderPhoneInput(familyForm.mobile, (val) => setFamilyForm({ ...familyForm, mobile: val }))}
                    </div>
                    <div>
                      <label className={labelCls}>Email *</label>
                      <input type="email" required className={inputCls} placeholder="name@email.com" value={familyForm.email} onChange={(e) => setFamilyForm({ ...familyForm, email: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>City *</label>
                      <input type="text" required className={inputCls} placeholder="e.g. Ahmedabad / Pune" value={familyForm.city} onChange={(e) => setFamilyForm({ ...familyForm, city: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Travel Date *</label>
                      <input type="date" required className={inputCls} value={familyForm.travelDate} onChange={(e) => setFamilyForm({ ...familyForm, travelDate: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Group Type</label>
                      <select className={inputCls} value={familyForm.groupType} onChange={(e) => setFamilyForm({ ...familyForm, groupType: e.target.value })}>
                        <option>Family</option>
                        <option>Friends</option>
                        <option>Corporate</option>
                        <option>Religious</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-3 gap-2 sm:col-span-2">
                      <div>
                        <label className={labelCls}>Adults *</label>
                        <input type="number" min={1} required className={inputCls} value={familyForm.adults} onChange={(e) => setFamilyForm({ ...familyForm, adults: e.target.value })} />
                      </div>
                      <div>
                        <label className={labelCls}>Children</label>
                        <input type="number" min={0} className={inputCls} value={familyForm.children} onChange={(e) => setFamilyForm({ ...familyForm, children: e.target.value })} />
                      </div>
                      <div>
                        <label className={labelCls}>Total Size *</label>
                        <input type="number" min={1} required className={inputCls} value={familyForm.totalGroup} onChange={(e) => setFamilyForm({ ...familyForm, totalGroup: e.target.value })} />
                      </div>
                    </div>
                    <div>
                      <label className={labelCls}>Vehicle Required</label>
                      <select className={inputCls} value={familyForm.vehicleRequired} onChange={(e) => setFamilyForm({ ...familyForm, vehicleRequired: e.target.value })}>
                        <option>Sedan (1–4 Pax)</option>
                        <option>SUV / Ertiga / Innova (5–7 Pax)</option>
                        <option>SUV / Tempo Traveller</option>
                        <option>Multiple Vehicles</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>Hotel &amp; Guide Required</label>
                      <select className={inputCls} value={familyForm.hotelRequired} onChange={(e) => setFamilyForm({ ...familyForm, hotelRequired: e.target.value })}>
                        <option>Yes — Need Stay Assistance</option>
                        <option>No — Sightseeing Only</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelCls}>Additional Requirements</label>
                      <textarea rows={2} className={inputCls} placeholder="Senior citizen comfort, Sanwariya Seth visit, Udaipur pickup, etc." value={familyForm.notes} onChange={(e) => setFamilyForm({ ...familyForm, notes: e.target.value })} />
                    </div>
                  </div>
                )}

                {activeTab === 'large' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelCls}>Organisation / Group Name *</label>
                      <input type="text" required className={inputCls} placeholder="Corporate, Samaj, or Group Name" value={largeForm.orgName} onChange={(e) => setLargeForm({ ...largeForm, orgName: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Contact Person *</label>
                      <input type="text" required className={inputCls} placeholder="Group Coordinator Name" value={largeForm.contactPerson} onChange={(e) => setLargeForm({ ...largeForm, contactPerson: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Mobile / WhatsApp Number *</label>
                      {renderPhoneInput(largeForm.mobile, (val) => setLargeForm({ ...largeForm, mobile: val }))}
                    </div>
                    <div>
                      <label className={labelCls}>Email *</label>
                      <input type="email" required className={inputCls} placeholder="coordinator@org.com" value={largeForm.email} onChange={(e) => setLargeForm({ ...largeForm, email: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>City &amp; State *</label>
                      <input type="text" required className={inputCls} placeholder="Origin City & State" value={largeForm.cityState} onChange={(e) => setLargeForm({ ...largeForm, cityState: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Travel Date *</label>
                      <input type="date" required className={inputCls} value={largeForm.travelDate} onChange={(e) => setLargeForm({ ...largeForm, travelDate: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Group Size *</label>
                      <select className={inputCls} value={largeForm.groupSize} onChange={(e) => setLargeForm({ ...largeForm, groupSize: e.target.value })}>
                        <option>30–40 Persons</option>
                        <option>40–50 Persons</option>
                        <option>50–75 Persons</option>
                        <option>75–100 Persons</option>
                        <option>100+ Persons</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>Number of Vehicles Required (Optional)</label>
                      <input type="text" className={inputCls} placeholder="e.g. 2 Tempo Travellers / 1 Bus" value={largeForm.vehiclesCount} onChange={(e) => setLargeForm({ ...largeForm, vehiclesCount: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Hotel Required</label>
                      <select className={inputCls} value={largeForm.hotelRequired} onChange={(e) => setLargeForm({ ...largeForm, hotelRequired: e.target.value })}>
                        <option>Yes — Group Accommodation</option>
                        <option>No — Day Sightseeing Only</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>Tour Guides Required</label>
                      <select className={inputCls} value={largeForm.guidesRequired} onChange={(e) => setLargeForm({ ...largeForm, guidesRequired: e.target.value })}>
                        <option>Yes — Multiple Group Guides</option>
                        <option>No</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelCls}>Full Tour Details *</label>
                      <textarea rows={3} required className={inputCls} placeholder="Share pickup/drop points, Fort + Sanwariya Ji or Rajasthan circuit details..." value={largeForm.tourDetails} onChange={(e) => setLargeForm({ ...largeForm, tourDetails: e.target.value })} />
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-4 bg-gradient-to-r from-[#128C7E] to-[#075E54] hover:brightness-110 text-white font-black rounded-2xl text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl transition-transform active:scale-[0.99]"
                  >
                    <Send className="w-4 h-4" /> Send Enquiry to WhatsApp
                  </button>
                  <a
                    href={`tel:+${WHATSAPP_NUMBER}`}
                    onClick={() => trackPhoneCallClick('travel_partner_form_call')}
                    className="px-6 py-4 bg-[#25231F] hover:bg-[#3A352E] text-white font-bold rounded-2xl text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#E5C378]" /> Call +91 75974 51057
                  </a>
                </div>
              </form>
            )}
          </div>
        </section>

        {/* ─── 7. FAQs & Internal Links ────────────────────────────────── */}
        <section className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#25231F] text-center mb-6">
            B2B &amp; Group Tour FAQs
          </h2>
          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="bg-white rounded-2xl border border-[#EFE7D9] shadow-sm overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-serif font-bold text-sm sm:text-base text-[#25231F]"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-[#C49A32] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-2 text-xs sm:text-sm text-[#25231F]/80 leading-relaxed border-t border-[#F4EFE6]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EFE7D9] shadow-heritage text-center">
          <h2 className="text-base font-serif font-bold text-[#25231F] mb-4">
            Explore Related Chittorgarh &amp; Rajasthan Services
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { to: '/service/taxi', label: 'Taxi & Fleet Services' },
              { to: '/service/guide', label: 'Local Tour Guides' },
              { to: '/stays', label: 'Heritage Stays & Hotels' },
              { to: '/rajasthan-travel-services', label: 'Rajasthan Concierge' },
              { to: '/chittorgarh-1-day-tour', label: '1-Day Chittorgarh Tour' },
            ].map((lnk) => (
              <NavLink
                key={lnk.to}
                to={getLocalizedPath(lnk.to, lang)}
                className="px-4 py-2 rounded-xl bg-[#F8F5EF] hover:bg-[#EFE7D9] border border-[#E6DEC8] text-xs font-bold text-[#25231F] inline-flex items-center gap-1.5"
              >
                {lnk.label} <ArrowRight className="w-3.5 h-3.5 text-[#A65F3D]" />
              </NavLink>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default TravelPartnerPage;

