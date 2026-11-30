import { UI_COPY } from '../i18n/translations';
import type { Language, PageId } from '../types';

interface FooterProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onNavigate: (page: PageId) => void;
  onOpenSubmitPitch: () => void;
}

export function Footer({
  lang,
  onChangeLang,
  onNavigate,
  onOpenSubmitPitch,
}: FooterProps) {
  const t = UI_COPY[lang];

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-8 border-b border-slate-800">
          <div className="md:col-span-5 space-y-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-serif text-xl font-medium text-white hover:text-slate-200 transition-colors cursor-pointer"
            >
              {t.brand}
            </button>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              {t.footer.description}
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs">
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`cursor-pointer transition-colors ${
                  lang === 'en'
                    ? 'text-white font-semibold underline underline-offset-4'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                English
              </button>
              <span className="text-slate-600" aria-hidden="true">
                /
              </span>
              <button
                type="button"
                onClick={() => onChangeLang('mn')}
                className={`cursor-pointer transition-colors ${
                  lang === 'mn'
                    ? 'text-white font-semibold underline underline-offset-4'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Монгол
              </button>
            </div>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <p className="text-xs font-semibold text-slate-400">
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
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold text-slate-400">
              {t.footer.cohortHeading}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed">
              {t.footer.cohortBody}
            </p>
            <button
              type="button"
              onClick={onOpenSubmitPitch}
              className="px-4 py-2 text-sm font-medium text-slate-950 bg-white hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
            >
              {t.submitPitchCta}
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.cities}</p>
        </div>
      </div>
    </footer>
  );
}
