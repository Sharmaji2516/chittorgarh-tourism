import React from 'react';
import { useParams, NavLink, useLocation } from 'react-router-dom';
import { MapPin, Clock, Calendar, Car, CheckCircle2, ArrowRight } from 'lucide-react';
import SEOHead from '../../components/SEOHead';
import QuickCallbackForm from '../../components/QuickCallbackForm';
import TouristSafetyBadge from '../../components/TouristSafetyBadge';
import { RAJASTHAN_DESTINATIONS, PAN_INDIA_DESTINATIONS } from '../../data/panIndiaData';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedPath } from '../../config/languages';
import { SITE_URL, buildBreadcrumbSchema } from '../../utils/seoHelpers';

const IndiaDestinationPage = () => {
  const { destinationSlug } = useParams();
  const location = useLocation();
  const { lang } = useLanguage();

  const isRajasthan = location.pathname.includes('/rajasthan-tour-packages');
  const pool = isRajasthan ? RAJASTHAN_DESTINATIONS : PAN_INDIA_DESTINATIONS;
  const dest = pool.find((d) => d.slug === destinationSlug) || pool[0];

  const basePath = isRajasthan ? '/rajasthan-tour-packages' : '/india-tour-packages';
  const canonicalPath = `${basePath}/${dest.slug}`;

  const faqs = [
    {
      q: `What is the best time to visit ${dest.name}?`,
      a: `The recommended season to visit ${dest.name} is ${dest.bestTime}.`,
    },
    {
      q: `How many days are recommended for a ${dest.name} trip?`,
      a: `We generally recommend ${dest.recommendedDays} for a comfortable ${dest.name} itinerary.`,
    },
    {
      q: `How can I book a customized ${dest.name} tour package?`,
      a: 'Submit the quote form below or message Visit Chittorgarh on WhatsApp (+91 75974 51057) for a tailored itinerary and customized quotation.',
    },
  ];

  const breadcrumbs = [
    { label: 'Home', to: getLocalizedPath('/', lang) },
    { label: isRajasthan ? 'Rajasthan' : 'India Packages', to: getLocalizedPath(basePath, lang) },
    { label: dest.name },
  ];

  const schema = [
    buildBreadcrumbSchema(breadcrumbs),
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: `${dest.name} Travel & Tour Guide`,
      description: dest.overview,
      url: `${SITE_URL}${canonicalPath}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#25231F] pt-24 sm:pt-28 pb-24">
      <SEOHead
        title={`${dest.name} Tour Packages & Travel Guide | Visit Chittorgarh`}
        description={`Plan your ${dest.name} trip with Visit Chittorgarh. Best time (${dest.bestTime}), recommended duration (${dest.recommendedDays}), transport & customized quotes.`}
        canonical={getLocalizedPath(canonicalPath, lang)}
        schema={schema}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <header className="bg-[#1C1A17] text-white rounded-3xl p-8 sm:p-12 border border-[#C49A32]/40 shadow-xl text-center space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#C49A32]/20 border border-[#C49A32]/40 text-[#E5C378] text-[11px] font-black uppercase tracking-widest">
            {dest.region || dest.zone} • {dest.serviceType || 'Verified Partner-Based Services'}
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-black">
            {dest.name} Tour Packages &amp; Travel Guide
          </h1>
          <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto">{dest.overview}</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="bg-white rounded-2xl p-5 border border-[#EFE7D9]">
            <Calendar className="w-5 h-5 text-[#A65F3D] mx-auto mb-2" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#25231F]/60 block">Best Time</span>
            <p className="text-sm font-bold text-[#25231F] mt-1">{dest.bestTime}</p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-[#EFE7D9]">
            <Clock className="w-5 h-5 text-[#A65F3D] mx-auto mb-2" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#25231F]/60 block">Recommended Duration</span>
            <p className="text-sm font-bold text-[#25231F] mt-1">{dest.recommendedDays}</p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-[#EFE7D9]">
            <Car className="w-5 h-5 text-[#A65F3D] mx-auto mb-2" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#25231F]/60 block">Pricing</span>
            <p className="text-sm font-bold text-emerald-800 mt-1">Get Customized Quote</p>
          </div>
        </div>

        {dest.attractions && (
          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EFE7D9] space-y-4">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#25231F]">
              Major Attractions in {dest.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
              {dest.attractions.map((att) => (
                <div key={att} className="flex items-center gap-2 bg-[#F8F5EF] p-3 rounded-xl border border-[#EFE7D9]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>{att}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {(dest.transport || dest.nearby) && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dest.transport && (
              <div className="bg-white rounded-3xl p-6 border border-[#EFE7D9] space-y-2">
                <h2 className="text-lg font-serif font-bold text-[#25231F] flex items-center gap-2">
                  <Car className="w-5 h-5 text-[#A65F3D]" /> Transport &amp; Connectivity
                </h2>
                <p className="text-xs sm:text-sm text-[#25231F]/80 leading-relaxed">{dest.transport}</p>
              </div>
            )}
            {dest.nearby && (
              <div className="bg-white rounded-3xl p-6 border border-[#EFE7D9] space-y-2">
                <h2 className="text-lg font-serif font-bold text-[#25231F] flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#A65F3D]" /> Nearby Destinations
                </h2>
                <p className="text-xs sm:text-sm text-[#25231F]/80 leading-relaxed">
                  {dest.nearby.join(' • ')}
                </p>
              </div>
            )}
          </section>
        )}

        {dest.existingPageLink && (
          <div className="text-center">
            <NavLink
              to={getLocalizedPath(dest.existingPageLink, lang)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#25231F] text-white rounded-xl text-xs font-bold uppercase tracking-wider"
            >
              Open Detailed {dest.name} Service Page <ArrowRight className="w-4 h-4 text-[#DFBA5A]" />
            </NavLink>
          </div>
        )}

        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EFE7D9] space-y-4">
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#25231F]">
            Frequently Asked Questions — {dest.name}
          </h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={i} className="p-4 rounded-2xl bg-[#F8F5EF] border border-[#EFE7D9]">
                <h3 className="text-sm font-bold text-[#25231F]">{f.q}</h3>
                <p className="text-xs sm:text-sm text-[#25231F]/80 mt-1">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <QuickCallbackForm
          defaultDestination={dest.name}
          sourcePage={canonicalPath}
          title={`Get a Free Quote for ${dest.name}`}
        />

        <TouristSafetyBadge />
      </div>
    </div>
  );
};

export default IndiaDestinationPage;

