export type PageId =
  | 'home'
  | 'programs'
  | 'tournament'
  | 'projects'
  | 'events'
  | 'impact';

export type Track =
  | 'Education'
  | 'Business'
  | 'Engineering'
  | 'Software'
  | 'Social Impact';

export type TrackFilter = 'All' | Track;

export type ProjectStage =
  | 'Idea & Prototype'
  | 'Running Pilot'
  | 'Active Organization';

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
}

export interface ProgramPillar {
  id: string;
  index: string;
  track: Track;
  title: string;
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
