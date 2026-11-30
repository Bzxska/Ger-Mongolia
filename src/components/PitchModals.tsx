import { useEffect, useState, type FormEvent } from 'react';
import { LogIn, ThumbsUp, X } from 'lucide-react';
import {
  getEventCategoryLabel,
  getStageLabel,
  getTrackLabel,
  UI_COPY,
} from '../i18n/translations';
import type {
  AuthUserSummary,
  GerEvent,
  Language,
  PitchSubmissionInput,
  ProjectStage,
  RsvpInput,
  TournamentProject,
  Track,
} from '../types';
import {
  getRemainingSeats,
  validatePitchSubmission,
  validateRsvp,
} from '../utils/gerLogic';
import { ResilientImage } from './ResilientImage';

const TRACK_OPTIONS: Track[] = [
  'Education',
  'Business',
  'Engineering',
  'Software',
  'Social Impact',
];

const STAGE_OPTIONS: ProjectStage[] = [
  'Idea & Prototype',
  'Running Pilot',
  'Active Organization',
];

const RSVP_ROLES: RsvpInput['role'][] = [
  'Student',
  'Educator',
  'Founder / Mentor',
  'Community Guest',
];

interface ProjectDetailModalProps {
  lang: Language;
  project: TournamentProject | null;
  isEndorsed: boolean;
  onClose: () => void;
  onToggleEndorse: (project: TournamentProject) => void;
}

export function ProjectDetailModal({
  lang,
  project,
  isEndorsed,
  onClose,
  onToggleEndorse,
}: ProjectDetailModalProps) {
  const t = UI_COPY[lang];

  useEffect(() => {
    if (!project) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-slate-200 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div className="text-xs text-slate-500">
            <span className="font-semibold text-blue-700">
              {getTrackLabel(project.track, lang)}
            </span>
            <span aria-hidden="true"> · </span>
            <span>{project.cohort}</span>
            <span aria-hidden="true"> · </span>
            <span>{getStageLabel(project.stage, lang)}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modals.closeBrief}
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-slate-950 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h2
              id="project-detail-title"
              className="font-serif text-2xl sm:text-3xl font-medium text-slate-950"
            >
              {project.title}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              {project.founder} · {project.institution} · {project.city}
            </p>
          </div>

          {project.image && (
            <figure>
              <div className="overflow-hidden rounded-md border border-slate-200 bg-slate-100 aspect-[16/9] max-h-60">
                <ResilientImage
                  src={project.image}
                  alt={project.title}
                  fallbackTitle={project.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              {project.imageCaption && (
                <figcaption className="mt-2 text-xs text-slate-500 italic">
                  {project.imageCaption}
                </figcaption>
              )}
            </figure>
          )}

          <p className="text-sm leading-relaxed text-slate-700">
            {project.summary}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-slate-200">
            <div>
              <h3 className="text-xs font-semibold text-slate-500">
                {t.modals.conventionalApproach}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {project.conventionalApproach}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-blue-800">
                {t.modals.reimaginedApproach}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-900">
                {project.reimaginedApproach}
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-3 gap-4 pt-5 border-t border-slate-200">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="text-xs text-slate-500">{metric.label}</dt>
                <dd className="mt-1 font-mono text-lg font-medium text-slate-950 tabular-nums">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              {t.modals.status}{' '}
              <span className="font-medium text-slate-900">
                {project.grantStatus}
              </span>
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleEndorse(project)}
                aria-pressed={isEndorsed}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-md border transition-colors cursor-pointer tabular-nums ${
                  isEndorsed
                    ? 'bg-blue-50 border-blue-200 text-blue-800'
                    : 'bg-white border-slate-300 text-slate-900 hover:border-slate-900'
                }`}
              >
                <ThumbsUp className="w-4 h-4" aria-hidden="true" />
                <span>
                  {isEndorsed ? t.modals.endorsed : t.modals.endorseProject}
                </span>
                <span className="font-mono">{project.endorsements}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-white bg-slate-950 hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
              >
                {t.modals.done}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface SubmitPitchModalProps {
  open: boolean;
  lang: Language;
  user: AuthUserSummary | null;
  onSignIn: () => Promise<void>;
  onClose: () => void;
  onSubmitPitch: (input: PitchSubmissionInput) => Promise<void>;
}

const EMPTY_PITCH_FORM: PitchSubmissionInput = {
  title: '',
  founder: '',
  institution: '',
  city: 'Ulaanbaatar',
  track: 'Education',
  stage: 'Idea & Prototype',
  conventionalApproach: '',
  reimaginedApproach: '',
  email: '',
};

export function SubmitPitchModal({
  open,
  lang,
  user,
  onSignIn,
  onClose,
  onSubmitPitch,
}: SubmitPitchModalProps) {
  const [form, setForm] = useState<PitchSubmissionInput>(EMPTY_PITCH_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof PitchSubmissionInput, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const t = UI_COPY[lang];

  useEffect(() => {
    if (!open || !user) return;
    setForm((prev) => ({
      ...prev,
      founder: prev.founder || user.displayName || '',
      email: prev.email || user.email || '',
    }));
  }, [open, user]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError(null);
    const validation = validatePitchSubmission(form, lang);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    if (!user) {
      setSubmitError(t.modals.signInRequiredPitch);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      await onSubmitPitch(form);
      setForm({
        ...EMPTY_PITCH_FORM,
        founder: user.displayName || '',
        email: user.email || '',
      });
      onClose();
    } catch {
      setSubmitError(t.errorBoundary.body);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="submit-pitch-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-slate-200 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-blue-700 font-semibold">
              {t.modals.pitchEyebrow}
            </p>
            <h2
              id="submit-pitch-title"
              className="font-serif text-xl sm:text-2xl font-medium text-slate-950"
            >
              {t.modals.pitchHeading}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modals.cancel}
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-slate-950 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={(e) => void handleSubmit(e)}
          noValidate
          className="p-6 sm:p-8 space-y-5"
        >
          <p className="text-sm text-slate-600">{t.modals.pitchIntro}</p>

          {!user && (
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-slate-700">
                {t.modals.signInRequiredPitch}
              </p>
              <button
                type="button"
                onClick={() => void onSignIn()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.utility.signIn}</span>
              </button>
            </div>
          )}

          {submitError && (
            <p className="text-xs text-red-700 font-medium">{submitError}</p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="pitch-title"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                {t.modals.projectTitle}
              </label>
              <input
                id="pitch-title"
                type="text"
                value={form.title}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, title: e.target.value }))
                }
                placeholder={t.modals.projectTitlePlaceholder}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400"
              />
              {errors.title && (
                <p className="mt-1 text-xs text-red-700">{errors.title}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="pitch-founder"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                {t.modals.founder}
              </label>
              <input
                id="pitch-founder"
                type="text"
                value={form.founder}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, founder: e.target.value }))
                }
                placeholder={t.modals.founderPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400"
              />
              {errors.founder && (
                <p className="mt-1 text-xs text-red-700">{errors.founder}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="pitch-institution"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                {t.modals.institution}
              </label>
              <input
                id="pitch-institution"
                type="text"
                value={form.institution}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, institution: e.target.value }))
                }
                placeholder={t.modals.institutionPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400"
              />
              {errors.institution && (
                <p className="mt-1 text-xs text-red-700">{errors.institution}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="pitch-city"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                {t.modals.city}
              </label>
              <input
                id="pitch-city"
                type="text"
                value={form.city}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, city: e.target.value }))
                }
                placeholder={t.modals.cityPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400"
              />
              {errors.city && (
                <p className="mt-1 text-xs text-red-700">{errors.city}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="pitch-track"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                {t.modals.track}
              </label>
              <select
                id="pitch-track"
                value={form.track}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, track: e.target.value as Track }))
                }
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white text-slate-900"
              >
                {TRACK_OPTIONS.map((track) => (
                  <option key={track} value={track}>
                    {getTrackLabel(track, lang)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="pitch-stage"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                {t.modals.stage}
              </label>
              <select
                id="pitch-stage"
                value={form.stage}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    stage: e.target.value as ProjectStage,
                  }))
                }
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white text-slate-900"
              >
                {STAGE_OPTIONS.map((stage) => (
                  <option key={stage} value={stage}>
                    {getStageLabel(stage, lang)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="pitch-email"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                {t.modals.contactEmail}
              </label>
              <input
                id="pitch-email"
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }
                placeholder={t.modals.contactEmailPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-700">{errors.email}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="pitch-conventional"
              className="block text-xs font-medium text-slate-700 mb-1.5"
            >
              {t.modals.conventionalQuestion}
            </label>
            <textarea
              id="pitch-conventional"
              rows={2}
              value={form.conventionalApproach}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  conventionalApproach: e.target.value,
                }))
              }
              placeholder={t.modals.conventionalPlaceholder}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400"
            />
            {errors.conventionalApproach && (
              <p className="mt-1 text-xs text-red-700">
                {errors.conventionalApproach}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="pitch-reimagined"
              className="block text-xs font-medium text-slate-700 mb-1.5"
            >
              {t.modals.reimaginedQuestion}
            </label>
            <textarea
              id="pitch-reimagined"
              rows={3}
              value={form.reimaginedApproach}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  reimaginedApproach: e.target.value,
                }))
              }
              placeholder={t.modals.reimaginedPlaceholder}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400"
            />
            {errors.reimaginedApproach && (
              <p className="mt-1 text-xs text-red-700">
                {errors.reimaginedApproach}
              </p>
            )}
          </div>

          <p className="text-xs text-slate-500">{t.modals.privacyNote}</p>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:border-slate-900 rounded-md transition-colors cursor-pointer"
            >
              {t.modals.cancel}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-md transition-colors cursor-pointer"
            >
              {submitting ? t.modals.publishing : t.modals.publishPitch}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface EventRsvpModalProps {
  event: GerEvent | null;
  lang: Language;
  user: AuthUserSummary | null;
  onSignIn: () => Promise<void>;
  onClose: () => void;
  onConfirmRsvp: (event: GerEvent, input: RsvpInput) => Promise<void>;
}

const EMPTY_RSVP_FORM: RsvpInput = {
  fullName: '',
  email: '',
  schoolOrOrg: '',
  role: 'Student',
};

export function EventRsvpModal({
  event,
  lang,
  user,
  onSignIn,
  onClose,
  onConfirmRsvp,
}: EventRsvpModalProps) {
  const [form, setForm] = useState<RsvpInput>(EMPTY_RSVP_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof RsvpInput | 'capacity', string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const t = UI_COPY[lang];

  useEffect(() => {
    if (!event || !user) return;
    setForm((prev) => ({
      ...prev,
      fullName: prev.fullName || user.displayName || '',
      email: prev.email || user.email || '',
    }));
  }, [event, user]);

  useEffect(() => {
    if (!event) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [event, onClose]);

  if (!event) return null;

  const remainingSeats = getRemainingSeats(event, false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!event) return;
    setSubmitError(null);
    const validation = validateRsvp(form, remainingSeats, lang);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    if (!user) {
      setSubmitError(t.modals.signInRequiredRsvp);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      await onConfirmRsvp(event, form);
      setForm({
        ...EMPTY_RSVP_FORM,
        fullName: user.displayName || '',
        email: user.email || '',
      });
      onClose();
    } catch {
      setSubmitError(t.errorBoundary.body);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rsvp-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-slate-200 rounded-lg max-w-lg w-full shadow-xl">
        <div className="border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-blue-700">
              {getEventCategoryLabel(event.category, lang)} · {event.dateLabel}
            </p>
            <h2
              id="rsvp-modal-title"
              className="font-serif text-xl font-medium text-slate-950 mt-0.5"
            >
              {t.modals.rsvpHeading}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modals.cancel}
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-slate-950 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={(e) => void handleSubmit(e)}
          noValidate
          className="p-6 space-y-4"
        >
          <div className="pb-3 border-b border-slate-100">
            <p className="text-sm font-semibold text-slate-900">{event.title}</p>
            <p className="text-xs text-slate-500 mt-1 tabular-nums">
              {event.venue}, {event.city} ·{' '}
              {t.modals.seatsRemaining(remainingSeats)}
            </p>
          </div>

          {!user && (
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-slate-700">
                {t.modals.signInRequiredRsvp}
              </p>
              <button
                type="button"
                onClick={() => void onSignIn()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.utility.signIn}</span>
              </button>
            </div>
          )}

          {submitError && (
            <p className="text-xs text-red-700 font-medium">{submitError}</p>
          )}

          {errors.capacity && (
            <p className="text-xs text-red-700 font-medium">{errors.capacity}</p>
          )}

          <div>
            <label
              htmlFor="rsvp-name"
              className="block text-xs font-medium text-slate-700 mb-1.5"
            >
              {t.impact.fullName}
            </label>
            <input
              id="rsvp-name"
              type="text"
              value={form.fullName}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, fullName: e.target.value }))
              }
              placeholder={t.impact.fullNamePlaceholder}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="rsvp-email"
              className="block text-xs font-medium text-slate-700 mb-1.5"
            >
              {t.impact.email}
            </label>
            <input
              id="rsvp-email"
              type="email"
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
              placeholder={t.impact.emailPlaceholder}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-700">{errors.email}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="rsvp-school"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                {t.modals.schoolOrOrg}
              </label>
              <input
                id="rsvp-school"
                type="text"
                value={form.schoolOrOrg}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, schoolOrOrg: e.target.value }))
                }
                placeholder={t.modals.schoolPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400"
              />
              {errors.schoolOrOrg && (
                <p className="mt-1 text-xs text-red-700">{errors.schoolOrOrg}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="rsvp-role"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                {t.modals.attendeeRole}
              </label>
              <select
                id="rsvp-role"
                value={form.role}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    role: e.target.value as RsvpInput['role'],
                  }))
                }
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white text-slate-900"
              >
                {RSVP_ROLES.map((role) => (
                  <option key={role} value={role}>
                    {t.rsvpRoles[role]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="text-xs text-slate-500">{t.modals.privacyNote}</p>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:border-slate-900 rounded-md transition-colors cursor-pointer"
            >
              {t.modals.cancel}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-md transition-colors cursor-pointer"
            >
              {submitting ? t.modals.confirming : t.modals.confirmSeat}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
