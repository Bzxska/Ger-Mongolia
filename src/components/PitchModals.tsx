import { useEffect, useState, type FormEvent } from 'react';
import { ThumbsUp, X } from 'lucide-react';
import type {
  GerEvent,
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

interface ProjectDetailModalProps {
  project: TournamentProject | null;
  isEndorsed: boolean;
  onClose: () => void;
  onToggleEndorse: (projectId: string) => void;
}

export function ProjectDetailModal({
  project,
  isEndorsed,
  onClose,
  onToggleEndorse,
}: ProjectDetailModalProps) {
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
            <span className="font-semibold text-blue-700">{project.track}</span>
            <span aria-hidden="true"> · </span>
            <span>{project.cohort}</span>
            <span aria-hidden="true"> · </span>
            <span>{project.stage}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close pitch brief"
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

          <p className="text-sm leading-relaxed text-slate-700">{project.summary}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-slate-200">
            <div>
              <h3 className="text-xs font-semibold text-slate-500">
                Conventional Approach
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {project.conventionalApproach}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-blue-800">
                Reimagined Content & Style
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
              Status: <span className="font-medium text-slate-900">{project.grantStatus}</span>
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleEndorse(project.id)}
                aria-pressed={isEndorsed}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-md border transition-colors cursor-pointer tabular-nums ${
                  isEndorsed
                    ? 'bg-blue-50 border-blue-200 text-blue-800'
                    : 'bg-white border-slate-300 text-slate-900 hover:border-slate-900'
                }`}
              >
                <ThumbsUp className="w-4 h-4" aria-hidden="true" />
                <span>{isEndorsed ? 'Endorsed' : 'Endorse Project'}</span>
                <span className="font-mono">{project.endorsements}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-white bg-slate-950 hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
              >
                Done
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
  onClose: () => void;
  onSubmitPitch: (input: PitchSubmissionInput) => void;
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
  onClose,
  onSubmitPitch,
}: SubmitPitchModalProps) {
  const [form, setForm] = useState<PitchSubmissionInput>(EMPTY_PITCH_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof PitchSubmissionInput, string>>
  >({});

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validation = validatePitchSubmission(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    onSubmitPitch(form);
    setForm(EMPTY_PITCH_FORM);
    setErrors({});
    onClose();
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
              Ger Foundry · Cohort 05 Application
            </p>
            <h2
              id="submit-pitch-title"
              className="font-serif text-xl sm:text-2xl font-medium text-slate-950"
            >
              Submit Your Student Pitch
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close pitch application form"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-slate-950 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-5">
          <p className="text-sm text-slate-600">
            Tell us about your project or student organization—especially how your
            content, pedagogy, engineering, or delivery style breaks away from the
            conventional approach.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="pitch-title"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                Project or Venture Name
              </label>
              <input
                id="pitch-title"
                type="text"
                value={form.title}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, title: e.target.value }))
                }
                placeholder="e.g. Steppe Socratic Math Center"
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
                Founder or Team Lead
              </label>
              <input
                id="pitch-founder"
                type="text"
                value={form.founder}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, founder: e.target.value }))
                }
                placeholder="e.g. Temuulen Batbold"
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
                School or University
              </label>
              <input
                id="pitch-institution"
                type="text"
                value={form.institution}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, institution: e.target.value }))
                }
                placeholder="e.g. National University of Mongolia"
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
                City or Aimag
              </label>
              <input
                id="pitch-city"
                type="text"
                value={form.city}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, city: e.target.value }))
                }
                placeholder="Ulaanbaatar, Darkhan, Erdenet..."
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
                Tournament Track
              </label>
              <select
                id="pitch-track"
                value={form.track}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, track: e.target.value as Track }))
                }
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white text-slate-900"
              >
                {TRACK_OPTIONS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="pitch-stage"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                Current Stage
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
                {STAGE_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="pitch-email"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                Contact Email
              </label>
              <input
                id="pitch-email"
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }
                placeholder="you@school.edu.mn"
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
              How is this typically done today? (Conventional Approach)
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
              placeholder="e.g. Most local centers rely on large lecture classes and rote test worksheets..."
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
              How are you approaching it differently? (Content, Style, or Delivery)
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
              placeholder="e.g. We teach in 6-student Socratic project pods where learners build working software and mentor younger peers..."
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400"
            />
            {errors.reimaginedApproach && (
              <p className="mt-1 text-xs text-red-700">
                {errors.reimaginedApproach}
              </p>
            )}
          </div>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:border-slate-900 rounded-md transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors cursor-pointer"
            >
              Publish Pitch to Directory
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface EventRsvpModalProps {
  event: GerEvent | null;
  onClose: () => void;
  onConfirmRsvp: (eventId: string, input: RsvpInput) => void;
}

const EMPTY_RSVP_FORM: RsvpInput = {
  fullName: '',
  email: '',
  schoolOrOrg: '',
  role: 'Student',
};

export function EventRsvpModal({
  event,
  onClose,
  onConfirmRsvp,
}: EventRsvpModalProps) {
  const [form, setForm] = useState<RsvpInput>(EMPTY_RSVP_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof RsvpInput | 'capacity', string>>
  >({});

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

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!event) return;
    const validation = validateRsvp(form, remainingSeats);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    onConfirmRsvp(event.id, form);
    setForm(EMPTY_RSVP_FORM);
    setErrors({});
    onClose();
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
              {event.category} · {event.dateLabel}
            </p>
            <h2
              id="rsvp-modal-title"
              className="font-serif text-xl font-medium text-slate-950 mt-0.5"
            >
              Reserve Your Seat
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation modal"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-slate-950 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
          <div className="pb-3 border-b border-slate-100">
            <p className="text-sm font-semibold text-slate-900">{event.title}</p>
            <p className="text-xs text-slate-500 mt-1 tabular-nums">
              {event.venue}, {event.city} · {remainingSeats} seats remaining
            </p>
          </div>

          {errors.capacity && (
            <p className="text-xs text-red-700 font-medium">{errors.capacity}</p>
          )}

          <div>
            <label
              htmlFor="rsvp-name"
              className="block text-xs font-medium text-slate-700 mb-1.5"
            >
              Full Name
            </label>
            <input
              id="rsvp-name"
              type="text"
              value={form.fullName}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, fullName: e.target.value }))
              }
              placeholder="e.g. Khulan Ganbaatar"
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
              Email Address
            </label>
            <input
              id="rsvp-email"
              type="email"
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
              placeholder="khulan@student.mn"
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
                School or Organization
              </label>
              <input
                id="rsvp-school"
                type="text"
                value={form.schoolOrOrg}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, schoolOrOrg: e.target.value }))
                }
                placeholder="e.g. MUST / School No. 1"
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
                Attendee Role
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
                <option value="Student">Student</option>
                <option value="Educator">Educator</option>
                <option value="Founder / Mentor">Founder / Mentor</option>
                <option value="Community Guest">Community Guest</option>
              </select>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:border-slate-900 rounded-md transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors cursor-pointer"
            >
              Confirm Seat
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
