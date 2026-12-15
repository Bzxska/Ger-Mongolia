import { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import type {
  EventCategory,
  GerEvent,
  Language,
  MiniWorkshop,
  SiteContentBundle,
  Track,
  WorkshopLevel,
} from '../../types';
import {
  ADMIN_CARD_CLASS,
  ADMIN_DANGER_BTN_CLASS,
  ADMIN_INPUT_CLASS,
  ADMIN_LABEL_CLASS,
  ADMIN_SECONDARY_BTN_CLASS,
  ADMIN_SUBCARD_CLASS,
  ADMIN_TEXTAREA_CLASS,
  EVENT_CATEGORY_OPTIONS,
  IMAGE_PRESET_OPTIONS,
  makeSafeSlugId,
  TRACK_OPTIONS,
  WORKSHOP_LEVEL_OPTIONS,
} from './adminStyles';

interface AdminEventsTabProps {
  editLang: Language;
  draft: SiteContentBundle;
  onChange: (next: SiteContentBundle) => void;
  onSyncEventStat: (
    eventId: string,
    capacity: number,
    seatsTaken: number
  ) => Promise<void>;
}

export function AdminEventsTab({
  editLang,
  draft,
  onChange,
  onSyncEventStat,
}: AdminEventsTabProps) {
  const mn = editLang === 'mn';
  const [expandedEventId, setExpandedEventId] = useState<string | null>(
    draft.events[0]?.id ?? null
  );
  const [expandedWsId, setExpandedWsId] = useState<string | null>(null);
  const [syncingId, setSyncingId] = useState<string | null>(null);
  const [syncedId, setSyncedId] = useState<string | null>(null);

  function updateEvent(idx: number, patch: Partial<GerEvent>) {
    const next = [...draft.events];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...draft, events: next });
  }

  function updateWorkshop(idx: number, patch: Partial<MiniWorkshop>) {
    const next = [...draft.miniWorkshops];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...draft, miniWorkshops: next });
  }

  function handleAddEvent() {
    const id = makeSafeSlugId(
      'evt',
      [...draft.events, ...draft.miniWorkshops].map((e) => e.id)
    );
    const newEvt: GerEvent = {
      id,
      title: mn ? 'Шинэ арга хэмжээ' : 'New Schedule Event',
      category: 'Speaker Series',
      dateLabel: mn ? '2026 оны 4-р сар' : 'Apr 2026',
      timeLabel: '18:30 – 20:00',
      venue: mn ? 'Гэр Инновацийн Танхим' : 'Ger Innovation Hall',
      city: mn ? 'Улаанбаатар' : 'Ulaanbaatar',
      speaker: mn ? 'Зочин илтгэгч' : 'Guest Speaker',
      speakerRole: mn ? 'Үүсгэн байгуулагч' : 'Founder & Mentor',
      description: mn
        ? 'Арга хэмжээний товч танилцуулга ба хөтөлбөрийн агуулга...'
        : 'Event description, agenda, and expected takeaways for students...',
      capacity: 60,
      seatsTaken: 0,
      track: TRACK_OPTIONS[0],
    };
    onChange({ ...draft, events: [newEvt, ...draft.events] });
    setExpandedEventId(id);
  }

  function handleAddWorkshop() {
    const id = makeSafeSlugId(
      'ws',
      [...draft.events, ...draft.miniWorkshops].map((e) => e.id)
    );
    const newWs: MiniWorkshop = {
      id,
      title: mn ? 'Шинэ богино воркшоп' : 'New Mini Workshop',
      category: 'Workshops & Labs',
      dateLabel: mn ? 'Бямба гараг' : 'Sat · Next Session',
      timeLabel: '14:00 – 15:30',
      venue: mn ? 'Гэр Инновацийн Танхим' : 'Ger Innovation Hall',
      city: mn ? 'Улаанбаатар' : 'Ulaanbaatar',
      speaker: mn ? 'Ментор багш' : 'Workshop Mentor',
      speakerRole: mn ? 'Инженер, сургагч' : 'Practicing Engineer',
      description: mn
        ? 'Жижиг бүлгийн практик воркшопын тайлбар...'
        : 'Focused live small-group practical session...',
      capacity: 24,
      seatsTaken: 0,
      track: TRACK_OPTIONS[3],
      durationLabel: '90 min',
      level: 'Beginner-friendly',
      workshopType: mn ? 'Практик лаборатори' : 'Hands-on Lab',
      sessionFormat: mn
        ? 'Жижиг бүлгийн дадлага + хэлэлцүүлэг'
        : 'Live group exercise + critique',
      organizer: 'Ger Mongolia Labs',
      deliverable: mn
        ? 'Ажилладаг анхны загвар'
        : 'Working first prototype or framework',
      speakerPhoto: IMAGE_PRESET_OPTIONS[4].value,
      speakerPhotoAlt: 'Workshop mentor portrait',
    };
    onChange({ ...draft, miniWorkshops: [newWs, ...draft.miniWorkshops] });
    setExpandedWsId(id);
  }

  async function handleSyncSeats(item: GerEvent) {
    setSyncingId(item.id);
    try {
      await onSyncEventStat(item.id, item.capacity, item.seatsTaken);
      setSyncedId(item.id);
      window.setTimeout(() => {
        setSyncedId((curr) => (curr === item.id ? null : curr));
      }, 2000);
    } finally {
      setSyncingId(null);
    }
  }

  return (
    <div className="space-y-6">
      {/* Events Page Header */}
      <section className={ADMIN_CARD_CLASS}>
        <div>
          <h2 className="font-serif text-xl font-medium text-white">
            {mn ? 'Эвент ба Хуваарь хуудасны гарчиг' : 'Events & Schedule Header'}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>Eyebrow</label>
            <input
              type="text"
              value={draft.eventsPage.eyebrow}
              onChange={(e) =>
                onChange({
                  ...draft,
                  eventsPage: { ...draft.eventsPage, eyebrow: e.target.value },
                })
              }
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Гарчиг' : 'Heading'}
            </label>
            <input
              type="text"
              value={draft.eventsPage.heading}
              onChange={(e) =>
                onChange({
                  ...draft,
                  eventsPage: { ...draft.eventsPage, heading: e.target.value },
                })
              }
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Воркшоп руу хөтлөх текст' : 'Mini Workshops Callout'}
            </label>
            <input
              type="text"
              value={draft.eventsPage.miniWorkshopsCallout}
              onChange={(e) =>
                onChange({
                  ...draft,
                  eventsPage: {
                    ...draft.eventsPage,
                    miniWorkshopsCallout: e.target.value,
                  },
                })
              }
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Воркшопын холбоос товч' : 'Mini Workshops Link Label'}
            </label>
            <input
              type="text"
              value={draft.eventsPage.miniWorkshopsLink}
              onChange={(e) =>
                onChange({
                  ...draft,
                  eventsPage: {
                    ...draft.eventsPage,
                    miniWorkshopsLink: e.target.value,
                  },
                })
              }
              className={ADMIN_INPUT_CLASS}
            />
          </div>
        </div>
      </section>

      {/* Main Events Schedule CRUD */}
      <section className={ADMIN_CARD_CLASS}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl font-medium text-white">
              {mn
                ? `Арга хэмжээний үндсэн хуваарь (${draft.events.length})`
                : `Main Events Schedule (${draft.events.length})`}
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              {mn
                ? 'Эвент нэмэх, засах, суудлын тоог Firestore-той шууд ижилтгэх.'
                : 'Add, edit, or delete scheduled events. Use "Sync Seats" to push capacity/seat counts live to Firestore.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddEvent}
            className={ADMIN_SECONDARY_BTN_CLASS}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{mn ? 'Эвент нэмэх' : 'Add Event'}</span>
          </button>
        </div>

        <div className="space-y-3">
          {draft.events.map((evt, idx) => {
            const isOpen = expandedEventId === evt.id;
            return (
              <div key={evt.id} className={ADMIN_SUBCARD_CLASS}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-zinc-400">
                      {evt.category} · {evt.dateLabel} · {evt.timeLabel} ·{' '}
                      <span className="font-mono">
                        {evt.seatsTaken}/{evt.capacity}
                      </span>
                    </p>
                    <h3 className="font-serif text-base font-medium text-white">
                      {evt.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={syncingId === evt.id}
                      onClick={() => void handleSyncSeats(evt)}
                      className={ADMIN_SECONDARY_BTN_CLASS}
                    >
                      {syncedId === evt.id ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <RefreshCw className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {syncedId === evt.id ? 'Synced' : 'Sync Seats'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedEventId(isOpen ? null : evt.id)
                      }
                      className={ADMIN_SECONDARY_BTN_CLASS}
                    >
                      {isOpen ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                      <span>{isOpen ? 'Collapse' : 'Edit'}</span>
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="pt-3 border-t border-white/10 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>Event ID</label>
                        <input
                          type="text"
                          value={evt.id}
                          onChange={(e) =>
                            updateEvent(idx, {
                              id:
                                e.target.value.replace(/[^a-zA-Z0-9_-]/g, '-') ||
                                evt.id,
                            })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div className="lg:col-span-2">
                        <label className={ADMIN_LABEL_CLASS}>Title</label>
                        <input
                          type="text"
                          value={evt.title}
                          onChange={(e) =>
                            updateEvent(idx, { title: e.target.value })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>Category</label>
                        <select
                          value={evt.category}
                          onChange={(e) =>
                            updateEvent(idx, {
                              category: e.target.value as EventCategory,
                            })
                          }
                          className={ADMIN_INPUT_CLASS}
                        >
                          {EVENT_CATEGORY_OPTIONS.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>Track</label>
                        <select
                          value={evt.track}
                          onChange={(e) =>
                            updateEvent(idx, {
                              track: e.target.value as Track,
                            })
                          }
                          className={ADMIN_INPUT_CLASS}
                        >
                          {TRACK_OPTIONS.map((tr) => (
                            <option key={tr} value={tr}>
                              {tr}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>Date Label</label>
                        <input
                          type="text"
                          value={evt.dateLabel}
                          onChange={(e) =>
                            updateEvent(idx, { dateLabel: e.target.value })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>Time Label</label>
                        <input
                          type="text"
                          value={evt.timeLabel}
                          onChange={(e) =>
                            updateEvent(idx, { timeLabel: e.target.value })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>Venue</label>
                        <input
                          type="text"
                          value={evt.venue}
                          onChange={(e) =>
                            updateEvent(idx, { venue: e.target.value })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>City</label>
                        <input
                          type="text"
                          value={evt.city}
                          onChange={(e) =>
                            updateEvent(idx, { city: e.target.value })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>Speaker</label>
                        <input
                          type="text"
                          value={evt.speaker}
                          onChange={(e) =>
                            updateEvent(idx, { speaker: e.target.value })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>
                          Speaker Role
                        </label>
                        <input
                          type="text"
                          value={evt.speakerRole}
                          onChange={(e) =>
                            updateEvent(idx, { speakerRole: e.target.value })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className={ADMIN_LABEL_CLASS}>Capacity</label>
                          <input
                            type="number"
                            min={1}
                            max={500}
                            value={evt.capacity}
                            onChange={(e) =>
                              updateEvent(idx, {
                                capacity: Math.max(
                                  1,
                                  Math.min(500, Number(e.target.value) || 1)
                                ),
                              })
                            }
                            className={ADMIN_INPUT_CLASS}
                          />
                        </div>
                        <div>
                          <label className={ADMIN_LABEL_CLASS}>
                            Seats Taken
                          </label>
                          <input
                            type="number"
                            min={0}
                            max={evt.capacity}
                            value={evt.seatsTaken}
                            onChange={(e) =>
                              updateEvent(idx, {
                                seatsTaken: Math.max(
                                  0,
                                  Math.min(
                                    evt.capacity,
                                    Number(e.target.value) || 0
                                  )
                                ),
                              })
                            }
                            className={ADMIN_INPUT_CLASS}
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className={ADMIN_LABEL_CLASS}>Description</label>
                      <textarea
                        rows={2}
                        value={evt.description}
                        onChange={(e) =>
                          updateEvent(idx, { description: e.target.value })
                        }
                        className={ADMIN_TEXTAREA_CLASS}
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...draft,
                            events: draft.events.filter((_, i) => i !== idx),
                          })
                        }
                        className={ADMIN_DANGER_BTN_CLASS}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{mn ? 'Эвент устгах' : 'Delete Event'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Mini Workshops Schedule CRUD */}
      <section className={ADMIN_CARD_CLASS}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl font-medium text-white">
              {mn
                ? `Богино воркшопуудын хуваарь (${draft.miniWorkshops.length})`
                : `Mini Workshops Schedule (${draft.miniWorkshops.length})`}
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              {mn
                ? 'Хөтөлбөр хуудсан дээрх жижиг бүлгийн практик воркшопуудыг удирдана.'
                : 'Manage hands-on mini workshops displayed on the Programs page.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddWorkshop}
            className={ADMIN_SECONDARY_BTN_CLASS}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{mn ? 'Воркшоп нэмэх' : 'Add Workshop'}</span>
          </button>
        </div>

        <div className="space-y-3">
          {draft.miniWorkshops.map((ws, idx) => {
            const isOpen = expandedWsId === ws.id;
            return (
              <div key={ws.id} className={ADMIN_SUBCARD_CLASS}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-zinc-400">
                      {ws.dateLabel} · {ws.timeLabel} · {ws.durationLabel} ·{' '}
                      <span className="font-mono">
                        {ws.seatsTaken}/{ws.capacity}
                      </span>
                    </p>
                    <h3 className="font-serif text-base font-medium text-white">
                      {ws.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={syncingId === ws.id}
                      onClick={() => void handleSyncSeats(ws)}
                      className={ADMIN_SECONDARY_BTN_CLASS}
                    >
                      {syncedId === ws.id ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <RefreshCw className="w-3.5 h-3.5" />
                      )}
                      <span>{syncedId === ws.id ? 'Synced' : 'Sync Seats'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setExpandedWsId(isOpen ? null : ws.id)}
                      className={ADMIN_SECONDARY_BTN_CLASS}
                    >
                      {isOpen ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                      <span>{isOpen ? 'Collapse' : 'Edit'}</span>
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="pt-3 border-t border-white/10 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>ID</label>
                        <input
                          type="text"
                          value={ws.id}
                          onChange={(e) =>
                            updateWorkshop(idx, {
                              id:
                                e.target.value.replace(/[^a-zA-Z0-9_-]/g, '-') ||
                                ws.id,
                            })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div className="lg:col-span-2">
                        <label className={ADMIN_LABEL_CLASS}>Title</label>
                        <input
                          type="text"
                          value={ws.title}
                          onChange={(e) =>
                            updateWorkshop(idx, { title: e.target.value })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>Track</label>
                        <select
                          value={ws.track}
                          onChange={(e) =>
                            updateWorkshop(idx, {
                              track: e.target.value as Track,
                            })
                          }
                          className={ADMIN_INPUT_CLASS}
                        >
                          {TRACK_OPTIONS.map((tr) => (
                            <option key={tr} value={tr}>
                              {tr}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>Level</label>
                        <select
                          value={ws.level}
                          onChange={(e) =>
                            updateWorkshop(idx, {
                              level: e.target.value as WorkshopLevel,
                            })
                          }
                          className={ADMIN_INPUT_CLASS}
                        >
                          {WORKSHOP_LEVEL_OPTIONS.map((lvl) => (
                            <option key={lvl} value={lvl}>
                              {lvl}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>
                          Workshop Type
                        </label>
                        <input
                          type="text"
                          value={ws.workshopType}
                          onChange={(e) =>
                            updateWorkshop(idx, {
                              workshopType: e.target.value,
                            })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>Date Label</label>
                        <input
                          type="text"
                          value={ws.dateLabel}
                          onChange={(e) =>
                            updateWorkshop(idx, { dateLabel: e.target.value })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>Time Label</label>
                        <input
                          type="text"
                          value={ws.timeLabel}
                          onChange={(e) =>
                            updateWorkshop(idx, { timeLabel: e.target.value })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>Duration</label>
                        <input
                          type="text"
                          value={ws.durationLabel}
                          onChange={(e) =>
                            updateWorkshop(idx, {
                              durationLabel: e.target.value,
                            })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>Venue</label>
                        <input
                          type="text"
                          value={ws.venue}
                          onChange={(e) =>
                            updateWorkshop(idx, { venue: e.target.value })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>City</label>
                        <input
                          type="text"
                          value={ws.city}
                          onChange={(e) =>
                            updateWorkshop(idx, { city: e.target.value })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>Organizer</label>
                        <input
                          type="text"
                          value={ws.organizer}
                          onChange={(e) =>
                            updateWorkshop(idx, { organizer: e.target.value })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>Speaker</label>
                        <input
                          type="text"
                          value={ws.speaker}
                          onChange={(e) =>
                            updateWorkshop(idx, { speaker: e.target.value })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>
                          Speaker Role
                        </label>
                        <input
                          type="text"
                          value={ws.speakerRole}
                          onChange={(e) =>
                            updateWorkshop(idx, { speakerRole: e.target.value })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className={ADMIN_LABEL_CLASS}>Capacity</label>
                          <input
                            type="number"
                            min={1}
                            max={500}
                            value={ws.capacity}
                            onChange={(e) =>
                              updateWorkshop(idx, {
                                capacity: Math.max(
                                  1,
                                  Math.min(500, Number(e.target.value) || 1)
                                ),
                              })
                            }
                            className={ADMIN_INPUT_CLASS}
                          />
                        </div>
                        <div>
                          <label className={ADMIN_LABEL_CLASS}>
                            Seats Taken
                          </label>
                          <input
                            type="number"
                            min={0}
                            max={ws.capacity}
                            value={ws.seatsTaken}
                            onChange={(e) =>
                              updateWorkshop(idx, {
                                seatsTaken: Math.max(
                                  0,
                                  Math.min(
                                    ws.capacity,
                                    Number(e.target.value) || 0
                                  )
                                ),
                              })
                            }
                            className={ADMIN_INPUT_CLASS}
                          />
                        </div>
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>
                          Session Format
                        </label>
                        <input
                          type="text"
                          value={ws.sessionFormat}
                          onChange={(e) =>
                            updateWorkshop(idx, {
                              sessionFormat: e.target.value,
                            })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>Deliverable</label>
                        <input
                          type="text"
                          value={ws.deliverable}
                          onChange={(e) =>
                            updateWorkshop(idx, { deliverable: e.target.value })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>
                          Speaker Photo
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={ws.speakerPhoto}
                            onChange={(e) =>
                              updateWorkshop(idx, {
                                speakerPhoto: e.target.value,
                              })
                            }
                            className={ADMIN_INPUT_CLASS}
                          />
                          <select
                            aria-label="Preset workshop image"
                            value=""
                            onChange={(e) => {
                              if (e.target.value) {
                                updateWorkshop(idx, {
                                  speakerPhoto: e.target.value,
                                });
                              }
                            }}
                            className="px-2 py-2 text-xs bg-[#0f0f16] border border-white/15 rounded-lg text-zinc-200 max-w-[110px]"
                          >
                            <option value="">Presets...</option>
                            {IMAGE_PRESET_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className={ADMIN_LABEL_CLASS}>Description</label>
                      <textarea
                        rows={2}
                        value={ws.description}
                        onChange={(e) =>
                          updateWorkshop(idx, { description: e.target.value })
                        }
                        className={ADMIN_TEXTAREA_CLASS}
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...draft,
                            miniWorkshops: draft.miniWorkshops.filter(
                              (_, i) => i !== idx
                            ),
                          })
                        }
                        className={ADMIN_DANGER_BTN_CLASS}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{mn ? 'Воркшоп устгах' : 'Delete Workshop'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
