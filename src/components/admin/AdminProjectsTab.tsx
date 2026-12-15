import { useState } from 'react';
import { Check, ChevronDown, ChevronUp, Plus, Star, Trash2 } from 'lucide-react';
import { getStageLabel, getTrackLabel, UI_COPY } from '../../i18n/translations';
import type {
  Language,
  LivePitchContact,
  PitchReviewStatus,
  ProjectStage,
  SiteContentBundle,
  TournamentProject,
  Track,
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
  IMAGE_PRESET_OPTIONS,
  makeSafeSlugId,
  STAGE_OPTIONS,
  TRACK_OPTIONS,
} from './adminStyles';

interface AdminProjectsTabProps {
  editLang: Language;
  uiLang: Language;
  draft: SiteContentBundle;
  adminPitches: TournamentProject[];
  contacts: Record<string, LivePitchContact>;
  onChange: (next: SiteContentBundle) => void;
  onUpdateLivePitch: (
    pitchId: string,
    updates: {
      title: string;
      founder: string;
      institution: string;
      city: string;
      track: Track;
      stage: ProjectStage;
      cohort: string;
      conventionalApproach: string;
      reimaginedApproach: string;
      summary: string;
      reviewStatus: PitchReviewStatus;
      grantStatus: string;
    }
  ) => Promise<void>;
  onDeleteLivePitch: (pitchId: string) => Promise<void>;
}

const REVIEW_STATUSES: PitchReviewStatus[] = [
  'submitted',
  'finalist',
  'awarded',
  'archived',
];

export function AdminProjectsTab({
  editLang,
  uiLang,
  draft,
  adminPitches,
  contacts,
  onChange,
  onUpdateLivePitch,
  onDeleteLivePitch,
}: AdminProjectsTabProps) {
  const mn = editLang === 'mn';
  const t = UI_COPY[uiLang];

  const [expandedCuratedId, setExpandedCuratedId] = useState<string | null>(
    draft.projects[0]?.id ?? null
  );
  const [expandedPitchId, setExpandedPitchId] = useState<string | null>(null);
  const [pitchDrafts, setPitchDrafts] = useState<
    Record<
      string,
      {
        title: string;
        founder: string;
        institution: string;
        city: string;
        track: Track;
        stage: ProjectStage;
        cohort: string;
        conventionalApproach: string;
        reimaginedApproach: string;
        summary: string;
        reviewStatus: PitchReviewStatus;
        grantStatus: string;
      }
    >
  >({});
  const [savingPitchId, setSavingPitchId] = useState<string | null>(null);
  const [savedPitchId, setSavedPitchId] = useState<string | null>(null);
  const [confirmDeleteCurated, setConfirmDeleteCurated] = useState<string | null>(
    null
  );
  const [confirmDeleteLive, setConfirmDeleteLive] = useState<string | null>(null);

  function updateCuratedProject(
    idx: number,
    patch: Partial<TournamentProject>
  ) {
    const next = [...draft.projects];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...draft, projects: next });
  }

  function handleAddCuratedProject() {
    const id = makeSafeSlugId(
      'proj',
      draft.projects.map((p) => p.id)
    );
    const newProject: TournamentProject = {
      id,
      title: mn ? 'Шинэ оюутны төсөл' : 'New Student Venture',
      founder: mn ? 'Багийн ахлагч' : 'Student Founder',
      institution: mn ? 'МУИС' : 'National University of Mongolia',
      city: mn ? 'Улаанбаатар' : 'Ulaanbaatar',
      track: TRACK_OPTIONS[0],
      cohort: mn ? 'Кохорт 05' : 'Cohort 05',
      stage: 'Idea & Prototype',
      conventionalApproach: mn
        ? 'Одоогийн уламжлалт шийдлийн хязгаарлалт...'
        : 'How the problem is handled conventionally today...',
      reimaginedApproach: mn
        ? 'Анхдагч зарчмаас хэрхэн шинэчлэн бүтээж буй шийдэл...'
        : 'How this student venture reimagines delivery, content, or economics...',
      summary: mn
        ? 'Төслийн товч хураангуй...'
        : 'Concise summary of impact and pilot progress...',
      metrics: [
        { label: mn ? 'Оролцогчид' : 'Students Reached', value: '50+' },
        { label: mn ? 'Хот' : 'City', value: mn ? 'Улаанбаатар' : 'UB' },
        { label: mn ? 'Үе шат' : 'Stage', value: 'Pilot' },
      ],
      grantStatus: mn ? 'Шалгарсан баг' : 'Cohort Finalist',
      endorsements: 0,
      source: 'seed',
    };
    onChange({ ...draft, projects: [newProject, ...draft.projects] });
    setExpandedCuratedId(id);
  }

  function getPitchDraft(pitch: TournamentProject) {
    return (
      pitchDrafts[pitch.id] ?? {
        title: pitch.title,
        founder: pitch.founder,
        institution: pitch.institution,
        city: pitch.city,
        track: pitch.track,
        stage: pitch.stage,
        cohort: pitch.cohort,
        conventionalApproach: pitch.conventionalApproach,
        reimaginedApproach: pitch.reimaginedApproach,
        summary: pitch.summary,
        reviewStatus: pitch.reviewStatus ?? 'submitted',
        grantStatus: pitch.grantStatus,
      }
    );
  }

  async function handleSavePitch(pitch: TournamentProject) {
    const form = getPitchDraft(pitch);
    setSavingPitchId(pitch.id);
    try {
      await onUpdateLivePitch(pitch.id, form);
      setSavedPitchId(pitch.id);
      window.setTimeout(() => {
        setSavedPitchId((curr) => (curr === pitch.id ? null : curr));
      }, 2000);
    } finally {
      setSavingPitchId(null);
    }
  }

  return (
    <div className="space-y-6">
      {/* Projects Directory Header */}
      <section className={ADMIN_CARD_CLASS}>
        <div>
          <h2 className="font-serif text-xl font-medium text-white">
            {mn ? 'Төслийн лавлах хуудасны гарчиг' : 'Projects Directory Header'}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>Eyebrow</label>
            <input
              type="text"
              value={draft.projectsPage.eyebrow}
              onChange={(e) =>
                onChange({
                  ...draft,
                  projectsPage: {
                    ...draft.projectsPage,
                    eyebrow: e.target.value,
                  },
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
              value={draft.projectsPage.heading}
              onChange={(e) =>
                onChange({
                  ...draft,
                  projectsPage: {
                    ...draft.projectsPage,
                    heading: e.target.value,
                  },
                })
              }
              className={ADMIN_INPUT_CLASS}
            />
          </div>
        </div>
        <div>
          <label className={ADMIN_LABEL_CLASS}>
            {mn ? 'Тайлбар' : 'Body'}
          </label>
          <textarea
            rows={2}
            value={draft.projectsPage.body}
            onChange={(e) =>
              onChange({
                ...draft,
                projectsPage: { ...draft.projectsPage, body: e.target.value },
              })
            }
            className={ADMIN_TEXTAREA_CLASS}
          />
        </div>
      </section>

      {/* Live Firestore Pitch Submissions */}
      <section className={ADMIN_CARD_CLASS}>
        <div>
          <h2 className="font-serif text-xl font-medium text-white">
            {mn
              ? `Шууд ирсэн оюутны өргөдлүүд (${adminPitches.length})`
              : `Live Student Pitch Submissions (${adminPitches.length})`}
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            {mn
              ? 'Firestore-оос шууд орж ирсэн өргөдлүүдийн төлөв, тэтгэлэг болон мэдээллийг шууд шинэчилнэ.'
              : 'Review, edit, approve, feature, or delete live submissions saved directly in Firestore.'}
          </p>
        </div>

        {adminPitches.length === 0 ? (
          <p className="text-sm text-zinc-500 py-4">{t.organizer.emptyPitches}</p>
        ) : (
          <div className="space-y-3">
            {adminPitches.map((pitch) => {
              const isOpen = expandedPitchId === pitch.id;
              const form = getPitchDraft(pitch);
              const contact = contacts[pitch.id];
              const isSaving = savingPitchId === pitch.id;
              const isSaved = savedPitchId === pitch.id;

              return (
                <div key={pitch.id} className={ADMIN_SUBCARD_CLASS}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-zinc-400">
                        {getTrackLabel(pitch.track, uiLang)} ·{' '}
                        {getStageLabel(pitch.stage, uiLang)} · {pitch.city}
                      </p>
                      <h3 className="font-serif text-base font-medium text-white">
                        {pitch.title}
                      </h3>
                      <p className="text-xs text-zinc-400">
                        {pitch.founder} · {pitch.institution}
                        {contact ? ` · ${contact.email}` : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 text-xs rounded-full border border-white/15 bg-white/[0.04] text-zinc-200">
                        {t.reviewStatuses[pitch.reviewStatus ?? 'submitted']}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedPitchId(isOpen ? null : pitch.id)
                        }
                        className={ADMIN_SECONDARY_BTN_CLASS}
                      >
                        {isOpen ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                        <span>{isOpen ? 'Close' : 'Edit'}</span>
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="pt-3 border-t border-white/10 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        <div>
                          <label className={ADMIN_LABEL_CLASS}>Title</label>
                          <input
                            type="text"
                            value={form.title}
                            onChange={(e) =>
                              setPitchDrafts((prev) => ({
                                ...prev,
                                [pitch.id]: { ...form, title: e.target.value },
                              }))
                            }
                            className={ADMIN_INPUT_CLASS}
                          />
                        </div>
                        <div>
                          <label className={ADMIN_LABEL_CLASS}>Founder</label>
                          <input
                            type="text"
                            value={form.founder}
                            onChange={(e) =>
                              setPitchDrafts((prev) => ({
                                ...prev,
                                [pitch.id]: { ...form, founder: e.target.value },
                              }))
                            }
                            className={ADMIN_INPUT_CLASS}
                          />
                        </div>
                        <div>
                          <label className={ADMIN_LABEL_CLASS}>
                            Institution
                          </label>
                          <input
                            type="text"
                            value={form.institution}
                            onChange={(e) =>
                              setPitchDrafts((prev) => ({
                                ...prev,
                                [pitch.id]: {
                                  ...form,
                                  institution: e.target.value,
                                },
                              }))
                            }
                            className={ADMIN_INPUT_CLASS}
                          />
                        </div>
                        <div>
                          <label className={ADMIN_LABEL_CLASS}>City</label>
                          <input
                            type="text"
                            value={form.city}
                            onChange={(e) =>
                              setPitchDrafts((prev) => ({
                                ...prev,
                                [pitch.id]: { ...form, city: e.target.value },
                              }))
                            }
                            className={ADMIN_INPUT_CLASS}
                          />
                        </div>
                        <div>
                          <label className={ADMIN_LABEL_CLASS}>Track</label>
                          <select
                            value={form.track}
                            onChange={(e) =>
                              setPitchDrafts((prev) => ({
                                ...prev,
                                [pitch.id]: {
                                  ...form,
                                  track: e.target.value as Track,
                                },
                              }))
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
                          <label className={ADMIN_LABEL_CLASS}>Stage</label>
                          <select
                            value={form.stage}
                            onChange={(e) =>
                              setPitchDrafts((prev) => ({
                                ...prev,
                                [pitch.id]: {
                                  ...form,
                                  stage: e.target.value as ProjectStage,
                                },
                              }))
                            }
                            className={ADMIN_INPUT_CLASS}
                          >
                            {STAGE_OPTIONS.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className={ADMIN_LABEL_CLASS}>Cohort</label>
                          <input
                            type="text"
                            value={form.cohort}
                            onChange={(e) =>
                              setPitchDrafts((prev) => ({
                                ...prev,
                                [pitch.id]: { ...form, cohort: e.target.value },
                              }))
                            }
                            className={ADMIN_INPUT_CLASS}
                          />
                        </div>
                        <div>
                          <label className={ADMIN_LABEL_CLASS}>
                            Review Status
                          </label>
                          <select
                            value={form.reviewStatus}
                            onChange={(e) =>
                              setPitchDrafts((prev) => ({
                                ...prev,
                                [pitch.id]: {
                                  ...form,
                                  reviewStatus: e.target
                                    .value as PitchReviewStatus,
                                },
                              }))
                            }
                            className={ADMIN_INPUT_CLASS}
                          >
                            {REVIEW_STATUSES.map((status) => (
                              <option key={status} value={status}>
                                {t.reviewStatuses[status]}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className={ADMIN_LABEL_CLASS}>
                            Grant / Cohort Badge
                          </label>
                          <input
                            type="text"
                            value={form.grantStatus}
                            onChange={(e) =>
                              setPitchDrafts((prev) => ({
                                ...prev,
                                [pitch.id]: {
                                  ...form,
                                  grantStatus: e.target.value,
                                },
                              }))
                            }
                            className={ADMIN_INPUT_CLASS}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                        <div>
                          <label className={ADMIN_LABEL_CLASS}>
                            Conventional Approach (min 20 chars)
                          </label>
                          <textarea
                            rows={2}
                            value={form.conventionalApproach}
                            onChange={(e) =>
                              setPitchDrafts((prev) => ({
                                ...prev,
                                [pitch.id]: {
                                  ...form,
                                  conventionalApproach: e.target.value,
                                },
                              }))
                            }
                            className={ADMIN_TEXTAREA_CLASS}
                          />
                        </div>
                        <div>
                          <label className={ADMIN_LABEL_CLASS}>
                            Reimagined Approach (min 25 chars)
                          </label>
                          <textarea
                            rows={2}
                            value={form.reimaginedApproach}
                            onChange={(e) =>
                              setPitchDrafts((prev) => ({
                                ...prev,
                                [pitch.id]: {
                                  ...form,
                                  reimaginedApproach: e.target.value,
                                  summary: e.target.value,
                                },
                              }))
                            }
                            className={ADMIN_TEXTAREA_CLASS}
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                        <div>
                          {confirmDeleteLive === pitch.id ? (
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  void onDeleteLivePitch(pitch.id);
                                  setConfirmDeleteLive(null);
                                }}
                                className={ADMIN_DANGER_BTN_CLASS}
                              >
                                Confirm Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteLive(null)}
                                className={ADMIN_SECONDARY_BTN_CLASS}
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteLive(pitch.id)}
                              className={ADMIN_DANGER_BTN_CLASS}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Delete Pitch</span>
                            </button>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              onChange({
                                ...draft,
                                tournament: {
                                  ...draft.tournament,
                                  featuredProjectId: pitch.id,
                                },
                              })
                            }
                            className={ADMIN_SECONDARY_BTN_CLASS}
                          >
                            <Star className="w-3.5 h-3.5" />
                            <span>
                              {draft.tournament.featuredProjectId === pitch.id
                                ? 'Featured Spotlight'
                                : 'Set as Spotlight'}
                            </span>
                          </button>
                          <button
                            type="button"
                            disabled={isSaving}
                            onClick={() => void handleSavePitch(pitch)}
                            className={ADMIN_PRIMARY_BTN_CLASS}
                          >
                            {isSaved && <Check className="w-3.5 h-3.5" />}
                            <span>
                              {isSaved
                                ? t.organizer.saved
                                : t.organizer.saveUpdate}
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Curated Showcase Projects CRUD */}
      <section className={ADMIN_CARD_CLASS}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl font-medium text-white">
              {mn
                ? `Онцлох ба жишээ төслүүд (${draft.projects.length})`
                : `Curated Showcase Projects (${draft.projects.length})`}
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              {mn
                ? 'Сонгосон кохортын жишээ төслүүдийг нэмэх, засах эсвэл устгах (Хадгалах ба Нийтлэх товчоор хадгална).'
                : 'Add, edit, or delete curated showcase ventures for this language (publish via Save & Publish).'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddCuratedProject}
            className={ADMIN_SECONDARY_BTN_CLASS}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{mn ? 'Төсөл нэмэх' : 'Add Showcase Project'}</span>
          </button>
        </div>

        <div className="space-y-3">
          {draft.projects.map((proj, idx) => {
            const isOpen = expandedCuratedId === proj.id;
            const isSpotlight = draft.tournament.featuredProjectId === proj.id;

            return (
              <div key={proj.id} className={ADMIN_SUBCARD_CLASS}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-zinc-400">
                      {proj.cohort} · {proj.track} · {proj.stage}
                    </p>
                    <h3 className="font-serif text-base font-medium text-white flex items-center gap-2">
                      <span>{proj.title}</span>
                      {isSpotlight && (
                        <span className="text-[11px] font-sans px-2 py-0.5 rounded-full bg-white text-zinc-950 font-semibold">
                          Spotlight
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-zinc-400">
                      {proj.founder} · {proj.institution} · {proj.city}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...draft,
                          tournament: {
                            ...draft.tournament,
                            featuredProjectId: proj.id,
                          },
                        })
                      }
                      className={ADMIN_SECONDARY_BTN_CLASS}
                    >
                      <Star className="w-3.5 h-3.5" />
                      <span>{isSpotlight ? 'Spotlight' : 'Feature'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedCuratedId(isOpen ? null : proj.id)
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
                  <div className="pt-3 border-t border-white/10 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>ID</label>
                        <input
                          type="text"
                          value={proj.id}
                          onChange={(e) =>
                            updateCuratedProject(idx, {
                              id:
                                e.target.value.replace(/[^a-zA-Z0-9_-]/g, '-') ||
                                proj.id,
                            })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>Title</label>
                        <input
                          type="text"
                          value={proj.title}
                          onChange={(e) =>
                            updateCuratedProject(idx, { title: e.target.value })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>Founder</label>
                        <input
                          type="text"
                          value={proj.founder}
                          onChange={(e) =>
                            updateCuratedProject(idx, {
                              founder: e.target.value,
                            })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>
                          Institution
                        </label>
                        <input
                          type="text"
                          value={proj.institution}
                          onChange={(e) =>
                            updateCuratedProject(idx, {
                              institution: e.target.value,
                            })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>City</label>
                        <input
                          type="text"
                          value={proj.city}
                          onChange={(e) =>
                            updateCuratedProject(idx, { city: e.target.value })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>Cohort</label>
                        <input
                          type="text"
                          value={proj.cohort}
                          onChange={(e) =>
                            updateCuratedProject(idx, {
                              cohort: e.target.value,
                            })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>Track</label>
                        <select
                          value={proj.track}
                          onChange={(e) =>
                            updateCuratedProject(idx, {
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
                        <label className={ADMIN_LABEL_CLASS}>Stage</label>
                        <select
                          value={proj.stage}
                          onChange={(e) =>
                            updateCuratedProject(idx, {
                              stage: e.target.value as ProjectStage,
                            })
                          }
                          className={ADMIN_INPUT_CLASS}
                        >
                          {STAGE_OPTIONS.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>
                          Grant / Status Badge
                        </label>
                        <input
                          type="text"
                          value={proj.grantStatus}
                          onChange={(e) =>
                            updateCuratedProject(idx, {
                              grantStatus: e.target.value,
                            })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>
                          Summary (Directory Card)
                        </label>
                        <textarea
                          rows={3}
                          value={proj.summary}
                          onChange={(e) =>
                            updateCuratedProject(idx, {
                              summary: e.target.value,
                            })
                          }
                          className={ADMIN_TEXTAREA_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>
                          Conventional Approach
                        </label>
                        <textarea
                          rows={3}
                          value={proj.conventionalApproach}
                          onChange={(e) =>
                            updateCuratedProject(idx, {
                              conventionalApproach: e.target.value,
                            })
                          }
                          className={ADMIN_TEXTAREA_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>
                          Reimagined Approach
                        </label>
                        <textarea
                          rows={3}
                          value={proj.reimaginedApproach}
                          onChange={(e) =>
                            updateCuratedProject(idx, {
                              reimaginedApproach: e.target.value,
                            })
                          }
                          className={ADMIN_TEXTAREA_CLASS}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>
                          Endorsements
                        </label>
                        <input
                          type="number"
                          min={0}
                          value={proj.endorsements}
                          onChange={(e) =>
                            updateCuratedProject(idx, {
                              endorsements: Math.max(
                                0,
                                Number(e.target.value) || 0
                              ),
                            })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>
                          Optional Image URL / Path
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={proj.image ?? ''}
                            onChange={(e) =>
                              updateCuratedProject(idx, {
                                image: e.target.value || undefined,
                              })
                            }
                            className={ADMIN_INPUT_CLASS}
                          />
                          <select
                            aria-label="Preset project image"
                            value=""
                            onChange={(e) => {
                              if (e.target.value) {
                                updateCuratedProject(idx, {
                                  image: e.target.value,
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
                      <div>
                        <label className={ADMIN_LABEL_CLASS}>
                          Image Caption
                        </label>
                        <input
                          type="text"
                          value={proj.imageCaption ?? ''}
                          onChange={(e) =>
                            updateCuratedProject(idx, {
                              imageCaption: e.target.value || undefined,
                            })
                          }
                          className={ADMIN_INPUT_CLASS}
                        />
                      </div>
                    </div>

                    {/* 3 Metrics */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[0, 1, 2].map((mIdx) => {
                        const m = proj.metrics[mIdx] ?? { label: '', value: '' };
                        return (
                          <div
                            key={mIdx}
                            className="p-3 rounded-lg border border-white/10 bg-black/20 space-y-2"
                          >
                            <input
                              type="text"
                              placeholder={`Metric ${mIdx + 1} Label`}
                              value={m.label}
                              onChange={(e) => {
                                const nextMetrics = [...proj.metrics];
                                nextMetrics[mIdx] = {
                                  ...m,
                                  label: e.target.value,
                                };
                                updateCuratedProject(idx, {
                                  metrics: nextMetrics,
                                });
                              }}
                              className={ADMIN_INPUT_CLASS}
                            />
                            <input
                              type="text"
                              placeholder={`Metric ${mIdx + 1} Value`}
                              value={m.value}
                              onChange={(e) => {
                                const nextMetrics = [...proj.metrics];
                                nextMetrics[mIdx] = {
                                  ...m,
                                  value: e.target.value,
                                };
                                updateCuratedProject(idx, {
                                  metrics: nextMetrics,
                                });
                              }}
                              className={ADMIN_INPUT_CLASS}
                            />
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex justify-end">
                      {confirmDeleteCurated === proj.id ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              onChange({
                                ...draft,
                                projects: draft.projects.filter(
                                  (_, i) => i !== idx
                                ),
                              });
                              setConfirmDeleteCurated(null);
                            }}
                            className={ADMIN_DANGER_BTN_CLASS}
                          >
                            Confirm Delete Project
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteCurated(null)}
                            className={ADMIN_SECONDARY_BTN_CLASS}
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteCurated(proj.id)}
                          className={ADMIN_DANGER_BTN_CLASS}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove Showcase Project</span>
                        </button>
                      )}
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
