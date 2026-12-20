import React from 'react';
import { useParams } from 'react-router-dom';
import { Clock, CheckCircle2, XCircle, MapPin } from 'lucide-react';
import SEOHead from '../../components/SEOHead';
import QuickCallbackForm from '../../components/QuickCallbackForm';
import TouristSafetyBadge from '../../components/TouristSafetyBadge';
import { TOUR_PACKAGES_CATALOG } from '../../data/panIndiaData';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedPath } from '../../config/languages';
import { SITE_URL, buildBreadcrumbSchema } from '../../utils/seoHelpers';

const TourPackageDetailPage = () => {
  const { packageSlug } = useParams();
  const { lang } = useLanguage();

  const pkg = TOUR_PACKAGES_CATALOG.find((p) => p.slug === packageSlug) || TOUR_PACKAGES_CATALOG[0];
  const canonicalPath = `/tour-packages/${pkg.slug}`;

  const breadcrumbs = [
    { label: 'Home', to: getLocalizedPath('/', lang) },
    { label: pkg.region === 'Rajasthan' ? 'Rajasthan' : 'India Packages', to: getLocalizedPath(pkg.region === 'Rajasthan' ? '/rajasthan-tour-packages' : '/india-tour-packages', lang) },
    { label: pkg.title },
  ];

  const schema = [
    buildBreadcrumbSchema(breadcrumbs),
    {
      '@context': 'https://schema.org',
      '@type': 'TouristTrip',
      name: pkg.title,
      description: `${pkg.title} covering ${pkg.destination} (${pkg.duration}).`,
      url: `${SITE_URL}${canonicalPath}`,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#25231F] pt-24 sm:pt-28 pb-24">
      <SEOHead
        title={`${pkg.title} (${pkg.duration}) | Visit Chittorgarh`}
        description={`Book or customize ${pkg.title} (${pkg.destination}, ${pkg.duration}). ${pkg.serviceType}. Get a customized quote from Visit Chittorgarh.`}
        canonical={getLocalizedPath(canonicalPath, lang)}
        schema={schema}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <header className="bg-[#1C1A17] text-white rounded-3xl p-8 sm:p-12 border border-[#C49A32]/40 shadow-xl text-center space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#C49A32]/20 border border-[#C49A32]/40 text-[#E5C378] text-[11px] font-black uppercase tracking-widest">
            {pkg.region} • {pkg.serviceType}
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-black">{pkg.title}</h1>
          <div className="flex flex-wrap justify-center gap-4 text-xs sm:text-sm text-white/85">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#E5C378]" /> {pkg.destination}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#E5C378]" /> {pkg.duration}
            </span>
          </div>
          <p className="text-sm font-black text-emerald-300 uppercase tracking-wider">
            {pkg.priceDisplay}
          </p>
        </header>

        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EFE7D9] space-y-4">
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#25231F]">
            Suggested Day-Wise Itinerary (100% Customizable)
          </h2>
          <div className="space-y-2.5">
            {pkg.itinerary.map((step, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-[#F8F5EF] border border-[#EFE7D9] text-sm font-medium">
                {step}
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white rounded-3xl p-6 border border-[#EFE7D9] space-y-3">
            <h3 className="text-lg font-serif font-bold text-[#25231F]">Inclusions</h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {pkg.inclusions.map((inc) => (
                <li key={inc} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" /> {inc}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-3xl p-6 border border-[#EFE7D9] space-y-3">
            <h3 className="text-lg font-serif font-bold text-[#25231F]">Exclusions</h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {pkg.exclusions.map((exc) => (
                <li key={exc} className="flex items-center gap-2">
                  <XCircle className="w-4 h-4 text-[#A65F3D] shrink-0" /> {exc}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <QuickCallbackForm
          defaultDestination={pkg.destination}
          defaultPackage={pkg.title}
          sourcePage={canonicalPath}
          title={`Get Customized Quote for ${pkg.title}`}
        />

        <TouristSafetyBadge />
      </div>
    </div>
  );
};

export default TourPackageDetailPage;

