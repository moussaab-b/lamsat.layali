import React, { useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import type { TranslationContent } from '../i18n/translations';
import type { CakeItem, CategoryItem, Language } from '../types';
import {
  getCakeDesc,
  getCakeTitle,
  getCategoryDesc,
  getCategoryLabel,
} from '../utils/localize';
import { buildCakeOrderWhatsAppUrl } from '../utils/whatsapp';

interface LightboxModalProps {
  cake: CakeItem | null;
  category: CategoryItem | null;
  language: Language;
  whatsappNumber: string;
  orderNotice: string;
  t: TranslationContent;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  cake,
  category,
  language,
  whatsappNumber,
  orderNotice,
  t,
  onClose,
}) => {
  useEffect(() => {
    if (!cake) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [cake, onClose]);

  if (!cake) return null;

  const categoryLabel = category ? getCategoryLabel(category, language) : '';
  const title = getCakeTitle(cake, language);
  const description =
    getCakeDesc(cake, language) || (category ? getCategoryDesc(category, language) : '');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 bg-[#1B1412]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#FBF9F6] border border-[#E5DBD7] rounded-sm overflow-hidden grid grid-cols-1 md:grid-cols-12 max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.lightbox.closeButton}
          className="absolute top-3 end-3 z-10 w-10 h-10 inline-flex items-center justify-center bg-white/95 text-[#241C1A] border border-[#E5DBD7] hover:bg-[#F6ECEB] rounded-sm transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="md:col-span-7 bg-[#FAF4F2] flex items-center justify-center p-4 max-h-[55vh] md:max-h-[85vh]">
          <img
            src={cake.imageUrl}
            alt={title}
            referrerPolicy="no-referrer"
            className="max-w-full max-h-full object-contain"
          />
        </div>

        <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-[#9A6F42] font-semibold">
              {categoryLabel}
            </p>
            <h3 className="font-display text-3xl font-semibold text-[#241C1A] mt-2 text-balance">
              {title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#5B4D4A]">{description}</p>
          </div>

          <div className="mt-8 pt-6 border-t border-[#EAE1DD] space-y-4">
            <p className="text-xs leading-relaxed text-[#6E5D59]">{orderNotice}</p>
            <a
              href={buildCakeOrderWhatsAppUrl(whatsappNumber, title, categoryLabel)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 min-h-[48px] bg-[#241C1A] text-[#FBF9F6] hover:bg-[#3A2D2A] text-sm font-medium rounded-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#D8B47C]" aria-hidden="true" />
              <span>{t.gallery.orderModelButton}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
