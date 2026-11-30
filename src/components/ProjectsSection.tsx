import { ArrowUpRight, Search, ThumbsUp, X } from 'lucide-react';
import type { TournamentProject, TrackFilter } from '../types';

const TRACK_FILTERS: TrackFilter[] = [
  'All',
  'Education',
  'Business',
  'Engineering',
  'Software',
  'Social Impact',
];

interface ProjectsSectionProps {
  projects: TournamentProject[];
  filteredProjects: TournamentProject[];
  selectedTrack: TrackFilter;
  searchQuery: string;
  endorsedIds: string[];
  onSelectTrack: (track: TrackFilter) => void;
  onSearchChange: (query: string) => void;
  onInspectProject: (project: TournamentProject) => void;
  onToggleEndorse: (projectId: string) => void;
  onOpenSubmitPitch: () => void;
}

export function ProjectsSection({
  projects,
  filteredProjects,
  selectedTrack,
  searchQuery,
  endorsedIds,
  onSelectTrack,
  onSearchChange,
  onInspectProject,
  onToggleEndorse,
  onOpenSubmitPitch,
}: ProjectsSectionProps) {
  return (
    <section id="projects" className="bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-wide text-blue-700">
              Student Cohort Archive · Live Submissions
            </p>
            <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-slate-950">
              Tournament Pitch Directory
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Review student ventures and community initiatives across Mongolia—each
              explaining how its content, engineering, or delivery style improves on the
              conventional model.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <p
              className="text-sm text-slate-600 tabular-nums"
              data-testid="project-count"
            >
              Showing{' '}
              <span className="font-semibold text-slate-950">
                {filteredProjects.length}
              </span>{' '}
              of{' '}
              <span className="font-semibold text-slate-950">{projects.length}</span>{' '}
              student pitches
            </p>
            <button
              type="button"
              onClick={onOpenSubmitPitch}
              className="px-4 py-2.5 text-sm font-semibold text-white bg-slate-950 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Add Your Pitch
            </button>
          </div>
        </div>

        {/* Filter bar & Search */}
        <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter tournament projects by track"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg self-start"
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
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {track}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-80">
            <label htmlFor="project-search" className="sr-only">
              Search student pitches
            </label>
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="project-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search title, founder, or approach..."
              className="w-full pl-9 pr-9 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md placeholder:text-slate-400 focus:border-blue-700"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search query"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Directory Grid or Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="mt-8 bg-slate-50 border border-slate-200 rounded-lg p-10 text-center">
            <p className="font-serif text-xl text-slate-900">
              No student pitches match your current filter.
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Try clearing your search term, switching tracks, or submitting a new
              project idea.
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onSelectTrack('All');
                  onSearchChange('');
                }}
                className="px-4 py-2 text-sm font-medium text-slate-900 bg-white border border-slate-300 hover:border-slate-900 rounded-md transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
              <button
                type="button"
                onClick={onOpenSubmitPitch}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors cursor-pointer"
              >
                Submit a Pitch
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
              return (
                <article
                  key={project.id}
                  className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between hover:border-slate-400 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <span className="font-medium text-slate-800">
                        {project.track}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.cohort}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.city}</span>
                    </div>

                    <h2 className="mt-2.5 font-serif text-xl font-medium text-slate-950 leading-snug">
                      {project.title}
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      {project.founder} · {project.institution}
                    </p>

                    <div className="mt-4 pt-4 border-t border-slate-100 space-y-2.5">
                      <div>
                        <p className="text-xs font-medium text-slate-400">
                          Different approach
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-700 line-clamp-3">
                          {project.reimaginedApproach}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onInspectProject(project)}
                      aria-label={`Inspect pitch brief for ${project.title}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0 cursor-pointer py-1.5"
                    >
                      Inspect Pitch Brief
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleEndorse(project.id)}
                      aria-pressed={isEndorsed}
                      aria-label={
                        isEndorsed
                          ? `Remove endorsement for ${project.title}`
                          : `Endorse ${project.title}`
                      }
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                        isEndorsed
                          ? 'bg-blue-50 border-blue-200 text-blue-800'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isEndorsed ? 'Endorsed' : 'Endorse'}</span>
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
