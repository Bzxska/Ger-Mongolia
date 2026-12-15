import { useMemo, useState } from 'react';
import { ArrowUpRight, Calendar, Check, Clock, MapPin } from 'lucide-react';
import { ASSET_PATHS } from '../data/seedData';
import {
  getTrackLabel,
  getWorkshopLevelLabel,
  UI_COPY,
} from '../i18n/translations';
import type {
  GerEvent,
  Language,
  MiniWorkshop,
  SiteContentBundle,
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
  'Education & Youth Development',
  'Business & Economic Empowerment',
  'Policy, Governance & Civic Engagement',
  'Technology & Innovation',
  'Environment & Sustainability',
  'Health & Community Well-being',
];

const TRIPTYCH_IMAGES = [
  {
    src: ASSET_PATHS.educationSpotlight,
    fallbackTitle: 'Youth Seminar Studio',
    objectClass: 'object-[82%_center]',
  },
  {
    src: ASSET_PATHS.speakerHall,
    fallbackTitle: 'Ger Mongolia Speaker Series',
    objectClass: 'object-center',
  },
  {
    src: ASSET_PATHS.engineeringLab,
    fallbackTitle: 'Applied Innovation & Climate Lab',
    objectClass: 'object-center',
  },
] as const;

interface ProgramsSectionProps {
  lang: Language;
  siteContent: SiteContentBundle;
  miniWorkshops: MiniWorkshop[];
  registeredEventIds: string[];
  onSelectTrackProjects: (track: Track) => void;
  onStartRsvp: (event: GerEvent) => void;
  onCancelRsvp: (eventId: string) => void;
}

export function ProgramsSection({
  lang,
  siteContent,
  miniWorkshops,
  registeredEventIds,
  onSelectTrackProjects,
  onStartRsvp,
  onCancelRsvp,
}: ProgramsSectionProps) {
  const [selectedWorkshopTrack, setSelectedWorkshopTrack] =
    useState<TrackFilter>('All');
  const [activePillarIndex, setActivePillarIndex] = useState<number>(0);

  const t = UI_COPY[lang];
  const pt = t.programs;
  const mt = pt.miniWorkshops;
  const et = t.events;
  const pillars = siteContent.pillars;

  const visibleWorkshops = useMemo(
    () => filterMiniWorkshops(miniWorkshops, selectedWorkshopTrack),
    [miniWorkshops, selectedWorkshopTrack]
  );

  return (
    <section id="programs" className="obsidian-smoke">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        {/* Editorial header split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono tracking-wider uppercase text-zinc-400">
              {siteContent.programs.eyebrow}
            </p>
            <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.1] font-medium tracking-tight text-silver-gradient">
              {siteContent.programs.heading}
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base leading-relaxed text-zinc-400">
              {siteContent.programs.body}
            </p>
          </div>
        </div>

        {/* 3-Frame Documentary Photo Strip */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {TRIPTYCH_IMAGES.map((frame, index) => {
            const caption =
              siteContent.programs.triptychCaptions[index] ??
              pt.triptych[index]?.caption ??
              frame.fallbackTitle;
            return (
              <figure key={frame.fallbackTitle} className="group">
                <div className="relative aspect-[16/10] bg-[#0b0b10] border border-white/10 rounded-lg overflow-hidden">
                  <ResilientImage
                    src={frame.src}
                    alt={caption}
                    fallbackTitle={frame.fallbackTitle}
                    className={`w-full h-full object-cover ${frame.objectClass} transition-transform duration-500 group-hover:scale-[1.03]`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/75 via-transparent to-transparent"
                  />
                </div>
                <figcaption className="mt-2.5 font-mono text-[11px] text-zinc-500 leading-snug">
                  {caption}
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Interactive 6-Pillar Observatory Rail */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {pillars.map((pillar, index) => {
            const isActive = activePillarIndex === index;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => {
                  setActivePillarIndex(index);
                  document
                    .getElementById(`pillar-row-${pillar.id}`)
                    ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }}
                aria-pressed={isActive}
                className={`text-left rounded-lg px-3.5 py-3 transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-white/[0.08] border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]'
                    : 'bg-white/[0.02] border-white/[0.08] hover:border-white/20 hover:bg-white/[0.04]'
                }`}
              >
                <span className="font-mono text-[11px] text-zinc-400 tabular-nums">
                  {pillar.index}
                </span>
                <p
                  className={`mt-1 text-xs font-medium leading-snug line-clamp-2 ${
                    isActive ? 'text-white' : 'text-zinc-300'
                  }`}
                >
                  {pillar.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Ruled Obsidian Specular Ledger for all 6 Pillars */}
        <div className="mt-6 border-t border-b border-white/15 divide-y divide-white/[0.08]">
          {pillars.map((pillar, index) => {
            const isHighlighted = activePillarIndex === index;
            return (
              <article
                id={`pillar-row-${pillar.id}`}
                key={pillar.id}
                onMouseEnter={() => setActivePillarIndex(index)}
                className={`relative py-8 lg:py-10 px-4 sm:px-6 rounded-xl transition-all duration-200 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start ${
                  isHighlighted
                    ? 'bg-gradient-to-r from-white/[0.06] via-white/[0.03] to-transparent shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
                    : 'hover:bg-white/[0.02]'
                }`}
              >
                {/* Left Column: Index, Pillar Title & Cadence */}
                <div className="lg:col-span-4 flex flex-col justify-between h-full">
                  <div>
                    <span className="font-mono text-xs font-medium tracking-wider text-zinc-400 tabular-nums">
                      {pillar.index}
                    </span>
                    <h2 className="mt-2 font-serif text-2xl font-medium tracking-tight text-white leading-snug">
                      {pillar.title}
                    </h2>
                  </div>
                  <p className="mt-4 lg:mt-6 text-xs text-zinc-500">
                    {pillar.annualCadence}
                  </p>
                </div>

                {/* Center Column: Explicit Focus & Best For Delineation */}
                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                      {pt.focusLabel}
                    </p>
                    <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-zinc-100">
                      {pillar.focus}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-white/10">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                      {pt.bestForLabel}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                      {pillar.bestFor}
                    </p>
                  </div>
                </div>

                {/* Right Column: Key Initiatives & Track Filter Link */}
                <div className="lg:col-span-3 flex flex-col justify-between h-full">
                  <div>
                    <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                      {pt.initiativesLabel}
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {pillar.deliverables.map((item) => (
                        <li
                          key={item}
                          className="text-xs sm:text-sm text-zinc-300 flex items-start gap-2 leading-snug"
                        >
                          <span
                            className="text-zinc-500 select-none shrink-0"
                            aria-hidden="true"
                          >
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-3 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => onSelectTrackProjects(pillar.track)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-zinc-300 underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer py-1"
                    >
                      {pt.seeProjectsByTrack[pillar.track]}
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dedicated Mini Workshops Part */}
        <div
          id="mini-workshops"
          className="mt-16 pt-14 border-t border-white/15 scroll-mt-20"
          data-testid="mini-workshops-section"
        >
          <div className="max-w-3xl">
            <p className="text-xs font-mono tracking-wider uppercase text-zinc-400">
              {siteContent.programs.miniWorkshopsEyebrow}
            </p>
            <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-medium tracking-tight text-silver-gradient">
              {siteContent.programs.miniWorkshopsHeading}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-400">
              {siteContent.programs.miniWorkshopsBody}
            </p>
          </div>

          <div
            role="group"
            aria-label={mt.filterAriaLabel}
            className="mt-6 inline-flex flex-wrap items-center gap-1.5 p-1 bg-white/[0.04] border border-white/10 rounded-lg"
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
                      ? 'bg-white text-zinc-950 font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {getTrackLabel(track, lang)}
                </button>
              );
            })}
          </div>

          {visibleWorkshops.length === 0 ? (
            <div className="mt-8 obsidian-surface rounded-xl p-8 text-center">
              <p className="text-sm text-zinc-300">{mt.emptyHeading}</p>
              <button
                type="button"
                onClick={() => setSelectedWorkshopTrack('All')}
                className="mt-4 px-4 py-2 text-xs font-semibold text-zinc-950 bg-white hover:bg-zinc-200 rounded-full transition-colors cursor-pointer"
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
                    className="obsidian-surface-interactive rounded-xl overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/9] bg-[#0b0b10] border-b border-white/10 overflow-hidden">
                        <ResilientImage
                          src={photoSrc}
                          alt={ws.speakerPhotoAlt}
                          fallbackTitle={`${ws.speaker} · ${ws.workshopType}`}
                          className="w-full h-full object-cover object-[50%_20%]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090d]/85 via-transparent to-transparent"
                        />
                      </div>

                      <div className="p-6">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-400">
                          <span className="font-semibold text-white">
                            {ws.workshopType}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-zinc-300">
                            {getTrackLabel(ws.track, lang)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-mono text-zinc-300 tabular-nums">
                            <Clock
                              className="w-3.5 h-3.5 text-zinc-500"
                              aria-hidden="true"
                            />
                            {ws.durationLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{getWorkshopLevelLabel(ws.level, lang)}</span>
                        </div>

                        <h3 className="mt-2.5 font-serif text-xl font-medium text-white leading-snug">
                          {ws.title}
                        </h3>

                        <div className="mt-3 pt-3 border-t border-white/10 space-y-1 text-xs">
                          <p className="text-zinc-300">
                            <span className="text-zinc-500">{mt.ledBy} </span>
                            <span className="font-semibold text-white">
                              {ws.speaker}
                            </span>
                            <span className="text-zinc-400">
                              {' '}
                              · {ws.speakerRole}
                            </span>
                          </p>
                          <p className="text-zinc-400">
                            <span className="text-zinc-500">
                              {mt.organizedBy}{' '}
                            </span>
                            <span className="font-medium text-zinc-200">
                              {ws.organizer}
                            </span>
                          </p>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                          {ws.description}
                        </p>

                        <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs font-medium text-zinc-500">
                              {mt.formatLabel}
                            </p>
                            <p className="mt-1 text-xs sm:text-sm font-medium text-zinc-200 leading-snug">
                              {ws.sessionFormat}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs font-medium text-zinc-500">
                              {mt.deliverableLabel}
                            </p>
                            <p className="mt-1 text-xs sm:text-sm font-medium text-zinc-200 leading-snug">
                              {ws.deliverable}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400 tabular-nums">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar
                              className="w-3.5 h-3.5 text-zinc-500"
                              aria-hidden="true"
                            />
                            {ws.dateLabel} · {ws.timeLabel}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin
                              className="w-3.5 h-3.5 text-zinc-500"
                              aria-hidden="true"
                            />
                            {ws.venue}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="px-6 py-4 bg-white/[0.025] border-t border-white/10 flex items-center justify-between gap-4">
                      <div>
                        <p
                          className="font-mono text-sm font-medium text-white tabular-nums"
                          data-testid={`seats-${ws.id}`}
                        >
                          {et.seatsLeft(remainingSeats)}
                        </p>
                        <p className="text-xs text-zinc-500 tabular-nums">
                          {et.ofTotal(ws.capacity, getTrackLabel(ws.track, lang))}
                        </p>
                      </div>

                      {isRegistered ? (
                        <div className="flex flex-col items-end gap-1">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 rounded-full whitespace-nowrap shrink-0">
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            {et.seatReserved}
                          </span>
                          <button
                            type="button"
                            onClick={() => onCancelRsvp(ws.id)}
                            className="text-xs text-zinc-400 hover:text-white underline underline-offset-2 cursor-pointer"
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
                          className="px-4 py-2 text-xs sm:text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-200 disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
