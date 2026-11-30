import { useMemo, useState } from 'react';
import { ArrowUpRight, Calendar, Check, Clock, MapPin } from 'lucide-react';
import {
  getLocalizedPillars,
  getTrackLabel,
  getWorkshopLevelLabel,
  UI_COPY,
} from '../i18n/translations';
import type {
  GerEvent,
  Language,
  MiniWorkshop,
  Track,
  TrackFilter,
} from '../types';
import { filterMiniWorkshops, getRemainingSeats } from '../utils/gerLogic';
import { ResilientImage } from './ResilientImage';
import workshopSocraticImg from '../assets/images/workshop_socratic_educator_1796053604417.jpg';
import workshopPitchImg from '../assets/images/workshop_pitch_founder_1796053607046.jpg';
import workshopSensorImg from '../assets/images/workshop_sensor_engineer_1796053606749.jpg';
import workshopSoftwareImg from '../assets/images/workshop_software_mentor_1796053608524.jpg';

const WORKSHOP_PHOTO_MAP: Record<string, string> = {
  'ws-socratic-lesson': workshopSocraticImg,
  'ws-pitch-teardown': workshopPitchImg,
  'ws-arduino-sensor': workshopSensorImg,
  'ws-mongolian-webapp': workshopSoftwareImg,
};

const WORKSHOP_TRACK_FILTERS: TrackFilter[] = [
  'All',
  'Education',
  'Business',
  'Engineering',
  'Software',
];

interface ProgramsSectionProps {
  lang: Language;
  miniWorkshops: MiniWorkshop[];
  registeredEventIds: string[];
  onSelectTrackProjects: (track: Track) => void;
  onStartRsvp: (event: GerEvent) => void;
  onCancelRsvp: (eventId: string) => void;
}

export function ProgramsSection({
  lang,
  miniWorkshops,
  registeredEventIds,
  onSelectTrackProjects,
  onStartRsvp,
  onCancelRsvp,
}: ProgramsSectionProps) {
  const [selectedWorkshopTrack, setSelectedWorkshopTrack] =
    useState<TrackFilter>('All');

  const t = UI_COPY[lang];
  const pt = t.programs;
  const mt = pt.miniWorkshops;
  const et = t.events;
  const [business, engineering, software, socialImpact] =
    getLocalizedPillars(lang);

  const visibleWorkshops = useMemo(
    () => filterMiniWorkshops(miniWorkshops, selectedWorkshopTrack),
    [miniWorkshops, selectedWorkshopTrack]
  );

  return (
    <section id="programs" className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wide text-blue-700">
            {pt.eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-slate-950">
            {pt.heading}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {pt.body}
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
                    {pt.seeProjectsByTrack.Business}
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
                  {pt.seeProjectsByTrack.Engineering}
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
                {pt.seeProjectsByTrack.Software}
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
                {pt.seeProjectsByTrack['Social Impact']}
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>

        {/* Dedicated Mini Workshops Part */}
        <div
          id="mini-workshops"
          className="mt-16 pt-14 border-t border-slate-200 scroll-mt-20"
          data-testid="mini-workshops-section"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-blue-700">
                {mt.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-medium tracking-tight text-slate-950">
                {mt.heading}
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                {mt.body}
              </p>
            </div>

            <div
              role="group"
              aria-label={mt.filterAriaLabel}
              className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-lg self-start lg:self-end"
            >
              {WORKSHOP_TRACK_FILTERS.map((track) => {
                const isActive = selectedWorkshopTrack === track;
                return (
                  <button
                    key={track}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedWorkshopTrack(track)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {getTrackLabel(track, lang)}
                  </button>
                );
              })}
            </div>
          </div>

          {visibleWorkshops.length === 0 ? (
            <div className="mt-8 bg-white border border-slate-200 rounded-lg p-8 text-center">
              <p className="text-sm text-slate-700">{mt.emptyHeading}</p>
              <button
                type="button"
                onClick={() => setSelectedWorkshopTrack('All')}
                className="mt-4 px-4 py-2 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
              >
                {mt.emptyAction}
              </button>
            </div>
          ) : (
            <div
              className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
              data-testid="mini-workshops-grid"
            >
              {visibleWorkshops.map((ws) => {
                const isRegistered = registeredEventIds.includes(ws.id);
                const remainingSeats = getRemainingSeats(ws, isRegistered);
                const photoSrc = WORKSHOP_PHOTO_MAP[ws.id] ?? ws.speakerPhoto;

                return (
                  <article
                    key={ws.id}
                    className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col justify-between hover:border-slate-400 transition-colors"
                  >
                    <div>
                      {/* Documentary speaker & workshop photo showing who leads it and what kind of session it is */}
                      <div className="aspect-[16/9] bg-slate-100 border-b border-slate-200 overflow-hidden">
                        <ResilientImage
                          src={photoSrc}
                          alt={ws.speakerPhotoAlt}
                          fallbackTitle={`${ws.speaker} · ${ws.workshopType}`}
                          className="w-full h-full object-cover object-[50%_20%]"
                        />
                      </div>

                      <div className="p-6">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                          <span className="font-semibold text-blue-700">
                            {ws.workshopType}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-slate-700">
                            {getTrackLabel(ws.track, lang)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-mono text-slate-700 tabular-nums">
                            <Clock
                              className="w-3.5 h-3.5 text-slate-400"
                              aria-hidden="true"
                            />
                            {ws.durationLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{getWorkshopLevelLabel(ws.level, lang)}</span>
                        </div>

                        <h3 className="mt-2.5 font-serif text-xl font-medium text-slate-950 leading-snug">
                          {ws.title}
                        </h3>

                        {/* Speaker & organizer attribution */}
                        <div className="mt-3 pt-3 border-t border-slate-100 space-y-1 text-xs">
                          <p className="text-slate-700">
                            <span className="text-slate-400">{mt.ledBy} </span>
                            <span className="font-semibold text-slate-900">
                              {ws.speaker}
                            </span>
                            <span className="text-slate-500">
                              {' '}
                              · {ws.speakerRole}
                            </span>
                          </p>
                          <p className="text-slate-600">
                            <span className="text-slate-400">
                              {mt.organizedBy}{' '}
                            </span>
                            <span className="font-medium text-slate-800">
                              {ws.organizer}
                            </span>
                          </p>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-slate-600">
                          {ws.description}
                        </p>

                        {/* Workshop format & concrete outcome */}
                        <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs font-medium text-slate-400">
                              {mt.formatLabel}
                            </p>
                            <p className="mt-1 text-xs sm:text-sm font-medium text-slate-800 leading-snug">
                              {ws.sessionFormat}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs font-medium text-slate-400">
                              {mt.deliverableLabel}
                            </p>
                            <p className="mt-1 text-xs sm:text-sm font-medium text-slate-800 leading-snug">
                              {ws.deliverable}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 tabular-nums">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar
                              className="w-3.5 h-3.5 text-slate-400"
                              aria-hidden="true"
                            />
                            {ws.dateLabel} · {ws.timeLabel}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin
                              className="w-3.5 h-3.5 text-slate-400"
                              aria-hidden="true"
                            />
                            {ws.venue}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="px-6 py-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-4">
                      <div>
                        <p
                          className="font-mono text-sm font-medium text-slate-900 tabular-nums"
                          data-testid={`seats-${ws.id}`}
                        >
                          {et.seatsLeft(remainingSeats)}
                        </p>
                        <p className="text-xs text-slate-500 tabular-nums">
                          {et.ofTotal(ws.capacity, getTrackLabel(ws.track, lang))}
                        </p>
                      </div>

                      {isRegistered ? (
                        <div className="flex flex-col items-end gap-1">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-md whitespace-nowrap shrink-0">
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            {et.seatReserved}
                          </span>
                          <button
                            type="button"
                            onClick={() => onCancelRsvp(ws.id)}
                            className="text-xs text-slate-500 hover:text-slate-800 underline underline-offset-2 cursor-pointer"
                          >
                            {et.cancelReservation}
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={remainingSeats <= 0}
                          onClick={() => onStartRsvp(ws)}
                          aria-label={`${et.reserveSeat}: ${ws.title}`}
                          className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {remainingSeats > 0 ? et.reserveSeat : et.waitlistFull}
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
