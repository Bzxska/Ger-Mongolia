import type {
  EventCategoryFilter,
  GerEvent,
  MentorApplicationInput,
  PageId,
  PitchSubmissionInput,
  RsvpInput,
  TournamentProject,
  TrackFilter,
} from '../types';

const VALID_PAGES: readonly PageId[] = [
  'home',
  'programs',
  'tournament',
  'projects',
  'events',
  'impact',
];

export function parsePageFromHash(hash: string): PageId {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if ((VALID_PAGES as readonly string[]).includes(cleaned)) {
    return cleaned as PageId;
  }
  return 'home';
}

export function getHashForPage(page: PageId): string {
  return page === 'home' ? '#home' : `#${page}`;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function filterProjects(
  projects: TournamentProject[],
  track: TrackFilter,
  searchQuery: string
): TournamentProject[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesTrack = track === 'All' || project.track === track;
    if (!matchesTrack) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      project.title,
      project.founder,
      project.institution,
      project.city,
      project.track,
      project.conventionalApproach,
      project.reimaginedApproach,
      project.summary,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function filterEvents(
  events: GerEvent[],
  category: EventCategoryFilter
): GerEvent[] {
  if (category === 'All') {
    return events;
  }
  return events.filter((event) => event.category === category);
}

export function getRemainingSeats(event: GerEvent, isUserRegistered: boolean): number {
  const effectiveTaken = event.seatsTaken + (isUserRegistered ? 1 : 0);
  return Math.max(0, event.capacity - effectiveTaken);
}

export interface PitchValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof PitchSubmissionInput, string>>;
}

export function validatePitchSubmission(
  input: PitchSubmissionInput
): PitchValidationResult {
  const errors: Partial<Record<keyof PitchSubmissionInput, string>> = {};

  if (input.title.trim().length < 3) {
    errors.title = 'Enter a project or organization name (at least 3 characters).';
  }
  if (input.founder.trim().length < 2) {
    errors.founder = 'Enter the founder or team lead name.';
  }
  if (input.institution.trim().length < 2) {
    errors.institution = 'Enter your school, university, or independent studio.';
  }
  if (input.city.trim().length < 2) {
    errors.city = 'Specify your city or aimag (e.g., Ulaanbaatar, Darkhan).';
  }
  if (input.conventionalApproach.trim().length < 20) {
    errors.conventionalApproach =
      'Describe how this is normally done in at least 20 characters.';
  }
  if (input.reimaginedApproach.trim().length < 25) {
    errors.reimaginedApproach =
      'Explain what you are changing in content, style, or delivery (at least 25 characters).';
  }
  if (!isValidEmail(input.email)) {
    errors.email = 'Enter a valid email address so our selection committee can reply.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createProjectEntry(
  input: PitchSubmissionInput,
  existingIds: string[]
): TournamentProject {
  const baseSlug = input.title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'student-pitch';

  let candidateId = `proj-${baseSlug}`;
  let suffix = 2;
  const existingSet = new Set(existingIds);
  while (existingSet.has(candidateId)) {
    candidateId = `proj-${baseSlug}-${suffix}`;
    suffix += 1;
  }

  const trimmedReimagined = input.reimaginedApproach.trim();

  return {
    id: candidateId,
    title: input.title.trim(),
    founder: input.founder.trim(),
    institution: input.institution.trim(),
    city: input.city.trim(),
    track: input.track,
    cohort: 'Winter 2026 Applicant',
    stage: input.stage,
    conventionalApproach: input.conventionalApproach.trim(),
    reimaginedApproach: trimmedReimagined,
    summary: trimmedReimagined,
    metrics: [
      { label: 'Track', value: input.track },
      { label: 'Stage', value: input.stage },
      { label: 'Cohort', value: 'Winter 2026' },
    ],
    grantStatus: 'Under Cohort 05 Review',
    endorsements: 1,
  };
}

export interface RsvpValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof RsvpInput | 'capacity', string>>;
}

export function validateRsvp(
  input: RsvpInput,
  remainingSeats: number
): RsvpValidationResult {
  const errors: Partial<Record<keyof RsvpInput | 'capacity', string>> = {};

  if (remainingSeats <= 0) {
    errors.capacity = 'This event is currently at full capacity.';
  }
  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name.';
  }
  if (!isValidEmail(input.email)) {
    errors.email = 'Enter a valid email address for your seat confirmation.';
  }
  if (input.schoolOrOrg.trim().length < 2) {
    errors.schoolOrOrg = 'Enter your school, university, or organization.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface MentorValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof MentorApplicationInput, string>>;
}

export function validateMentorApplication(
  input: MentorApplicationInput
): MentorValidationResult {
  const errors: Partial<Record<keyof MentorApplicationInput, string>> = {};

  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name.';
  }
  if (!isValidEmail(input.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (input.organization.trim().length < 2) {
    errors.organization = 'Enter your company, school, or organization.';
  }
  if (input.note.trim().length < 15) {
    errors.note = 'Share a short note on how you would like to support students (at least 15 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function toggleEndorsement(
  endorsedIds: string[],
  projectId: string
): { nextEndorsedIds: string[]; delta: 1 | -1 } {
  const exists = endorsedIds.includes(projectId);
  if (exists) {
    return {
      nextEndorsedIds: endorsedIds.filter((id) => id !== projectId),
      delta: -1,
    };
  }
  return {
    nextEndorsedIds: [...endorsedIds, projectId],
    delta: 1,
  };
}
