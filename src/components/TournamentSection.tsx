import {
  ArrowRight,
  Calendar,
  Check,
  MapPin,
  TrendingUp,
} from 'lucide-react';
import { ASSET_PATHS } from '../data/seedData';
import { UI_COPY } from '../i18n/translations';
import type { GerEvent, Language, SiteContentBundle } from '../types';
import { getRemainingSeats } from '../utils/gerLogic';
import { ResilientImage } from './ResilientImage';

interface TournamentSectionProps {
  lang: Language;
  siteContent: SiteContentBundle;
  tradingEvent: GerEvent | null;
  isRegisteredForTrading: boolean;
  totalProjectCount: number;
  onStartRsvp: (event: GerEvent) => void;
  onCancelRsvp: (eventId: string) => void;
  onOpenEventsPage: () => void;
  onOpenProjectsPage: () => void;
}

export function TournamentSection({
  lang,
  siteContent,
  tradingEvent,
  isRegisteredForTrading,
  totalProjectCount,
  onStartRsvp,
  onCancelRsvp,
  onOpenEventsPage,
  onOpenProjectsPage,
}: TournamentSectionProps) {
  const t = UI_COPY[lang].tournament;
  const tc = siteContent.tournament;
  const stages = siteContent.tournamentStages;

  const remainingSeats = tradingEvent
    ? getRemainingSeats(tradingEvent, isRegisteredForTrading)
    : null;
  const isSoldOut = remainingSeats !== null && remainingSeats <= 0 && !isRegisteredForTrading;

  function handlePrimaryAction() {
    if (tradingEvent && !isRegisteredForTrading && !isSoldOut) {
      onStartRsvp(tradingEvent);
      return;
    }
    onOpenEventsPage();
  }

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
            onClick={handlePrimaryAction}
            className="self-start lg:self-end inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-200 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-[0_0_24px_rgba(255,255,255,0.16)]"
          >
            <span>
              {isRegisteredForTrading ? t.viewSchedule : tc.cta}
            </span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* 3-Round Trading Competition Cadence */}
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

        {/* Two-Division Competition & Live Registration Showcase */}
        <div className="mt-12 obsidian-surface rounded-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative bg-[#0a0a0f] min-h-[280px] flex flex-col justify-between">
              <ResilientImage
                src={ASSET_PATHS.speakerHall}
                alt={tc.heading}
                fallbackTitle={tc.heading}
                className="w-full h-full object-cover absolute inset-0 opacity-65"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/70 to-[#050507]/30"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#0b0b10] via-transparent to-transparent lg:w-20 lg:left-auto lg:right-0"
              />

              <div className="relative z-10 p-6 sm:p-8 flex flex-col justify-between h-full gap-8">
                <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-black/60 border border-white/15 backdrop-blur-md text-xs font-mono text-zinc-200">
                  <TrendingUp className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                  <span>{tc.featuredLabel}</span>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-3 pt-4 border-t border-white/15">
                    {t.specsItems.map((spec) => (
                      <div key={spec.label} className="flex items-baseline justify-between gap-4">
                        <span className="text-xs font-mono text-zinc-400">
                          {spec.label}
                        </span>
                        <span className="text-sm font-medium text-white text-right">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {tradingEvent && (
                    <div className="pt-4 border-t border-white/15 space-y-1.5 text-xs text-zinc-300">
                      <p className="font-mono uppercase tracking-wider text-zinc-400">
                        {t.liveEventLabel}
                      </p>
                      <p className="flex items-center gap-2 text-zinc-100">
                        <Calendar className="w-3.5 h-3.5 text-zinc-400 shrink-0" aria-hidden="true" />
                        <span>
                          {tradingEvent.dateLabel} · {tradingEvent.timeLabel}
                        </span>
                      </p>
                      <p className="flex items-center gap-2 text-zinc-300">
                        <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0" aria-hidden="true" />
                        <span>
                          {tradingEvent.venue}, {tradingEvent.city}
                        </span>
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  {t.divisionsEyebrow}
                </p>

                <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-medium text-white">
                  {t.divisionsHeading}
                </h2>
                <p className="mt-1.5 text-sm text-zinc-400">
                  {t.divisionsSubline}
                </p>

                {/* High School vs University Division Breakdown */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/10">
                  <div>
                    <p className="text-xs font-semibold text-white">
                      {tc.conventionalLabel}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {t.highSchoolSummary}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      {tc.reimaginedLabel}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {t.universitySummary}
                    </p>
                  </div>
                </div>
              </div>

              {/* Scoring Rubric & Direct Seat RSVP */}
              <div className="mt-8 pt-6 border-t border-white/10 space-y-6">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                    {t.rubricHeading}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    {t.rubricItems.map((item) => (
                      <div key={item.label}>
                        <p className="font-mono text-xl font-medium text-white tabular-nums">
                          {item.value}
                        </p>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          {item.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {tradingEvent && (
                  <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs font-mono text-zinc-300 tabular-nums">
                      {remainingSeats !== null && (
                        <span>
                          <strong className="text-white font-semibold">
                            {t.seatsLeft(remainingSeats)}
                          </strong>
                          <span className="text-zinc-500">
                            {' '}
                            / {tradingEvent.capacity}
                          </span>
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {isRegisteredForTrading ? (
                        <>
                          <span className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-white/[0.08] border border-white/25 rounded-full">
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t.seatReserved}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => onCancelRsvp(tradingEvent.id)}
                            className="text-xs font-medium text-zinc-400 hover:text-white underline underline-offset-4 cursor-pointer"
                          >
                            {t.cancelReservation}
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          disabled={isSoldOut}
                          onClick={() => onStartRsvp(tradingEvent)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-200 disabled:opacity-45 disabled:cursor-not-allowed rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>{isSoldOut ? t.waitlistFull : t.readBrief}</span>
                          {!isSoldOut && (
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Direct transition bar to Events & Projects directory */}
        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-serif text-xl font-medium text-white">
              {t.exploreAll(totalProjectCount)}
            </p>
            <p className="mt-1 text-sm text-zinc-400">{tc.exploreAllSub}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenEventsPage}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-white/[0.06] border border-white/20 hover:border-white/50 hover:bg-white/[0.1] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.viewSchedule}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenProjectsPage}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-200 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{tc.openDirectory}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
