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
  RsvpInput,
  TournamentProject,
} from '../types';
import { getRemainingSeats, validateRsvp } from '../utils/gerLogic';
import { ResilientImage } from './ResilientImage';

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#0a0a0f] border border-white/15 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-[0_32px_90px_rgba(0,0,0,0.9)]">
        <div className="sticky top-0 z-10 bg-[#0a0a0f]/95 backdrop-blur-md border-b border-white/10 px-6 py-4 flex items-center justify-between gap-4">
          <div className="text-xs text-zinc-400">
            <span className="font-semibold text-white">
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
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-zinc-400 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h2
              id="project-detail-title"
              className="font-serif text-2xl sm:text-3xl font-medium text-white"
            >
              {project.title}
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400">
              {project.founder} · {project.institution} · {project.city}
            </p>
          </div>

          {project.image && (
            <figure>
              <div className="overflow-hidden rounded-lg border border-white/10 bg-[#0d0d14] aspect-[16/9] max-h-60">
                <ResilientImage
                  src={project.image}
                  alt={project.title}
                  fallbackTitle={project.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              {project.imageCaption && (
                <figcaption className="mt-2 text-xs text-zinc-500 italic">
                  {project.imageCaption}
                </figcaption>
              )}
            </figure>
          )}

          <p className="text-sm leading-relaxed text-zinc-300">
            {project.summary}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-white/10">
            <div>
              <h3 className="text-xs font-semibold text-zinc-500">
                {t.modals.conventionalApproach}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {project.conventionalApproach}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-white">
                {t.modals.reimaginedApproach}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                {project.reimaginedApproach}
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-3 gap-4 pt-5 border-t border-white/10">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="text-xs text-zinc-500">{metric.label}</dt>
                <dd className="mt-1 font-mono text-lg font-medium text-white tabular-nums">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-zinc-500">
              {t.modals.status}{' '}
              <span className="font-medium text-zinc-200">
                {project.grantStatus}
              </span>
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleEndorse(project)}
                aria-pressed={isEndorsed}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-full border transition-colors cursor-pointer tabular-nums ${
                  isEndorsed
                    ? 'bg-white text-zinc-950 border-white font-semibold'
                    : 'bg-white/[0.04] border-white/15 text-zinc-100 hover:border-white/40'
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
                className="px-5 py-2 text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-200 rounded-full transition-colors cursor-pointer"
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rsvp-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#0a0a0f] border border-white/15 rounded-2xl max-w-lg w-full shadow-[0_32px_90px_rgba(0,0,0,0.9)]">
        <div className="border-b border-white/10 px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-zinc-400">
              {getEventCategoryLabel(event.category, lang)} · {event.dateLabel}
            </p>
            <h2
              id="rsvp-modal-title"
              className="font-serif text-xl font-medium text-white mt-0.5"
            >
              {t.modals.rsvpHeading}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modals.cancel}
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-zinc-400 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={(e) => void handleSubmit(e)}
          noValidate
          className="p-6 space-y-4"
        >
          <div className="pb-3 border-b border-white/10">
            <p className="text-sm font-semibold text-white">{event.title}</p>
            <p className="text-xs text-zinc-400 mt-1 tabular-nums">
              {event.venue}, {event.city} ·{' '}
              {t.modals.seatsRemaining(remainingSeats)}
            </p>
          </div>

          {!user && (
            <div className="p-3.5 bg-white/[0.04] border border-white/10 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-zinc-300">
                {t.modals.signInRequiredRsvp}
              </p>
              <button
                type="button"
                onClick={() => void onSignIn()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-zinc-950 bg-white hover:bg-zinc-200 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.utility.signIn}</span>
              </button>
            </div>
          )}

          {submitError && (
            <p className="text-xs text-red-400 font-medium">{submitError}</p>
          )}

          {errors.capacity && (
            <p className="text-xs text-red-400 font-medium">{errors.capacity}</p>
          )}

          <div>
            <label
              htmlFor="rsvp-name"
              className="block text-xs font-medium text-zinc-300 mb-1.5"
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
              className="w-full px-3.5 py-2.5 text-sm bg-[#0f0f16] border border-white/15 rounded-md text-zinc-100 placeholder:text-zinc-500"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-red-400">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="rsvp-email"
              className="block text-xs font-medium text-zinc-300 mb-1.5"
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
              className="w-full px-3.5 py-2.5 text-sm bg-[#0f0f16] border border-white/15 rounded-md text-zinc-100 placeholder:text-zinc-500"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-400">{errors.email}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="rsvp-school"
                className="block text-xs font-medium text-zinc-300 mb-1.5"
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
                className="w-full px-3.5 py-2.5 text-sm bg-[#0f0f16] border border-white/15 rounded-md text-zinc-100 placeholder:text-zinc-500"
              />
              {errors.schoolOrOrg && (
                <p className="mt-1 text-xs text-red-400">{errors.schoolOrOrg}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="rsvp-role"
                className="block text-xs font-medium text-zinc-300 mb-1.5"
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
                className="w-full px-3.5 py-2.5 text-sm bg-[#0f0f16] border border-white/15 rounded-md text-zinc-100"
              >
                {RSVP_ROLES.map((role) => (
                  <option key={role} value={role}>
                    {t.rsvpRoles[role]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="text-xs text-zinc-500">{t.modals.privacyNote}</p>

          <div className="pt-3 border-t border-white/10 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-zinc-300 bg-white/[0.04] border border-white/15 hover:border-white/40 rounded-full transition-colors cursor-pointer"
            >
              {t.modals.cancel}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2 text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-200 disabled:opacity-60 rounded-full transition-colors cursor-pointer"
            >
              {submitting ? t.modals.confirming : t.modals.confirmSeat}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
