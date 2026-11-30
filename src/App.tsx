import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { X } from 'lucide-react';
import { auth, googleProvider } from './firebase';
import {
  getLocalizedMiniWorkshops,
  getLocalizedSeedEvents,
  getLocalizedSeedProjects,
  UI_COPY,
} from './i18n/translations';
import {
  cancelEventSeatInFirestore,
  checkIsOrganizerAdmin,
  fetchUserEndorsedPitchIds,
  reserveEventSeatInFirestore,
  submitMentorApplicationToFirestore,
  submitPitchToFirestore,
  subscribeToAdminContacts,
  subscribeToAdminMentorApplications,
  subscribeToAdminPitches,
  subscribeToAdminRsvps,
  subscribeToEventStats,
  subscribeToPublicPitches,
  subscribeToUserMentorCount,
  subscribeToUserRsvps,
  togglePitchEndorsementInFirestore,
  updateMentorStatusInFirestore,
  updatePitchReviewInFirestore,
} from './services/firestoreService';
import type {
  AuthUserSummary,
  EventCategoryFilter,
  GerEvent,
  Language,
  LiveEventRsvp,
  LiveEventStat,
  LiveMentorApplication,
  LivePitchContact,
  MentorApplicationInput,
  MentorStatus,
  PageId,
  PitchReviewStatus,
  PitchSubmissionInput,
  RsvpInput,
  TournamentProject,
  Track,
  TrackFilter,
} from './types';
import {
  filterEvents,
  filterProjects,
  getHashForPage,
  mergeEventsWithLiveStats,
  parsePageFromHash,
  parseStoredLanguage,
  toggleEndorsement,
} from './utils/gerLogic';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { UtilityBar } from './components/UtilityBar';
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
import { OrganizerReviewModal } from './components/OrganizerReviewModal';
import { Footer } from './components/Footer';

const STORAGE_KEYS = {
  lang: 'ger_mongolia_lang_v1',
  seedEndorsed: 'ger_mongolia_seed_endorsed_v1',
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
  const [lang, setLang] = useState<Language>(() => {
    try {
      return parseStoredLanguage(window.localStorage.getItem(STORAGE_KEYS.lang));
    } catch {
      return 'en';
    }
  });

  const [activePage, setActivePage] = useState<PageId>(() =>
    parsePageFromHash(window.location.hash)
  );

  // Firebase Auth state
  const [user, setUser] = useState<AuthUserSummary | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Shared Firestore state
  const [livePitches, setLivePitches] = useState<TournamentProject[]>([]);
  const [liveEventStats, setLiveEventStats] = useState<
    Record<string, LiveEventStat>
  >({});
  const [liveEndorsedIds, setLiveEndorsedIds] = useState<string[]>([]);
  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>([]);
  const [mentorSubmissionCount, setMentorSubmissionCount] = useState<number>(0);

  // Local showcase endorsements for static seed examples
  const [seedEndorsedIds, setSeedEndorsedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.seedEndorsed, [])
  );

  // Organizer Admin state (only subscribed when verified admin)
  const [adminPitches, setAdminPitches] = useState<TournamentProject[]>([]);
  const [adminContacts, setAdminContacts] = useState<
    Record<string, LivePitchContact>
  >({});
  const [adminRsvps, setAdminRsvps] = useState<LiveEventRsvp[]>([]);
  const [adminMentors, setAdminMentors] = useState<LiveMentorApplication[]>([]);
  const [isOrganizerOpen, setIsOrganizerOpen] = useState(false);

  // Page & Modal UI state
  const [selectedTrack, setSelectedTrack] = useState<TrackFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEventCategory, setSelectedEventCategory] =
    useState<EventCategoryFilter>('All');
  const [inspectedProjectId, setInspectedProjectId] = useState<string | null>(
    null
  );
  const [isSubmitPitchOpen, setIsSubmitPitchOpen] = useState(false);
  const [activeRsvpEvent, setActiveRsvpEvent] = useState<GerEvent | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const t = UI_COPY[lang];

  // Persist language & update <html lang="">
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.seedEndorsed,
        JSON.stringify(seedEndorsedIds)
      );
    } catch {
      // Ignore storage errors
    }
  }, [seedEndorsedIds]);

  useEffect(() => {
    function handleHashChange() {
      setActivePage(parsePageFromHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const summary: AuthUserSummary = {
          uid: firebaseUser.uid,
          displayName: firebaseUser.displayName ?? '',
          email: firebaseUser.email ?? '',
          emailVerified: firebaseUser.emailVerified,
          photoURL: firebaseUser.photoURL,
        };
        setUser(summary);
        const organizer = await checkIsOrganizerAdmin(summary);
        setIsAdmin(organizer);
      } else {
        setUser(null);
        setIsAdmin(false);
        setLiveEndorsedIds([]);
        setRegisteredEventIds([]);
        setAdminPitches([]);
        setAdminContacts({});
        setAdminRsvps([]);
        setAdminMentors([]);
      }
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  // Public Firestore listeners (non-PII collections)
  useEffect(() => {
    const unsubPitches = subscribeToPublicPitches(setLivePitches);
    const unsubStats = subscribeToEventStats(setLiveEventStats);
    return () => {
      unsubPitches();
      unsubStats();
    };
  }, []);

  // Signed-in user private listeners (gated by authReady & user)
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) return;
    const unsubRsvps = subscribeToUserRsvps(user.uid, setRegisteredEventIds);
    const unsubMentorCount = subscribeToUserMentorCount(
      user.uid,
      setMentorSubmissionCount
    );
    return () => {
      unsubRsvps();
      unsubMentorCount();
    };
  }, [authReady, user]);

  // Fetch which live pitches the current signed-in user has endorsed
  const livePitchIdsKey = useMemo(
    () => livePitches.map((p) => p.id).join(','),
    [livePitches]
  );

  useEffect(() => {
    if (!authReady || !user || !user.emailVerified || !livePitchIdsKey) {
      setLiveEndorsedIds([]);
      return;
    }
    const ids = livePitchIdsKey.split(',').filter(Boolean);
    let active = true;
    void fetchUserEndorsedPitchIds(ids, user.uid).then((endorsed) => {
      if (active) setLiveEndorsedIds(endorsed);
    });
    return () => {
      active = false;
    };
  }, [authReady, user, livePitchIdsKey]);

  // Organizer Admin listeners (only when verified organizer)
  useEffect(() => {
    if (!authReady || !user || !isAdmin) return;
    const unsubPitches = subscribeToAdminPitches(setAdminPitches);
    const unsubContacts = subscribeToAdminContacts(setAdminContacts);
    const unsubRsvps = subscribeToAdminRsvps(setAdminRsvps);
    const unsubMentors = subscribeToAdminMentorApplications((apps) => {
      setAdminMentors(apps);
      setMentorSubmissionCount(apps.length);
    });
    return () => {
      unsubPitches();
      unsubContacts();
      unsubRsvps();
      unsubMentors();
    };
  }, [authReady, user, isAdmin]);

  // Combine live Firestore pitches + localized curated showcase pitches
  const allProjects = useMemo(() => {
    const seedProjects = getLocalizedSeedProjects(lang).map((project) => ({
      ...project,
      endorsements:
        project.endorsements + (seedEndorsedIds.includes(project.id) ? 1 : 0),
    }));
    const liveIdSet = new Set(livePitches.map((p) => p.id));
    const filteredSeeds = seedProjects.filter((p) => !liveIdSet.has(p.id));
    return [...livePitches, ...filteredSeeds];
  }, [lang, livePitches, seedEndorsedIds]);

  const allEndorsedIds = useMemo(
    () => [...liveEndorsedIds, ...seedEndorsedIds],
    [liveEndorsedIds, seedEndorsedIds]
  );

  const allEvents = useMemo(
    () =>
      mergeEventsWithLiveStats(getLocalizedSeedEvents(lang), liveEventStats),
    [lang, liveEventStats]
  );

  const allMiniWorkshops = useMemo(
    () =>
      mergeEventsWithLiveStats(getLocalizedMiniWorkshops(lang), liveEventStats),
    [lang, liveEventStats]
  );

  const allReservableEvents = useMemo(
    () => [...allEvents, ...allMiniWorkshops],
    [allEvents, allMiniWorkshops]
  );

  const filteredProjects = useMemo(
    () => filterProjects(allProjects, selectedTrack, searchQuery),
    [allProjects, selectedTrack, searchQuery]
  );

  const filteredEvents = useMemo(
    () => filterEvents(allEvents, selectedEventCategory),
    [allEvents, selectedEventCategory]
  );

  const featuredProject = useMemo(
    () => allProjects.find((p) => p.featured) ?? allProjects[0] ?? null,
    [allProjects]
  );

  const inspectedProject = useMemo(
    () => allProjects.find((p) => p.id === inspectedProjectId) ?? null,
    [allProjects, inspectedProjectId]
  );

  function navigateToPage(page: PageId) {
    setActivePage(page);
    const nextHash = getHashForPage(page);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  async function handleSignIn() {
    setAuthLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const display = result.user.displayName || result.user.email || '';
      setStatusNotice(t.notices.signedInAs(display));
    } catch {
      setStatusNotice(t.notices.authFailed);
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleSignOut() {
    await signOut(auth);
    setIsOrganizerOpen(false);
    setStatusNotice(t.notices.signedOut);
  }

  function handleSelectTrackFromPrograms(track: Track) {
    setSelectedTrack(track);
    setSearchQuery('');
    navigateToPage('projects');
  }

  async function handleToggleEndorse(project: TournamentProject) {
    if (project.source === 'firestore') {
      if (!user || !user.emailVerified) {
        setStatusNotice(t.notices.signInNeededEndorse);
        return;
      }
      const currentlyEndorsed = liveEndorsedIds.includes(project.id);
      setLiveEndorsedIds((prev) =>
        currentlyEndorsed
          ? prev.filter((id) => id !== project.id)
          : [...prev, project.id]
      );
      try {
        await togglePitchEndorsementInFirestore(
          project.id,
          user,
          currentlyEndorsed
        );
      } catch {
        // Revert optimistic update on failure
        setLiveEndorsedIds((prev) =>
          currentlyEndorsed
            ? [...prev, project.id]
            : prev.filter((id) => id !== project.id)
        );
      }
      return;
    }

    const { nextEndorsedIds } = toggleEndorsement(seedEndorsedIds, project.id);
    setSeedEndorsedIds(nextEndorsedIds);
  }

  async function handleSubmitPitch(input: PitchSubmissionInput) {
    if (!user) return;
    await submitPitchToFirestore(
      input,
      user,
      allProjects.map((p) => p.id)
    );
    setSelectedTrack('All');
    setSearchQuery('');
    setStatusNotice(t.notices.pitchPublished(input.title.trim()));
    navigateToPage('projects');
  }

  async function handleConfirmRsvp(event: GerEvent, input: RsvpInput) {
    if (!user) return;
    await reserveEventSeatInFirestore(event, input, user);
    setStatusNotice(t.notices.seatReserved(input.fullName.trim(), event.title));
  }

  async function handleCancelRsvp(eventId: string) {
    if (!user) return;
    await cancelEventSeatInFirestore(eventId, user);
    const target = allReservableEvents.find((e) => e.id === eventId);
    setStatusNotice(
      t.notices.seatCancelled(target?.title ?? 'Ger Mongolia Event')
    );
  }

  function handleOpenMiniWorkshops() {
    navigateToPage('programs');
    window.setTimeout(() => {
      document
        .getElementById('mini-workshops')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  async function handleMentorSubmitted(input: MentorApplicationInput) {
    if (!user) return;
    await submitMentorApplicationToFirestore(input, user);
  }

  async function handleUpdatePitchReview(
    pitchId: string,
    reviewStatus: PitchReviewStatus,
    grantStatus: string
  ) {
    await updatePitchReviewInFirestore(pitchId, reviewStatus, grantStatus);
    const target = adminPitches.find((p) => p.id === pitchId);
    setStatusNotice(t.notices.pitchUpdated(target?.title ?? pitchId));
  }

  async function handleUpdateMentorStatus(
    applicationId: string,
    status: MentorStatus
  ) {
    await updateMentorStatusInFirestore(applicationId, status);
    const target = adminMentors.find((m) => m.id === applicationId);
    setStatusNotice(t.notices.mentorUpdated(target?.fullName ?? applicationId));
  }

  return (
    <ErrorBoundary lang={lang}>
      <div
        className="min-h-screen bg-white text-slate-900 flex flex-col"
        data-active-page={activePage}
        data-lang={lang}
      >
        <Header
          lang={lang}
          activePage={activePage}
          onNavigate={navigateToPage}
          onOpenSubmitPitch={() => setIsSubmitPitchOpen(true)}
        />

        <main className="flex-1">
          <UtilityBar
            lang={lang}
            onChangeLang={setLang}
            user={user}
            authLoading={authLoading}
            isAdmin={isAdmin}
            onSignIn={() => void handleSignIn()}
            onSignOut={() => void handleSignOut()}
            onOpenOrganizerReview={() => setIsOrganizerOpen(true)}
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
                  aria-label={t.dismissNotice}
                  onClick={() => setStatusNotice(null)}
                  className="p-1 text-blue-800 hover:text-blue-950 cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {activePage === 'home' && (
            <HeroSection
              lang={lang}
              projectCount={allProjects.length}
              eventCount={allEvents.length}
              onNavigate={navigateToPage}
              onOpenSubmitPitch={() => setIsSubmitPitchOpen(true)}
            />
          )}

          {activePage === 'programs' && (
            <ProgramsSection
              lang={lang}
              miniWorkshops={allMiniWorkshops}
              registeredEventIds={registeredEventIds}
              onSelectTrackProjects={handleSelectTrackFromPrograms}
              onStartRsvp={(event) => setActiveRsvpEvent(event)}
              onCancelRsvp={(eventId) => void handleCancelRsvp(eventId)}
            />
          )}

          {activePage === 'tournament' && (
            <TournamentSection
              lang={lang}
              featuredProject={featuredProject}
              totalProjectCount={allProjects.length}
              onInspectProject={(project) => setInspectedProjectId(project.id)}
              onOpenProjectsPage={() => navigateToPage('projects')}
              onOpenSubmitPitch={() => setIsSubmitPitchOpen(true)}
            />
          )}

          {activePage === 'projects' && (
            <ProjectsSection
              lang={lang}
              projects={allProjects}
              filteredProjects={filteredProjects}
              selectedTrack={selectedTrack}
              searchQuery={searchQuery}
              endorsedIds={allEndorsedIds}
              onSelectTrack={setSelectedTrack}
              onSearchChange={setSearchQuery}
              onInspectProject={(project) => setInspectedProjectId(project.id)}
              onToggleEndorse={(project) => void handleToggleEndorse(project)}
              onOpenSubmitPitch={() => setIsSubmitPitchOpen(true)}
            />
          )}

          {activePage === 'events' && (
            <EventsSection
              lang={lang}
              events={filteredEvents}
              selectedCategory={selectedEventCategory}
              registeredEventIds={registeredEventIds}
              onSelectCategory={setSelectedEventCategory}
              onStartRsvp={(event) => setActiveRsvpEvent(event)}
              onCancelRsvp={(eventId) => void handleCancelRsvp(eventId)}
              onOpenMiniWorkshops={handleOpenMiniWorkshops}
            />
          )}

          {activePage === 'impact' && (
            <ImpactSection
              lang={lang}
              user={user}
              mentorSubmissionCount={mentorSubmissionCount}
              onSignIn={handleSignIn}
              onMentorSubmitted={handleMentorSubmitted}
            />
          )}
        </main>

        <Footer
          lang={lang}
          onChangeLang={setLang}
          onNavigate={navigateToPage}
          onOpenSubmitPitch={() => setIsSubmitPitchOpen(true)}
        />

        <ProjectDetailModal
          lang={lang}
          project={inspectedProject}
          isEndorsed={
            inspectedProject
              ? allEndorsedIds.includes(inspectedProject.id)
              : false
          }
          onClose={() => setInspectedProjectId(null)}
          onToggleEndorse={(project) => void handleToggleEndorse(project)}
        />

        <SubmitPitchModal
          open={isSubmitPitchOpen}
          lang={lang}
          user={user}
          onSignIn={handleSignIn}
          onClose={() => setIsSubmitPitchOpen(false)}
          onSubmitPitch={handleSubmitPitch}
        />

        <EventRsvpModal
          event={activeRsvpEvent}
          lang={lang}
          user={user}
          onSignIn={handleSignIn}
          onClose={() => setActiveRsvpEvent(null)}
          onConfirmRsvp={handleConfirmRsvp}
        />

        {isAdmin && (
          <OrganizerReviewModal
            open={isOrganizerOpen}
            lang={lang}
            pitches={adminPitches}
            contacts={adminContacts}
            rsvps={adminRsvps}
            events={allReservableEvents}
            mentors={adminMentors}
            onClose={() => setIsOrganizerOpen(false)}
            onUpdatePitchReview={handleUpdatePitchReview}
            onUpdateMentorStatus={handleUpdateMentorStatus}
          />
        )}
      </div>
    </ErrorBoundary>
  );
}
