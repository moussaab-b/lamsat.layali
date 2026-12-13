import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import type { TranslationContent } from '../i18n/translations';
import type { Language, SiteSettings } from '../types';
import { getSettingsText } from '../utils/localize';
import { buildCustomOrderWhatsAppUrl } from '../utils/whatsapp';

interface CustomDesignSectionProps {
  t: TranslationContent;
  language: Language;
  settings: SiteSettings;
}

export const CustomDesignSection: React.FC<CustomDesignSectionProps> = ({
  t,
  language,
  settings,
}) => {
  const [theme, setTheme] = useState('');
  const [nameOrAge, setNameOrAge] = useState('');
  const [colors, setColors] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildCustomOrderWhatsAppUrl(settings.whatsappNumber, {
      theme,
      nameOrAge,
      colors,
      eventDate,
      notes,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="custom-design" className="py-20 lg:py-28 bg-white border-b border-[#EAE1DD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A6F42]">
              {t.custom.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#241C1A] mt-2 text-balance">
              {getSettingsText(settings, language, 'customTitle')}
            </h2>
            <p className="mt-5 text-base leading-[1.7] text-[#5B4D4A]">
              {getSettingsText(settings, language, 'customIntro')}
            </p>

            <div className="mt-8 pt-8 border-t border-[#EAE1DD]">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 text-sm text-[#241C1A]">
                {t.custom.optionsList.map((option, idx) => (
                  <li
                    key={option}
                    className="flex items-baseline gap-3 pb-2.5 border-b border-[#F3ECE9]"
                  >
                    <span className="text-xs tabular-nums font-semibold text-[#9A6F42]">
                      0{idx + 1}
                    </span>
                    <span className="font-medium">{option}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 p-6 bg-[#FBF9F6] border border-[#E7DCD8] rounded-sm space-y-3">
              <p className="text-sm font-medium text-[#241C1A] leading-relaxed">
                {t.custom.inspirationNote}
              </p>
              <p className="text-xs text-[#6E5D59] leading-relaxed">
                {getSettingsText(settings, language, 'customNote')}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 lg:p-10 bg-[#FBF9F6] border border-[#E5D7D4] rounded-sm"
            >
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#241C1A]">
                {t.custom.formTitle}
              </h3>

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="custom-theme"
                    className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#5B4D4A] mb-2"
                  >
                    {t.custom.fieldTheme}
                  </label>
                  <input
                    id="custom-theme"
                    type="text"
                    value={theme}
                    onChange={(e) => setTheme(e.target.value)}
                    placeholder={t.custom.fieldThemePlaceholder}
                    className="w-full px-4 py-3 bg-white border border-[#DFD2CE] focus:border-[#9A6F42] focus:outline-none text-sm text-[#241C1A] placeholder:text-[#9A8B87] rounded-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="custom-name-age"
                      className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#5B4D4A] mb-2"
                    >
                      {t.custom.fieldNameAge}
                    </label>
                    <input
                      id="custom-name-age"
                      type="text"
                      value={nameOrAge}
                      onChange={(e) => setNameOrAge(e.target.value)}
                      placeholder={t.custom.fieldNameAgePlaceholder}
                      className="w-full px-4 py-3 bg-white border border-[#DFD2CE] focus:border-[#9A6F42] focus:outline-none text-sm text-[#241C1A] placeholder:text-[#9A8B87] rounded-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="custom-colors"
                      className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#5B4D4A] mb-2"
                    >
                      {t.custom.fieldColors}
                    </label>
                    <input
                      id="custom-colors"
                      type="text"
                      value={colors}
                      onChange={(e) => setColors(e.target.value)}
                      placeholder={t.custom.fieldColorsPlaceholder}
                      className="w-full px-4 py-3 bg-white border border-[#DFD2CE] focus:border-[#9A6F42] focus:outline-none text-sm text-[#241C1A] placeholder:text-[#9A8B87] rounded-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="custom-date"
                    className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#5B4D4A] mb-2"
                  >
                    {t.custom.fieldDate}
                  </label>
                  <input
                    id="custom-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-[#DFD2CE] focus:border-[#9A6F42] focus:outline-none text-sm text-[#241C1A] rounded-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="custom-notes"
                    className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#5B4D4A] mb-2"
                  >
                    {t.custom.fieldNotes}
                  </label>
                  <textarea
                    id="custom-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.custom.fieldNotesPlaceholder}
                    className="w-full px-4 py-3 bg-white border border-[#DFD2CE] focus:border-[#9A6F42] focus:outline-none text-sm text-[#241C1A] placeholder:text-[#9A8B87] rounded-sm resize-y"
                  />
                </div>

                <div className="pt-2 space-y-3">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] bg-[#241C1A] text-[#FBF9F6] hover:bg-[#3A2D2A] text-sm font-medium rounded-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#D8B47C]" aria-hidden="true" />
                    <span>{t.custom.submitWhatsapp}</span>
                  </button>
                  <p className="text-xs text-[#6E5D59] text-center leading-relaxed">
                    {getSettingsText(settings, language, 'orderNotice')}
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
