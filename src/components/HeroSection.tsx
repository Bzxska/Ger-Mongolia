import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ASSET_PATHS, IMPACT_METRICS } from '../data/seedData';
import type { PageId } from '../types';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  projectCount: number;
  eventCount: number;
  onNavigate: (page: PageId) => void;
  onOpenSubmitPitch: () => void;
}

const HOME_DESTINATIONS: {
  id: PageId;
  index: string;
  title: string;
  description: string;
  cta: string;
}[] = [
  {
    id: 'programs',
    index: '01',
    title: 'Educational Pillars',
    description:
      'Hands-on tracks in Business, Engineering, Software, and Social Impact mentored by local operators.',
    cta: 'Explore Programs',
  },
  {
    id: 'tournament',
    index: '02',
    title: 'Ger Foundry Tournament',
    description:
      'Our Y-Combinator-style 11-week cohort where students pitch reimagined ventures—including Nomad Studio Learning Lab.',
    cta: 'View Tournament Format',
  },
  {
    id: 'projects',
    index: '03',
    title: 'Cohort Pitch Directory',
    description:
      'Browse student-led ideas and operating organizations by track, inspect pitch briefs, and endorse finalists.',
    cta: 'Browse Student Pitches',
  },
  {
    id: 'events',
    index: '04',
    title: 'Speaker Series & Labs',
    description:
      'Reserve free youth seats for upcoming Ulaanbaatar and Darkhan fireside talks, weekend labs, and Demo Day.',
    cta: 'See Event Schedule',
  },
];

export function HeroSection({
  projectCount,
  eventCount,
  onNavigate,
  onOpenSubmitPitch,
}: HeroSectionProps) {
  return (
    <section id="top" className="bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left editorial column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs font-medium tracking-wide text-slate-500 mb-4">
                Ulaanbaatar, Mongolia · Youth Education & Venture NGO
              </p>
              <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-medium tracking-tight text-slate-950">
                Where Mongolia’s next generation builds ideas that last.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-600 max-w-xl">
                Ger Mongolia runs open speaker series, engineering and software labs, and
                social impact competitions for students across Mongolia—anchored by Ger
                Foundry, our Y-Combinator-style tournament where student teams pitch and
                test reimagined ventures from education centers to clean hardware.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onOpenSubmitPitch}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Enter the 2026 Tournament
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('events')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 py-2 cursor-pointer"
              >
                View Upcoming Events ({eventCount})
              </button>
            </div>
          </div>

          {/* Right full-height documentary photograph */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative overflow-hidden rounded-lg border border-slate-200 bg-slate-100 flex-1 min-h-[280px] sm:min-h-[340px]">
              <ResilientImage
                src={ASSET_PATHS.heroFoundry}
                alt="Young Mongolian university founders and engineers collaborating around laptops, architectural diagrams, and hardware prototypes in a sunlit Ulaanbaatar innovation hall"
                fallbackTitle="Ger Foundry Innovation Hall, Ulaanbaatar"
                className="w-full h-full object-cover lg:h-full"
              />
            </div>
            <p className="mt-2.5 text-xs text-slate-500">
              Cohort 04 student founders preparing prototypes during weekly office hours at Ger Innovation Hall, Ulaanbaatar.
            </p>
          </div>
        </div>

        {/* Full-width 4-column tabular proof strip below the split */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {IMPACT_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-medium tracking-tight text-slate-950 tabular-nums">
                {metric.value}
              </p>
              <p className="text-sm font-medium text-slate-900">{metric.label}</p>
              <p className="text-xs text-slate-500">{metric.context}</p>
            </div>
          ))}
        </div>

        {/* Compact Page Directory Cards on Home */}
        <div className="mt-12 pt-10 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-slate-500">
                Explore Ger Mongolia
              </p>
              <h2 className="mt-1 font-serif text-2xl font-medium text-slate-950">
                Jump directly into programs, pitches, or upcoming events.
              </h2>
            </div>
            <p className="text-xs text-slate-500 tabular-nums">
              {projectCount} active student pitches · {eventCount} open events
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOME_DESTINATIONS.map((dest) => (
              <button
                key={dest.id}
                type="button"
                onClick={() => onNavigate(dest.id)}
                className="text-left bg-slate-50 hover:bg-white border border-slate-200 hover:border-slate-400 rounded-lg p-5 flex flex-col justify-between transition-colors cursor-pointer group"
              >
                <div>
                  <p className="font-mono text-xs text-slate-400 tabular-nums">
                    {dest.index}
                  </p>
                  <h3 className="mt-2 font-serif text-lg font-medium text-slate-950 group-hover:text-blue-700 transition-colors">
                    {dest.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {dest.description}
                  </p>
                </div>
                <span className="mt-5 pt-3 border-t border-slate-200 inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
                  {dest.cta}
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
