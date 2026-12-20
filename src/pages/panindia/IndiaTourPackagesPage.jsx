import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { MapPin, ArrowRight, Globe, Clock } from 'lucide-react';
import SEOHead from '../../components/SEOHead';
import QuickCallbackForm from '../../components/QuickCallbackForm';
import TouristSafetyBadge from '../../components/TouristSafetyBadge';
import { PAN_INDIA_DESTINATIONS, TOUR_PACKAGES_CATALOG } from '../../data/panIndiaData';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedPath } from '../../config/languages';
import { SITE_URL, buildBreadcrumbSchema } from '../../utils/seoHelpers';

const ZONES = ['All', 'North India', 'South India', 'West India', 'East & Northeast India', 'Central India'];

const IndiaTourPackagesPage = () => {
  const { lang } = useLanguage();
  const [selectedZone, setSelectedZone] = useState('All');

  const filteredDestinations =
    selectedZone === 'All'
      ? PAN_INDIA_DESTINATIONS
      : PAN_INDIA_DESTINATIONS.filter((d) => d.zone === selectedZone);

  const domesticPackages = TOUR_PACKAGES_CATALOG.filter((p) => p.region !== 'Rajasthan');

  const breadcrumbs = [
    { label: 'Home', to: getLocalizedPath('/', lang) },
    { label: 'India Tour Packages' },
  ];

  const schema = [
    buildBreadcrumbSchema(breadcrumbs),
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'India Tour Packages & Domestic Destinations | Visit Chittorgarh',
      url: `${SITE_URL}/india-tour-packages`,
      description:
        'Explore Pan-India tour packages for Kashmir, Manali, Ladakh, Kerala, Goa, Sikkim, Meghalaya & Ujjain through Visit Chittorgarh’s verified partner network.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#25231F] pt-24 sm:pt-28 pb-24">
      <SEOHead
        title="India Tour Packages & Domestic Holidays | Visit Chittorgarh"
        description="Customized India tour packages for Kashmir, Manali, Shimla, Ladakh, Kerala, Goa, Sikkim, Meghalaya & Ujjain. Request a free quote with Visit Chittorgarh."
        canonical={getLocalizedPath('/india-tour-packages', lang)}
        schema={schema}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <header className="bg-[#1C1A17] text-white rounded-3xl p-8 sm:p-12 border border-[#C49A32]/40 shadow-2xl text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-black uppercase tracking-[0.2em]">
            <Globe className="w-4 h-4" /> Pan-India Expansion • Verified Partner Network
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-black">
            India Tour Packages &amp; Destinations
          </h1>
          <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto">
            Discover Heritage. Experience Rajasthan. Explore India. Customized domestic holidays arranged through our verified travel partners across North, South, West, East &amp; Central India.
          </p>
        </header>

        <section className="space-y-6">
          <div className="text-center space-y-3">
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#25231F]">
              Explore India by Region
            </h2>
            <div className="flex flex-wrap justify-center gap-2">
              {ZONES.map((z) => (
                <button
                  key={z}
                  type="button"
                  onClick={() => setSelectedZone(z)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold transition-colors ${
                    selectedZone === z
                      ? 'bg-[#25231F] text-white'
                      : 'bg-white border border-[#EFE7D9] text-[#25231F] hover:border-[#C49A32]'
                  }`}
                >
                  {z}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDestinations.map((dest) => (
              <NavLink
                key={dest.slug}
                to={getLocalizedPath(`/india-tour-packages/${dest.slug}`, lang)}
                className="bg-white rounded-2xl p-5 border border-[#EFE7D9] hover:border-[#C49A32] shadow-sm flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#A65F3D]">
                    {dest.zone} • Verified Partner-Based
                  </span>
                  <h3 className="text-lg font-serif font-bold text-[#25231F] flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#C49A32]" /> {dest.name}
                  </h3>
                  <p className="text-xs text-[#25231F]/75 line-clamp-2">{dest.overview}</p>
                </div>
                <span className="text-xs font-bold text-[#A65F3D] inline-flex items-center gap-1">
                  View Destination Guide <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </NavLink>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#25231F]">
              Popular Domestic Tour Packages
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {domesticPackages.map((pkg) => (
              <NavLink
                key={pkg.slug}
                to={getLocalizedPath(`/tour-packages/${pkg.slug}`, lang)}
                className="bg-white rounded-2xl p-6 border border-[#EFE7D9] hover:border-[#C49A32] shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#EFE7D9] text-[#A65F3D]">
                    {pkg.region} • {pkg.category}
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
                    View Details <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </NavLink>
            ))}
          </div>
        </section>

        <QuickCallbackForm
          defaultDestination="Pan-India Holiday"
          sourcePage="/india-tour-packages"
          title="Get a Customized India Tour Quote"
        />

        <TouristSafetyBadge />
      </div>
    </div>
  );
};

export default IndiaTourPackagesPage;

