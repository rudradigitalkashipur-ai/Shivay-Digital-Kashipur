import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { getGalleryItems, type GalleryCategory } from '../data/agencyData';
import { usePreferences } from '../context/PreferencesContext';
import { navigateTo } from '../types/routes';
import { ResilientImage } from '../components/ResilientImage';
import { PageKnowledgeBase } from '../components/PageKnowledgeBase';

export function GalleryPage() {
  const { language } = usePreferences();
  const items = getGalleryItems(language);

  const [category, setCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categoryTabs: { id: GalleryCategory; label: string }[] = [
    { id: 'All', label: language === 'hi' ? 'सभी इमेजेस (10)' : 'All Media (10)' },
    { id: 'Brand & Emblem', label: language === 'hi' ? 'ब्रांड लोगो' : 'Brand & Emblem' },
    { id: 'Studio & Team', label: language === 'hi' ? 'स्टूडियो और टीम' : 'Studio & Team' },
    { id: 'Web & Production', label: language === 'hi' ? 'वेब व प्रोडक्शन' : 'Web & Production' },
    { id: 'Agency Blueprints', label: language === 'hi' ? 'एजेंसी ब्लूप्रिंट्स' : 'Agency Blueprints' },
  ];

  const visibleItems =
    category === 'All' ? items : items.filter((item) => item.category === category);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % visibleItems.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visibleItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null && visibleItems[lightboxIndex] ? visibleItems[lightboxIndex] : null;

  return (
    <div className="bg-white dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-[#F5F5F5] transition-colors">
      {/* Header Band */}
      <section className="bg-neutral-900 dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#0A0A0A] border-b border-neutral-800 dark:border-[#D4D4D4]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 flex flex-col gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-neutral-300 dark:text-[#525252]">
              {language === 'hi'
                ? 'गैलरी · स्टूडियो, लोगो और प्लानिंग नोट्स'
                : 'Gallery · Studio, Emblem & Blueprints'}
            </p>
            <h1
              className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.06] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {language === 'hi' ? 'Shivay स्टूडियो और प्रोजेक्ट गैलरी' : 'Inside Shivay Growth Studio'}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-300 dark:text-[#404040] leading-relaxed">
              {language === 'hi'
                ? 'आधिकारिक SHIVAY GROWTH STUDIO लोगो, रणनीतिक सत्र, ई-कॉमर्स व रील्स प्रोडक्शन और एजेंसी की मूल प्लानिंग नोटबुक पृष्ठों को देखें।'
                : 'Explore our official SHIVAY GROWTH STUDIO crest, team analytics sessions, web & video builds, and founder agency planning blueprints.'}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter gallery images by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-neutral-800 dark:bg-[#E5E5E5] rounded-lg self-start"
          >
            {categoryTabs.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCategory(cat.id);
                    setLightboxIndex(null);
                  }}
                  aria-pressed={active}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#00E676] text-[#0A0A0A] font-semibold'
                      : 'text-neutral-300 dark:text-[#404040] hover:text-white dark:hover:text-[#0A0A0A]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {visibleItems.map((item, idx) => {
            const isLogo = item.category === 'Brand & Emblem';
            const isBlueprint = item.category === 'Agency Blueprints';
            const isWide = idx === 0 && visibleItems.length % 2 === 1;
            return (
              <figure
                key={item.id}
                className={`bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-2xl overflow-hidden flex flex-col justify-between ${
                  isWide ? 'md:col-span-12' : 'md:col-span-6'
                }`}
              >
                <div
                  className={`relative group overflow-hidden border-b border-neutral-200 dark:border-[#2E2E2E] ${
                    isLogo ? 'bg-[#F5F5F5]' : 'bg-neutral-200 dark:bg-[#0A0A0A]'
                  } ${isWide ? 'aspect-16/9 max-h-[460px]' : 'aspect-4/3'}`}
                >
                  <ResilientImage
                    src={item.src}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.02] ${
                      isLogo || isBlueprint ? 'object-contain p-3' : 'object-cover'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Inspect ${item.title} full size`}
                    className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#F5F5F5] bg-[#0A0A0A]/85 hover:bg-[#00E676] hover:text-[#0A0A0A] border border-[#454545] rounded-lg transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    {language === 'hi' ? 'फुल साइज़ देखें' : 'View Full Size'}
                  </button>
                </div>

                <figcaption className="p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-1.5 max-w-xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-[#A3A3A3]">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.location}</span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#0A0A0A] dark:text-[#F5F5F5]">
                      {item.title}
                    </h2>
                    <p className="text-sm text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                      {item.caption}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigateTo(item.linkedPage)}
                    className="text-xs font-semibold text-emerald-700 dark:text-[#00E676] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-end"
                  >
                    {item.linkedLabel}
                  </button>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      <PageKnowledgeBase pageKey="gallery" />

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
        >
          <div className="relative w-full max-w-5xl bg-white dark:bg-[#161616] text-[#0A0A0A] dark:text-[#F5F5F5] border border-neutral-300 dark:border-[#454545] rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-neutral-200 dark:border-[#2E2E2E]">
              <div className="min-w-0">
                <p className="text-xs text-neutral-500 dark:text-[#A3A3A3] truncate">
                  {activeLightboxItem.category} · {activeLightboxItem.location}
                </p>
                <p className="font-display text-base sm:text-lg font-bold truncate">
                  {activeLightboxItem.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-neutral-500 dark:text-[#A3A3A3] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5] hover:bg-neutral-100 dark:hover:bg-[#242424] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-neutral-100 dark:bg-[#0A0A0A] max-h-[65vh] flex items-center justify-center overflow-hidden p-2">
              <ResilientImage
                src={activeLightboxItem.src}
                alt={activeLightboxItem.alt}
                fallbackTitle={activeLightboxItem.title}
                className="max-h-[63vh] w-auto object-contain"
              />
            </div>

            <div className="px-5 py-4 border-t border-neutral-200 dark:border-[#2E2E2E] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-neutral-600 dark:text-[#B8B8B8] max-w-2xl">
                {activeLightboxItem.caption}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null
                        ? 0
                        : (prev - 1 + visibleItems.length) % visibleItems.length
                    )
                  }
                  aria-label="Previous image"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-neutral-300 dark:border-[#333333] hover:border-[#00E676] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="font-mono tabular-nums text-xs text-neutral-500 dark:text-[#A3A3A3] px-2">
                  {(lightboxIndex ?? 0) + 1} / {visibleItems.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? 0 : (prev + 1) % visibleItems.length
                    )
                  }
                  aria-label="Next image"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-neutral-300 dark:border-[#333333] hover:border-[#00E676] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
