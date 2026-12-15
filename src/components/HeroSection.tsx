import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { UI_COPY } from '../i18n/translations';
import { formatCountTemplate } from '../services/siteContentService';
import type { Language, PageId, SiteContentBundle } from '../types';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  lang: Language;
  siteContent: SiteContentBundle;
  projectCount: number;
  eventCount: number;
  onNavigate: (page: PageId) => void;
}

const SPLINE_POINTS = [
  {
    cx: 145,
    cy: 48,
    align: 'above' as const,
    leftPct: '14.5%',
    topPct: `${(48 / 140) * 100}%`,
  },
  {
    cx: 315,
    cy: 108,
    align: 'below' as const,
    leftPct: '31.5%',
    topPct: `${(108 / 140) * 100}%`,
  },
  {
    cx: 500,
    cy: 72,
    align: 'above' as const,
    leftPct: '50%',
    topPct: `${(72 / 140) * 100}%`,
  },
  {
    cx: 685,
    cy: 96,
    align: 'below' as const,
    leftPct: '68.5%',
    topPct: `${(96 / 140) * 100}%`,
  },
  {
    cx: 855,
    cy: 46,
    align: 'above' as const,
    leftPct: '85.5%',
    topPct: `${(46 / 140) * 100}%`,
  },
];

export function HeroSection({
  lang,
  siteContent,
  projectCount,
  eventCount,
  onNavigate,
}: HeroSectionProps) {
  const t = UI_COPY[lang].hero;
  const hero = siteContent.hero;
  const metrics = siteContent.metrics;
  const [focusedIndex, setFocusedIndex] = useState<number>(0);

  const activeNode =
    hero.trajectoryNodes[focusedIndex] ?? hero.trajectoryNodes[0];

  return (
    <section id="top" className="relative overflow-hidden bg-[#050507]">
      {/* Organic flowing silver-smoke ribbons matching obsidian atmospheric lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 760"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full opacity-90"
        >
          <defs>
            <radialGradient id="smoke-glow-left" cx="14%" cy="32%" r="48%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
              <stop offset="45%" stopColor="rgba(212,212,216,0.08)" />
              <stop offset="100%" stopColor="rgba(5,5,7,0)" />
            </radialGradient>
            <radialGradient id="smoke-glow-right" cx="86%" cy="54%" r="46%">
              <stop offset="0%" stopColor="rgba(244,244,245,0.18)" />
              <stop offset="50%" stopColor="rgba(161,161,170,0.06)" />
              <stop offset="100%" stopColor="rgba(5,5,7,0)" />
            </radialGradient>
            <linearGradient id="silk-ribbon-a" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.16)" />
              <stop offset="45%" stopColor="rgba(212,212,216,0.05)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
            <filter id="smoke-blur-heavy" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="44" />
            </filter>
          </defs>

          <rect width="1440" height="760" fill="url(#smoke-glow-left)" />
          <rect width="1440" height="760" fill="url(#smoke-glow-right)" />

          {/* Sweeping monochrome liquid silk bands */}
          <path
            d="M -120 180 C 120 60, 290 120, 310 310 C 330 480, 620 560, 860 720 L 610 790 C 340 600, 120 480, -80 280 Z"
            fill="url(#silk-ribbon-a)"
            filter="url(#smoke-blur-heavy)"
          />
          <path
            d="M 1520 80 C 1260 220, 1080 340, 1020 500 C 960 660, 1180 740, 1480 780 Z"
            fill="url(#silk-ribbon-a)"
            filter="url(#smoke-blur-heavy)"
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-9 pb-16 lg:pt-12 lg:pb-20">
        {/* Centered obsidian Hero Stage */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/15 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] text-xs font-medium text-zinc-200">
            <Sparkles
              className="w-3.5 h-3.5 text-zinc-300 shrink-0"
              aria-hidden="true"
            />
            <span>{hero.eyebrow}</span>
          </div>

          <h1 className="mt-5 font-serif text-[clamp(2.35rem,5vw,4.1rem)] leading-[1.06] font-medium tracking-tight text-silver-gradient">
            {hero.headline}
          </h1>

          <p className="mt-5 text-sm sm:text-base leading-relaxed text-zinc-400 max-w-2xl">
            {hero.body}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('programs')}
              className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-200 rounded-full transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_0_32px_rgba(255,255,255,0.2)]"
            >
              <span>{hero.primaryCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('events')}
              className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-medium text-zinc-200 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {formatCountTemplate(hero.secondaryCtaLabel, eventCount)}
            </button>
          </div>

          <p className="mt-3.5 text-xs text-zinc-500">{hero.trajectoryCaption}</p>
        </div>

        {/* Desktop Interactive Undulating Silver Spline (01. -> 05.) */}
        <div
          className="mt-6 hidden md:block max-w-5xl mx-auto"
          aria-label="Ger Mongolia key destinations curve"
        >
          <div className="pt-10 pb-10 select-none">
            <div className="relative h-36">
              <svg
                viewBox="0 0 1000 140"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="w-full h-36 overflow-visible"
              >
                <defs>
                  <linearGradient
                    id="ger-spline-stroke"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                    <stop offset="12%" stopColor="rgba(255,255,255,0.55)" />
                    <stop offset="50%" stopColor="rgba(255,255,255,0.94)" />
                    <stop offset="88%" stopColor="rgba(255,255,255,0.55)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                  </linearGradient>
                  <linearGradient
                    id="ger-spline-fill"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="rgba(255,255,255,0.12)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                  </linearGradient>
                  <filter
                    id="ger-spline-glow"
                    x="-10%"
                    y="-40%"
                    width="120%"
                    height="180%"
                  >
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Soft silver mist below wave */}
                <path
                  d="M 40 78 C 90 48, 120 48, 145 48 C 215 48, 245 108, 315 108 C 390 108, 425 72, 500 72 C 575 72, 610 96, 685 96 C 755 96, 790 46, 855 46 C 900 46, 935 66, 965 72 L 965 140 L 40 140 Z"
                  fill="url(#ger-spline-fill)"
                />

                {/* Luminous Bezier trajectory line */}
                <path
                  d="M 40 78 C 90 48, 120 48, 145 48 C 215 48, 245 108, 315 108 C 390 108, 425 72, 500 72 C 575 72, 610 96, 685 96 C 755 96, 790 46, 855 46 C 900 46, 935 66, 965 72"
                  fill="none"
                  stroke="url(#ger-spline-stroke)"
                  strokeWidth="1.75"
                  filter="url(#ger-spline-glow)"
                />

                {/* Subtle radial node rings on the spline */}
                {SPLINE_POINTS.map((pt, idx) => {
                  const isActive = focusedIndex === idx;
                  return (
                    <g key={pt.cx}>
                      {isActive && (
                        <circle
                          cx={pt.cx}
                          cy={pt.cy}
                          r="13"
                          fill="rgba(255,255,255,0.14)"
                        />
                      )}
                      <circle
                        cx={pt.cx}
                        cy={pt.cy}
                        r={isActive ? '5.5' : '4'}
                        fill="#050507"
                        stroke={isActive ? '#ffffff' : 'rgba(255,255,255,0.72)'}
                        strokeWidth={isActive ? '2.5' : '1.75'}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Interactive floating labels aligned exactly to each wave vertex */}
              {hero.trajectoryNodes.map((node, idx) => {
                const pt = SPLINE_POINTS[idx];
                if (!pt) return null;
                const isActive = focusedIndex === idx;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onMouseEnter={() => setFocusedIndex(idx)}
                    onFocus={() => setFocusedIndex(idx)}
                    onClick={() => onNavigate(node.id)}
                    style={{ left: pt.leftPct, top: pt.topPct }}
                    className={`absolute -translate-x-1/2 group cursor-pointer text-center transition-all duration-150 ${
                      pt.align === 'above'
                        ? '-translate-y-[calc(100%+16px)]'
                        : 'translate-y-[16px]'
                    }`}
                  >
                    <span
                      className={`block font-mono text-[11px] tabular-nums transition-colors ${
                        isActive
                          ? 'text-white'
                          : 'text-zinc-500 group-hover:text-zinc-300'
                      }`}
                    >
                      {node.index}
                    </span>
                    <span
                      className={`mt-0.5 block text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                        isActive
                          ? 'text-white font-semibold'
                          : 'text-zinc-300 group-hover:text-white'
                      }`}
                    >
                      {node.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live active milestone briefing strip */}
          <div className="obsidian-surface rounded-xl px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono text-xs text-zinc-400 tabular-nums shrink-0">
                {activeNode.index}
              </span>
              <p className="text-xs sm:text-sm text-zinc-200 truncate sm:whitespace-normal">
                <span className="font-semibold text-white">
                  {activeNode.title}
                </span>
                <span className="text-zinc-500 mx-2">—</span>
                <span className="text-zinc-400">{activeNode.summary}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(activeNode.id)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-zinc-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{activeNode.title}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mobile Trajectory List (Zero overflow on small viewports) */}
        <div className="mt-8 md:hidden space-y-2.5">
          {hero.trajectoryNodes.map((node) => (
            <button
              key={node.id}
              type="button"
              onClick={() => onNavigate(node.id)}
              className="w-full text-left obsidian-surface-interactive rounded-lg px-4 py-3.5 flex items-center justify-between gap-4 cursor-pointer"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-zinc-400 tabular-nums">
                    {node.index}
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {node.title}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  {node.summary}
                </p>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-zinc-400 shrink-0"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>

        <hr className="luminous-divider mt-14" />

        {/* Full-width 4-column tabular proof strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-medium tracking-tight text-silver-gradient tabular-nums">
                {metric.value}
              </p>
              <p className="text-sm font-medium text-zinc-100">
                {metric.label}
              </p>
              <p className="text-xs text-zinc-500">{metric.context}</p>
            </div>
          ))}
        </div>

        {/* Asymmetric Obsidian Documentary Showcase */}
        <div className="mt-12 obsidian-surface rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-mono tracking-wider uppercase text-zinc-400">
                {hero.exploreEyebrow}
              </p>
              <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-medium text-white leading-snug">
                {hero.exploreHeading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                {hero.photoCaption}
              </p>
            </div>

            <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-mono text-zinc-400 tabular-nums">
                {t.directorySummary(projectCount, eventCount)}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-zinc-300 transition-colors cursor-pointer"
              >
                <span>{hero.trajectoryNodes[2]?.title ?? t.trajectoryNodes[2]?.title}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[340px] bg-[#0a0a0f]">
            <ResilientImage
              src={hero.heroImage}
              alt={hero.photoCaption}
              fallbackTitle="Ger Innovation Hall, Ulaanbaatar"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-transparent to-transparent lg:w-24"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
