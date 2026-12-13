import React, { useState } from 'react';
import { Maximize2, MessageCircle } from 'lucide-react';
import type { TranslationContent } from '../i18n/translations';
import type { CakeItem, CategoryItem, Language } from '../types';
import {
  getCakeDesc,
  getCakeTitle,
  getCategoryDesc,
  getCategoryLabel,
} from '../utils/localize';
import { buildCakeOrderWhatsAppUrl } from '../utils/whatsapp';

interface GallerySectionProps {
  t: TranslationContent;
  language: Language;
  categories: CategoryItem[];
  cakes: CakeItem[];
  whatsappNumber: string;
  onOpenLightbox: (cake: CakeItem) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({
  t,
  language,
  categories,
  cakes,
  whatsappNumber,
  onOpenLightbox,
}) => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('all');

  const filteredCakes =
    activeCategoryId === 'all'
      ? cakes
      : cakes.filter((cake) => cake.categoryId === activeCategoryId);

  const visibleCategories =
    activeCategoryId === 'all'
      ? categories
      : categories.filter((c) => c.id === activeCategoryId);

  const findCategory = (categoryId: string) =>
    categories.find((c) => c.id === categoryId);

  return (
    <section id="creations" className="py-20 lg:py-28 bg-[#FBF9F6] border-b border-[#EAE1DD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl pb-10 border-b border-[#EAE1DD]">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A6F42]">
            {t.gallery.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#241C1A] mt-2 text-balance">
            {t.gallery.title}
          </h2>
          <p className="mt-4 text-base text-[#5B4D4A] leading-relaxed">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Dynamic Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={t.gallery.title}
          className="flex flex-wrap items-center gap-2 py-8"
        >
          <button
            role="tab"
            aria-selected={activeCategoryId === 'all'}
            type="button"
            onClick={() => setActiveCategoryId('all')}
            className={`px-4 py-2.5 min-h-[40px] text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
              activeCategoryId === 'all'
                ? 'bg-[#241C1A] text-[#FBF9F6]'
                : 'bg-white border border-[#E7DCD8] text-[#5B4D4A] hover:border-[#C9A882] hover:text-[#241C1A]'
            }`}
          >
            <span>{t.gallery.allLabel}</span>
            {cakes.length > 0 && (
              <span
                className={`ms-2 tabular-nums text-xs ${
                  activeCategoryId === 'all' ? 'text-[#D8B47C]' : 'text-[#8C7A75]'
                }`}
              >
                {cakes.length}
              </span>
            )}
          </button>

          {categories.map((cat) => {
            const count = cakes.filter((c) => c.categoryId === cat.id).length;
            const isActive = activeCategoryId === cat.id;

            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategoryId(cat.id)}
                className={`px-4 py-2.5 min-h-[40px] text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#241C1A] text-[#FBF9F6]'
                    : 'bg-white border border-[#E7DCD8] text-[#5B4D4A] hover:border-[#C9A882] hover:text-[#241C1A]'
                }`}
              >
                <span>{getCategoryLabel(cat, language)}</span>
                {cakes.length > 0 && (
                  <span
                    className={`ms-2 tabular-nums text-xs ${
                      isActive ? 'text-[#D8B47C]' : 'text-[#8C7A75]'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Real Uploaded Cakes */}
        {filteredCakes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredCakes.map((cake) => {
              const cat = findCategory(cake.categoryId);
              const catLabel = cat ? getCategoryLabel(cat, language) : '';
              const title = getCakeTitle(cake, language);
              const description =
                getCakeDesc(cake, language) || (cat ? getCategoryDesc(cat, language) : '');

              return (
                <article
                  key={cake.id}
                  className="bg-white border border-[#E7DCD8] rounded-sm overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="relative aspect-[4/4] bg-[#FAF4F2] border-b border-[#EFE6E2] overflow-hidden group">
                    <img
                      src={cake.imageUrl}
                      alt={title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(cake)}
                      aria-label={`${t.gallery.viewLargeButton} — ${title}`}
                      className="absolute bottom-3 end-3 w-10 h-10 inline-flex items-center justify-center bg-white/95 text-[#241C1A] border border-[#E5DBD7] hover:bg-white rounded-sm transition-colors opacity-95 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[#9A6F42] font-medium">
                        {catLabel}
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-[#241C1A] mt-1.5">
                        {title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#5B4D4A]">
                        {description}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#F1E8E5]">
                      <a
                        href={buildCakeOrderWhatsAppUrl(whatsappNumber, title, catLabel)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] bg-[#241C1A] text-[#FBF9F6] hover:bg-[#3A2D2A] text-xs font-semibold uppercase tracking-[0.08em] rounded-sm transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 text-[#D8B47C]" aria-hidden="true" />
                        <span>{t.gallery.orderModelButton}</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleCategories.map((cat, index) => {
              const catLabel = getCategoryLabel(cat, language);
              const catDesc = getCategoryDesc(cat, language);
              return (
                <article
                  key={cat.id}
                  className="bg-white border border-[#E7DCD8] rounded-sm overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] bg-gradient-to-br from-[#FBF7F5] to-[#F4E6E6] border-b border-[#EFE6E2] p-6 flex flex-col justify-between">
                    <div className="flex items-center justify-between text-xs text-[#9A6F42] font-medium">
                      <span className="tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>Sweet Atelier Agadir</span>
                    </div>

                    <div className="my-auto text-center">
                      <p className="font-display text-2xl sm:text-3xl font-semibold text-[#241C1A]">
                        {catLabel}
                      </p>
                      <p className="mt-3 text-xs text-[#6E5D59] leading-relaxed max-w-xs mx-auto">
                        {t.gallery.emptyCategoryNotice}
                      </p>
                    </div>

                    <div className="text-[11px] uppercase tracking-[0.14em] text-[#8C7A75] text-center">
                      Agadir · Sur-Mesure
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[#9A6F42] font-medium">
                        {t.gallery.kicker}
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-[#241C1A] mt-1.5">
                        {catLabel}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#5B4D4A]">
                        {catDesc}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#F1E8E5]">
                      <a
                        href={buildCakeOrderWhatsAppUrl(whatsappNumber, catLabel)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] bg-[#241C1A] text-[#FBF9F6] hover:bg-[#3A2D2A] text-xs font-semibold uppercase tracking-[0.08em] rounded-sm transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 text-[#D8B47C]" aria-hidden="true" />
                        <span>{t.gallery.orderModelButton}</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
