import React from 'react';
import { ArrowDown, Maximize2, MessageCircle } from 'lucide-react';
import type { TranslationContent } from '../i18n/translations';
import type { CakeItem, CategoryItem, Language, SiteSettings } from '../types';
import { getCakeTitle, getCategoryLabel, getSettingsText } from '../utils/localize';
import { buildWhatsAppUrl, DEFAULT_CUSTOM_WHATSAPP_MESSAGE } from '../utils/whatsapp';
import { BrandMark } from './BrandMark';

interface HeroProps {
  t: TranslationContent;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  settings: SiteSettings;
  categories: CategoryItem[];
  heroCakes: CakeItem[];
  onOpenLightbox: (cake: CakeItem) => void;
}

export const Hero: React.FC<HeroProps> = ({
  t,
  language,
  onLanguageChange,
  settings,
  categories,
  heroCakes,
  onOpenLightbox,
}) => {
  const primaryHeroCake = heroCakes[0] ?? null;
  const secondaryHeroCakes = heroCakes.slice(1, 3);

  const locationText = getSettingsText(settings, language, 'location');
  const mainHeadline = getSettingsText(settings, language, 'heroHeadline');
  const secondaryHeadline =
    language === 'ar' ? settings.heroHeadlineFr : settings.heroHeadlineAr;
  const descriptionText = getSettingsText(settings, language, 'heroDesc');

  const getCatLabel = (catId: string) => {
    const found = categories.find((c) => c.id === catId);
    return found ? getCategoryLabel(found, language) : '';
  };

  return (
    <section
      id="home"
      className="relative border-b border-[#EAE1DD] bg-gradient-to-b from-[#FBF9F6] via-[#FDF8F7] to-[#FBF9F6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-6 pb-16 lg:pt-10 lg:pb-24">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-[#EFE6E2]">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#7C6863]">
            {locationText} · {t.hero.taglineSuffix}
          </p>

          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center border border-[#E5DBD7] bg-white rounded-sm p-0.5"
          >
            {(['fr', 'ar', 'en'] as Language[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onLanguageChange(lang)}
                className={`px-3 py-1.5 min-h-[36px] text-xs font-semibold tracking-wide transition-colors rounded-sm whitespace-nowrap shrink-0 ${
                  language === lang
                    ? 'bg-[#241C1A] text-[#FBF9F6]'
                    : 'text-[#6E5D59] hover:text-[#241C1A]'
                }`}
              >
                {lang === 'fr' ? 'Français' : lang === 'ar' ? 'العربية' : 'English'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="mb-6">
                <BrandMark
                  logoUrl={settings.logoUrl}
                  size="lg"
                  showWordmark={!settings.logoUrl}
                />
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold leading-[1.12] tracking-tight text-[#241C1A] text-balance">
                {mainHeadline}
              </h1>

              {secondaryHeadline && (
                <p
                  dir={language === 'ar' ? 'ltr' : 'rtl'}
                  lang={language === 'ar' ? 'fr' : 'ar'}
                  className={`mt-4 text-xl sm:text-2xl font-medium text-[#9A6F42] leading-relaxed text-balance ${
                    language === 'ar' ? 'font-display' : 'font-arabic'
                  }`}
                >
                  {secondaryHeadline}
                </p>
              )}

              <p className="mt-5 text-base leading-[1.7] text-[#5B4D4A] max-w-xl">
                {descriptionText}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#creations"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] bg-[#241C1A] text-[#FBF9F6] hover:bg-[#3A2D2A] text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A4E]"
                >
                  <span>{t.hero.ctaExplore}</span>
                  <ArrowDown className="w-4 h-4 text-[#D8B47C]" aria-hidden="true" />
                </a>

                <a
                  href={buildWhatsAppUrl(
                    settings.whatsappNumber,
                    DEFAULT_CUSTOM_WHATSAPP_MESSAGE
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] bg-[#F4E3E4] text-[#241C1A] border border-[#DFC4C6] hover:bg-[#EBD4D6] text-sm font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A4E]"
                >
                  <MessageCircle className="w-4 h-4 text-[#8B5E63]" aria-hidden="true" />
                  <span>{t.hero.ctaWhatsapp}</span>
                </a>
              </div>
            </div>

            <div className="mt-10 p-5 sm:p-6 bg-white border border-[#E7DCD8] rounded-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6F42] mb-2">
                {t.hero.noticeLabel}
              </p>
              <p className="text-sm font-medium text-[#241C1A] leading-relaxed">
                {getSettingsText(settings, language, 'orderNotice')}
              </p>
              {language !== 'ar' && settings.orderNoticeAr && (
                <p
                  dir="rtl"
                  lang="ar"
                  className="font-arabic mt-2 text-sm text-[#5B4D4A] leading-relaxed"
                >
                  {settings.orderNoticeAr}
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            {primaryHeroCake ? (
              <div className="h-full flex flex-col gap-4">
                <div className="relative flex-1 min-h-[380px] lg:min-h-[460px] bg-[#FAF4F2] border border-[#E7DCD8] rounded-sm overflow-hidden group">
                  <img
                    src={primaryHeroCake.imageUrl}
                    alt={getCakeTitle(primaryHeroCake, language)}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain bg-[#FAF4F2]"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#1E1513]/80 via-[#1E1513]/40 to-transparent flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[#EAD3B3]">
                        {getCatLabel(primaryHeroCake.categoryId)}
                      </p>
                      <p className="font-display text-2xl font-semibold text-white">
                        {getCakeTitle(primaryHeroCake, language)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(primaryHeroCake)}
                      aria-label={t.gallery.viewLargeButton}
                      className="inline-flex items-center justify-center w-10 h-10 bg-white/90 text-[#241C1A] hover:bg-white rounded-sm transition-colors shrink-0"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {secondaryHeroCakes.length > 0 && (
                  <div className="grid grid-cols-2 gap-4">
                    {secondaryHeroCakes.map((cake) => (
                      <button
                        key={cake.id}
                        type="button"
                        onClick={() => onOpenLightbox(cake)}
                        className="relative h-36 bg-[#FAF4F2] border border-[#E7DCD8] rounded-sm overflow-hidden text-start group focus-visible:outline-2 focus-visible:outline-[#B48A4E]"
                      >
                        <img
                          src={cake.imageUrl}
                          alt={getCakeTitle(cake, language)}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="h-full min-h-[420px] lg:min-h-full bg-[#F8F0EF] border border-[#E5D7D4] rounded-sm p-8 sm:p-10 flex flex-col justify-between">
                <div className="flex items-center justify-between border-b border-[#E8DAD7] pb-4">
                  <span className="text-xs uppercase tracking-[0.16em] text-[#8E6A42] font-semibold">
                    Sweet Atelier Agadir
                  </span>
                  <span className="text-xs text-[#7C6863]">{locationText}</span>
                </div>

                <div className="my-auto py-10 text-center max-w-md mx-auto">
                  <div className="mb-6 flex justify-center">
                    <BrandMark logoUrl={settings.logoUrl} size="lg" showWordmark={false} />
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#241C1A] text-balance">
                    {t.hero.showcaseTitle}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#5B4D4A]">
                    {t.hero.showcaseSubtitle}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#E8DAD7] text-center text-xs text-[#6E5D59]">
                  {categories.slice(0, 3).map((cat) => (
                    <span key={cat.id} className="truncate">
                      {getCategoryLabel(cat, language)}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
