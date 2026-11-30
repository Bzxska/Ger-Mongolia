import { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { INITIAL_EVENTS, INITIAL_PROJECTS } from './data/seedData';
import type {
  EventCategoryFilter,
  GerEvent,
  MentorApplicationInput,
  PageId,
  PitchSubmissionInput,
  RsvpInput,
  TournamentProject,
  Track,
  TrackFilter,
} from './types';
import {
  createProjectEntry,
  filterEvents,
  filterProjects,
  getHashForPage,
  parsePageFromHash,
  toggleEndorsement,
} from './utils/gerLogic';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProgramsSection } from './components/ProgramsSection';
import { TournamentSection } from './components/TournamentSection';
import { ProjectsSection } from './components/ProjectsSection';
import { EventsSection } from './components/EventsSection';
import { ImpactSection } from './components/ImpactSection';
import {
  EventRsvpModal,
  ProjectDetailModal,
  SubmitPitchModal,
} from './components/PitchModals';
import { Footer } from './components/Footer';

const STORAGE_KEYS = {
  projects: 'ger_mongolia_projects_v1',
  endorsed: 'ger_mongolia_endorsed_v1',
  rsvps: 'ger_mongolia_rsvps_v1',
  mentorCount: 'ger_mongolia_mentor_count_v1',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    parsePageFromHash(window.location.hash)
  );

  const [projects, setProjects] = useState<TournamentProject[]>(() =>
    readStorage<TournamentProject[]>(STORAGE_KEYS.projects, INITIAL_PROJECTS)
  );
  const [endorsedIds, setEndorsedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.endorsed, [])
  );
  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.rsvps, [])
  );
  const [mentorSubmissionCount, setMentorSubmissionCount] = useState<number>(() =>
    readStorage<number>(STORAGE_KEYS.mentorCount, 0)
  );

  const [selectedTrack, setSelectedTrack] = useState<TrackFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEventCategory, setSelectedEventCategory] =
    useState<EventCategoryFilter>('All');

  const [inspectedProjectId, setInspectedProjectId] = useState<string | null>(null);
  const [isSubmitPitchOpen, setIsSubmitPitchOpen] = useState(false);
  const [activeRsvpEvent, setActiveRsvpEvent] = useState<GerEvent | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  useEffect(() => {
    function handleHashChange() {
      setActivePage(parsePageFromHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(projects));
    } catch {
      // Ignore storage quota errors
    }
  }, [projects]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.endorsed,
        JSON.stringify(endorsedIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [endorsedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.rsvps,
        JSON.stringify(registeredEventIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [registeredEventIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.mentorCount,
        JSON.stringify(mentorSubmissionCount)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [mentorSubmissionCount]);

  function navigateToPage(page: PageId) {
    setActivePage(page);
    const nextHash = getHashForPage(page);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  const filteredProjects = useMemo(
    () => filterProjects(projects, selectedTrack, searchQuery),
    [projects, selectedTrack, searchQuery]
  );

  const filteredEvents = useMemo(
    () => filterEvents(INITIAL_EVENTS, selectedEventCategory),
    [selectedEventCategory]
  );

  const featuredProject = useMemo(
    () => projects.find((p) => p.featured) ?? projects[0] ?? null,
    [projects]
  );

  const inspectedProject = useMemo(
    () => projects.find((p) => p.id === inspectedProjectId) ?? null,
    [projects, inspectedProjectId]
  );

  function handleSelectTrackFromPrograms(track: Track) {
    setSelectedTrack(track);
    setSearchQuery('');
    navigateToPage('projects');
  }

  function handleToggleEndorse(projectId: string) {
    const { nextEndorsedIds, delta } = toggleEndorsement(endorsedIds, projectId);
    setEndorsedIds(nextEndorsedIds);
    setProjects((prev) =>
      prev.map((project) =>
        project.id === projectId
          ? { ...project, endorsements: Math.max(0, project.endorsements + delta) }
          : project
      )
    );
  }

  function handleSubmitPitch(input: PitchSubmissionInput) {
    const newEntry = createProjectEntry(
      input,
      projects.map((p) => p.id)
    );
    setProjects((prev) => [newEntry, ...prev]);
    setEndorsedIds((prev) => [...prev, newEntry.id]);
    setSelectedTrack('All');
    setSearchQuery('');
    setStatusNotice(
      `"${newEntry.title}" has been added to the Cohort 05 Tournament Pitch Directory.`
    );
    navigateToPage('projects');
  }

  function handleConfirmRsvp(eventId: string, input: RsvpInput) {
    if (!registeredEventIds.includes(eventId)) {
      setRegisteredEventIds((prev) => [...prev, eventId]);
    }
    const target = INITIAL_EVENTS.find((e) => e.id === eventId);
    setStatusNotice(
      `Seat reserved for ${input.fullName.trim()} at "${target?.title ?? 'Ger Mongolia Event'}".`
    );
  }

  function handleCancelRsvp(eventId: string) {
    setRegisteredEventIds((prev) => prev.filter((id) => id !== eventId));
    const target = INITIAL_EVENTS.find((e) => e.id === eventId);
    setStatusNotice(
      `Reservation cancelled for "${target?.title ?? 'Ger Mongolia Event'}".`
    );
  }

  function handleMentorSubmitted(_input: MentorApplicationInput) {
    setMentorSubmissionCount((prev) => prev + 1);
  }

  return (
    <div
      className="min-h-screen bg-white text-slate-900 flex flex-col"
      data-active-page={activePage}
    >
      <Header
        activePage={activePage}
        onNavigate={navigateToPage}
        onOpenSubmitPitch={() => setIsSubmitPitchOpen(true)}
      />

      {statusNotice && (
        <div
          role="status"
          aria-live="polite"
          className="bg-blue-50 border-b border-blue-200 text-blue-950"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-3 flex items-center justify-between gap-4 text-sm">
            <p className="font-medium">{statusNotice}</p>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => setStatusNotice(null)}
              className="p-1 text-blue-800 hover:text-blue-950 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        {activePage === 'home' && (
          <HeroSection
            projectCount={projects.length}
            eventCount={INITIAL_EVENTS.length}
            onNavigate={navigateToPage}
            onOpenSubmitPitch={() => setIsSubmitPitchOpen(true)}
          />
        )}

        {activePage === 'programs' && (
          <ProgramsSection onSelectTrackProjects={handleSelectTrackFromPrograms} />
        )}

        {activePage === 'tournament' && (
          <TournamentSection
            featuredProject={featuredProject}
            totalProjectCount={projects.length}
            onInspectProject={(project) => setInspectedProjectId(project.id)}
            onOpenProjectsPage={() => navigateToPage('projects')}
            onOpenSubmitPitch={() => setIsSubmitPitchOpen(true)}
          />
        )}

        {activePage === 'projects' && (
          <ProjectsSection
            projects={projects}
            filteredProjects={filteredProjects}
            selectedTrack={selectedTrack}
            searchQuery={searchQuery}
            endorsedIds={endorsedIds}
            onSelectTrack={setSelectedTrack}
            onSearchChange={setSearchQuery}
            onInspectProject={(project) => setInspectedProjectId(project.id)}
            onToggleEndorse={handleToggleEndorse}
            onOpenSubmitPitch={() => setIsSubmitPitchOpen(true)}
          />
        )}

        {activePage === 'events' && (
          <EventsSection
            events={filteredEvents}
            selectedCategory={selectedEventCategory}
            registeredEventIds={registeredEventIds}
            onSelectCategory={setSelectedEventCategory}
            onStartRsvp={(event) => setActiveRsvpEvent(event)}
            onCancelRsvp={handleCancelRsvp}
          />
        )}

        {activePage === 'impact' && (
          <ImpactSection
            mentorSubmissionCount={mentorSubmissionCount}
            onMentorSubmitted={handleMentorSubmitted}
          />
        )}
      </main>

      <Footer
        onNavigate={navigateToPage}
        onOpenSubmitPitch={() => setIsSubmitPitchOpen(true)}
      />

      <ProjectDetailModal
        project={inspectedProject}
        isEndorsed={
          inspectedProject ? endorsedIds.includes(inspectedProject.id) : false
        }
        onClose={() => setInspectedProjectId(null)}
        onToggleEndorse={handleToggleEndorse}
      />

      <SubmitPitchModal
        open={isSubmitPitchOpen}
        onClose={() => setIsSubmitPitchOpen(false)}
        onSubmitPitch={handleSubmitPitch}
      />

      <EventRsvpModal
        event={activeRsvpEvent}
        onClose={() => setActiveRsvpEvent(null)}
        onConfirmRsvp={handleConfirmRsvp}
      />
    </div>
  );
}
