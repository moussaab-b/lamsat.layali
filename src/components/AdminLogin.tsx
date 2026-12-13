import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock } from 'lucide-react';
import { ADMIN_TRANSLATIONS, type AdminLang } from '../i18n/adminTranslations';
import { loginAdmin, setupInitialPassword } from '../utils/api';
import { BrandMark } from './BrandMark';

interface AdminLoginProps {
  logoUrl: string;
  needsSetup: boolean;
  adminLang: AdminLang;
  onAdminLangChange: (lang: AdminLang) => void;
  onAuthenticated: (token: string) => void;
  onBackToSite: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({
  logoUrl,
  needsSetup,
  adminLang,
  onAdminLangChange,
  onAuthenticated,
  onBackToSite,
}) => {
  const t = ADMIN_TRANSLATIONS[adminLang];
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (needsSetup && password !== confirmPassword) {
      setError(t.login.mismatchError);
      return;
    }

    setSubmitting(true);
    try {
      const session = needsSetup
        ? await setupInitialPassword(password)
        : await loginAdmin(password);
      onAuthenticated(session.token);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      dir={t.dir}
      lang={adminLang}
      className="min-h-screen bg-[#FBF9F6] text-[#241C1A] flex flex-col justify-between p-4 sm:p-8"
    >
      {/* Top utility bar */}
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToSite}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#5B4D4A] hover:text-[#241C1A] py-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          <span>{t.backToSite}</span>
        </button>

        <div className="inline-flex items-center border border-[#E5DBD7] bg-white rounded-sm p-0.5">
          {(['ar', 'fr'] as AdminLang[]).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => onAdminLangChange(lang)}
              className={`px-3 py-1.5 min-h-[34px] text-xs font-semibold rounded-sm transition-colors ${
                adminLang === lang
                  ? 'bg-[#241C1A] text-[#FBF9F6]'
                  : 'text-[#6E5D59] hover:text-[#241C1A]'
              }`}
            >
              {lang === 'ar' ? 'العربية' : 'Français'}
            </button>
          ))}
        </div>
      </div>

      {/* Centered Login Card */}
      <div className="w-full max-w-md mx-auto my-10 bg-white border border-[#E5D7D4] rounded-sm p-7 sm:p-10">
        <div className="flex flex-col items-center text-center pb-7 border-b border-[#EFE6E2]">
          <BrandMark logoUrl={logoUrl} size="md" showWordmark />
          <div className="mt-5 w-10 h-10 rounded-full bg-[#F8F0EF] border border-[#E5D7D4] flex items-center justify-center">
            <Lock className="w-4 h-4 text-[#9A6F42]" aria-hidden="true" />
          </div>
          <h1
            className={`mt-4 text-2xl sm:text-3xl font-semibold text-[#241C1A] ${
              adminLang === 'ar' ? 'font-arabic' : 'font-display'
            }`}
          >
            {needsSetup ? t.login.setupTitle : t.login.title}
          </h1>
          <p className="mt-2 text-sm text-[#5B4D4A] leading-relaxed">
            {needsSetup ? t.login.setupSubtitle : t.login.subtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold text-[#5B4D4A] mb-2"
            >
              {t.login.passwordLabel}
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                required
                autoFocus
                autoComplete={needsSetup ? 'new-password' : 'current-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t.login.passwordPlaceholder}
                className="w-full px-4 py-3 pe-11 bg-[#FBF9F6] border border-[#DFD2CE] focus:border-[#9A6F42] focus:outline-none text-sm text-[#241C1A] rounded-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute inset-y-0 end-0 px-3 flex items-center text-[#7C6863] hover:text-[#241C1A]"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {needsSetup && (
            <div>
              <label
                htmlFor="admin-confirm-password"
                className="block text-xs font-semibold text-[#5B4D4A] mb-2"
              >
                {t.login.confirmPasswordLabel}
              </label>
              <input
                id="admin-confirm-password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder={t.login.passwordPlaceholder}
                className="w-full px-4 py-3 bg-[#FBF9F6] border border-[#DFD2CE] focus:border-[#9A6F42] focus:outline-none text-sm text-[#241C1A] rounded-sm"
              />
              <p className="mt-2 text-xs text-[#7C6863] leading-relaxed">
                {t.login.setupHint}
              </p>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="p-3.5 bg-[#FDF2F2] border border-[#E5BABA] text-xs font-medium text-[#8B2E2E] rounded-sm"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 px-5 min-h-[48px] bg-[#241C1A] text-[#FBF9F6] hover:bg-[#3A2D2A] disabled:opacity-60 text-sm font-semibold rounded-sm transition-colors"
          >
            {submitting
              ? t.login.signingIn
              : needsSetup
                ? t.login.submitSetup
                : t.login.submitLogin}
          </button>
        </form>
      </div>

      <p className="text-center text-xs text-[#8C7A75]">
        Sweet Atelier Agadir · Agadir, Maroc
      </p>
    </div>
  );
};
