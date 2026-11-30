import { useEffect, useState, type FormEvent } from 'react';
import { Check, LogIn } from 'lucide-react';
import {
  getLocalizedTestimonials,
  getTrackLabel,
  UI_COPY,
} from '../i18n/translations';
import type {
  AuthUserSummary,
  Language,
  MentorApplicationInput,
  Track,
} from '../types';
import { validateMentorApplication } from '../utils/gerLogic';

interface ImpactSectionProps {
  lang: Language;
  user: AuthUserSummary | null;
  mentorSubmissionCount: number;
  onSignIn: () => Promise<void>;
  onMentorSubmitted: (input: MentorApplicationInput) => Promise<void>;
}

const TRACK_OPTIONS: Track[] = [
  'Education',
  'Business',
  'Engineering',
  'Software',
  'Social Impact',
];

const CONTRIBUTION_OPTIONS: MentorApplicationInput['contributionType'][] = [
  'Weekly Office Hours',
  'Speaker Series',
  'Tournament Judge',
];

const INITIAL_MENTOR_FORM: MentorApplicationInput = {
  fullName: '',
  email: '',
  organization: '',
  expertise: 'Education',
  contributionType: 'Weekly Office Hours',
  note: '',
};

export function ImpactSection({
  lang,
  user,
  mentorSubmissionCount,
  onSignIn,
  onMentorSubmitted,
}: ImpactSectionProps) {
  const [form, setForm] = useState<MentorApplicationInput>(INITIAL_MENTOR_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof MentorApplicationInput, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const t = UI_COPY[lang];
  const testimonials = getLocalizedTestimonials(lang);

  useEffect(() => {
    if (!user) return;
    setForm((prev) => ({
      ...prev,
      fullName: prev.fullName || user.displayName || '',
      email: prev.email || user.email || '',
    }));
  }, [user]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError(null);
    const validation = validateMentorApplication(form, lang);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    if (!user) {
      setSubmitError(t.impact.signInToApply);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      await onMentorSubmitted(form);
      setSubmittedName(form.fullName.trim());
      setForm({
        ...INITIAL_MENTOR_FORM,
        fullName: user.displayName || '',
        email: user.email || '',
      });
    } catch {
      setSubmitError(t.errorBoundary.body);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="impact" className="bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wide text-blue-700">
            {t.impact.eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-slate-950">
            {t.impact.heading}
          </h1>
        </div>

        {/* Attributable Testimonials with concrete outcomes */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <figure
              key={item.id}
              className="bg-slate-50 border border-slate-200 rounded-lg p-7 flex flex-col justify-between"
            >
              <blockquote className="text-sm leading-relaxed text-slate-700">
                “{item.quote}”
              </blockquote>

              <figcaption className="mt-6 pt-5 border-t border-slate-200 space-y-1">
                <p className="font-serif text-base font-medium text-slate-950">
                  {item.name}
                </p>
                <p className="text-xs text-slate-600">
                  {item.role} · {item.organization}
                </p>
                <p className="pt-2 text-xs font-medium text-blue-800">
                  {t.impact.outcomeLabel} {item.outcome}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Volunteer / Mentor / Partner Form */}
        <div className="mt-16 pt-14 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-medium tracking-wide text-blue-700">
              {t.impact.mentorEyebrow}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-slate-950">
              {t.impact.mentorHeading}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              {t.impact.mentorBody}
            </p>
            <dl className="pt-4 border-t border-slate-200 grid grid-cols-2 gap-6">
              <div>
                <dt className="text-xs text-slate-500">
                  {t.impact.activeMentors}
                </dt>
                <dd className="mt-1 font-mono text-2xl font-medium text-slate-950 tabular-nums">
                  {42 + mentorSubmissionCount}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">
                  {t.impact.partnerAimags}
                </dt>
                <dd className="mt-1 font-mono text-2xl font-medium text-slate-950 tabular-nums">
                  6
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-lg p-6 sm:p-8">
            {submittedName ? (
              <div className="py-6 space-y-4">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>{t.impact.recordedLabel}</span>
                </div>
                <h3 className="font-serif text-2xl text-slate-950">
                  {t.impact.thankYou(submittedName)}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 max-w-lg">
                  {t.impact.recordedBody}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedName(null)}
                  className="px-4 py-2 text-sm font-medium text-slate-900 bg-white border border-slate-300 hover:border-slate-900 rounded-md transition-colors cursor-pointer"
                >
                  {t.impact.submitAnother}
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => void handleSubmit(e)}
                noValidate
                className="space-y-5"
              >
                {!user && (
                  <div className="p-4 bg-white border border-slate-200 rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-xs text-slate-700">
                      {t.impact.signInToApply}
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
                  <p className="text-xs text-red-700 font-medium">
                    {submitError}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="mentor-name"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      {t.impact.fullName}
                    </label>
                    <input
                      id="mentor-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      placeholder={t.impact.fullNamePlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-700">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="mentor-email"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      {t.impact.email}
                    </label>
                    <input
                      id="mentor-email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder={t.impact.emailPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="mentor-org"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      {t.impact.organization}
                    </label>
                    <input
                      id="mentor-org"
                      type="text"
                      value={form.organization}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          organization: e.target.value,
                        }))
                      }
                      placeholder={t.impact.organizationPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400"
                    />
                    {errors.organization && (
                      <p className="mt-1 text-xs text-red-700">
                        {errors.organization}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="mentor-expertise"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      {t.impact.expertise}
                    </label>
                    <select
                      id="mentor-expertise"
                      value={form.expertise}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          expertise: e.target.value as Track,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900"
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
                      htmlFor="mentor-contribution"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      {t.impact.contribution}
                    </label>
                    <select
                      id="mentor-contribution"
                      value={form.contributionType}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          contributionType: e.target
                            .value as MentorApplicationInput['contributionType'],
                        }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900"
                    >
                      {CONTRIBUTION_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {t.contributionTypes[opt]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="mentor-note"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    {t.impact.topics}
                  </label>
                  <textarea
                    id="mentor-note"
                    rows={3}
                    value={form.note}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, note: e.target.value }))
                    }
                    placeholder={t.impact.topicsPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400"
                  />
                  {errors.note && (
                    <p className="mt-1 text-xs text-red-700">{errors.note}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-slate-500">{t.impact.footerNote}</p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-950 hover:bg-slate-800 disabled:opacity-60 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {submitting ? t.impact.submitting : t.impact.submitCta}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
