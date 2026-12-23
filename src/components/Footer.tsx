import { ArrowRight } from 'lucide-react';
import { UI_COPY } from '../i18n/translations';
import type { Language, PageId, SiteContentBundle } from '../types';

interface FooterProps {
  lang: Language;
  siteContent: SiteContentBundle;
  isAdmin: boolean;
  onChangeLang: (lang: Language) => void;
  onNavigate: (page: PageId) => void;
}

export function Footer({
  lang,
  siteContent,
  isAdmin,
  onChangeLang,
  onNavigate,
}: FooterProps) {
  const t = UI_COPY[lang];

  return (
    <footer className="relative z-10 bg-[#050506]/80 backdrop-blur-md text-zinc-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-8 border-b border-white/10">
          <div className="md:col-span-5 space-y-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-serif text-xl font-medium text-white hover:text-zinc-300 transition-colors cursor-pointer"
            >
              {siteContent.brand}
            </button>
            <p className="text-sm leading-relaxed text-zinc-400 max-w-sm">
              {siteContent.footer.description}
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs">
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`cursor-pointer transition-colors ${
                  lang === 'en'
                    ? 'text-white font-semibold underline underline-offset-4'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                English
              </button>
              <span className="text-zinc-600" aria-hidden="true">
                /
              </span>
              <button
                type="button"
                onClick={() => onChangeLang('mn')}
                className={`cursor-pointer transition-colors ${
                  lang === 'mn'
                    ? 'text-white font-semibold underline underline-offset-4'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Монгол
              </button>
            </div>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <p className="text-xs font-semibold text-zinc-400">
              {t.footer.pagesHeading}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-sm">
              {t.footer.pages.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-zinc-300 hover:text-white transition-colors"
                  >
                    {item.id !== 'admin'
                      ? siteContent.nav[item.id] ?? item.label
                      : item.label}
                  </a>
                </li>
              ))}
              {isAdmin && (
                <li>
                  <a
                    href="#admin"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('admin');
                    }}
                    className="text-zinc-200 hover:text-white font-semibold transition-colors"
                  >
                    {lang === 'mn' ? 'Админ удирдлага' : 'Admin Console'}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold text-zinc-400">
              {siteContent.footer.cohortHeading}
            </p>
            <p className="text-sm text-zinc-400 leading-relaxed">
              {siteContent.footer.cohortBody}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('events')}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-200 rounded-full transition-colors cursor-pointer"
            >
              <span>{siteContent.footer.cohortCta}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>{siteContent.footer.copyright}</p>
          <p>{siteContent.footer.cities}</p>
        </div>
      </div>
    </footer>
  );
}
