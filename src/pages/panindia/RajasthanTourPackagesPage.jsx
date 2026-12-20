import React from 'react';
import { NavLink } from 'react-router-dom';
import { MapPin, ArrowRight, ShieldCheck, Compass, Clock } from 'lucide-react';
import SEOHead from '../../components/SEOHead';
import QuickCallbackForm from '../../components/QuickCallbackForm';
import TouristSafetyBadge from '../../components/TouristSafetyBadge';
import { RAJASTHAN_DESTINATIONS, TOUR_PACKAGES_CATALOG } from '../../data/panIndiaData';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedPath } from '../../config/languages';
import { SITE_URL, buildBreadcrumbSchema } from '../../utils/seoHelpers';

const RajasthanTourPackagesPage = () => {
  const { lang } = useLanguage();
  const rajasthanPackages = TOUR_PACKAGES_CATALOG.filter((p) => p.region === 'Rajasthan');

  const breadcrumbs = [
    { label: 'Home', to: getLocalizedPath('/', lang) },
    { label: 'Rajasthan Tour Packages' },
  ];

  const schema = [
    buildBreadcrumbSchema(breadcrumbs),
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Rajasthan Tour Packages & Destinations | Visit Chittorgarh',
      url: `${SITE_URL}/rajasthan-tour-packages`,
      description:
        'Explore Rajasthan with Visit Chittorgarh: Chittorgarh Fort, Udaipur, Jaipur, Jodhpur, Jaisalmer, Mount Abu, Pushkar, Sanwariya Seth Temple & customized family tours.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#25231F] pt-24 sm:pt-28 pb-24">
      <SEOHead
        title="Rajasthan Tour Packages & Destinations | Visit Chittorgarh"
        description="Explore Rajasthan with Visit Chittorgarh — Rajasthan Government Approved Startup. Chittorgarh Fort, Udaipur, Jaipur, Jodhpur, Jaisalmer, Pushkar & Sanwariya Seth tours."
        canonical={getLocalizedPath('/rajasthan-tour-packages', lang)}
        schema={schema}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <header className="bg-[#1C1A17] text-white rounded-3xl p-8 sm:p-12 border border-[#C49A32]/40 shadow-2xl text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#C49A32]/20 border border-[#C49A32]/50 text-[#E5C378] text-[11px] font-black uppercase tracking-[0.2em]">
            <ShieldCheck className="w-4 h-4" /> Primary Market • Rajasthan Tourism
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-black">
            Rajasthan Tour Packages &amp; Destinations
          </h1>
          <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto">
            Discover Heritage. Experience Rajasthan. Explore India. Starting from our flagship hub in Chittorgarh, travel across Mewar, Marwar, and royal Rajasthan with transparent customized quotations.
          </p>
        </header>

        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#25231F]">
              16 Rajasthan Destinations (Chittorgarh First)
            </h2>
            <p className="text-xs sm:text-sm text-[#25231F]/70 mt-1">
              Directly managed services in Chittorgarh &amp; Mewar, plus verified partner-based arrangements across Rajasthan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {RAJASTHAN_DESTINATIONS.map((dest) => (
              <NavLink
                key={dest.slug}
                to={getLocalizedPath(`/rajasthan-tour-packages/${dest.slug}`, lang)}
                className="bg-white rounded-2xl p-5 border border-[#EFE7D9] hover:border-[#C49A32] shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#A65F3D]">
                    {dest.serviceType}
                  </span>
                  <h3 className="text-lg font-serif font-bold text-[#25231F] flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#C49A32] shrink-0" />
                    {dest.name}
                  </h3>
                  <p className="text-xs text-[#25231F]/75 line-clamp-2">{dest.tagline}</p>
                </div>
                <span className="text-xs font-bold text-[#A65F3D] inline-flex items-center gap-1">
                  Explore Guide <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </NavLink>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#25231F]">
              Popular Rajasthan Tour Packages
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {rajasthanPackages.map((pkg) => (
              <NavLink
                key={pkg.slug}
                to={getLocalizedPath(`/tour-packages/${pkg.slug}`, lang)}
                className="bg-white rounded-2xl p-6 border border-[#EFE7D9] hover:border-[#C49A32] shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#EFE7D9] text-[#A65F3D]">
                    {pkg.category}
                  </span>
                  <h3 className="text-lg font-serif font-bold text-[#25231F]">{pkg.title}</h3>
                  <p className="text-xs text-[#25231F]/70">{pkg.destination}</p>
                  <p className="text-xs font-semibold text-[#25231F]/80 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#C49A32]" /> {pkg.duration}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#EFE7D9] flex items-center justify-between">
                  <span className="text-xs font-black text-emerald-800">{pkg.priceDisplay}</span>
                  <span className="text-xs font-bold text-[#A65F3D] inline-flex items-center gap-1">
                    View Itinerary <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </NavLink>
            ))}
          </div>
        </section>

        <QuickCallbackForm
          defaultDestination="Rajasthan"
          sourcePage="/rajasthan-tour-packages"
          title="Plan Your Customized Rajasthan Tour"
        />

        <TouristSafetyBadge />
      </div>
    </div>
  );
};

export default RajasthanTourPackagesPage;

