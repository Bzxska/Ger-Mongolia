import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import {
  getStageLabel,
  getTrackLabel,
  UI_COPY,
} from '../i18n/translations';
import type {
  GerEvent,
  Language,
  LiveEventRsvp,
  LiveMentorApplication,
  LivePitchContact,
  MentorStatus,
  PitchReviewStatus,
  TournamentProject,
} from '../types';

interface OrganizerReviewModalProps {
  open: boolean;
  lang: Language;
  pitches: TournamentProject[];
  contacts: Record<string, LivePitchContact>;
  rsvps: LiveEventRsvp[];
  events: GerEvent[];
  mentors: LiveMentorApplication[];
  onClose: () => void;
  onUpdatePitchReview: (
    pitchId: string,
    reviewStatus: PitchReviewStatus,
    grantStatus: string
  ) => Promise<void>;
  onUpdateMentorStatus: (
    applicationId: string,
    status: MentorStatus
  ) => Promise<void>;
}

type OrganizerTab = 'pitches' | 'rsvps' | 'mentors';

const REVIEW_STATUSES: PitchReviewStatus[] = [
  'submitted',
  'finalist',
  'awarded',
  'archived',
];

export function OrganizerReviewModal({
  open,
  lang,
  pitches,
  contacts,
  rsvps,
  events,
  mentors,
  onClose,
  onUpdatePitchReview,
  onUpdateMentorStatus,
}: OrganizerReviewModalProps) {
  const [activeTab, setActiveTab] = useState<OrganizerTab>('pitches');
  const [draftStatuses, setDraftStatuses] = useState<
    Record<string, { reviewStatus: PitchReviewStatus; grantStatus: string }>
  >({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);

  const t = UI_COPY[lang];

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const eventTitleMap = new Map(events.map((e) => [e.id, e.title]));

  async function handleSavePitch(pitch: TournamentProject) {
    const draft = draftStatuses[pitch.id] ?? {
      reviewStatus: pitch.reviewStatus ?? 'submitted',
      grantStatus: pitch.grantStatus,
    };
    setSavingId(pitch.id);
    try {
      await onUpdatePitchReview(pitch.id, draft.reviewStatus, draft.grantStatus);
      setSavedId(pitch.id);
      window.setTimeout(() => {
        setSavedId((curr) => (curr === pitch.id ? null : curr));
      }, 2000);
    } finally {
      setSavingId(null);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="organizer-review-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-slate-200 rounded-lg max-w-4xl w-full max-h-[90vh] flex flex-col shadow-xl overflow-hidden">
        <div className="border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-blue-700">
              {t.organizer.eyebrow}
            </p>
            <h2
              id="organizer-review-title"
              className="font-serif text-xl sm:text-2xl font-medium text-slate-950"
            >
              {t.organizer.heading}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.organizer.close}
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-slate-950 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-4 border-b border-slate-200 flex items-center gap-6 text-sm font-medium">
          <button
            type="button"
            onClick={() => setActiveTab('pitches')}
            className={`pb-3 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'pitches'
                ? 'border-blue-700 text-blue-700 font-semibold'
                : 'border-transparent text-slate-600 hover:text-slate-950'
            }`}
          >
            {t.organizer.tabPitches} ({pitches.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('rsvps')}
            className={`pb-3 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'rsvps'
                ? 'border-blue-700 text-blue-700 font-semibold'
                : 'border-transparent text-slate-600 hover:text-slate-950'
            }`}
          >
            {t.organizer.tabRsvps} ({rsvps.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('mentors')}
            className={`pb-3 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'mentors'
                ? 'border-blue-700 text-blue-700 font-semibold'
                : 'border-transparent text-slate-600 hover:text-slate-950'
            }`}
          >
            {t.organizer.tabMentors} ({mentors.length})
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {activeTab === 'pitches' &&
            (pitches.length === 0 ? (
              <p className="text-sm text-slate-500 py-8 text-center">
                {t.organizer.emptyPitches}
              </p>
            ) : (
              pitches.map((pitch) => {
                const draft = draftStatuses[pitch.id] ?? {
                  reviewStatus: pitch.reviewStatus ?? 'submitted',
                  grantStatus: pitch.grantStatus,
                };
                const contact = contacts[pitch.id];
                const isSaving = savingId === pitch.id;
                const isSaved = savedId === pitch.id;

                return (
                  <article
                    key={pitch.id}
                    className="border border-slate-200 rounded-lg p-5 space-y-4 bg-slate-50/50"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-slate-500">
                          {getTrackLabel(pitch.track, lang)} ·{' '}
                          {getStageLabel(pitch.stage, lang)} · {pitch.city}
                        </p>
                        <h3 className="font-serif text-lg font-medium text-slate-950 mt-0.5">
                          {pitch.title}
                        </h3>
                        <p className="text-xs text-slate-600">
                          {pitch.founder} · {pitch.institution}
                        </p>
                        {contact && (
                          <p className="text-xs text-slate-700 mt-1 font-mono">
                            {t.organizer.applicantEmail} {contact.email}
                          </p>
                        )}
                      </div>
                      <span className="text-xs font-mono text-slate-600 tabular-nums shrink-0">
                        {pitch.endorsements} {t.projects.endorse.toLowerCase()}
                      </span>
                    </div>

                    <p className="text-sm text-slate-700 leading-relaxed">
                      {pitch.reimaginedApproach}
                    </p>

                    <div className="pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                      <div className="sm:col-span-4">
                        <label
                          htmlFor={`status-${pitch.id}`}
                          className="block text-xs font-medium text-slate-700 mb-1"
                        >
                          {t.organizer.reviewStatus}
                        </label>
                        <select
                          id={`status-${pitch.id}`}
                          value={draft.reviewStatus}
                          onChange={(e) =>
                            setDraftStatuses((prev) => ({
                              ...prev,
                              [pitch.id]: {
                                ...draft,
                                reviewStatus: e.target.value as PitchReviewStatus,
                              },
                            }))
                          }
                          className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-md text-slate-900"
                        >
                          {REVIEW_STATUSES.map((status) => (
                            <option key={status} value={status}>
                              {t.reviewStatuses[status]}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-5">
                        <label
                          htmlFor={`grant-${pitch.id}`}
                          className="block text-xs font-medium text-slate-700 mb-1"
                        >
                          {t.organizer.grantLabel}
                        </label>
                        <input
                          id={`grant-${pitch.id}`}
                          type="text"
                          value={draft.grantStatus}
                          onChange={(e) =>
                            setDraftStatuses((prev) => ({
                              ...prev,
                              [pitch.id]: {
                                ...draft,
                                grantStatus: e.target.value,
                              },
                            }))
                          }
                          className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-md text-slate-900"
                        />
                      </div>

                      <div className="sm:col-span-3 flex justify-end">
                        <button
                          type="button"
                          disabled={isSaving}
                          onClick={() => void handleSavePitch(pitch)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-950 hover:bg-slate-800 disabled:opacity-60 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                        >
                          {isSaved && <Check className="w-3.5 h-3.5" />}
                          <span>
                            {isSaved ? t.organizer.saved : t.organizer.saveUpdate}
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })
            ))}

          {activeTab === 'rsvps' &&
            (rsvps.length === 0 ? (
              <p className="text-sm text-slate-500 py-8 text-center">
                {t.organizer.emptyRsvps}
              </p>
            ) : (
              <div className="border border-slate-200 rounded-lg divide-y divide-slate-200">
                {rsvps.map((rsvp) => (
                  <div
                    key={rsvp.id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                  >
                    <div>
                      <p className="font-medium text-slate-950">
                        {rsvp.fullName}{' '}
                        <span className="text-xs font-normal text-slate-500">
                          · {t.rsvpRoles[rsvp.role]}
                        </span>
                      </p>
                      <p className="text-xs text-slate-600">
                        {rsvp.schoolOrOrg} ·{' '}
                        <span className="font-mono">{rsvp.email}</span>
                      </p>
                    </div>
                    <p className="text-xs font-medium text-blue-800">
                      {eventTitleMap.get(rsvp.eventId) ?? rsvp.eventId}
                    </p>
                  </div>
                ))}
              </div>
            ))}

          {activeTab === 'mentors' &&
            (mentors.length === 0 ? (
              <p className="text-sm text-slate-500 py-8 text-center">
                {t.organizer.emptyMentors}
              </p>
            ) : (
              mentors.map((mentor) => (
                <article
                  key={mentor.id}
                  className="border border-slate-200 rounded-lg p-5 space-y-3 bg-slate-50/50"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-500">
                        {getTrackLabel(mentor.expertise, lang)} ·{' '}
                        {t.contributionTypes[mentor.contributionType]}
                      </p>
                      <h3 className="font-serif text-lg font-medium text-slate-950">
                        {mentor.fullName}
                      </h3>
                      <p className="text-xs text-slate-600">
                        {mentor.organization} ·{' '}
                        <span className="font-mono">{mentor.email}</span>
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-slate-700">
                      {t.mentorStatuses[mentor.status]}
                    </span>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed">
                    {mentor.note}
                  </p>

                  <div className="pt-2 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        void onUpdateMentorStatus(mentor.id, 'declined')
                      }
                      className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:border-slate-900 rounded-md cursor-pointer"
                    >
                      {t.organizer.decline}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        void onUpdateMentorStatus(mentor.id, 'approved')
                      }
                      className="px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md cursor-pointer"
                    >
                      {t.organizer.approve}
                    </button>
                  </div>
                </article>
              ))
            ))}
        </div>
      </div>
    </div>
  );
}
