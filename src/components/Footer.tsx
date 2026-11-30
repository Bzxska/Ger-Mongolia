import type { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenSubmitPitch: () => void;
}

const FOOTER_PAGES: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home Overview' },
  { id: 'programs', label: 'Educational Pillars' },
  { id: 'tournament', label: 'Ger Foundry Tournament' },
  { id: 'projects', label: 'Cohort Pitch Directory' },
  { id: 'events', label: 'Speaker Series & Labs' },
  { id: 'impact', label: 'Community Impact & Mentors' },
];

export function Footer({ onNavigate, onOpenSubmitPitch }: FooterProps) {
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
              Ger Mongolia
            </button>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              Non-governmental youth education and venture organization headquartered on
              Peace Avenue, Sukhbaatar District, Ulaanbaatar, Mongolia.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <p className="text-xs font-semibold text-slate-400">Pages</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-sm">
              {FOOTER_PAGES.map((item) => (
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
            <p className="text-xs font-semibold text-slate-400">Cohort 05 Cycle</p>
            <p className="text-sm text-slate-400 leading-relaxed">
              Applications are open for high-school and university student teams across
              all 21 Mongolian aimags.
            </p>
            <button
              type="button"
              onClick={onOpenSubmitPitch}
              className="px-4 py-2 text-sm font-medium text-slate-950 bg-white hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
            >
              Submit a Pitch
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Ger Mongolia NGO · Registered Non-Profit Youth Organization</p>
          <p>Ulaanbaatar · Darkhan · Erdenet</p>
        </div>
      </div>
    </footer>
  );
}
