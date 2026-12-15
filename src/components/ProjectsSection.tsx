import { ArrowUpRight, Search, ThumbsUp, X } from 'lucide-react';
import { getTrackLabel, UI_COPY } from '../i18n/translations';
import type {
  Language,
  SiteContentBundle,
  TournamentProject,
  TrackFilter,
} from '../types';

const TRACK_FILTERS: TrackFilter[] = [
  'All',
  'Education & Youth Development',
  'Business & Economic Empowerment',
  'Policy, Governance & Civic Engagement',
  'Technology & Innovation',
  'Environment & Sustainability',
  'Health & Community Well-being',
];

interface ProjectsSectionProps {
  lang: Language;
  siteContent: SiteContentBundle;
  projects: TournamentProject[];
  filteredProjects: TournamentProject[];
  selectedTrack: TrackFilter;
  searchQuery: string;
  endorsedIds: string[];
  onSelectTrack: (track: TrackFilter) => void;
  onSearchChange: (query: string) => void;
  onInspectProject: (project: TournamentProject) => void;
  onToggleEndorse: (project: TournamentProject) => void;
}

export function ProjectsSection({
  lang,
  siteContent,
  projects,
  filteredProjects,
  selectedTrack,
  searchQuery,
  endorsedIds,
  onSelectTrack,
  onSearchChange,
  onInspectProject,
  onToggleEndorse,
}: ProjectsSectionProps) {
  const t = UI_COPY[lang];

  return (
    <section id="projects" className="obsidian-smoke">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-mono tracking-wider uppercase text-zinc-400">
              {siteContent.projectsPage.eyebrow}
            </p>
            <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-silver-gradient">
              {siteContent.projectsPage.heading}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-zinc-400">
              {siteContent.projectsPage.body}
            </p>
          </div>

          <p
            className="text-sm text-zinc-400 tabular-nums shrink-0"
            data-testid="project-count"
          >
            {lang === 'en' ? (
              <>
                {t.projects.showingPrefix}{' '}
                <span className="font-semibold text-white">
                  {filteredProjects.length}
                </span>{' '}
                {t.projects.of}{' '}
                <span className="font-semibold text-white">
                  {projects.length}
                </span>{' '}
                {t.projects.studentPitches}
              </>
            ) : (
              <>
                {t.projects.showingPrefix}{' '}
                <span className="font-semibold text-white">
                  {projects.length}
                </span>
                {t.projects.of}{' '}
                <span className="font-semibold text-white">
                  {filteredProjects.length}
                </span>{' '}
                {t.projects.studentPitches}
              </>
            )}
          </p>
        </div>

        {/* Filter bar & Search */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter tournament projects by track"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-white/[0.04] border border-white/10 rounded-lg self-start"
          >
            {TRACK_FILTERS.map((track) => {
              const isActive = selectedTrack === track;
              return (
                <button
                  key={track}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onSelectTrack(track)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-zinc-950 font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {getTrackLabel(track, lang)}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-80">
            <label htmlFor="project-search" className="sr-only">
              {t.projects.searchPlaceholder}
            </label>
            <Search
              className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="project-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.projects.searchPlaceholder}
              className="w-full pl-9 pr-9 py-2 text-sm text-zinc-100 bg-[#0b0b10] border border-white/15 rounded-md placeholder:text-zinc-500 focus:border-white/50"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label={t.projects.clearSearch}
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Directory Grid or Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="mt-8 obsidian-surface rounded-xl p-10 text-center">
            <p className="font-serif text-xl text-white">
              {t.projects.emptyHeading}
            </p>
            <p className="mt-2 text-sm text-zinc-400">{t.projects.emptyBody}</p>
            <div className="mt-5 flex items-center justify-center">
              <button
                type="button"
                onClick={() => {
                  onSelectTrack('All');
                  onSearchChange('');
                }}
                className="px-5 py-2 text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-200 rounded-full transition-colors cursor-pointer"
              >
                {t.projects.resetFilters}
              </button>
            </div>
          </div>
        ) : (
          <div
            className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-testid="project-grid"
          >
            {filteredProjects.map((project) => {
              const isEndorsed = endorsedIds.includes(project.id);
              const statusLabel =
                project.source === 'firestore' && project.reviewStatus
                  ? t.reviewStatuses[project.reviewStatus]
                  : project.cohort;

              return (
                <article
                  key={project.id}
                  className="obsidian-surface-interactive rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-400">
                      <span className="font-medium text-zinc-200">
                        {getTrackLabel(project.track, lang)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          project.source === 'firestore'
                            ? 'text-white font-medium'
                            : undefined
                        }
                      >
                        {statusLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.city}</span>
                    </div>

                    <h2 className="mt-2.5 font-serif text-xl font-medium text-white leading-snug">
                      {project.title}
                    </h2>
                    <p className="mt-1 text-xs text-zinc-400">
                      {project.founder} · {project.institution}
                    </p>

                    <div className="mt-4 pt-4 border-t border-white/10 space-y-2.5">
                      <div>
                        <p className="text-xs font-medium text-zinc-500">
                          {t.projects.differentApproach}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-zinc-300 line-clamp-3">
                          {project.reimaginedApproach}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onInspectProject(project)}
                      aria-label={`${t.projects.inspectBrief}: ${project.title}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-zinc-300 whitespace-nowrap shrink-0 cursor-pointer py-1.5"
                    >
                      {t.projects.inspectBrief}
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleEndorse(project)}
                      aria-pressed={isEndorsed}
                      aria-label={`${isEndorsed ? t.projects.endorsed : t.projects.endorse}: ${project.title}`}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-full border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                        isEndorsed
                          ? 'bg-white text-zinc-950 border-white font-semibold'
                          : 'bg-white/[0.04] border-white/15 text-zinc-200 hover:border-white/40 hover:bg-white/[0.08]'
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {isEndorsed ? t.projects.endorsed : t.projects.endorse}
                      </span>
                      <span className="font-mono">{project.endorsements}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
