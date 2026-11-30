import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { TESTIMONIALS } from '../data/seedData';
import type { MentorApplicationInput, Track } from '../types';
import { validateMentorApplication } from '../utils/gerLogic';

interface ImpactSectionProps {
  mentorSubmissionCount: number;
  onMentorSubmitted: (input: MentorApplicationInput) => void;
}

const TRACK_OPTIONS: Track[] = [
  'Education',
  'Business',
  'Engineering',
  'Software',
  'Social Impact',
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
  mentorSubmissionCount,
  onMentorSubmitted,
}: ImpactSectionProps) {
  const [form, setForm] = useState<MentorApplicationInput>(INITIAL_MENTOR_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof MentorApplicationInput, string>>
  >({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validation = validateMentorApplication(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    onMentorSubmitted(form);
    setSubmittedName(form.fullName.trim());
    setForm(INITIAL_MENTOR_FORM);
  }

  return (
    <section id="impact" className="bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wide text-blue-700">
            Community Outcomes · Founders & Mentors
          </p>
          <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-slate-950">
            Built with Mongolian founders, engineers, and educators who stay involved.
          </h1>
        </div>

        {/* Attributable Testimonials with concrete outcomes */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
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
                  Outcome: {item.outcome}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Volunteer / Mentor / Partner Form */}
        <div className="mt-16 pt-14 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-medium tracking-wide text-blue-700">
              Join the Mentor & Speaker Network
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-slate-950">
              Speak at a session, judge Demo Day, or advise a student cohort.
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Ger Mongolia is an independent non-profit supported by local engineers,
              university alumni, and diaspora professionals. We ask mentors for concrete,
              practical time: one speaker talk, a Saturday lab, or one hour a week of
              cohort office hours.
            </p>
            <dl className="pt-4 border-t border-slate-200 grid grid-cols-2 gap-6">
              <div>
                <dt className="text-xs text-slate-500">Active Mentors</dt>
                <dd className="mt-1 font-mono text-2xl font-medium text-slate-950 tabular-nums">
                  {42 + mentorSubmissionCount}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Partner Aimags</dt>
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
                  <span>Mentor interest recorded</span>
                </div>
                <h4 className="font-serif text-2xl text-slate-950">
                  Thank you, {submittedName}.
                </h4>
                <p className="text-sm leading-relaxed text-slate-600 max-w-lg">
                  Our Ulaanbaatar program coordinators have logged your details and will
                  match you with the upcoming Winter 2026 Speaker Series or Cohort 05
                  office hours schedule.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedName(null)}
                  className="px-4 py-2 text-sm font-medium text-slate-900 bg-white border border-slate-300 hover:border-slate-900 rounded-md transition-colors cursor-pointer"
                >
                  Submit Another Nomination
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="mentor-name"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="mentor-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      placeholder="e.g. Batbayar Enkhbold"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="mentor-email"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="mentor-email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="name@organization.mn"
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
                      Organization
                    </label>
                    <input
                      id="mentor-org"
                      type="text"
                      value={form.organization}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, organization: e.target.value }))
                      }
                      placeholder="Company or University"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400"
                    />
                    {errors.organization && (
                      <p className="mt-1 text-xs text-red-700">{errors.organization}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="mentor-expertise"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Primary Field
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
                      {TRACK_OPTIONS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="mentor-contribution"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      How You Can Help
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
                      <option value="Weekly Office Hours">Weekly Office Hours</option>
                      <option value="Speaker Series">Speaker Series</option>
                      <option value="Tournament Judge">Tournament Judge</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="mentor-note"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Topics or Experience You Would Share
                  </label>
                  <textarea
                    id="mentor-note"
                    rows={3}
                    value={form.note}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, note: e.target.value }))
                    }
                    placeholder="Briefly describe the technical, pedagogical, or venture topics you can advise students on..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400"
                  />
                  {errors.note && (
                    <p className="mt-1 text-xs text-red-700">{errors.note}</p>
                  )}
                </div>

                <div className="flex items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-slate-500">
                    Open to Ulaanbaatar, regional, and international Mongolian mentors.
                  </p>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-950 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Join Mentor Network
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
