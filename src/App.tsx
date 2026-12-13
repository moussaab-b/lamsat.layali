import { useCallback, useEffect, useState } from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminLogin } from './components/AdminLogin';
import { CustomDesignSection } from './components/CustomDesignSection';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InstagramAndContactSection } from './components/InstagramAndContactSection';
import { LightboxModal } from './components/LightboxModal';
import { OrderAndAboutSection } from './components/OrderAndAboutSection';
import type { AdminLang } from './i18n/adminTranslations';
import { TRANSLATIONS } from './i18n/translations';
import type { CakeItem, Language, PublicSitePayload } from './types';
import { fetchAuthStatus, fetchPublicSite, logoutAdmin } from './utils/api';
import { getSettingsText } from './utils/localize';

const LANG_STORAGE_KEY = 'sweet_atelier_lang';

const FALLBACK_SITE: PublicSitePayload = {
  settings: {
    phoneDisplay: '+212 762-370399',
    whatsappNumber: '212762370399',
    instagramUrl: 'https://www.instagram.com/sweet_atelier_agadir/',
    instagramHandle: '@sweet_atelier_agadir',
    locationFr: 'Agadir, Maroc',
    locationAr: 'أكادير، المغرب',
    locationEn: 'Agadir, Morocco',
    logoUrl: '',
    heroHeadlineFr: 'Des créations uniques, imaginées spécialement pour vous.',
    heroHeadlineAr: 'كيكة أحلامك، نصمموها ليك بكل حب وإبداع.',
    heroHeadlineEn: 'Des créations uniques, imaginées spécialement pour vous.',
    heroDescFr:
      'Chaque gâteau est conçu sur-mesure selon vos envies, votre thème et vos couleurs pour sublimer vos anniversaires et moments précieux à Agadir.',
    heroDescAr:
      'كل كيكة كنصمموها حسب ذوقكم، الثيم والألوان لي بغيتو باش نزيدو لمناسباتكم وأعياد ميلادكم لمسة مميزة في أكادير.',
    heroDescEn:
      'Every cake is custom-designed around your theme, palette, and celebration wishes to bring artisanal luxury to your special moments in Agadir.',
    customTitleFr: 'Votre imagination, notre création.',
    customTitleAr: 'خيالكم، وإبداعنا.',
    customTitleEn: 'Votre imagination, notre création.',
    customIntroFr:
      'Partagez-nous une photographie d’inspiration ou décrivez votre idée sur WhatsApp. Nous concevons des gâteaux personnalisés pour enfants et adultes selon vos souhaits.',
    customIntroAr:
      'أرسلوا لنا صورة ملهمة أو اشرحوا لنا الفكرة لي فبالكم عبر واتساب. نصمم كيكات مخصصة للأطفال والكبار وفق رغباتكم.',
    customIntroEn:
      'Send us an inspiration photograph or explain your desired design directly on WhatsApp. We craft personalized cakes for both children and adults.',
    customNoteFr:
      'Chaque demande sur-mesure est étudiée ensemble et reste soumise à nos disponibilités et à une confirmation directe avant validation.',
    customNoteAr:
      'كل طلب خاص يتم مناقشته معنا أولاً ويخضع للتوفر والتأكيد المباشر قبل الحجز.',
    customNoteEn:
      'All custom design requests are subject to discussion, feasibility review, and availability confirmation.',
    orderNoticeFr:
      'Pour garantir une création soignée et personnalisée, merci de passer votre commande 5 à 7 jours à l’avance.',
    orderNoticeAr:
      'باش نضمنو ليكم كيكة متقونة ومصممة حسب طلبكم، المرجو تقديم الطلب قبل 5 إلى 7 أيام.',
    orderNoticeEn:
      'To ensure a carefully crafted and personalized cake, please place your order 5 to 7 days in advance.',
    aboutTitleFr: 'À Propos de Sweet Atelier',
    aboutTitleAr: 'عن Sweet Atelier Agadir',
    aboutTitleEn: 'About Sweet Atelier',
    aboutBodyFr:
      'Sweet Atelier Agadir transforme vos idées en créations gourmandes et personnalisées. Chaque gâteau est imaginé avec créativité et réalisé avec une attention particulière aux détails, pour rendre vos moments spéciaux encore plus mémorables.',
    aboutBodyAr:
      'يحوّل Sweet Atelier Agadir أفكاركم إلى إبداعات لذيذة ومصممة حسب الطلب. كل كيكة يتم تصورها بإبداع وإنجازها بعناية فائقة بالتفاصيل لتجعل لحظاتكم الخاصة لا تُنسى.',
    aboutBodyEn:
      'Sweet Atelier Agadir transforms your ideas into bespoke, indulgent cake creations. Every cake is conceived with creativity and crafted with careful attention to detail, making your special moments even more memorable.',
    instagramTitleFr: 'Suivez notre univers créatif',
    instagramTitleAr: 'تابعوا عالمنا الإبداعي',
    instagramTitleEn: 'Suivez notre univers créatif',
    footerReminderFr:
      'Commandes sur-mesure uniquement · Merci de commander 5 à 7 jours à l’avance.',
    footerReminderAr: 'طلبات مخصصة فقط · المرجو تقديم الطلب قبل 5 إلى 7 أيام.',
    footerReminderEn:
      'Bespoke orders by reservation · Please order 5 to 7 days in advance.',
  },
  categories: [],
  cakes: [],
};

function isAdminPath(pathname: string): boolean {
  return pathname === '/admin' || pathname.startsWith('/admin/');
}

export default function App() {
  const [routeIsAdmin, setRouteIsAdmin] = useState<boolean>(() =>
    isAdminPath(window.location.pathname)
  );
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'fr' || saved === 'ar' || saved === 'en') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'fr';
  });
  const [adminLang, setAdminLang] = useState<AdminLang>('ar');

  const [siteData, setSiteData] = useState<PublicSitePayload>(FALLBACK_SITE);
  const [lightboxCake, setLightboxCake] = useState<CakeItem | null>(null);

  // Admin auth state held strictly in React memory (never localStorage/sessionStorage)
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [authChecking, setAuthChecking] = useState<boolean>(false);
  const [needsSetup, setNeedsSetup] = useState<boolean>(false);
  const [envManaged, setEnvManaged] = useState<boolean>(false);

  const t = TRANSLATIONS[language];

  const refreshSite = useCallback(async () => {
    try {
      const payload = await fetchPublicSite();
      setSiteData(payload);
    } catch {
      // Keep current state if temporary fetch error occurs
    }
  }, []);

  useEffect(() => {
    void refreshSite();
  }, [refreshSite]);

  useEffect(() => {
    const handlePopState = () => {
      setRouteIsAdmin(isAdminPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (routeIsAdmin) {
      document.documentElement.lang = adminLang;
      document.documentElement.dir = adminLang === 'ar' ? 'rtl' : 'ltr';
      return;
    }
    document.documentElement.lang = language;
    document.documentElement.dir = t.dir;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors
    }
  }, [language, t.dir, routeIsAdmin, adminLang]);

  const checkAdminAuth = useCallback(async (token: string | null) => {
    setAuthChecking(true);
    try {
      const status = await fetchAuthStatus(token);
      setNeedsSetup(status.needsSetup);
      setEnvManaged(status.envManaged);
      if (!status.authenticated && token) {
        setAuthToken(null);
      }
    } catch {
      // Keep current auth state
    } finally {
      setAuthChecking(false);
    }
  }, []);

  useEffect(() => {
    if (routeIsAdmin) {
      void checkAdminAuth(authToken);
    }
  }, [routeIsAdmin, authToken, checkAdminAuth]);

  const navigateTo = (path: '/' | '/admin') => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setRouteIsAdmin(isAdminPath(path));
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleAuthenticated = async (token: string) => {
    setAuthToken(token);
    await checkAdminAuth(token);
    await refreshSite();
  };

  const handleLogout = async () => {
    if (authToken) {
      await logoutAdmin(authToken);
    }
    setAuthToken(null);
    await checkAdminAuth(null);
  };

  if (routeIsAdmin) {
    if (authChecking && !authToken) {
      return (
        <div className="min-h-screen bg-[#FBF9F6] flex items-center justify-center p-6">
          <p className="text-sm text-[#5B4D4A]">Sweet Atelier Agadir...</p>
        </div>
      );
    }

    if (!authToken) {
      return (
        <AdminLogin
          logoUrl={siteData.settings.logoUrl}
          needsSetup={needsSetup}
          adminLang={adminLang}
          onAdminLangChange={setAdminLang}
          onAuthenticated={(token) => void handleAuthenticated(token)}
          onBackToSite={() => navigateTo('/')}
        />
      );
    }

    return (
      <AdminDashboard
        token={authToken}
        envManaged={envManaged}
        adminLang={adminLang}
        onAdminLangChange={setAdminLang}
        settings={siteData.settings}
        categories={siteData.categories}
        cakes={siteData.cakes}
        onRefreshSite={refreshSite}
        onViewSite={() => navigateTo('/')}
        onLogout={handleLogout}
        onSessionExpired={() => setAuthToken(null)}
      />
    );
  }

  const featuredHeroCakes = siteData.cakes.filter((cake) => cake.isHeroFeatured);
  const heroCakes =
    featuredHeroCakes.length > 0 ? featuredHeroCakes : siteData.cakes.slice(0, 3);
  const instagramCakes = siteData.cakes.filter((cake) => cake.isInstagramFeatured);
  const lightboxCategory = lightboxCake
    ? siteData.categories.find((c) => c.id === lightboxCake.categoryId) ?? null
    : null;

  return (
    <div dir={t.dir} className="min-h-screen bg-[#FBF9F6] text-[#241C1A] flex flex-col">
      <Header
        t={t}
        logoUrl={siteData.settings.logoUrl}
        whatsappNumber={siteData.settings.whatsappNumber}
      />

      <main className="flex-1">
        <Hero
          t={t}
          language={language}
          onLanguageChange={setLanguage}
          settings={siteData.settings}
          categories={siteData.categories}
          heroCakes={heroCakes}
          onOpenLightbox={setLightboxCake}
        />

        <GallerySection
          t={t}
          language={language}
          categories={siteData.categories}
          cakes={siteData.cakes}
          whatsappNumber={siteData.settings.whatsappNumber}
          onOpenLightbox={setLightboxCake}
        />

        <CustomDesignSection
          t={t}
          language={language}
          settings={siteData.settings}
        />

        <OrderAndAboutSection
          t={t}
          language={language}
          settings={siteData.settings}
        />

        <InstagramAndContactSection
          t={t}
          language={language}
          settings={siteData.settings}
          instagramCakes={instagramCakes}
          onOpenLightbox={setLightboxCake}
          onNavigateAdmin={() => navigateTo('/admin')}
        />
      </main>

      <LightboxModal
        cake={lightboxCake}
        category={lightboxCategory}
        language={language}
        whatsappNumber={siteData.settings.whatsappNumber}
        orderNotice={getSettingsText(siteData.settings, language, 'orderNotice')}
        t={t}
        onClose={() => setLightboxCake(null)}
      />
    </div>
  );
}
