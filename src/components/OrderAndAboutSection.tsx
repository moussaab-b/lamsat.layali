import React from 'react';
import type { TranslationContent } from '../i18n/translations';
import type { Language, SiteSettings } from '../types';
import { getSettingsText } from '../utils/localize';

interface OrderAndAboutSectionProps {
  t: TranslationContent;
  language: Language;
  settings: SiteSettings;
}

export const OrderAndAboutSection: React.FC<OrderAndAboutSectionProps> = ({
  t,
  language,
  settings,
}) => {
  const primaryNotice = getSettingsText(settings, language, 'orderNotice');
  const secondaryNotice =
    language === 'ar' ? settings.orderNoticeFr : settings.orderNoticeAr;

  return (
    <>
      <section id="how-to-order" className="py-20 lg:py-24 bg-[#FBF9F6] border-b border-[#EAE1DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A6F42]">
              {t.orderInfo.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#241C1A] mt-2 text-balance">
              {t.orderInfo.title}
            </h2>
          </div>

          <div className="mt-8 p-6 sm:p-8 bg-[#F8F0EF] border border-[#E2CECA] rounded-sm grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
            <p className="text-base sm:text-lg font-medium text-[#241C1A] leading-relaxed">
              {primaryNotice}
            </p>
            {secondaryNotice && (
              <p
                dir={language === 'ar' ? 'ltr' : 'rtl'}
                lang={language === 'ar' ? 'fr' : 'ar'}
                className={`${
                  language === 'ar' ? '' : 'font-arabic'
                } text-base sm:text-lg font-medium text-[#241C1A] leading-relaxed`}
              >
                {secondaryNotice}
              </p>
            )}
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
            {t.orderInfo.steps.map((step) => (
              <div
                key={step.number}
                className="p-7 bg-white border border-[#E7DCD8] rounded-sm flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-3xl font-semibold text-[#B48A4E] tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#241C1A] mt-3">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5B4D4A]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm text-[#6E5D59]">{t.orderInfo.directConfirmNote}</p>
        </div>
      </section>

      <section id="about" className="py-20 lg:py-24 bg-white border-b border-[#EAE1DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A6F42]">
                {t.about.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#241C1A] mt-2 text-balance">
                {getSettingsText(settings, language, 'aboutTitle')}
              </h2>
              <p className="mt-6 text-lg sm:text-xl font-display leading-relaxed text-[#3B2E2B]">
                {getSettingsText(settings, language, 'aboutBody')}
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#FBF9F6] border border-[#E7DCD8] rounded-sm divide-y divide-[#EAE1DD]">
              <div className="p-5 flex items-baseline justify-between gap-4">
                <span className="text-xs uppercase tracking-[0.14em] text-[#7C6863]">
                  {t.about.locationLabel}
                </span>
                <span className="text-sm font-semibold text-[#241C1A]">
                  {getSettingsText(settings, language, 'location')}
                </span>
              </div>
              <div className="p-5 flex items-baseline justify-between gap-4">
                <span className="text-xs uppercase tracking-[0.14em] text-[#7C6863]">
                  {t.about.specialtyLabel}
                </span>
                <span className="text-sm font-semibold text-[#241C1A] text-end">
                  {t.about.specialtyValue}
                </span>
              </div>
              <div className="p-5 flex items-baseline justify-between gap-4">
                <span className="text-xs uppercase tracking-[0.14em] text-[#7C6863]">
                  {t.about.advanceLabel}
                </span>
                <span className="text-sm font-semibold text-[#9A6F42]">
                  {t.about.advanceValue}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
