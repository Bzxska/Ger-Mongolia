import { Globe, LogIn, LogOut, ShieldCheck } from 'lucide-react';
import { UI_COPY } from '../i18n/translations';
import type { AuthUserSummary, Language, PageId } from '../types';

interface UtilityBarProps {
  lang: Language;
  activePage: PageId;
  onChangeLang: (lang: Language) => void;
  user: AuthUserSummary | null;
  authLoading: boolean;
  isAdmin: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
  onOpenAdminPage: () => void;
}

export function UtilityBar({
  lang,
  activePage,
  onChangeLang,
  user,
  authLoading,
  isAdmin,
  onSignIn,
  onSignOut,
  onOpenAdminPage,
}: UtilityBarProps) {
  const t = UI_COPY[lang].utility;

  return (
    <div className="bg-[#08080c] border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Bilingual Switcher */}
        <div className="flex items-center gap-2">
          <Globe
            className="w-3.5 h-3.5 text-zinc-400 shrink-0"
            aria-hidden="true"
          />
          <div
            role="group"
            aria-label={t.languageLabel}
            className="inline-flex items-center rounded-md border border-white/15 bg-white/[0.03] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              data-testid="lang-en"
              className={`px-2.5 py-1 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-white text-zinc-950 font-semibold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('mn')}
              aria-pressed={lang === 'mn'}
              data-testid="lang-mn"
              className={`px-2.5 py-1 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border-l border-white/10 ${
                lang === 'mn'
                  ? 'bg-white text-zinc-950 font-semibold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Монгол
            </button>
          </div>
        </div>

        {/* Account & Admin Page Controls */}
        <div className="flex items-center gap-3 flex-wrap">
          {user ? (
            <>
              <span className="text-zinc-200 font-medium truncate max-w-[200px]">
                {user.displayName || user.email}
              </span>
              {isAdmin && (
                <button
                  type="button"
                  onClick={onOpenAdminPage}
                  data-testid="open-admin-page"
                  aria-current={activePage === 'admin' ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    activePage === 'admin'
                      ? 'bg-white text-zinc-950 border-white'
                      : 'text-white bg-white/10 border-white/25 hover:bg-white/15'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {lang === 'mn' ? 'Админ удирдлага' : 'Admin Console'}
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-1 text-zinc-400 hover:text-white font-medium whitespace-nowrap shrink-0 cursor-pointer py-1 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.signOut}</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              disabled={authLoading}
              onClick={onSignIn}
              data-testid="google-signin-btn"
              className="inline-flex items-center gap-1.5 px-3 py-1 font-medium text-zinc-100 bg-white/[0.04] border border-white/15 hover:border-white/40 hover:bg-white/[0.08] disabled:opacity-60 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{authLoading ? t.signingIn : t.signIn}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
