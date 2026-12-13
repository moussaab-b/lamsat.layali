import React, { useRef, useState } from 'react';
import {
  Check,
  ExternalLink,
  FolderPlus,
  ImagePlus,
  Images,
  KeyRound,
  LogOut,
  Plus,
  Settings,
  Trash2,
  Upload,
} from 'lucide-react';
import { ADMIN_TRANSLATIONS, type AdminLang } from '../i18n/adminTranslations';
import type { CakeItem, CategoryItem, SiteSettings } from '../types';
import {
  changeAdminPassword,
  createAdminCake,
  createAdminCategory,
  deleteAdminCake,
  deleteAdminCategory,
  readFileAsDataUrl,
  saveAdminSettings,
  updateAdminCake,
  updateAdminCategory,
} from '../utils/api';
import { BrandMark } from './BrandMark';

type AdminTab = 'cakes' | 'categories' | 'content' | 'security';

interface AdminDashboardProps {
  token: string;
  envManaged: boolean;
  adminLang: AdminLang;
  onAdminLangChange: (lang: AdminLang) => void;
  settings: SiteSettings;
  categories: CategoryItem[];
  cakes: CakeItem[];
  onRefreshSite: () => Promise<void>;
  onViewSite: () => void;
  onLogout: () => Promise<void>;
  onSessionExpired: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  token,
  envManaged,
  adminLang,
  onAdminLangChange,
  settings,
  categories,
  cakes,
  onRefreshSite,
  onViewSite,
  onLogout,
  onSessionExpired,
}) => {
  const t = ADMIN_TRANSLATIONS[adminLang];
  const [activeTab, setActiveTab] = useState<AdminTab>('cakes');
  const [statusBanner, setStatusBanner] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Add New Cake state
  const [newCakeFilePreview, setNewCakeFilePreview] = useState<string>('');
  const [newCakeCategoryId, setNewCakeCategoryId] = useState<string>(
    categories[0]?.id ?? ''
  );
  const [newTitleFr, setNewTitleFr] = useState('');
  const [newTitleAr, setNewTitleAr] = useState('');
  const [newTitleEn, setNewTitleEn] = useState('');
  const [newDescFr, setNewDescFr] = useState('');
  const [newDescAr, setNewDescAr] = useState('');
  const [newDescEn, setNewDescEn] = useState('');
  const [newHeroFeatured, setNewHeroFeatured] = useState(false);
  const [newInstagramFeatured, setNewInstagramFeatured] = useState(true);
  const [publishingCake, setPublishingCake] = useState(false);
  const newCakeInputRef = useRef<HTMLInputElement>(null);

  // New Category state
  const [catLabelFr, setCatLabelFr] = useState('');
  const [catLabelAr, setCatLabelAr] = useState('');
  const [catLabelEn, setCatLabelEn] = useState('');
  const [catDescFr, setCatDescFr] = useState('');
  const [catDescAr, setCatDescAr] = useState('');
  const [catDescEn, setCatDescEn] = useState('');
  const [creatingCat, setCreatingCat] = useState(false);

  // Editable Settings draft
  const [settingsDraft, setSettingsDraft] = useState<SiteSettings>(settings);
  const [logoPreviewDataUrl, setLogoPreviewDataUrl] = useState<string>('');
  const [removeLogoRequested, setRemoveLogoRequested] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const logoInputRef = useRef<HTMLInputElement>(null);

  // Security password change state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [updatingPassword, setUpdatingPassword] = useState(false);

  const handleApiError = (err: unknown) => {
    const msg = (err as Error).message || 'Error';
    if (msg.toLowerCase().includes('unauthorized')) {
      onSessionExpired();
      return;
    }
    setStatusBanner({ type: 'error', text: msg });
  };

  const showSuccess = (text: string) => {
    setStatusBanner({ type: 'success', text });
  };

  const handleSelectNewCakeFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setNewCakeFilePreview(dataUrl);
      setStatusBanner(null);
    } catch (err) {
      handleApiError(err);
    }
    e.target.value = '';
  };

  const handlePublishNewCake = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCakeFilePreview) {
      setStatusBanner({ type: 'error', text: t.cakes.noPreview });
      return;
    }

    const categoryId = newCakeCategoryId || categories[0]?.id || '';
    setPublishingCake(true);
    setStatusBanner(null);
    try {
      await createAdminCake(token, {
        titleFr: newTitleFr,
        titleAr: newTitleAr,
        titleEn: newTitleEn,
        descFr: newDescFr,
        descAr: newDescAr,
        descEn: newDescEn,
        categoryId,
        imageDataUrl: newCakeFilePreview,
        isHeroFeatured: newHeroFeatured,
        isInstagramFeatured: newInstagramFeatured,
      });
      await onRefreshSite();
      setNewCakeFilePreview('');
      setNewTitleFr('');
      setNewTitleAr('');
      setNewTitleEn('');
      setNewDescFr('');
      setNewDescAr('');
      setNewDescEn('');
      setNewHeroFeatured(false);
      setNewInstagramFeatured(true);
      showSuccess(t.cakes.savedMessage);
    } catch (err) {
      handleApiError(err);
    } finally {
      setPublishingCake(false);
    }
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!catLabelFr.trim() && !catLabelAr.trim()) return;
    setCreatingCat(true);
    setStatusBanner(null);
    try {
      await createAdminCategory(token, {
        labelFr: catLabelFr,
        labelAr: catLabelAr,
        labelEn: catLabelEn,
        descFr: catDescFr,
        descAr: catDescAr,
        descEn: catDescEn,
      });
      await onRefreshSite();
      setCatLabelFr('');
      setCatLabelAr('');
      setCatLabelEn('');
      setCatDescFr('');
      setCatDescAr('');
      setCatDescEn('');
      showSuccess(t.categories.savedMessage);
    } catch (err) {
      handleApiError(err);
    } finally {
      setCreatingCat(false);
    }
  };

  const handleLogoFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setLogoPreviewDataUrl(dataUrl);
      setRemoveLogoRequested(false);
    } catch (err) {
      handleApiError(err);
    }
    e.target.value = '';
  };

  const handleSaveAllSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setStatusBanner(null);
    try {
      const result = await saveAdminSettings(token, {
        ...settingsDraft,
        ...(logoPreviewDataUrl ? { logoDataUrl: logoPreviewDataUrl } : {}),
        ...(removeLogoRequested ? { removeLogo: true } : {}),
      });
      setSettingsDraft(result.settings);
      setLogoPreviewDataUrl('');
      setRemoveLogoRequested(false);
      await onRefreshSite();
      showSuccess(t.content.savedMessage);
    } catch (err) {
      handleApiError(err);
    } finally {
      setSavingSettings(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmNewPassword) {
      setStatusBanner({ type: 'error', text: t.login.mismatchError });
      return;
    }
    setUpdatingPassword(true);
    setStatusBanner(null);
    try {
      await changeAdminPassword(token, currentPassword, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
      showSuccess(t.security.passwordUpdated);
    } catch (err) {
      handleApiError(err);
    } finally {
      setUpdatingPassword(false);
    }
  };

  const navTabs: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'cakes', label: t.tabs.cakes, icon: <Images className="w-4 h-4" /> },
    {
      id: 'categories',
      label: t.tabs.categories,
      icon: <FolderPlus className="w-4 h-4" />,
    },
    { id: 'content', label: t.tabs.content, icon: <Settings className="w-4 h-4" /> },
    { id: 'security', label: t.tabs.security, icon: <KeyRound className="w-4 h-4" /> },
  ];

  return (
    <div
      dir={t.dir}
      lang={adminLang}
      className={`min-h-screen bg-[#FBF9F6] text-[#241C1A] flex flex-col ${
        adminLang === 'ar' ? 'font-arabic' : ''
      }`}
    >
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#E7DCD8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <BrandMark logoUrl={settings.logoUrl} size="sm" showWordmark={false} />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#241C1A] truncate">
                {t.brandSub}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="inline-flex items-center border border-[#E5DBD7] bg-[#FBF9F6] rounded-sm p-0.5">
              {(['ar', 'fr'] as AdminLang[]).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onAdminLangChange(lang)}
                  className={`px-2.5 py-1 min-h-[32px] text-xs font-semibold rounded-sm transition-colors ${
                    adminLang === lang
                      ? 'bg-[#241C1A] text-[#FBF9F6]'
                      : 'text-[#6E5D59] hover:text-[#241C1A]'
                  }`}
                >
                  {lang === 'ar' ? 'AR' : 'FR'}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onViewSite}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] border border-[#DFD2CE] hover:border-[#B48A4E] text-xs font-medium text-[#241C1A] rounded-sm transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#9A6F42]" aria-hidden="true" />
              <span className="hidden sm:inline">{t.header.viewStorefront}</span>
            </button>

            <button
              type="button"
              onClick={() => void onLogout()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] bg-[#241C1A] text-[#FBF9F6] hover:bg-[#3A2D2A] text-xs font-semibold rounded-sm transition-colors whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5 text-[#D8B47C]" aria-hidden="true" />
              <span>{t.header.logout}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Workspace Body */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3 bg-white border border-[#E7DCD8] rounded-sm p-2 flex lg:flex-col gap-1 overflow-x-auto">
          {navTabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setStatusBanner(null);
                }}
                className={`flex items-center gap-3 px-4 py-3 min-h-[44px] text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#241C1A] text-[#FBF9F6]'
                    : 'text-[#5B4D4A] hover:bg-[#F8F0EF] hover:text-[#241C1A]'
                }`}
              >
                <span className={active ? 'text-[#D8B47C]' : 'text-[#9A6F42]'}>
                  {tab.icon}
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Main Panel */}
        <main className="lg:col-span-9 space-y-6">
          {statusBanner && (
            <div
              role="status"
              className={`p-4 border rounded-sm text-sm font-medium flex items-center gap-2.5 ${
                statusBanner.type === 'success'
                  ? 'bg-[#F3F7F2] border-[#BDD3B9] text-[#264D21]'
                  : 'bg-[#FDF2F2] border-[#E5BABA] text-[#8B2E2E]'
              }`}
            >
              {statusBanner.type === 'success' && <Check className="w-4 h-4 shrink-0" />}
              <span>{statusBanner.text}</span>
            </div>
          )}

          {/* TAB 1: CAKES & PHOTOS */}
          {activeTab === 'cakes' && (
            <div className="space-y-8">
              <div>
                <h1 className="text-2xl sm:text-3xl font-semibold text-[#241C1A]">
                  {t.cakes.heading}
                </h1>
                <p className="mt-1.5 text-sm text-[#5B4D4A]">{t.cakes.subheading}</p>
              </div>

              {/* Add New Cake Card */}
              <form
                onSubmit={handlePublishNewCake}
                className="bg-white border border-[#E7DCD8] rounded-sm p-6 space-y-6"
              >
                <h2 className="text-lg font-semibold text-[#241C1A] border-b border-[#EFE6E2] pb-3">
                  {t.cakes.addNewTitle}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  {/* Photo upload + live preview before publishing */}
                  <div className="md:col-span-5 space-y-3">
                    <p className="text-xs font-semibold text-[#5B4D4A]">
                      {t.cakes.previewLabel}
                    </p>
                    <div className="aspect-square bg-[#FAF4F2] border border-dashed border-[#D8C7C3] rounded-sm flex items-center justify-center overflow-hidden p-2">
                      {newCakeFilePreview ? (
                        <img
                          src={newCakeFilePreview}
                          alt="Preview"
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <div className="text-center px-4">
                          <ImagePlus
                            className="w-7 h-7 text-[#9A6F42] mx-auto mb-2"
                            aria-hidden="true"
                          />
                          <p className="text-xs text-[#6E5D59]">{t.cakes.noPreview}</p>
                        </div>
                      )}
                    </div>

                    <input
                      ref={newCakeInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      onChange={handleSelectNewCakeFile}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => newCakeInputRef.current?.click()}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] bg-[#F8F0EF] border border-[#DFC4C6] hover:bg-[#F1E2E0] text-xs font-semibold text-[#241C1A] rounded-sm transition-colors"
                    >
                      <Upload className="w-4 h-4 text-[#9A6F42]" />
                      <span>{t.cakes.selectPhoto}</span>
                    </button>
                  </div>

                  {/* Details */}
                  <div className="md:col-span-7 space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                        {t.cakes.categoryLabel}
                      </label>
                      <select
                        value={newCakeCategoryId || categories[0]?.id || ''}
                        onChange={(e) => setNewCakeCategoryId(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm text-[#241C1A] rounded-sm"
                      >
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {adminLang === 'ar'
                              ? `${cat.labelAr} (${cat.labelFr})`
                              : `${cat.labelFr} (${cat.labelAr})`}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                          {t.cakes.titleAr}
                        </label>
                        <input
                          type="text"
                          dir="rtl"
                          value={newTitleAr}
                          onChange={(e) => setNewTitleAr(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                          {t.cakes.titleFr}
                        </label>
                        <input
                          type="text"
                          dir="ltr"
                          value={newTitleFr}
                          onChange={(e) => setNewTitleFr(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                        {t.cakes.titleEn}
                      </label>
                      <input
                        type="text"
                        dir="ltr"
                        value={newTitleEn}
                        onChange={(e) => setNewTitleEn(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                          {t.cakes.descAr}
                        </label>
                        <textarea
                          rows={2}
                          dir="rtl"
                          value={newDescAr}
                          onChange={(e) => setNewDescAr(e.target.value)}
                          className="w-full px-3.5 py-2 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                          {t.cakes.descFr}
                        </label>
                        <textarea
                          rows={2}
                          dir="ltr"
                          value={newDescFr}
                          onChange={(e) => setNewDescFr(e.target.value)}
                          className="w-full px-3.5 py-2 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-5 pt-1 text-xs text-[#5B4D4A]">
                      <label className="inline-flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={newHeroFeatured}
                          onChange={(e) => setNewHeroFeatured(e.target.checked)}
                          className="accent-[#241C1A]"
                        />
                        <span>{t.cakes.featureHero}</span>
                      </label>
                      <label className="inline-flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={newInstagramFeatured}
                          onChange={(e) => setNewInstagramFeatured(e.target.checked)}
                          className="accent-[#241C1A]"
                        />
                        <span>{t.cakes.featureInstagram}</span>
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={publishingCake}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] bg-[#241C1A] text-[#FBF9F6] hover:bg-[#3A2D2A] disabled:opacity-60 text-sm font-semibold rounded-sm transition-colors"
                    >
                      <Plus className="w-4 h-4 text-[#D8B47C]" />
                      <span>
                        {publishingCake ? t.cakes.publishing : t.cakes.publishButton}
                      </span>
                    </button>
                  </div>
                </div>
              </form>

              {/* Existing Cakes List */}
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-[#241C1A]">
                  {t.cakes.existingTitle} ({cakes.length})
                </h2>

                {cakes.length === 0 ? (
                  <div className="p-8 bg-white border border-[#E7DCD8] rounded-sm text-center text-sm text-[#6E5D59]">
                    {t.cakes.emptyList}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cakes.map((cake) => (
                      <CakeEditorCard
                        key={cake.id}
                        cake={cake}
                        categories={categories}
                        adminLang={adminLang}
                        t={t}
                        token={token}
                        onSaved={async () => {
                          await onRefreshSite();
                          showSuccess(t.cakes.savedMessage);
                        }}
                        onError={handleApiError}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: CATEGORIES */}
          {activeTab === 'categories' && (
            <div className="space-y-8">
              <div>
                <h1 className="text-2xl sm:text-3xl font-semibold text-[#241C1A]">
                  {t.categories.heading}
                </h1>
                <p className="mt-1.5 text-sm text-[#5B4D4A]">
                  {t.categories.subheading}
                </p>
              </div>

              <form
                onSubmit={handleCreateCategory}
                className="bg-white border border-[#E7DCD8] rounded-sm p-6 space-y-4"
              >
                <h2 className="text-lg font-semibold text-[#241C1A] border-b border-[#EFE6E2] pb-3">
                  {t.categories.addTitle}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.categories.labelFr}
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      required
                      value={catLabelFr}
                      onChange={(e) => setCatLabelFr(e.target.value)}
                      placeholder="Wedding Cakes"
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.categories.labelAr}
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      value={catLabelAr}
                      onChange={(e) => setCatLabelAr(e.target.value)}
                      placeholder="كيك الزفاف"
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.categories.labelEn}
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={catLabelEn}
                      onChange={(e) => setCatLabelEn(e.target.value)}
                      placeholder="Wedding Cakes"
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.categories.descFr}
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={catDescFr}
                      onChange={(e) => setCatDescFr(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.categories.descAr}
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      value={catDescAr}
                      onChange={(e) => setCatDescAr(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={creatingCat}
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] bg-[#241C1A] text-[#FBF9F6] hover:bg-[#3A2D2A] text-xs font-semibold rounded-sm transition-colors"
                >
                  <Plus className="w-4 h-4 text-[#D8B47C]" />
                  <span>{t.categories.createButton}</span>
                </button>
              </form>

              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-[#241C1A]">
                  {t.categories.existingTitle} ({categories.length})
                </h2>
                {categories.map((cat) => (
                  <CategoryEditorCard
                    key={cat.id}
                    category={cat}
                    t={t}
                    token={token}
                    onSaved={async () => {
                      await onRefreshSite();
                      showSuccess(t.categories.savedMessage);
                    }}
                    onError={handleApiError}
                  />
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: SITE CONTENT & CONTACT */}
          {activeTab === 'content' && (
            <form onSubmit={handleSaveAllSettings} className="space-y-6">
              <div>
                <h1 className="text-2xl sm:text-3xl font-semibold text-[#241C1A]">
                  {t.content.heading}
                </h1>
                <p className="mt-1.5 text-sm text-[#5B4D4A]">{t.content.subheading}</p>
              </div>

              {/* Logo section */}
              <div className="bg-white border border-[#E7DCD8] rounded-sm p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-[#FAF4F2] border border-[#E7DCD8] rounded-sm flex items-center justify-center overflow-hidden shrink-0">
                    {logoPreviewDataUrl ? (
                      <img
                        src={logoPreviewDataUrl}
                        alt="Logo preview"
                        className="w-full h-full object-contain"
                      />
                    ) : !removeLogoRequested && settingsDraft.logoUrl ? (
                      <img
                        src={settingsDraft.logoUrl}
                        alt="Current logo"
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <Upload className="w-5 h-5 text-[#9A6F42]" />
                    )}
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-[#241C1A]">
                      {t.content.brandLogoTitle}
                    </h2>
                    <p className="text-xs text-[#6E5D59] mt-0.5">PNG, JPG, WebP</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <input
                    ref={logoInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    onChange={handleLogoFileChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => logoInputRef.current?.click()}
                    className="px-4 py-2.5 min-h-[40px] bg-[#F8F0EF] border border-[#DFC4C6] text-xs font-semibold text-[#241C1A] rounded-sm"
                  >
                    {t.content.uploadLogo}
                  </button>
                  {(settingsDraft.logoUrl || logoPreviewDataUrl) && (
                    <button
                      type="button"
                      onClick={() => {
                        setLogoPreviewDataUrl('');
                        setRemoveLogoRequested(true);
                      }}
                      className="px-3.5 py-2.5 min-h-[40px] border border-[#DFD2CE] text-xs text-[#6E5D59] rounded-sm"
                    >
                      {t.content.removeLogo}
                    </button>
                  )}
                </div>
              </div>

              {/* Contact & Social */}
              <div className="bg-white border border-[#E7DCD8] rounded-sm p-6 space-y-4">
                <h2 className="text-base font-semibold text-[#241C1A] border-b border-[#EFE6E2] pb-3">
                  {t.content.contactTitle}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.phoneLabel}
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={settingsDraft.phoneDisplay}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, phoneDisplay: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.whatsappDigitsLabel}
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={settingsDraft.whatsappNumber}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          whatsappNumber: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.instagramUrlLabel}
                    </label>
                    <input
                      type="url"
                      dir="ltr"
                      value={settingsDraft.instagramUrl}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, instagramUrl: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.instagramHandleLabel}
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={settingsDraft.instagramHandle}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          instagramHandle: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.locationFrLabel}
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={settingsDraft.locationFr}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, locationFr: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.locationArLabel}
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      value={settingsDraft.locationAr}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, locationAr: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.locationEnLabel}
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={settingsDraft.locationEn}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, locationEn: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Site Texts */}
              <div className="bg-white border border-[#E7DCD8] rounded-sm p-6 space-y-5">
                <h2 className="text-base font-semibold text-[#241C1A] border-b border-[#EFE6E2] pb-3">
                  {t.content.textsTitle}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.heroFr}
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={settingsDraft.heroHeadlineFr}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          heroHeadlineFr: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.heroAr}
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      value={settingsDraft.heroHeadlineAr}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          heroHeadlineAr: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.heroDescFr}
                    </label>
                    <textarea
                      rows={3}
                      dir="ltr"
                      value={settingsDraft.heroDescFr}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, heroDescFr: e.target.value })
                      }
                      className="w-full px-3.5 py-2 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.heroDescAr}
                    </label>
                    <textarea
                      rows={3}
                      dir="rtl"
                      value={settingsDraft.heroDescAr}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, heroDescAr: e.target.value })
                      }
                      className="w-full px-3.5 py-2 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.orderNoticeFr}
                    </label>
                    <textarea
                      rows={2}
                      dir="ltr"
                      value={settingsDraft.orderNoticeFr}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          orderNoticeFr: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.orderNoticeAr}
                    </label>
                    <textarea
                      rows={2}
                      dir="rtl"
                      value={settingsDraft.orderNoticeAr}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          orderNoticeAr: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.customTitleFr}
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={settingsDraft.customTitleFr}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          customTitleFr: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.customTitleAr}
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      value={settingsDraft.customTitleAr}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          customTitleAr: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.customIntroFr}
                    </label>
                    <textarea
                      rows={2}
                      dir="ltr"
                      value={settingsDraft.customIntroFr}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          customIntroFr: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.customIntroAr}
                    </label>
                    <textarea
                      rows={2}
                      dir="rtl"
                      value={settingsDraft.customIntroAr}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          customIntroAr: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.aboutBodyFr}
                    </label>
                    <textarea
                      rows={3}
                      dir="ltr"
                      value={settingsDraft.aboutBodyFr}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, aboutBodyFr: e.target.value })
                      }
                      className="w-full px-3.5 py-2 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.aboutBodyAr}
                    </label>
                    <textarea
                      rows={3}
                      dir="rtl"
                      value={settingsDraft.aboutBodyAr}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, aboutBodyAr: e.target.value })
                      }
                      className="w-full px-3.5 py-2 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.instagramTitleFr}
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={settingsDraft.instagramTitleFr}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          instagramTitleFr: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.instagramTitleAr}
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      value={settingsDraft.instagramTitleAr}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          instagramTitleAr: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.footerReminderFr}
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={settingsDraft.footerReminderFr}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          footerReminderFr: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.content.footerReminderAr}
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      value={settingsDraft.footerReminderAr}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          footerReminderAr: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={savingSettings}
                className="px-6 py-3.5 min-h-[48px] bg-[#241C1A] text-[#FBF9F6] hover:bg-[#3A2D2A] disabled:opacity-60 text-sm font-semibold rounded-sm transition-colors"
              >
                {savingSettings ? t.content.saving : t.content.saveAllButton}
              </button>
            </form>
          )}

          {/* TAB 4: SECURITY */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl sm:text-3xl font-semibold text-[#241C1A]">
                  {t.security.heading}
                </h1>
                <p className="mt-1.5 text-sm text-[#5B4D4A]">{t.security.subheading}</p>
              </div>

              {envManaged ? (
                <div className="p-6 bg-white border border-[#E7DCD8] rounded-sm text-sm text-[#5B4D4A]">
                  {t.security.envManagedNotice}
                </div>
              ) : (
                <form
                  onSubmit={handlePasswordChange}
                  className="max-w-lg bg-white border border-[#E7DCD8] rounded-sm p-6 space-y-4"
                >
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.security.currentPassword}
                    </label>
                    <input
                      type="password"
                      required
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.security.newPassword}
                    </label>
                    <input
                      type="password"
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5B4D4A] mb-1.5">
                      {t.security.confirmNewPassword}
                    </label>
                    <input
                      type="password"
                      required
                      value={confirmNewPassword}
                      onChange={(e) => setConfirmNewPassword(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={updatingPassword}
                    className="px-5 py-3 min-h-[44px] bg-[#241C1A] text-[#FBF9F6] hover:bg-[#3A2D2A] disabled:opacity-60 text-xs font-semibold rounded-sm transition-colors"
                  >
                    {t.security.updatePasswordButton}
                  </button>
                </form>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

/* Inline Subcomponent for Editing / Replacing Photo / Deleting a Cake */
const CakeEditorCard: React.FC<{
  cake: CakeItem;
  categories: CategoryItem[];
  adminLang: AdminLang;
  t: (typeof ADMIN_TRANSLATIONS)['ar'];
  token: string;
  onSaved: () => Promise<void>;
  onError: (err: unknown) => void;
}> = ({ cake, categories, adminLang, t, token, onSaved, onError }) => {
  const [titleFr, setTitleFr] = useState(cake.titleFr);
  const [titleAr, setTitleAr] = useState(cake.titleAr);
  const [descFr, setDescFr] = useState(cake.descFr);
  const [descAr, setDescAr] = useState(cake.descAr);
  const [categoryId, setCategoryId] = useState(cake.categoryId);
  const [isHeroFeatured, setIsHeroFeatured] = useState(cake.isHeroFeatured);
  const [isInstagramFeatured, setIsInstagramFeatured] = useState(
    cake.isInstagramFeatured
  );
  const [replacementPreview, setReplacementPreview] = useState<string>('');
  const [saving, setSaving] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const replaceInputRef = useRef<HTMLInputElement>(null);

  const handleReplacePhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setReplacementPreview(dataUrl);
    } catch (err) {
      onError(err);
    }
    e.target.value = '';
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateAdminCake(token, cake.id, {
        titleFr,
        titleAr,
        descFr,
        descAr,
        categoryId,
        isHeroFeatured,
        isInstagramFeatured,
        ...(replacementPreview ? { imageDataUrl: replacementPreview } : {}),
      });
      setReplacementPreview('');
      await onSaved();
    } catch (err) {
      onError(err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setSaving(true);
    try {
      await deleteAdminCake(token, cake.id);
      await onSaved();
    } catch (err) {
      onError(err);
      setSaving(false);
    }
  };

  return (
    <div className="bg-white border border-[#E7DCD8] rounded-sm p-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
      <div className="sm:col-span-3 space-y-2">
        <div className="aspect-square bg-[#FAF4F2] border border-[#EFE6E2] rounded-sm overflow-hidden">
          <img
            src={replacementPreview || cake.imageUrl}
            alt={cake.titleFr}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain"
          />
        </div>
        <input
          ref={replaceInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handleReplacePhoto}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => replaceInputRef.current?.click()}
          className="w-full py-2 px-3 bg-[#F8F0EF] border border-[#DFC4C6] hover:bg-[#F1E2E0] text-xs font-medium text-[#241C1A] rounded-sm transition-colors"
        >
          {t.cakes.replacePhoto}
        </button>
      </div>

      <div className="sm:col-span-9 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            dir="rtl"
            value={titleAr}
            onChange={(e) => setTitleAr(e.target.value)}
            placeholder={t.cakes.titleAr}
            className="px-3 py-2 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
          />
          <input
            type="text"
            dir="ltr"
            value={titleFr}
            onChange={(e) => setTitleFr(e.target.value)}
            placeholder={t.cakes.titleFr}
            className="px-3 py-2 bg-[#FBF9F6] border border-[#DFD2CE] text-sm rounded-sm"
          />
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="px-3 py-2 bg-[#FBF9F6] border border-[#DFD2CE] text-xs font-medium rounded-sm"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {adminLang === 'ar' ? cat.labelAr : cat.labelFr}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            dir="rtl"
            value={descAr}
            onChange={(e) => setDescAr(e.target.value)}
            placeholder={t.cakes.descAr}
            className="px-3 py-2 bg-[#FBF9F6] border border-[#DFD2CE] text-xs rounded-sm"
          />
          <input
            type="text"
            dir="ltr"
            value={descFr}
            onChange={(e) => setDescFr(e.target.value)}
            placeholder={t.cakes.descFr}
            className="px-3 py-2 bg-[#FBF9F6] border border-[#DFD2CE] text-xs rounded-sm"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#F3ECE9]">
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#5B4D4A]">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isHeroFeatured}
                onChange={(e) => setIsHeroFeatured(e.target.checked)}
                className="accent-[#241C1A]"
              />
              <span>{t.cakes.featureHero}</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isInstagramFeatured}
                onChange={(e) => setIsInstagramFeatured(e.target.checked)}
                className="accent-[#241C1A]"
              />
              <span>{t.cakes.featureInstagram}</span>
            </label>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="px-4 py-2 min-h-[36px] bg-[#241C1A] text-[#FBF9F6] hover:bg-[#3A2D2A] text-xs font-semibold rounded-sm transition-colors"
            >
              {t.cakes.saveChanges}
            </button>

            {confirmingDelete ? (
              <button
                type="button"
                disabled={saving}
                onClick={handleDelete}
                className="px-3 py-2 min-h-[36px] bg-[#8B2E2E] text-white text-xs font-semibold rounded-sm"
              >
                {t.cakes.confirmDelete}
              </button>
            ) : (
              <button
                type="button"
                disabled={saving}
                onClick={() => setConfirmingDelete(true)}
                className="inline-flex items-center gap-1 px-3 py-2 min-h-[36px] border border-[#E5BABA] text-[#8B2E2E] hover:bg-[#FDF2F2] text-xs font-medium rounded-sm"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{t.cakes.deleteButton}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* Inline Subcomponent for Editing / Deleting a Category */
const CategoryEditorCard: React.FC<{
  category: CategoryItem;
  t: (typeof ADMIN_TRANSLATIONS)['ar'];
  token: string;
  onSaved: () => Promise<void>;
  onError: (err: unknown) => void;
}> = ({ category, t, token, onSaved, onError }) => {
  const [labelFr, setLabelFr] = useState(category.labelFr);
  const [labelAr, setLabelAr] = useState(category.labelAr);
  const [labelEn, setLabelEn] = useState(category.labelEn);
  const [descFr, setDescFr] = useState(category.descFr);
  const [descAr, setDescAr] = useState(category.descAr);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateAdminCategory(token, category.id, {
        labelFr,
        labelAr,
        labelEn,
        descFr,
        descAr,
      });
      await onSaved();
    } catch (err) {
      onError(err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setSaving(true);
    try {
      await deleteAdminCategory(token, category.id);
      await onSaved();
    } catch (err) {
      onError(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white border border-[#E7DCD8] rounded-sm p-5 space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input
          type="text"
          dir="ltr"
          value={labelFr}
          onChange={(e) => setLabelFr(e.target.value)}
          placeholder={t.categories.labelFr}
          className="px-3 py-2 bg-[#FBF9F6] border border-[#DFD2CE] text-sm font-medium rounded-sm"
        />
        <input
          type="text"
          dir="rtl"
          value={labelAr}
          onChange={(e) => setLabelAr(e.target.value)}
          placeholder={t.categories.labelAr}
          className="px-3 py-2 bg-[#FBF9F6] border border-[#DFD2CE] text-sm font-medium rounded-sm"
        />
        <input
          type="text"
          dir="ltr"
          value={labelEn}
          onChange={(e) => setLabelEn(e.target.value)}
          placeholder={t.categories.labelEn}
          className="px-3 py-2 bg-[#FBF9F6] border border-[#DFD2CE] text-sm font-medium rounded-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          dir="ltr"
          value={descFr}
          onChange={(e) => setDescFr(e.target.value)}
          placeholder={t.categories.descFr}
          className="px-3 py-2 bg-[#FBF9F6] border border-[#DFD2CE] text-xs rounded-sm"
        />
        <input
          type="text"
          dir="rtl"
          value={descAr}
          onChange={(e) => setDescAr(e.target.value)}
          placeholder={t.categories.descAr}
          className="px-3 py-2 bg-[#FBF9F6] border border-[#DFD2CE] text-xs rounded-sm"
        />
      </div>

      <div className="flex items-center justify-end gap-2 pt-2">
        <button
          type="button"
          disabled={saving}
          onClick={handleSave}
          className="px-4 py-2 min-h-[36px] bg-[#241C1A] text-[#FBF9F6] hover:bg-[#3A2D2A] text-xs font-semibold rounded-sm"
        >
          {t.categories.saveButton}
        </button>
        <button
          type="button"
          disabled={saving}
          onClick={handleDelete}
          className="inline-flex items-center gap-1 px-3 py-2 min-h-[36px] border border-[#E5BABA] text-[#8B2E2E] hover:bg-[#FDF2F2] text-xs font-medium rounded-sm"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>{t.categories.deleteButton}</span>
        </button>
      </div>
    </div>
  );
};
