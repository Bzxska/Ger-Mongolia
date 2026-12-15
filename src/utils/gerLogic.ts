import type {
  EventCategoryFilter,
  GerEvent,
  Language,
  LiveEventStat,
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
  'admin',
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

export function parseStoredLanguage(value: string | null | undefined): Language {
  return value === 'mn' ? 'mn' : 'en';
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  return trimmed.length >= 5 && trimmed.length <= 160 && EMAIL_REGEX.test(trimmed);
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

export function filterMiniWorkshops<T extends { track: TrackFilter }>(
  workshops: T[],
  track: TrackFilter
): T[] {
  if (track === 'All') {
    return workshops;
  }
  return workshops.filter((workshop) => workshop.track === track);
}

export function mergeEventsWithLiveStats<T extends GerEvent>(
  seedEvents: T[],
  liveStats: Record<string, LiveEventStat>
): T[] {
  return seedEvents.map((event) => {
    const live = liveStats[event.id];
    if (!live) {
      return { ...event, hasLiveStat: false };
    }
    return {
      ...event,
      capacity: live.capacity,
      seatsTaken: live.seatsTaken,
      hasLiveStat: true,
    };
  });
}

export function getRemainingSeats(
  event: GerEvent,
  isUserRegistered: boolean
): number {
  // When eventStats is live from Firestore, seatsTaken already includes the user's RSVP.
  const localDelta = event.hasLiveStat ? 0 : isUserRegistered ? 1 : 0;
  const effectiveTaken = event.seatsTaken + localDelta;
  return Math.max(0, event.capacity - effectiveTaken);
}

export function generatePitchSlugId(
  title: string,
  existingIds: string[],
  suffixToken?: string
): string {
  const baseSlug =
    title
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 48) || 'student-pitch';

  const existingSet = new Set(existingIds);
  let candidateId = suffixToken
    ? `proj-${baseSlug}-${suffixToken}`
    : `proj-${baseSlug}`;
  let suffix = 2;
  while (existingSet.has(candidateId)) {
    candidateId = `proj-${baseSlug}-${suffix}`;
    suffix += 1;
  }
  return candidateId.slice(0, 120);
}

export interface PitchValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof PitchSubmissionInput, string>>;
}

export function validatePitchSubmission(
  input: PitchSubmissionInput,
  lang: Language = 'en'
): PitchValidationResult {
  const errors: Partial<Record<keyof PitchSubmissionInput, string>> = {};
  const mn = lang === 'mn';

  if (input.title.trim().length < 3 || input.title.trim().length > 120) {
    errors.title = mn
      ? 'Төсөл эсвэл байгууллагын нэрийг 3–120 тэмдэгтээр оруулна уу.'
      : 'Enter a project or organization name (3–120 characters).';
  }
  if (input.founder.trim().length < 2 || input.founder.trim().length > 100) {
    errors.founder = mn
      ? 'Үүсгэн байгуулагч эсвэл багийн ахлагчийн нэрийг оруулна уу.'
      : 'Enter the founder or team lead name (2–100 characters).';
  }
  if (input.institution.trim().length < 2 || input.institution.trim().length > 120) {
    errors.institution = mn
      ? 'Сургууль, их сургууль эсвэл бие даасан студийн нэрийг оруулна уу.'
      : 'Enter your school, university, or independent studio.';
  }
  if (input.city.trim().length < 2 || input.city.trim().length > 60) {
    errors.city = mn
      ? 'Хот эсвэл аймгаа бичнэ үү (жишээ нь: Улаанбаатар, Дархан).'
      : 'Specify your city or aimag (e.g., Ulaanbaatar, Darkhan).';
  }
  if (
    input.conventionalApproach.trim().length < 20 ||
    input.conventionalApproach.trim().length > 600
  ) {
    errors.conventionalApproach = mn
      ? 'Одоогийн уламжлалт арга барилыг дор хаяж 20 тэмдэгтээр тайлбарлана уу.'
      : 'Describe how this is normally done in 20–600 characters.';
  }
  if (
    input.reimaginedApproach.trim().length < 25 ||
    input.reimaginedApproach.trim().length > 800
  ) {
    errors.reimaginedApproach = mn
      ? 'Агуулга, хэв маяг эсвэл хүргэлтийг хэрхэн өөрөөр хийж буйгаа дор хаяж 25 тэмдэгтээр бичнэ үү.'
      : 'Explain what you are changing in content, style, or delivery (25–800 characters).';
  }
  if (!isValidEmail(input.email)) {
    errors.email = mn
      ? 'Сонгон шалгаруулалтын хороо холбогдох боломжтой хүчинтэй и-мэйл оруулна уу.'
      : 'Enter a valid email address so our selection committee can reply.';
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
  const candidateId = generatePitchSlugId(input.title, existingIds);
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
    source: 'seed',
    reviewStatus: 'submitted',
  };
}

export interface RsvpValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof RsvpInput | 'capacity', string>>;
}

export function validateRsvp(
  input: RsvpInput,
  remainingSeats: number,
  lang: Language = 'en'
): RsvpValidationResult {
  const errors: Partial<Record<keyof RsvpInput | 'capacity', string>> = {};
  const mn = lang === 'mn';

  if (remainingSeats <= 0) {
    errors.capacity = mn
      ? 'Энэ арга хэмжээний бүх суудал дүүрсэн байна.'
      : 'This event is currently at full capacity.';
  }
  if (input.fullName.trim().length < 2 || input.fullName.trim().length > 100) {
    errors.fullName = mn ? 'Овог нэрээ оруулна уу.' : 'Enter your full name.';
  }
  if (!isValidEmail(input.email)) {
    errors.email = mn
      ? 'Суудал баталгаажуулах хүчинтэй и-мэйл хаяг оруулна уу.'
      : 'Enter a valid email address for your seat confirmation.';
  }
  if (input.schoolOrOrg.trim().length < 2 || input.schoolOrOrg.trim().length > 120) {
    errors.schoolOrOrg = mn
      ? 'Сургууль, их сургууль эсвэл байгууллагаа бичнэ үү.'
      : 'Enter your school, university, or organization.';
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
  input: MentorApplicationInput,
  lang: Language = 'en'
): MentorValidationResult {
  const errors: Partial<Record<keyof MentorApplicationInput, string>> = {};
  const mn = lang === 'mn';

  if (input.fullName.trim().length < 2 || input.fullName.trim().length > 100) {
    errors.fullName = mn ? 'Овог нэрээ оруулна уу.' : 'Enter your full name.';
  }
  if (!isValidEmail(input.email)) {
    errors.email = mn ? 'Хүчинтэй и-мэйл хаяг оруулна уу.' : 'Enter a valid email address.';
  }
  if (input.organization.trim().length < 2 || input.organization.trim().length > 120) {
    errors.organization = mn
      ? 'Компани, сургууль эсвэл байгууллагаа бичнэ үү.'
      : 'Enter your company, school, or organization.';
  }
  if (input.note.trim().length < 15 || input.note.trim().length > 1000) {
    errors.note = mn
      ? 'Оюутан сурагчдад хэрхэн туслах боломжтойгоо дор хаяж 15 тэмдэгтээр бичнэ үү.'
      : 'Share a short note on how you would like to support students (at least 15 characters).';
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
