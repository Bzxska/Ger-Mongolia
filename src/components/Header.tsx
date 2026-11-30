import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { UI_COPY } from '../i18n/translations';
import type { Language, PageId } from '../types';

interface HeaderProps {
  lang: Language;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenSubmitPitch: () => void;
}

const NAV_PAGE_IDS: PageId[] = [
  'programs',
  'tournament',
  'projects',
  'events',
  'impact',
];

export function Header({
  lang,
  activePage,
  onNavigate,
  onOpenSubmitPitch,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = UI_COPY[lang];

  function handleNavClick(page: PageId) {
    setMobileMenuOpen(false);
    onNavigate(page);
  }

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark returning to Home */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          aria-current={activePage === 'home' ? 'page' : undefined}
          className="font-serif text-xl font-semibold tracking-tight text-slate-900 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
        >
          {t.brand}
        </a>

        {/* Zone 2: 5 concise single-line page links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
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
                className={`transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 ${
                  isActive
                    ? 'text-blue-700 border-blue-700 font-semibold'
                    : 'text-slate-600 border-transparent hover:text-slate-950 hover:border-slate-300'
                }`}
              >
                {t.nav[pageId]}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSubmitPitch}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.submitPitchCta}
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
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
          className="md:hidden border-t border-slate-200 bg-white px-6 py-4 space-y-1"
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
                ? 'text-blue-700 font-semibold'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            {t.nav.home}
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
                    ? 'text-blue-700 font-semibold'
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                {t.nav[pageId]}
              </a>
            );
          })}
          <div className="pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSubmitPitch();
              }}
              className="w-full py-2.5 px-4 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors cursor-pointer"
            >
              {t.submitPitchCta}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
