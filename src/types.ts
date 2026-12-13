export type Language = 'fr' | 'ar' | 'en';

export interface CategoryItem {
  id: string;
  slug: string;
  labelFr: string;
  labelAr: string;
  labelEn: string;
  descFr: string;
  descAr: string;
  descEn: string;
  sortOrder: number;
}

export interface CakeItem {
  id: string;
  titleFr: string;
  titleAr: string;
  titleEn: string;
  descFr: string;
  descAr: string;
  descEn: string;
  categoryId: string;
  imageUrl: string;
  isHeroFeatured: boolean;
  isInstagramFeatured: boolean;
  sortOrder: number;
  createdAt: number;
}

export interface SiteSettings {
  phoneDisplay: string;
  whatsappNumber: string;
  instagramUrl: string;
  instagramHandle: string;
  locationFr: string;
  locationAr: string;
  locationEn: string;
  logoUrl: string;
  heroHeadlineFr: string;
  heroHeadlineAr: string;
  heroHeadlineEn: string;
  heroDescFr: string;
  heroDescAr: string;
  heroDescEn: string;
  customTitleFr: string;
  customTitleAr: string;
  customTitleEn: string;
  customIntroFr: string;
  customIntroAr: string;
  customIntroEn: string;
  customNoteFr: string;
  customNoteAr: string;
  customNoteEn: string;
  orderNoticeFr: string;
  orderNoticeAr: string;
  orderNoticeEn: string;
  aboutTitleFr: string;
  aboutTitleAr: string;
  aboutTitleEn: string;
  aboutBodyFr: string;
  aboutBodyAr: string;
  aboutBodyEn: string;
  instagramTitleFr: string;
  instagramTitleAr: string;
  instagramTitleEn: string;
  footerReminderFr: string;
  footerReminderAr: string;
  footerReminderEn: string;
}

export interface PublicSitePayload {
  settings: SiteSettings;
  categories: CategoryItem[];
  cakes: CakeItem[];
}

export interface AuthStatusPayload {
  authenticated: boolean;
  needsSetup: boolean;
  envManaged: boolean;
}
