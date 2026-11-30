import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { TOURNAMENT_STAGES } from '../data/seedData';
import type { TournamentProject } from '../types';
import { ResilientImage } from './ResilientImage';

interface TournamentSectionProps {
  featuredProject: TournamentProject | null;
  totalProjectCount: number;
  onInspectProject: (project: TournamentProject) => void;
  onOpenProjectsPage: () => void;
  onOpenSubmitPitch: () => void;
}

export function TournamentSection({
  featuredProject,
  totalProjectCount,
  onInspectProject,
  onOpenProjectsPage,
  onOpenSubmitPitch,
}: TournamentSectionProps) {
  return (
    <section id="tournament" className="bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        {/* Header block */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-wide text-blue-700">
              Flagship Venture Tournament · Y-Combinator-Style Student Cohorts
            </p>
            <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-slate-950">
              Ger Foundry: Pitch an existing problem, reimagined from first principles.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Students do not need to invent an unfamiliar industry to enter. Some of our
              strongest finalists take an everyday institution—like an education center,
              rural supply co-op, or civic tool—and completely rethink its content,
              teaching style, or delivery economics.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenSubmitPitch}
            className="self-start lg:self-end px-5 py-3 text-sm font-semibold text-white bg-slate-950 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Submit Your Cohort 05 Pitch
          </button>
        </div>

        {/* 3-Stage Tournament Cadence */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-b border-slate-200 py-8">
          {TOURNAMENT_STAGES.map((stage) => (
            <div key={stage.step} className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-slate-500 font-mono tabular-nums">
                <span className="text-slate-900 font-medium">{stage.step}</span>
                <span aria-hidden="true">/</span>
                <span>{stage.timeline}</span>
              </div>
              <h2 className="font-serif text-xl font-medium text-slate-950">
                {stage.title}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                {stage.description}
              </p>
            </div>
          ))}
        </div>

        {/* Featured Spotlight Case Study: Reimagined Student Education Center */}
        {featuredProject && (
          <div className="mt-12 bg-slate-50 border border-slate-200 rounded-lg overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 bg-slate-200 min-h-[280px] flex flex-col">
                {featuredProject.image && (
                  <ResilientImage
                    src={featuredProject.image}
                    alt="Small Socratic learning pod inside Nomad Studio Learning Lab in Ulaanbaatar"
                    fallbackTitle={featuredProject.title}
                    className="w-full h-full object-cover flex-1"
                  />
                )}
              </div>

              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-blue-700">
                      Featured Tournament Case Study
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredProject.track}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredProject.cohort}</span>
                  </div>

                  <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-medium text-slate-950">
                    {featuredProject.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Founded by {featuredProject.founder} · {featuredProject.institution}
                  </p>

                  {/* Explicit Conventional vs Reimagined contrast */}
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-200">
                    <div>
                      <p className="text-xs font-semibold text-slate-500">
                        The Conventional Education Center
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {featuredProject.conventionalApproach}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-blue-800">
                        The Reimagined Approach
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-900">
                        {featuredProject.reimaginedApproach}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Metrics & actions */}
                <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="flex flex-wrap items-center gap-7">
                    {featuredProject.metrics.map((m) => (
                      <div key={m.label}>
                        <p className="font-mono text-xl font-medium text-slate-950 tabular-nums">
                          {m.value}
                        </p>
                        <p className="text-xs text-slate-500">{m.label}</p>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onInspectProject(featuredProject)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-900 bg-white border border-slate-300 hover:border-slate-900 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Read Full Pitch Brief
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Direct transition bar to Projects directory */}
        <div className="mt-10 pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-serif text-xl font-medium text-slate-950">
              Explore all {totalProjectCount} cohort finalists and live student pitches
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Filter by Education, Business, Engineering, Software, or Social Impact and endorse student teams.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenProjectsPage}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Open Pitch Directory
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
