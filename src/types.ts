export type Language = 'en' | 'mn';

export type PageId =
  | 'home'
  | 'programs'
  | 'tournament'
  | 'projects'
  | 'events'
  | 'impact';

export type Track =
  | 'Education & Youth Development'
  | 'Business & Economic Empowerment'
  | 'Policy, Governance & Civic Engagement'
  | 'Technology & Innovation'
  | 'Environment & Sustainability'
  | 'Health & Community Well-being';

export type TrackFilter = 'All' | Track;

export type ProjectStage =
  | 'Idea & Prototype'
  | 'Running Pilot'
  | 'Active Organization';

export type PitchReviewStatus =
  | 'submitted'
  | 'finalist'
  | 'awarded'
  | 'archived';

export type MentorStatus = 'pending' | 'approved' | 'declined';

export interface TournamentProject {
  id: string;
  title: string;
  founder: string;
  institution: string;
  city: string;
  track: Track;
  cohort: string;
  stage: ProjectStage;
  conventionalApproach: string;
  reimaginedApproach: string;
  summary: string;
  metrics: {
    label: string;
    value: string;
  }[];
  grantStatus: string;
  endorsements: number;
  featured?: boolean;
  image?: string;
  imageCaption?: string;
  source?: 'seed' | 'firestore';
  authorUid?: string;
  reviewStatus?: PitchReviewStatus;
  createdAtMs?: number;
}

export type EventCategory =
  | 'Speaker Series'
  | 'Workshops & Labs'
  | 'Competitions';

export type EventCategoryFilter = 'All' | EventCategory;

export interface GerEvent {
  id: string;
  title: string;
  category: EventCategory;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  city: string;
  speaker: string;
  speakerRole: string;
  description: string;
  capacity: number;
  seatsTaken: number;
  track: Track;
  hasLiveStat?: boolean;
}

export type WorkshopLevel = 'Beginner-friendly' | 'All Levels' | 'Intermediate';

export interface MiniWorkshop extends GerEvent {
  durationLabel: string;
  level: WorkshopLevel;
  workshopType: string;
  sessionFormat: string;
  organizer: string;
  deliverable: string;
  speakerPhoto: string;
  speakerPhotoAlt: string;
}

export interface ProgramPillar {
  id: string;
  index: string;
  track: Track;
  title: string;
  focus: string;
  bestFor: string;
  summary: string;
  deliverables: string[];
  annualCadence: string;
  image?: string;
  imageAlt?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  organization: string;
  outcome: string;
}

export interface PitchSubmissionInput {
  title: string;
  founder: string;
  institution: string;
  city: string;
  track: Track;
  stage: ProjectStage;
  conventionalApproach: string;
  reimaginedApproach: string;
  email: string;
}

export interface RsvpInput {
  fullName: string;
  email: string;
  schoolOrOrg: string;
  role: 'Student' | 'Educator' | 'Founder / Mentor' | 'Community Guest';
}

export interface MentorApplicationInput {
  fullName: string;
  email: string;
  organization: string;
  expertise: Track;
  contributionType: 'Speaker Series' | 'Tournament Judge' | 'Weekly Office Hours';
  note: string;
}

export interface LiveEventStat {
  eventId: string;
  capacity: number;
  seatsTaken: number;
}

export interface LivePitchContact {
  pitchId: string;
  authorUid: string;
  email: string;
}

export interface LiveEventRsvp {
  id: string;
  eventId: string;
  userId: string;
  fullName: string;
  email: string;
  schoolOrOrg: string;
  role: RsvpInput['role'];
  createdAtMs: number;
}

export interface LiveMentorApplication {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  organization: string;
  expertise: Track;
  contributionType: MentorApplicationInput['contributionType'];
  note: string;
  status: MentorStatus;
  createdAtMs: number;
}

export interface AuthUserSummary {
  uid: string;
  displayName: string;
  email: string;
  emailVerified: boolean;
  photoURL: string | null;
}
