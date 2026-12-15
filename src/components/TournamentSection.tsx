import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getTrackLabel, UI_COPY } from '../i18n/translations';
import type { Language, SiteContentBundle, TournamentProject } from '../types';
import { ResilientImage } from './ResilientImage';

interface TournamentSectionProps {
  lang: Language;
  siteContent: SiteContentBundle;
  featuredProject: TournamentProject | null;
  totalProjectCount: number;
  onInspectProject: (project: TournamentProject) => void;
  onOpenProjectsPage: () => void;
}

export function TournamentSection({
  lang,
  siteContent,
  featuredProject,
  totalProjectCount,
  onInspectProject,
  onOpenProjectsPage,
}: TournamentSectionProps) {
  const t = UI_COPY[lang].tournament;
  const tc = siteContent.tournament;
  const stages = siteContent.tournamentStages;

  return (
    <section id="tournament" className="obsidian-smoke">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        {/* Header block */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-mono tracking-wider uppercase text-zinc-400">
              {tc.eyebrow}
            </p>
            <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-silver-gradient">
              {tc.heading}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              {tc.body}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenProjectsPage}
            className="self-start lg:self-end inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-200 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-[0_0_24px_rgba(255,255,255,0.16)]"
          >
            <span>{tc.cta}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* 3-Stage Tournament Cadence */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-b border-white/15 py-8">
          {stages.map((stage) => (
            <div key={stage.step} className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono tabular-nums">
                <span className="text-white font-semibold">{stage.step}</span>
                <span aria-hidden="true" className="text-zinc-600">
                  /
                </span>
                <span>{stage.timeline}</span>
              </div>
              <h2 className="font-serif text-xl font-medium text-white">
                {stage.title}
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                {stage.description}
              </p>
            </div>
          ))}
        </div>

        {/* Featured Spotlight Case Study */}
        {featuredProject && (
          <div className="mt-12 obsidian-surface rounded-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative bg-[#0a0a0f] min-h-[280px] flex flex-col">
                {featuredProject.image && (
                  <ResilientImage
                    src={featuredProject.image}
                    alt={featuredProject.imageCaption || featuredProject.title}
                    fallbackTitle={featuredProject.title}
                    className="w-full h-full object-cover flex-1"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#0b0b10] via-transparent to-transparent lg:w-20 lg:left-auto lg:right-0"
                />
              </div>

              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                    <span className="font-semibold text-white">
                      {tc.featuredLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{getTrackLabel(featuredProject.track, lang)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredProject.cohort}</span>
                  </div>

                  <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-medium text-white">
                    {featuredProject.title}
                  </h2>
                  <p className="mt-1 text-sm text-zinc-400">
                    {t.foundedBy} {featuredProject.founder} ·{' '}
                    {featuredProject.institution}
                  </p>

                  {/* Explicit Conventional vs Reimagined contrast */}
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/10">
                    <div>
                      <p className="text-xs font-semibold text-zinc-500">
                        {tc.conventionalLabel}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                        {featuredProject.conventionalApproach}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">
                        {tc.reimaginedLabel}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                        {featuredProject.reimaginedApproach}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Metrics & actions */}
                <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="flex flex-wrap items-center gap-7">
                    {featuredProject.metrics.map((m) => (
                      <div key={m.label}>
                        <p className="font-mono text-xl font-medium text-white tabular-nums">
                          {m.value}
                        </p>
                        <p className="text-xs text-zinc-500">{m.label}</p>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onInspectProject(featuredProject)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-white bg-white/[0.06] border border-white/20 hover:border-white/50 hover:bg-white/[0.1] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.readBrief}
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Direct transition bar to Projects directory */}
        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-serif text-xl font-medium text-white">
              {t.exploreAll(totalProjectCount)}
            </p>
            <p className="mt-1 text-sm text-zinc-400">{tc.exploreAllSub}</p>
          </div>
          <button
            type="button"
            onClick={onOpenProjectsPage}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-200 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {tc.openDirectory}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
