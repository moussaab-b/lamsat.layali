import React from 'react';
import { Instagram, Lock, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { TranslationContent } from '../i18n/translations';
import type { CakeItem, Language, SiteSettings } from '../types';
import { getCakeTitle, getSettingsText } from '../utils/localize';
import { buildWhatsAppUrl, DEFAULT_CUSTOM_WHATSAPP_MESSAGE } from '../utils/whatsapp';

interface InstagramAndContactSectionProps {
  t: TranslationContent;
  language: Language;
  settings: SiteSettings;
  instagramCakes: CakeItem[];
  onOpenLightbox: (cake: CakeItem) => void;
  onNavigateAdmin: () => void;
}

export const InstagramAndContactSection: React.FC<InstagramAndContactSectionProps> = ({
  t,
  language,
  settings,
  instagramCakes,
  onOpenLightbox,
  onNavigateAdmin,
}) => {
  const locationValue = getSettingsText(settings, language, 'location');
  const instagramTitle = getSettingsText(settings, language, 'instagramTitle');
  const footerReminder = getSettingsText(settings, language, 'footerReminder');

  return (
    <>
      <section className="py-20 lg:py-24 bg-[#FBF9F6] border-b border-[#EAE1DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#EAE1DD]">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A6F42]">
                {t.instagram.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#241C1A] mt-2 text-balance">
                {instagramTitle}
              </h2>
              <p className="mt-3 text-base text-[#5B4D4A] leading-relaxed">
                {t.instagram.subtitle}
              </p>
            </div>

            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] bg-[#241C1A] text-[#FBF9F6] hover:bg-[#3A2D2A] text-xs font-semibold uppercase tracking-[0.1em] rounded-sm transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <Instagram className="w-4 h-4 text-[#D8B47C]" aria-hidden="true" />
              <span>
                {t.instagram.followPrefix} {settings.instagramHandle}
              </span>
            </a>
          </div>

          {instagramCakes.length > 0 ? (
            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-5">
              {instagramCakes.slice(0, 8).map((cake) => (
                <button
                  key={cake.id}
                  type="button"
                  onClick={() => onOpenLightbox(cake)}
                  className="group relative aspect-square bg-[#FAF4F2] border border-[#E7DCD8] rounded-sm overflow-hidden text-start focus-visible:outline-2 focus-visible:outline-[#B48A4E]"
                >
                  <img
                    src={cake.imageUrl}
                    alt={getCakeTitle(cake, language)}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                  />
                </button>
              ))}
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[1, 2, 3, 4].map((slot) => (
                <a
                  key={slot}
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aspect-square p-6 bg-white border border-[#E7DCD8] hover:border-[#9A6F42] rounded-sm flex flex-col items-center justify-center text-center transition-colors"
                >
                  <Instagram className="w-5 h-5 text-[#9A6F42] mb-3" aria-hidden="true" />
                  <span className="text-xs font-medium text-[#5B4D4A]">
                    {t.instagram.emptySlotText}
                  </span>
                  <span dir="ltr" className="mt-1.5 text-[11px] tracking-[0.06em] text-[#9A6F42]">
                    {settings.instagramHandle}
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="contact" className="py-20 lg:py-24 bg-white border-b border-[#EAE1DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A6F42]">
                {t.contact.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#241C1A] mt-2 text-balance">
                {t.contact.title}
              </h2>
              <p className="mt-4 text-base text-[#5B4D4A] leading-relaxed">
                {t.contact.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={buildWhatsAppUrl(
                    settings.whatsappNumber,
                    DEFAULT_CUSTOM_WHATSAPP_MESSAGE
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 min-h-[48px] bg-[#241C1A] text-[#FBF9F6] hover:bg-[#3A2D2A] text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 text-[#D8B47C]" aria-hidden="true" />
                  <span>{t.contact.ctaWhatsapp}</span>
                </a>

                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 min-h-[48px] bg-[#F8F0EF] text-[#241C1A] border border-[#E2CECA] hover:bg-[#F1E2E0] text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <Instagram className="w-4 h-4 text-[#9A6F42]" aria-hidden="true" />
                  <span>{t.contact.ctaInstagram}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <a
                href={buildWhatsAppUrl(
                  settings.whatsappNumber,
                  DEFAULT_CUSTOM_WHATSAPP_MESSAGE
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 bg-[#FBF9F6] border border-[#E7DCD8] hover:border-[#B48A4E] rounded-sm transition-colors"
              >
                <Phone className="w-5 h-5 text-[#9A6F42]" aria-hidden="true" />
                <p className="mt-4 text-xs uppercase tracking-[0.12em] text-[#7C6863]">
                  {t.contact.whatsappLabel}
                </p>
                <p dir="ltr" className="mt-1.5 text-sm font-semibold text-[#241C1A] tabular-nums">
                  {settings.phoneDisplay}
                </p>
              </a>

              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 bg-[#FBF9F6] border border-[#E7DCD8] hover:border-[#B48A4E] rounded-sm transition-colors"
              >
                <Instagram className="w-5 h-5 text-[#9A6F42]" aria-hidden="true" />
                <p className="mt-4 text-xs uppercase tracking-[0.12em] text-[#7C6863]">
                  {t.contact.instagramLabel}
                </p>
                <p dir="ltr" className="mt-1.5 text-sm font-semibold text-[#241C1A] break-all">
                  {settings.instagramHandle}
                </p>
              </a>

              <div className="p-6 bg-[#FBF9F6] border border-[#E7DCD8] rounded-sm">
                <MapPin className="w-5 h-5 text-[#9A6F42]" aria-hidden="true" />
                <p className="mt-4 text-xs uppercase tracking-[0.12em] text-[#7C6863]">
                  {t.contact.locationLabel}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#241C1A]">
                  {locationValue}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#241C1A] text-[#FBF9F6] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-10 border-b border-[#3E312E]">
            <div className="flex flex-col gap-3">
              <div className="inline-flex items-center gap-3">
                {settings.logoUrl ? (
                  <img
                    src={settings.logoUrl}
                    alt="Sweet Atelier Agadir"
                    referrerPolicy="no-referrer"
                    className="h-11 w-11 object-contain bg-white/95 rounded-sm p-1"
                  />
                ) : (
                  <span className="h-10 w-10 border border-[#B48A4E] rounded-full inline-flex items-center justify-center font-display text-base font-semibold text-[#EAD3B3]">
                    SA
                  </span>
                )}
                <span className="font-display text-2xl font-semibold tracking-tight text-[#FBF9F6]">
                  Sweet Atelier Agadir
                </span>
              </div>
              <p className="text-sm text-[#D7C9C5]">{footerReminder}</p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-[#EAD3B3]">
              <a
                href={buildWhatsAppUrl(
                  settings.whatsappNumber,
                  DEFAULT_CUSTOM_WHATSAPP_MESSAGE
                )}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="hover:text-white transition-colors tabular-nums"
              >
                WhatsApp: {settings.phoneDisplay}
              </a>
              <span aria-hidden="true" className="text-[#6E5D59]">
                ·
              </span>
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram: {settings.instagramHandle}
              </a>
              <span aria-hidden="true" className="text-[#6E5D59]">
                ·
              </span>
              <span>{locationValue}</span>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B6A5A1]">
            <p>{t.footer.rights}</p>
            <a
              href="/admin"
              onClick={(e) => {
                e.preventDefault();
                onNavigateAdmin();
              }}
              className="inline-flex items-center gap-1.5 text-[#9F8B86] hover:text-[#EAD3B3] transition-colors"
            >
              <Lock className="w-3 h-3" aria-hidden="true" />
              <span>{t.footer.adminLink}</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};
