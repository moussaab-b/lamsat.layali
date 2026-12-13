import type { CakeItem, CategoryItem, Language, SiteSettings } from '../types';

export function pickLocalized(
  lang: Language,
  fr: string,
  ar: string,
  en: string
): string {
  if (lang === 'ar') return ar || fr || en;
  if (lang === 'en') return en || fr || ar;
  return fr || en || ar;
}

export function getCategoryLabel(cat: CategoryItem, lang: Language): string {
  return pickLocalized(lang, cat.labelFr, cat.labelAr, cat.labelEn);
}

export function getCategoryDesc(cat: CategoryItem, lang: Language): string {
  return pickLocalized(lang, cat.descFr, cat.descAr, cat.descEn);
}

export function getCakeTitle(cake: CakeItem, lang: Language): string {
  return pickLocalized(lang, cake.titleFr, cake.titleAr, cake.titleEn);
}

export function getCakeDesc(cake: CakeItem, lang: Language): string {
  return pickLocalized(lang, cake.descFr, cake.descAr, cake.descEn);
}

export function getSettingsText(
  settings: SiteSettings,
  lang: Language,
  prefix:
    | 'location'
    | 'heroHeadline'
    | 'heroDesc'
    | 'customTitle'
    | 'customIntro'
    | 'customNote'
    | 'orderNotice'
    | 'aboutTitle'
    | 'aboutBody'
    | 'instagramTitle'
    | 'footerReminder'
): string {
  const fr = settings[`${prefix}Fr` as keyof SiteSettings];
  const ar = settings[`${prefix}Ar` as keyof SiteSettings];
  const en = settings[`${prefix}En` as keyof SiteSettings];
  return pickLocalized(lang, fr, ar, en);
}
