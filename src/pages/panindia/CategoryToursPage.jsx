import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Clock } from 'lucide-react';
import SEOHead from '../../components/SEOHead';
import QuickCallbackForm from '../../components/QuickCallbackForm';
import TouristSafetyBadge from '../../components/TouristSafetyBadge';
import { CATEGORY_LANDING_DATA, TOUR_PACKAGES_CATALOG } from '../../data/panIndiaData';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedPath } from '../../config/languages';
import { SITE_URL, buildBreadcrumbSchema } from '../../utils/seoHelpers';

const CategoryToursPage = () => {
  const { lang } = useLanguage();
  const location = useLocation();
  const cleanSlug = location.pathname.replace(/^\/(fr|de|it|ja|es|he|ar|hi)\//, '/').replace(/^\//, '');
  const cat = CATEGORY_LANDING_DATA[cleanSlug] || CATEGORY_LANDING_DATA['pilgrimage-tours'];

  const packages = TOUR_PACKAGES_CATALOG.filter((p) => cat.packageSlugs.includes(p.slug));

  const breadcrumbs = [
    { label: 'Home', to: getLocalizedPath('/', lang) },
    { label: cat.h1 },
  ];

  const schema = [
    buildBreadcrumbSchema(breadcrumbs),
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: cat.title,
      url: `${SITE_URL}/${cat.slug}`,
      description: cat.description,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#25231F] pt-24 sm:pt-28 pb-24">
      <SEOHead
        title={cat.title}
        description={cat.description}
        canonical={getLocalizedPath(`/${cat.slug}`, lang)}
        schema={schema}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <header className="bg-[#1C1A17] text-white rounded-3xl p-8 sm:p-12 border border-[#C49A32]/40 shadow-xl text-center space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#C49A32]/20 border border-[#C49A32]/40 text-[#E5C378] text-[11px] font-black uppercase tracking-widest">
            {cat.badge}
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-black">{cat.h1}</h1>
          <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto">{cat.subtitle}</p>
        </header>

        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EFE7D9] space-y-4">
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#25231F]">Key Highlights</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {cat.highlights.map((h) => (
              <div key={h} className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#F8F5EF] border border-[#EFE7D9]">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {packages.map((pkg) => (
            <NavLink
              key={pkg.slug}
              to={getLocalizedPath(`/tour-packages/${pkg.slug}`, lang)}
              className="bg-white rounded-2xl p-6 border border-[#EFE7D9] hover:border-[#C49A32] shadow-sm flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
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
        </section>

        <QuickCallbackForm
          defaultDestination={cat.h1}
          sourcePage={`/${cat.slug}`}
          title={`Request a Customized Quote — ${cat.h1}`}
        />

        <TouristSafetyBadge />
      </div>
    </div>
  );
};

export default CategoryToursPage;

