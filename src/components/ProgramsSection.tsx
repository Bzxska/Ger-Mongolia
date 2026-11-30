import { ArrowUpRight } from 'lucide-react';
import {
  getLocalizedPillars,
  getTrackLabel,
  UI_COPY,
} from '../i18n/translations';
import type { Language, Track } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProgramsSectionProps {
  lang: Language;
  onSelectTrackProjects: (track: Track) => void;
}

export function ProgramsSection({
  lang,
  onSelectTrackProjects,
}: ProgramsSectionProps) {
  const t = UI_COPY[lang].programs;
  const [business, engineering, software, socialImpact] =
    getLocalizedPillars(lang);

  return (
    <section id="programs" className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wide text-blue-700">
            {t.eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-slate-950">
            {t.heading}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {t.body}
          </p>
        </div>

        {/* Asymmetric editorial grid: Row 1 featured media cards, Row 2 structured text cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 01. Business & Venture Strategy (7 cols) */}
          <article className="lg:col-span-7 bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
            <div className="grid grid-cols-1 md:grid-cols-12 flex-1">
              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-xs text-slate-500 tabular-nums">
                    {business.index} · {getTrackLabel(business.track, lang)}
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-medium text-slate-950">
                    {business.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {business.summary}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                    {business.deliverables.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-slate-700 flex items-start gap-2.5"
                      >
                        <span
                          className="text-slate-400 select-none"
                          aria-hidden="true"
                        >
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">
                    {business.annualCadence}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectTrackProjects('Business')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.seeProjectsByTrack.Business}
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
              <div className="md:col-span-6 bg-slate-100 min-h-[260px]">
                {business.image && (
                  <ResilientImage
                    src={business.image}
                    alt={business.imageAlt || business.title}
                    fallbackTitle={business.title}
                    className="w-full h-full object-cover object-[82%_center]"
                  />
                )}
              </div>
            </div>
          </article>

          {/* 02. Engineering & Hardware Labs (5 cols) */}
          <article className="lg:col-span-5 bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
            <div className="h-52 bg-slate-100 border-b border-slate-200">
              {engineering.image && (
                <ResilientImage
                  src={engineering.image}
                  alt={engineering.imageAlt || engineering.title}
                  fallbackTitle={engineering.title}
                  className="w-full h-full object-cover object-center"
                />
              )}
            </div>
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs text-slate-500 tabular-nums">
                  {engineering.index} · {getTrackLabel(engineering.track, lang)}
                </p>
                <h2 className="mt-2 font-serif text-2xl font-medium text-slate-950">
                  {engineering.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {engineering.summary}
                </p>
                <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3.5">
                  {engineering.deliverables.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-slate-700 flex items-start gap-2.5"
                    >
                      <span
                        className="text-slate-400 select-none"
                        aria-hidden="true"
                      >
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <span className="text-xs text-slate-500">
                  {engineering.annualCadence}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectTrackProjects('Engineering')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.seeProjectsByTrack.Engineering}
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* 03. Technology & Software (6 cols) */}
          <article className="lg:col-span-6 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs text-slate-500 tabular-nums">
                {software.index} · {getTrackLabel(software.track, lang)}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-slate-950">
                {software.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {software.summary}
              </p>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-100 pt-5">
                {software.deliverables.map((item) => (
                  <li key={item} className="text-sm text-slate-700 leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
              <span className="text-xs text-slate-500">
                {software.annualCadence}
              </span>
              <button
                type="button"
                onClick={() => onSelectTrackProjects('Software')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.seeProjectsByTrack.Software}
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* 04. Social Impact Projects (6 cols) */}
          <article className="lg:col-span-6 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs text-slate-500 tabular-nums">
                {socialImpact.index} · {getTrackLabel(socialImpact.track, lang)}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-slate-950">
                {socialImpact.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {socialImpact.summary}
              </p>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-100 pt-5">
                {socialImpact.deliverables.map((item) => (
                  <li key={item} className="text-sm text-slate-700 leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
              <span className="text-xs text-slate-500">
                {socialImpact.annualCadence}
              </span>
              <button
                type="button"
                onClick={() => onSelectTrackProjects('Social Impact')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.seeProjectsByTrack['Social Impact']}
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
