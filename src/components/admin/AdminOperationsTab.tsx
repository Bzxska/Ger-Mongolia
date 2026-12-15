import { useState } from 'react';
import { Download, Plus, ShieldPlus, Trash2, UserMinus } from 'lucide-react';
import { getTrackLabel, UI_COPY } from '../../i18n/translations';
import type {
  AdminRecord,
  GerEvent,
  Language,
  LiveEventRsvp,
  LiveMentorApplication,
  MentorStatus,
  SiteContentBundle,
  Testimonial,
} from '../../types';
import {
  ADMIN_CARD_CLASS,
  ADMIN_DANGER_BTN_CLASS,
  ADMIN_INPUT_CLASS,
  ADMIN_LABEL_CLASS,
  ADMIN_PRIMARY_BTN_CLASS,
  ADMIN_SECONDARY_BTN_CLASS,
  ADMIN_SUBCARD_CLASS,
  ADMIN_TEXTAREA_CLASS,
  downloadCsvFile,
  makeSafeSlugId,
} from './adminStyles';

interface AdminOperationsTabProps {
  editLang: Language;
  uiLang: Language;
  draft: SiteContentBundle;
  rsvps: LiveEventRsvp[];
  events: GerEvent[];
  mentors: LiveMentorApplication[];
  adminsRoster: AdminRecord[];
  isBootstrapAdmin: boolean;
  onChange: (next: SiteContentBundle) => void;
  onDeleteRsvp: (rsvp: LiveEventRsvp) => Promise<void>;
  onUpdateMentorStatus: (
    applicationId: string,
    status: MentorStatus
  ) => Promise<void>;
  onDeleteMentorApplication: (applicationId: string) => Promise<void>;
  onAddOrganizerAdmin: (uid: string, label: string) => Promise<void>;
  onRemoveOrganizerAdmin: (uid: string) => Promise<void>;
}

export function AdminOperationsTab({
  editLang,
  uiLang,
  draft,
  rsvps,
  events,
  mentors,
  adminsRoster,
  isBootstrapAdmin,
  onChange,
  onDeleteRsvp,
  onUpdateMentorStatus,
  onDeleteMentorApplication,
  onAddOrganizerAdmin,
  onRemoveOrganizerAdmin,
}: AdminOperationsTabProps) {
  const mn = editLang === 'mn';
  const t = UI_COPY[uiLang];

  const [rsvpEventFilter, setRsvpEventFilter] = useState<string>('ALL');
  const [newAdminUid, setNewAdminUid] = useState('');
  const [newAdminLabel, setNewAdminLabel] = useState('');
  const [adminBusy, setAdminBusy] = useState(false);

  const eventTitleMap = new Map(events.map((e) => [e.id, e.title]));
  const filteredRsvps =
    rsvpEventFilter === 'ALL'
      ? rsvps
      : rsvps.filter((r) => r.eventId === rsvpEventFilter);

  function updateImpact<K extends keyof SiteContentBundle['impact']>(
    field: K,
    value: SiteContentBundle['impact'][K]
  ) {
    onChange({
      ...draft,
      impact: {
        ...draft.impact,
        [field]: value,
      },
    });
  }

  function updateTestimonial(idx: number, patch: Partial<Testimonial>) {
    const next = [...draft.testimonials];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...draft, testimonials: next });
  }

  function handleAddTestimonial() {
    const id = makeSafeSlugId(
      'quote',
      draft.testimonials.map((q) => q.id)
    );
    onChange({
      ...draft,
      testimonials: [
        ...draft.testimonials,
        {
          id,
          quote: mn
            ? 'Хөтөлбөрт оролцсоноор гарсан бодит өөрчлөлтийн сэтгэгдэл...'
            : 'Share a concrete student or mentor reflection here...',
          name: mn ? 'Төгсөгч / Ментор' : 'Alumni / Mentor Name',
          role: mn ? 'Үүсгэн байгуулагч' : 'Cohort Alumni',
          organization: mn ? 'Оюутны баг' : 'Partner Organization',
          outcome: mn ? 'Бодит үр дүн' : 'Measured program outcome',
        },
      ],
    });
  }

  function handleExportRsvpsCsv() {
    const rows: string[][] = [
      ['Event', 'Full Name', 'Email', 'School or Organization', 'Role', 'Submitted'],
      ...filteredRsvps.map((r) => [
        eventTitleMap.get(r.eventId) ?? r.eventId,
        r.fullName,
        r.email,
        r.schoolOrOrg,
        r.role,
        new Date(r.createdAtMs).toISOString(),
      ]),
    ];
    downloadCsvFile('ger-mongolia-event-rsvps.csv', rows);
  }

  async function handleAddAdminSubmit() {
    if (!newAdminUid.trim()) return;
    setAdminBusy(true);
    try {
      await onAddOrganizerAdmin(newAdminUid.trim(), newAdminLabel.trim());
      setNewAdminUid('');
      setNewAdminLabel('');
    } finally {
      setAdminBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Impact Copy & Counters */}
      <section className={ADMIN_CARD_CLASS}>
        <div>
          <h2 className="font-serif text-xl font-medium text-white">
            {mn ? 'Нөлөөлөл хуудасны агуулга ба тоолуур' : 'Impact Page Copy & Counters'}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>Eyebrow</label>
            <input
              type="text"
              value={draft.impact.eyebrow}
              onChange={(e) => updateImpact('eyebrow', e.target.value)}
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Гарчиг' : 'Heading'}
            </label>
            <input
              type="text"
              value={draft.impact.heading}
              onChange={(e) => updateImpact('heading', e.target.value)}
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>Mentor Eyebrow</label>
            <input
              type="text"
              value={draft.impact.mentorEyebrow}
              onChange={(e) => updateImpact('mentorEyebrow', e.target.value)}
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>Mentor Heading</label>
            <input
              type="text"
              value={draft.impact.mentorHeading}
              onChange={(e) => updateImpact('mentorHeading', e.target.value)}
              className={ADMIN_INPUT_CLASS}
            />
          </div>
        </div>

        <div>
          <label className={ADMIN_LABEL_CLASS}>Mentor Body</label>
          <textarea
            rows={2}
            value={draft.impact.mentorBody}
            onChange={(e) => updateImpact('mentorBody', e.target.value)}
            className={ADMIN_TEXTAREA_CLASS}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>Active Mentors Base</label>
            <input
              type="number"
              min={0}
              value={draft.impact.activeMentorsBase}
              onChange={(e) =>
                updateImpact(
                  'activeMentorsBase',
                  Math.max(0, Number(e.target.value) || 0)
                )
              }
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>Partner Aimags Count</label>
            <input
              type="number"
              min={1}
              value={draft.impact.partnerAimagsCount}
              onChange={(e) =>
                updateImpact(
                  'partnerAimagsCount',
                  Math.max(1, Number(e.target.value) || 1)
                )
              }
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>Footer Note</label>
            <input
              type="text"
              value={draft.impact.footerNote}
              onChange={(e) => updateImpact('footerNote', e.target.value)}
              className={ADMIN_INPUT_CLASS}
            />
          </div>
        </div>
      </section>

      {/* Testimonials CRUD */}
      <section className={ADMIN_CARD_CLASS}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl font-medium text-white">
              {mn
                ? `Сэтгэгдэл ба бодит үр дүн (${draft.testimonials.length})`
                : `Community Testimonials (${draft.testimonials.length})`}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleAddTestimonial}
            className={ADMIN_SECONDARY_BTN_CLASS}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{mn ? 'Сэтгэгдэл нэмэх' : 'Add Testimonial'}</span>
          </button>
        </div>

        <div className="space-y-4">
          {draft.testimonials.map((item, idx) => (
            <div key={item.id} className={ADMIN_SUBCARD_CLASS}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-zinc-400">
                  {item.name}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...draft,
                      testimonials: draft.testimonials.filter(
                        (_, i) => i !== idx
                      ),
                    })
                  }
                  className={ADMIN_DANGER_BTN_CLASS}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{mn ? 'Устгах' : 'Delete'}</span>
                </button>
              </div>
              <textarea
                rows={2}
                value={item.quote}
                onChange={(e) =>
                  updateTestimonial(idx, { quote: e.target.value })
                }
                className={ADMIN_TEXTAREA_CLASS}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <input
                  type="text"
                  placeholder="Name"
                  value={item.name}
                  onChange={(e) =>
                    updateTestimonial(idx, { name: e.target.value })
                  }
                  className={ADMIN_INPUT_CLASS}
                />
                <input
                  type="text"
                  placeholder="Role"
                  value={item.role}
                  onChange={(e) =>
                    updateTestimonial(idx, { role: e.target.value })
                  }
                  className={ADMIN_INPUT_CLASS}
                />
                <input
                  type="text"
                  placeholder="Organization"
                  value={item.organization}
                  onChange={(e) =>
                    updateTestimonial(idx, { organization: e.target.value })
                  }
                  className={ADMIN_INPUT_CLASS}
                />
                <input
                  type="text"
                  placeholder="Outcome"
                  value={item.outcome}
                  onChange={(e) =>
                    updateTestimonial(idx, { outcome: e.target.value })
                  }
                  className={ADMIN_INPUT_CLASS}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Live Event RSVPs */}
      <section className={ADMIN_CARD_CLASS}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl font-medium text-white">
              {mn
                ? `Эвентийн суудлын бүртгэлүүд (${filteredRsvps.length})`
                : `Event RSVPs (${filteredRsvps.length})`}
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              {mn
                ? 'Эвентээр шүүх, CSV татах эсвэл бүртгэл цуцлах.'
                : 'Filter attendees by event, export CSV roster, or remove reservations.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter RSVPs by event"
              value={rsvpEventFilter}
              onChange={(e) => setRsvpEventFilter(e.target.value)}
              className="px-3 py-2 text-xs bg-[#0f0f16] border border-white/15 rounded-lg text-zinc-200 max-w-[220px]"
            >
              <option value="ALL">
                {mn ? 'Бүх эвент' : `All Events (${rsvps.length})`}
              </option>
              {events.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.title}
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={filteredRsvps.length === 0}
              onClick={handleExportRsvpsCsv}
              className={ADMIN_SECONDARY_BTN_CLASS}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {filteredRsvps.length === 0 ? (
          <p className="text-sm text-zinc-500 py-4">{t.organizer.emptyRsvps}</p>
        ) : (
          <div className="border border-white/10 rounded-xl divide-y divide-white/10 bg-white/[0.02]">
            {filteredRsvps.map((rsvp) => (
              <div
                key={rsvp.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm"
              >
                <div>
                  <p className="font-medium text-white">
                    {rsvp.fullName}{' '}
                    <span className="text-xs font-normal text-zinc-400">
                      · {t.rsvpRoles[rsvp.role]}
                    </span>
                  </p>
                  <p className="text-xs text-zinc-400">
                    {rsvp.schoolOrOrg} ·{' '}
                    <span className="font-mono">{rsvp.email}</span>
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <p className="text-xs font-medium text-zinc-200">
                    {eventTitleMap.get(rsvp.eventId) ?? rsvp.eventId}
                  </p>
                  <button
                    type="button"
                    onClick={() => void onDeleteRsvp(rsvp)}
                    className={ADMIN_DANGER_BTN_CLASS}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{mn ? 'Устгах' : 'Remove'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Live Mentor Applications */}
      <section className={ADMIN_CARD_CLASS}>
        <div>
          <h2 className="font-serif text-xl font-medium text-white">
            {mn
              ? `Ментор ба илтгэгчийн өргөдлүүд (${mentors.length})`
              : `Mentor & Speaker Applications (${mentors.length})`}
          </h2>
        </div>

        {mentors.length === 0 ? (
          <p className="text-sm text-zinc-500 py-4">{t.organizer.emptyMentors}</p>
        ) : (
          <div className="space-y-3">
            {mentors.map((mentor) => (
              <div key={mentor.id} className={ADMIN_SUBCARD_CLASS}>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div>
                    <p className="text-xs text-zinc-400">
                      {getTrackLabel(mentor.expertise, uiLang)} ·{' '}
                      {t.contributionTypes[mentor.contributionType]}
                    </p>
                    <h3 className="font-serif text-base font-medium text-white">
                      {mentor.fullName}
                    </h3>
                    <p className="text-xs text-zinc-400">
                      {mentor.organization} ·{' '}
                      <span className="font-mono">{mentor.email}</span>
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-zinc-200">
                    {t.mentorStatuses[mentor.status]}
                  </span>
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed">
                  {mentor.note}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => void onDeleteMentorApplication(mentor.id)}
                    className={ADMIN_DANGER_BTN_CLASS}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{mn ? 'Устгах' : 'Delete'}</span>
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        void onUpdateMentorStatus(mentor.id, 'declined')
                      }
                      className={ADMIN_SECONDARY_BTN_CLASS}
                    >
                      {t.organizer.decline}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        void onUpdateMentorStatus(mentor.id, 'approved')
                      }
                      className={ADMIN_PRIMARY_BTN_CLASS}
                    >
                      {t.organizer.approve}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Bootstrap Admin Roster */}
      {isBootstrapAdmin && (
        <section className={ADMIN_CARD_CLASS}>
          <div>
            <h2 className="font-serif text-xl font-medium text-white">
              {mn
                ? 'Зохион байгуулагч админуудын эрх'
                : 'Organizer Admin Access Roster'}
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              {mn
                ? 'Бусад зохион байгуулагчдын Firebase UID-г нэмж админ эрх олгоно уу.'
                : 'Grant or revoke organizer permissions by Firebase User UID.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
            <div className="sm:col-span-5">
              <label className={ADMIN_LABEL_CLASS}>Firebase User UID</label>
              <input
                type="text"
                value={newAdminUid}
                placeholder="e.g. aBcDeFg12345..."
                onChange={(e) => setNewAdminUid(e.target.value)}
                className={ADMIN_INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-5">
              <label className={ADMIN_LABEL_CLASS}>
                {mn ? 'Тэмдэглэл / Нэр' : 'Name or Note (optional)'}
              </label>
              <input
                type="text"
                value={newAdminLabel}
                placeholder="e.g. Program Coordinator"
                onChange={(e) => setNewAdminLabel(e.target.value)}
                className={ADMIN_INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <button
                type="button"
                disabled={adminBusy || !newAdminUid.trim()}
                onClick={() => void handleAddAdminSubmit()}
                className={`${ADMIN_PRIMARY_BTN_CLASS} w-full`}
              >
                <ShieldPlus className="w-3.5 h-3.5" />
                <span>{mn ? 'Нэмэх' : 'Add'}</span>
              </button>
            </div>
          </div>

          {adminsRoster.length > 0 && (
            <div className="border border-white/10 rounded-xl divide-y divide-white/10 bg-white/[0.02]">
              {adminsRoster.map((rec) => (
                <div
                  key={rec.uid}
                  className="p-3.5 flex items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <p className="font-mono text-zinc-200">{rec.uid}</p>
                    {rec.label && (
                      <p className="text-zinc-400 mt-0.5">{rec.label}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => void onRemoveOrganizerAdmin(rec.uid)}
                    className={ADMIN_DANGER_BTN_CLASS}
                  >
                    <UserMinus className="w-3.5 h-3.5" />
                    <span>{mn ? 'Хасах' : 'Revoke'}</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
