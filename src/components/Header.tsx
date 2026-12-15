import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { UI_COPY } from '../i18n/translations';
import type { Language, PageId, SiteContentBundle } from '../types';

interface HeaderProps {
  lang: Language;
  activePage: PageId;
  siteContent: SiteContentBundle;
  onNavigate: (page: PageId) => void;
}

const NAV_PAGE_IDS: Exclude<PageId, 'home' | 'admin'>[] = [
  'programs',
  'tournament',
  'projects',
  'events',
  'impact',
];

export function Header({
  lang,
  activePage,
  siteContent,
  onNavigate,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = UI_COPY[lang];

  function handleNavClick(page: PageId) {
    setMobileMenuOpen(false);
    onNavigate(page);
  }

  return (
    <header className="sticky top-0 z-40 bg-[#050507]/80 backdrop-blur-xl border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark returning to Home */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          aria-current={activePage === 'home' ? 'page' : undefined}
          className="font-serif text-xl font-semibold tracking-tight text-white hover:text-zinc-300 transition-colors whitespace-nowrap shrink-0"
        >
          {siteContent.brand}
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
                className={`transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b ${
                  isActive
                    ? 'text-white border-white font-semibold'
                    : 'text-zinc-400 border-transparent hover:text-white hover:border-white/30'
                }`}
              >
                {siteContent.nav[pageId]}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('events')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-200 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_0_24px_rgba(255,255,255,0.16)]"
          >
            {siteContent.headerCta}
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-zinc-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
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
          <div className="pt-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => handleNavClick('events')}
              className="w-full py-2.5 px-4 text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-200 rounded-full transition-colors cursor-pointer"
            >
              {siteContent.headerCta}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
