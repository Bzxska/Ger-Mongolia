import { ArrowRight, Calendar, Check, MapPin } from 'lucide-react';
import {
  getEventCategoryLabel,
  getTrackLabel,
  UI_COPY,
} from '../i18n/translations';
import type {
  EventCategoryFilter,
  GerEvent,
  Language,
  SiteContentBundle,
} from '../types';
import { getRemainingSeats } from '../utils/gerLogic';

const EVENT_CATEGORIES: EventCategoryFilter[] = [
  'All',
  'Speaker Series',
  'Workshops & Labs',
  'Competitions',
];

interface EventsSectionProps {
  lang: Language;
  siteContent: SiteContentBundle;
  events: GerEvent[];
  selectedCategory: EventCategoryFilter;
  registeredEventIds: string[];
  onSelectCategory: (category: EventCategoryFilter) => void;
  onStartRsvp: (event: GerEvent) => void;
  onCancelRsvp: (eventId: string) => void;
  onOpenMiniWorkshops: () => void;
}

export function EventsSection({
  lang,
  siteContent,
  events,
  selectedCategory,
  registeredEventIds,
  onSelectCategory,
  onStartRsvp,
  onCancelRsvp,
  onOpenMiniWorkshops,
}: EventsSectionProps) {
  const t = UI_COPY[lang].events;

  return (
    <section id="events" className="obsidian-smoke">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wider uppercase text-zinc-400">
              {siteContent.eventsPage.eyebrow}
            </p>
            <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-silver-gradient">
              {siteContent.eventsPage.heading}
            </h1>
          </div>

          <div
            role="group"
            aria-label="Filter events by category"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-white/[0.04] border border-white/10 rounded-lg self-start lg:self-end"
          >
            {EVENT_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onSelectCategory(category)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-zinc-950 font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {getEventCategoryLabel(category, lang)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean editorial obsidian schedule rows */}
        <div
          className="mt-10 obsidian-surface rounded-2xl divide-y divide-white/10 overflow-hidden"
          data-testid="events-list"
        >
          {events.map((event) => {
            const isRegistered = registeredEventIds.includes(event.id);
            const remainingSeats = getRemainingSeats(event, isRegistered);

            return (
              <article
                key={event.id}
                className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start hover:bg-white/[0.02] transition-colors"
              >
                {/* Date & category column */}
                <div className="lg:col-span-3 space-y-1.5">
                  <p className="text-xs font-semibold text-zinc-300">
                    {getEventCategoryLabel(event.category, lang)}
                  </p>
                  <p className="font-mono text-base font-medium text-white tabular-nums">
                    {event.dateLabel}
                  </p>
                  <p className="text-xs text-zinc-400 flex items-center gap-1.5 tabular-nums">
                    <Calendar
                      className="w-3.5 h-3.5 shrink-0 text-zinc-500"
                      aria-hidden="true"
                    />
                    <span>{event.timeLabel}</span>
                  </p>
                  <p className="text-xs text-zinc-400 flex items-center gap-1.5">
                    <MapPin
                      className="w-3.5 h-3.5 shrink-0 text-zinc-500"
                      aria-hidden="true"
                    />
                    <span>
                      {event.venue}, {event.city}
                    </span>
                  </p>
                </div>

                {/* Title, speaker, and description */}
                <div className="lg:col-span-6 space-y-2">
                  <h2 className="font-serif text-xl sm:text-2xl font-medium text-white leading-snug">
                    {event.title}
                  </h2>
                  <p className="text-xs text-zinc-400">
                    <span className="font-semibold text-zinc-200">
                      {event.speaker}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span>{event.speakerRole}</span>
                  </p>
                  <p className="text-sm leading-relaxed text-zinc-400 pt-1">
                    {event.description}
                  </p>
                </div>

                {/* Capacity & action */}
                <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-end justify-between gap-4 lg:text-right">
                  <div>
                    <p
                      className="font-mono text-sm font-medium text-white tabular-nums"
                      data-testid={`seats-${event.id}`}
                    >
                      {t.seatsLeft(remainingSeats)}
                    </p>
                    <p className="text-xs text-zinc-500 tabular-nums">
                      {t.ofTotal(event.capacity, getTrackLabel(event.track, lang))}
                    </p>
                  </div>

                  {isRegistered ? (
                    <div className="flex flex-col items-end gap-1.5">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 rounded-full whitespace-nowrap shrink-0">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        {t.seatReserved}
                      </span>
                      <button
                        type="button"
                        onClick={() => onCancelRsvp(event.id)}
                        aria-label={`${t.cancelReservation}: ${event.title}`}
                        className="text-xs text-zinc-400 hover:text-white underline underline-offset-2 cursor-pointer"
                      >
                        {t.cancelReservation}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={remainingSeats <= 0}
                      onClick={() => onStartRsvp(event)}
                      aria-label={`${t.reserveSeat}: ${event.title}`}
                      className="px-5 py-2.5 text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-200 disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {remainingSeats > 0 ? t.reserveSeat : t.waitlistFull}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Cross-link to hands-on Mini Workshops on the Programs page */}
        <div
          className="mt-8 obsidian-surface-interactive rounded-xl px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          data-testid="events-mini-workshops-callout"
        >
          <p className="text-sm leading-relaxed text-zinc-300 max-w-2xl">
            {siteContent.eventsPage.miniWorkshopsCallout}
          </p>
          <button
            type="button"
            onClick={onOpenMiniWorkshops}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-zinc-300 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <span>{siteContent.eventsPage.miniWorkshopsLink}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
