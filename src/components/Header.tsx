import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  LogOut,
  Menu,
  ShieldCheck,
  X,
} from 'lucide-react';
import { UI_COPY } from '../i18n/translations';
import type {
  AuthUserSummary,
  Language,
  PageId,
  SiteContentBundle,
} from '../types';

interface HeaderProps {
  lang: Language;
  activePage: PageId;
  siteContent: SiteContentBundle;
  user: AuthUserSummary | null;
  authLoading: boolean;
  isAdmin: boolean;
  onChangeLang: (lang: Language) => void;
  onNavigate: (page: PageId) => void;
  onSignIn: () => void;
  onSignOut: () => void;
  onOpenAdminPage: () => void;
}

const NAV_PAGE_IDS: Exclude<PageId, 'home' | 'admin'>[] = [
  'programs',
  'tournament',
  'projects',
  'events',
  'impact',
];

function CountryFlag({
  code,
  className = 'w-5 h-3.5',
}: {
  code: Language;
  className?: string;
}) {
  if (code === 'mn') {
    // Mongolian national flag (red-blue-red vertical bands + golden Soyombo)
    return (
      <svg
        viewBox="0 0 24 16"
        aria-hidden="true"
        className={`${className} rounded-[2px] overflow-hidden shrink-0 ring-1 ring-white/20`}
      >
        <rect x="0" y="0" width="8" height="16" fill="#DA2032" />
        <rect x="8" y="0" width="8" height="16" fill="#0066B3" />
        <rect x="16" y="0" width="8" height="16" fill="#DA2032" />
        {/* Simplified golden Soyombo emblem */}
        <g fill="#FFD900">
          <circle cx="4" cy="4.2" r="1.15" />
          <path d="M4 1.8 L4.6 3 L3.4 3 Z" />
          <rect x="2.1" y="5.7" width="3.8" height="0.9" rx="0.2" />
          <rect x="1.8" y="5.7" width="0.85" height="6.8" rx="0.2" />
          <rect x="5.35" y="5.7" width="0.85" height="6.8" rx="0.2" />
          <circle cx="4" cy="9.1" r="1.1" />
          <rect x="2.1" y="11.6" width="3.8" height="0.9" rx="0.2" />
        </g>
      </svg>
    );
  }

  // United States flag banner for English
  return (
    <svg
      viewBox="0 0 24 16"
      aria-hidden="true"
      className={`${className} rounded-[2px] overflow-hidden shrink-0 ring-1 ring-white/20`}
    >
      <rect width="24" height="16" fill="#FFFFFF" />
      <rect y="0" width="24" height="1.23" fill="#B22234" />
      <rect y="2.46" width="24" height="1.23" fill="#B22234" />
      <rect y="4.92" width="24" height="1.23" fill="#B22234" />
      <rect y="7.38" width="24" height="1.23" fill="#B22234" />
      <rect y="9.84" width="24" height="1.23" fill="#B22234" />
      <rect y="12.3" width="24" height="1.23" fill="#B22234" />
      <rect y="14.77" width="24" height="1.23" fill="#B22234" />
      <rect width="10.4" height="8.61" fill="#3C3B6E" />
      <g fill="#FFFFFF">
        <circle cx="2" cy="1.8" r="0.55" />
        <circle cx="4.2" cy="1.8" r="0.55" />
        <circle cx="6.4" cy="1.8" r="0.55" />
        <circle cx="8.6" cy="1.8" r="0.55" />
        <circle cx="3.1" cy="3.6" r="0.55" />
        <circle cx="5.3" cy="3.6" r="0.55" />
        <circle cx="7.5" cy="3.6" r="0.55" />
        <circle cx="2" cy="5.4" r="0.55" />
        <circle cx="4.2" cy="5.4" r="0.55" />
        <circle cx="6.4" cy="5.4" r="0.55" />
        <circle cx="8.6" cy="5.4" r="0.55" />
        <circle cx="3.1" cy="7.1" r="0.55" />
        <circle cx="5.3" cy="7.1" r="0.55" />
        <circle cx="7.5" cy="7.1" r="0.55" />
      </g>
    </svg>
  );
}

function GoogleMark({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`${className} shrink-0`}
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.96H1.29v3.1A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.28v-3.1H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.99-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.62l3.99 3.1c.95-2.85 3.6-4.97 6.72-4.97z"
      />
    </svg>
  );
}

const LANGUAGE_OPTIONS: { code: Language; label: string; short: string; region: string }[] = [
  { code: 'en', label: 'English', short: 'EN', region: 'United States' },
  { code: 'mn', label: 'Монгол', short: 'MN', region: 'Монгол Улс' },
];

export function Header({
  lang,
  activePage,
  siteContent,
  user,
  authLoading,
  isAdmin,
  onChangeLang,
  onNavigate,
  onSignIn,
  onSignOut,
  onOpenAdminPage,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);
  const accountMenuRef = useRef<HTMLDivElement>(null);

  const t = UI_COPY[lang];
  const currentLangOption =
    LANGUAGE_OPTIONS.find((item) => item.code === lang) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      const target = event.target as Node;
      if (langMenuRef.current && !langMenuRef.current.contains(target)) {
        setLangMenuOpen(false);
      }
      if (accountMenuRef.current && !accountMenuRef.current.contains(target)) {
        setAccountMenuOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setLangMenuOpen(false);
        setAccountMenuOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  function handleNavClick(page: PageId) {
    setMobileMenuOpen(false);
    setLangMenuOpen(false);
    setAccountMenuOpen(false);
    onNavigate(page);
  }

  function handleSelectLanguage(nextLang: Language) {
    onChangeLang(nextLang);
    setLangMenuOpen(false);
  }

  const userInitial = (user?.displayName || user?.email || 'U')
    .trim()
    .charAt(0)
    .toUpperCase();
  const userShortName =
    (user?.displayName || user?.email || '').split(' ')[0] || 'Account';

  return (
    <header className="sticky top-0 z-40 bg-[#050506]/78 backdrop-blur-xl border-b border-white/[0.1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Brand wordmark returning to Home */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          aria-current={activePage === 'home' ? 'page' : undefined}
          className="font-serif text-xl font-semibold tracking-tight text-white hover:text-zinc-300 transition-all duration-150 active:scale-[0.97] whitespace-nowrap shrink-0"
        >
          {siteContent.brand}
        </a>

        {/* Zone 2: Concise single-line page navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium"
        >
          {NAV_PAGE_IDS.map((pageId) => {
            const isActive = activePage === pageId;
            return (
              <a
                key={pageId}
                href={`#${pageId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(pageId);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 transition-all duration-150 active:scale-[0.96] whitespace-nowrap shrink-0 py-1 border-b ${
                  isActive
                    ? 'text-white border-white font-semibold'
                    : 'text-zinc-400 border-transparent hover:text-white hover:border-white/35'
                }`}
              >
                {isActive && (
                  <svg
                    viewBox="0 0 12 12"
                    aria-hidden="true"
                    className="w-2.5 h-2.5 text-white shrink-0"
                  >
                    <path
                      d="M6 0 Q6 6 12 6 Q6 6 6 12 Q6 6 0 6 Q6 6 6 0 Z"
                      fill="currentColor"
                    />
                  </svg>
                )}
                <span>{siteContent.nav[pageId]}</span>
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language dropdown with country flag banner + Google Login / Account */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Language Selector Dropdown */}
          <div className="relative" ref={langMenuRef}>
            <button
              type="button"
              onClick={() => {
                setLangMenuOpen((prev) => !prev);
                setAccountMenuOpen(false);
              }}
              aria-haspopup="listbox"
              aria-expanded={langMenuOpen}
              aria-label={t.utility.languageLabel}
              data-testid="lang-dropdown-trigger"
              className="inline-flex items-center gap-2 h-9 px-3 text-xs font-medium text-zinc-100 bg-white/[0.04] hover:bg-white/[0.09] border border-white/15 hover:border-white/30 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <CountryFlag code={currentLangOption.code} />
              <span className="font-semibold tracking-wide">
                {currentLangOption.short}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-150 ${
                  langMenuOpen ? 'rotate-180 text-white' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {langMenuOpen && (
              <div
                role="listbox"
                aria-label={t.utility.languageLabel}
                className="absolute right-0 mt-2 w-48 rounded-xl bg-[#0a0a0c]/95 backdrop-blur-xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.85)] p-1.5 z-50"
              >
                {LANGUAGE_OPTIONS.map((option) => {
                  const isSelected = option.code === lang;
                  return (
                    <button
                      key={option.code}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      data-testid={`lang-${option.code}`}
                      onClick={() => handleSelectLanguage(option.code)}
                      className={`w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-white/12 text-white'
                          : 'text-zinc-300 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <CountryFlag
                          code={option.code}
                          className="w-6 h-4"
                        />
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold leading-tight">
                            {option.label}
                          </span>
                          <span className="block text-[10px] text-zinc-400 leading-tight mt-0.5">
                            {option.region}
                          </span>
                        </span>
                      </span>
                      {isSelected && (
                        <Check
                          className="w-3.5 h-3.5 text-white shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Google Sign-In / Signed-in Account Controls (Desktop & Tablet) */}
          <div className="hidden sm:flex items-center gap-2">
            {user ? (
              <>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      setAccountMenuOpen(false);
                      onOpenAdminPage();
                    }}
                    data-testid="open-admin-page"
                    aria-current={activePage === 'admin' ? 'page' : undefined}
                    className={`inline-flex items-center gap-1.5 h-9 px-3 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                      activePage === 'admin'
                        ? 'bg-white text-zinc-950 border-white'
                        : 'text-white bg-white/10 border-white/25 hover:bg-white/15'
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden lg:inline">
                      {lang === 'mn' ? 'Админ' : 'Admin'}
                    </span>
                  </button>
                )}

                <div className="relative" ref={accountMenuRef}>
                  <button
                    type="button"
                    onClick={() => {
                      setAccountMenuOpen((prev) => !prev);
                      setLangMenuOpen(false);
                    }}
                    aria-haspopup="menu"
                    aria-expanded={accountMenuOpen}
                    className="inline-flex items-center gap-2 h-9 pl-1.5 pr-3 text-xs font-medium text-zinc-100 bg-white/[0.04] hover:bg-white/[0.09] border border-white/15 hover:border-white/30 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {user.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-6 h-6 rounded-full object-cover ring-1 ring-white/20"
                      />
                    ) : (
                      <span className="w-6 h-6 rounded-full bg-white/15 text-white text-[11px] font-semibold inline-flex items-center justify-center">
                        {userInitial}
                      </span>
                    )}
                    <span className="max-w-[96px] truncate hidden lg:inline">
                      {userShortName}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-150 ${
                        accountMenuOpen ? 'rotate-180 text-white' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {accountMenuOpen && (
                    <div
                      role="menu"
                      className="absolute right-0 mt-2 w-60 rounded-xl bg-[#0a0a0c]/95 backdrop-blur-xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.85)] p-1.5 z-50"
                    >
                      <div className="px-2.5 py-2 border-b border-white/10">
                        <p className="text-xs font-semibold text-white truncate">
                          {user.displayName || userShortName}
                        </p>
                        <p className="text-[11px] text-zinc-400 truncate mt-0.5">
                          {user.email}
                        </p>
                      </div>

                      {isAdmin && (
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setAccountMenuOpen(false);
                            onOpenAdminPage();
                          }}
                          className="w-full mt-1 flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium text-zinc-200 hover:bg-white/[0.07] hover:text-white transition-colors cursor-pointer"
                        >
                          <ShieldCheck
                            className="w-3.5 h-3.5 text-zinc-300"
                            aria-hidden="true"
                          />
                          <span>
                            {lang === 'mn' ? 'Админ удирдлага' : 'Admin Console'}
                          </span>
                        </button>
                      )}

                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setAccountMenuOpen(false);
                          onSignOut();
                        }}
                        className="w-full mt-0.5 flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium text-zinc-300 hover:bg-white/[0.07] hover:text-white transition-colors cursor-pointer"
                      >
                        <LogOut
                          className="w-3.5 h-3.5 text-zinc-400"
                          aria-hidden="true"
                        />
                        <span>{t.utility.signOut}</span>
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <button
                type="button"
                disabled={authLoading}
                onClick={onSignIn}
                data-testid="google-signin-btn"
                title={t.utility.signIn}
                className="google-prism-btn group disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span aria-hidden="true" className="google-prism-glow" />
                <span aria-hidden="true" className="google-prism-ring" />
                <span className="google-prism-inner h-9 pl-1.5 pr-3.5 text-xs font-semibold text-white">
                  <span aria-hidden="true" className="google-prism-sheen" />
                  <span className="relative z-10 w-6 h-6 rounded-full bg-white inline-flex items-center justify-center shadow-[0_0_12px_rgba(255,255,255,0.45)] transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6">
                    <GoogleMark className="w-3.5 h-3.5" />
                  </span>
                  <span className="relative z-10 tracking-tight">
                    {authLoading
                      ? t.utility.signingIn
                      : lang === 'mn'
                        ? 'Google-ээр нэвтрэх'
                        : 'Sign in with Google'}
                  </span>
                  <ArrowUpRight
                    className="relative z-10 w-3.5 h-3.5 text-zinc-300 transition-transform duration-200 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </button>
            )}
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={mobileMenuOpen}
            onClick={() => {
              setMobileMenuOpen((prev) => !prev);
              setLangMenuOpen(false);
            }}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-zinc-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/10 bg-[#08080c]/95 backdrop-blur-xl px-6 py-4 space-y-1"
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            aria-current={activePage === 'home' ? 'page' : undefined}
            className={`block py-2.5 text-base font-medium ${
              activePage === 'home'
                ? 'text-white font-semibold'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            {siteContent.nav.home}
          </a>
          {NAV_PAGE_IDS.map((pageId) => {
            const isActive = activePage === pageId;
            return (
              <a
                key={pageId}
                href={`#${pageId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(pageId);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`block py-2.5 text-base font-medium ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {siteContent.nav[pageId]}
              </a>
            );
          })}

          {/* Mobile Account & Google Login Controls */}
          <div className="pt-4 mt-2 border-t border-white/10 space-y-2.5">
            {user ? (
              <>
                <div className="flex items-center gap-2.5 px-1">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-full object-cover ring-1 ring-white/20"
                    />
                  ) : (
                    <span className="w-8 h-8 rounded-full bg-white/15 text-white text-xs font-semibold inline-flex items-center justify-center">
                      {userInitial}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white truncate">
                      {user.displayName || userShortName}
                    </p>
                    <p className="text-xs text-zinc-400 truncate">
                      {user.email}
                    </p>
                  </div>
                </div>

                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAdminPage();
                    }}
                    className="w-full py-2.5 px-4 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-white/10 border border-white/25 hover:bg-white/15 rounded-full transition-colors cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {lang === 'mn' ? 'Админ удирдлага' : 'Admin Console'}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSignOut();
                  }}
                  className="w-full py-2.5 px-4 inline-flex items-center justify-center gap-2 text-sm font-medium text-zinc-300 hover:text-white bg-white/[0.04] border border-white/15 rounded-full transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span>{t.utility.signOut}</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                disabled={authLoading}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSignIn();
                }}
                className="google-prism-btn group w-full disabled:opacity-60 cursor-pointer"
              >
                <span aria-hidden="true" className="google-prism-glow" />
                <span aria-hidden="true" className="google-prism-ring" />
                <span className="google-prism-inner w-full py-2.5 px-4 text-sm font-semibold text-white">
                  <span aria-hidden="true" className="google-prism-sheen" />
                  <span className="relative z-10 w-6 h-6 rounded-full bg-white inline-flex items-center justify-center shadow-[0_0_12px_rgba(255,255,255,0.45)]">
                    <GoogleMark className="w-3.5 h-3.5" />
                  </span>
                  <span className="relative z-10">
                    {authLoading ? t.utility.signingIn : t.utility.signIn}
                  </span>
                  <ArrowUpRight
                    className="relative z-10 w-4 h-4 text-zinc-300"
                    aria-hidden="true"
                  />
                </span>
              </button>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
