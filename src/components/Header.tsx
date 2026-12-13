import React, { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import type { TranslationContent } from '../i18n/translations';
import { buildWhatsAppUrl, DEFAULT_CUSTOM_WHATSAPP_MESSAGE } from '../utils/whatsapp';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  t: TranslationContent;
  logoUrl: string;
  whatsappNumber: string;
}

export const Header: React.FC<HeaderProps> = ({ t, logoUrl, whatsappNumber }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#creations', label: t.nav.creations },
    { href: '#custom-design', label: t.nav.custom },
    { href: '#how-to-order', label: t.nav.order },
    { href: '#about', label: t.nav.about },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FBF9F6]/95 backdrop-blur-sm border-b border-[#EAE1DD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        <a
          href="#home"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B48A4E] shrink-0"
        >
          <BrandMark logoUrl={logoUrl} size="sm" showWordmark />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#5A4B48]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#241C1A] underline-offset-8 hover:underline decoration-[#B48A4E] transition-colors whitespace-nowrap shrink-0 py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={buildWhatsAppUrl(whatsappNumber, DEFAULT_CUSTOM_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-semibold tracking-wide bg-[#241C1A] text-[#FBF9F6] hover:bg-[#3A2D2A] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A4E]"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#D8B47C]" aria-hidden="true" />
            <span>{t.nav.whatsappAction}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Menu"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#241C1A] border border-[#E5DBD7] rounded-sm hover:bg-[#F6ECEB] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#EAE1DD] bg-[#FBF9F6] px-6 py-4 flex flex-col gap-1"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 text-base font-medium text-[#241C1A] border-b border-[#F1E8E5] last:border-b-0"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
