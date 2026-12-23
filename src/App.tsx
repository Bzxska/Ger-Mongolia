import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { X } from 'lucide-react';
import { auth, BOOTSTRAP_ADMIN_EMAIL, googleProvider } from './firebase';
import { UI_COPY } from './i18n/translations';
import {
  addOrganizerAdminInFirestore,
  cancelEventSeatInFirestore,
  checkIsOrganizerAdmin,
  deleteEventRsvpFromFirestore,
  deleteMentorApplicationFromFirestore,
  deletePitchFromFirestore,
  fetchUserEndorsedPitchIds,
  removeOrganizerAdminInFirestore,
  reserveEventSeatInFirestore,
  resetSiteContentInFirestore,
  saveSiteContentToFirestore,
  submitMentorApplicationToFirestore,
  subscribeToAdminContacts,
  subscribeToAdminMentorApplications,
  subscribeToAdminPitches,
  subscribeToAdminRsvps,
  subscribeToAdminsRoster,
  subscribeToEventStats,
  subscribeToPublicPitches,
  subscribeToSiteContent,
  subscribeToUserMentorCount,
  subscribeToUserRsvps,
  syncEventStatToFirestore,
  togglePitchEndorsementInFirestore,
  updateFullPitchInFirestore,
  updateMentorStatusInFirestore,
} from './services/firestoreService';
import {
  mergeSiteContent,
  readLocalSiteContent,
} from './services/siteContentService';
import type {
  AdminRecord,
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
  ProjectStage,
  RsvpInput,
  SiteContentBundle,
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
import { HeroSection } from './components/HeroSection';
import { ProgramsSection } from './components/ProgramsSection';
import { TournamentSection } from './components/TournamentSection';
import { ProjectsSection } from './components/ProjectsSection';
import { EventsSection } from './components/EventsSection';
import { ImpactSection } from './components/ImpactSection';
import { AdminPage } from './components/AdminPage';
import { EventRsvpModal, ProjectDetailModal } from './components/PitchModals';
import { Footer } from './components/Footer';
import { YouthBackdrop } from './components/YouthBackdrop';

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
  const [pageTransitionKey, setPageTransitionKey] = useState<number>(0);

  // Firebase Auth state
  const [user, setUser] = useState<AuthUserSummary | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Live CMS siteContent overrides (Firestore + local fallback)
  const [remoteCmsByLang, setRemoteCmsByLang] = useState<{
    en: Partial<SiteContentBundle> | null;
    mn: Partial<SiteContentBundle> | null;
  }>({ en: null, mn: null });
  const [localCmsByLang, setLocalCmsByLang] = useState<{
    en: Partial<SiteContentBundle> | null;
    mn: Partial<SiteContentBundle> | null;
  }>(() => ({
    en: readLocalSiteContent('en'),
    mn: readLocalSiteContent('mn'),
  }));
  const [cmsSyncMode, setCmsSyncMode] = useState<'firestore' | 'local-fallback'>(
    'firestore'
  );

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
  const [adminsRoster, setAdminsRoster] = useState<AdminRecord[]>([]);

  // Page & Modal UI state
  const [selectedTrack, setSelectedTrack] = useState<TrackFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEventCategory, setSelectedEventCategory] =
    useState<EventCategoryFilter>('All');
  const [inspectedProjectId, setInspectedProjectId] = useState<string | null>(
    null
  );
  const [activeRsvpEvent, setActiveRsvpEvent] = useState<GerEvent | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const t = UI_COPY[lang];

  const isBootstrapAdmin = Boolean(
    user &&
      user.emailVerified &&
      user.email.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL.toLowerCase()
  );

  // Merge effective CMS bundles for EN and MN
  const siteContentByLang = useMemo<Record<Language, SiteContentBundle>>(
    () => ({
      en: mergeSiteContent('en', localCmsByLang.en ?? remoteCmsByLang.en),
      mn: mergeSiteContent('mn', localCmsByLang.mn ?? remoteCmsByLang.mn),
    }),
    [localCmsByLang, remoteCmsByLang]
  );

  const activeSiteContent = siteContentByLang[lang];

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
      const next = parsePageFromHash(window.location.hash);
      setActivePage((prev) => {
        if (prev !== next) {
          setPageTransitionKey((count) => count + 1);
        }
        return next;
      });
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
        setAdminsRoster([]);
      }
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  // Public Firestore listeners (non-PII collections + live siteContent CMS)
  useEffect(() => {
    const unsubPitches = subscribeToPublicPitches(setLivePitches);
    const unsubStats = subscribeToEventStats(setLiveEventStats);
    const unsubCmsEn = subscribeToSiteContent(
      'en',
      (data) => setRemoteCmsByLang((prev) => ({ ...prev, en: data })),
      () => {
        // Ignore read error if siteContent rules are not yet deployed remotely
      }
    );
    const unsubCmsMn = subscribeToSiteContent(
      'mn',
      (data) => setRemoteCmsByLang((prev) => ({ ...prev, mn: data })),
      () => {
        // Ignore read error if siteContent rules are not yet deployed remotely
      }
    );
    return () => {
      unsubPitches();
      unsubStats();
      unsubCmsEn();
      unsubCmsMn();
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
    const unsubAdmins = isBootstrapAdmin
      ? subscribeToAdminsRoster(setAdminsRoster, () => {})
      : () => {};
    return () => {
      unsubPitches();
      unsubContacts();
      unsubRsvps();
      unsubMentors();
      unsubAdmins();
    };
  }, [authReady, user, isAdmin, isBootstrapAdmin]);

  // Combine live Firestore pitches + editable curated showcase pitches
  const allProjects = useMemo(() => {
    const seedProjects = activeSiteContent.projects.map((project) => ({
      ...project,
      endorsements:
        project.endorsements + (seedEndorsedIds.includes(project.id) ? 1 : 0),
    }));
    const liveIdSet = new Set(livePitches.map((p) => p.id));
    const filteredSeeds = seedProjects.filter((p) => !liveIdSet.has(p.id));
    return [...livePitches, ...filteredSeeds];
  }, [activeSiteContent.projects, livePitches, seedEndorsedIds]);

  const allEndorsedIds = useMemo(
    () => [...liveEndorsedIds, ...seedEndorsedIds],
    [liveEndorsedIds, seedEndorsedIds]
  );

  const allEvents = useMemo(
    () => mergeEventsWithLiveStats(activeSiteContent.events, liveEventStats),
    [activeSiteContent.events, liveEventStats]
  );

  const allMiniWorkshops = useMemo(
    () =>
      mergeEventsWithLiveStats(activeSiteContent.miniWorkshops, liveEventStats),
    [activeSiteContent.miniWorkshops, liveEventStats]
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

  const inspectedProject = useMemo(
    () => allProjects.find((p) => p.id === inspectedProjectId) ?? null,
    [allProjects, inspectedProjectId]
  );

  function navigateToPage(page: PageId) {
    setActivePage(page);
    setPageTransitionKey((count) => count + 1);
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
    if (activePage === 'admin') {
      navigateToPage('home');
    }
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

  async function handleSaveSiteContent(
    editLang: Language,
    bundle: SiteContentBundle
  ): Promise<'firestore' | 'local-fallback'> {
    if (!user) return 'local-fallback';
    const mode = await saveSiteContentToFirestore(editLang, bundle, user);
    setCmsSyncMode(mode);
    if (mode === 'local-fallback') {
      setLocalCmsByLang((prev) => ({ ...prev, [editLang]: bundle }));
      setStatusNotice(
        lang === 'mn'
          ? 'Агуулга энэ хөтөч дээр хадгалагдлаа. Нийтэд түгээхийн тулд firestore.rules-ийг Firebase Console-доо deploy хийнэ үү.'
          : 'Saved locally in browser. Deploy the updated firestore.rules in Firebase Console to publish globally.'
      );
    } else {
      setLocalCmsByLang((prev) => ({ ...prev, [editLang]: null }));
      setRemoteCmsByLang((prev) => ({ ...prev, [editLang]: bundle }));
      setStatusNotice(
        lang === 'mn'
          ? `${editLang.toUpperCase()} хувилбарын бүх өөрчлөлт Firestore-д хадгалагдлаа.`
          : `Published ${editLang.toUpperCase()} site content live to Firestore.`
      );
    }
    return mode;
  }

  async function handleResetSiteContent(editLang: Language) {
    await resetSiteContentInFirestore(editLang);
    setLocalCmsByLang((prev) => ({ ...prev, [editLang]: null }));
    setRemoteCmsByLang((prev) => ({ ...prev, [editLang]: null }));
    setStatusNotice(
      lang === 'mn'
        ? `${editLang.toUpperCase()} агуулгыг анхны утга руу сэргээлээ.`
        : `Reset ${editLang.toUpperCase()} site content back to defaults.`
    );
  }

  async function handleUpdateFullPitch(
    pitchId: string,
    updates: {
      title: string;
      founder: string;
      institution: string;
      city: string;
      track: Track;
      stage: ProjectStage;
      cohort: string;
      conventionalApproach: string;
      reimaginedApproach: string;
      summary: string;
      reviewStatus: PitchReviewStatus;
      grantStatus: string;
    }
  ) {
    await updateFullPitchInFirestore(pitchId, updates);
    setStatusNotice(t.notices.pitchUpdated(updates.title));
  }

  async function handleDeletePitch(pitchId: string) {
    const target = adminPitches.find((p) => p.id === pitchId);
    await deletePitchFromFirestore(pitchId);
    setStatusNotice(
      lang === 'mn'
        ? `"${target?.title ?? pitchId}" төслийг устгалаа.`
        : `Deleted pitch "${target?.title ?? pitchId}".`
    );
  }

  async function handleSyncEventStat(
    eventId: string,
    capacity: number,
    seatsTaken: number
  ) {
    await syncEventStatToFirestore(eventId, capacity, seatsTaken);
    setStatusNotice(
      lang === 'mn'
        ? `Эвентийн суудлын тоо (${seatsTaken}/${capacity}) хадгалагдлаа.`
        : `Synced live event seat counter (${seatsTaken}/${capacity}).`
    );
  }

  async function handleDeleteRsvp(rsvp: LiveEventRsvp) {
    await deleteEventRsvpFromFirestore(rsvp);
    setStatusNotice(
      lang === 'mn'
        ? `${rsvp.fullName}-ийн бүртгэлийг устгалаа.`
        : `Removed RSVP for ${rsvp.fullName}.`
    );
  }

  async function handleUpdateMentorStatus(
    applicationId: string,
    status: MentorStatus
  ) {
    await updateMentorStatusInFirestore(applicationId, status);
    const target = adminMentors.find((m) => m.id === applicationId);
    setStatusNotice(t.notices.mentorUpdated(target?.fullName ?? applicationId));
  }

  async function handleDeleteMentorApplication(applicationId: string) {
    const target = adminMentors.find((m) => m.id === applicationId);
    await deleteMentorApplicationFromFirestore(applicationId);
    setStatusNotice(
      lang === 'mn'
        ? `${target?.fullName ?? applicationId}-ийн өргөдлийг устгалаа.`
        : `Deleted mentor application for ${target?.fullName ?? applicationId}.`
    );
  }

  async function handleAddOrganizerAdmin(uid: string, label: string) {
    await addOrganizerAdminInFirestore(uid, label);
    setStatusNotice(
      lang === 'mn'
        ? `Админ эрх олгогдлоо: ${uid}`
        : `Granted organizer admin access to ${uid}.`
    );
  }

  async function handleRemoveOrganizerAdmin(uid: string) {
    await removeOrganizerAdminInFirestore(uid);
    setStatusNotice(
      lang === 'mn'
        ? `Админ эрхийг хаслаа: ${uid}`
        : `Revoked organizer admin access for ${uid}.`
    );
  }

  return (
    <ErrorBoundary lang={lang}>
      <div
        className="relative min-h-screen text-zinc-100 flex flex-col"
        data-active-page={activePage}
        data-lang={lang}
      >
        <YouthBackdrop activePage={activePage} />
        {pageTransitionKey > 0 && (
          <div
            key={`sweep-${pageTransitionKey}`}
            aria-hidden="true"
            className="page-sweep-bar"
          />
        )}
        <Header
          lang={lang}
          activePage={activePage}
          siteContent={activeSiteContent}
          user={user}
          authLoading={authLoading}
          isAdmin={isAdmin}
          onChangeLang={setLang}
          onNavigate={navigateToPage}
          onSignIn={() => void handleSignIn()}
          onSignOut={() => void handleSignOut()}
          onOpenAdminPage={() => navigateToPage('admin')}
        />

        <main className="relative z-10 flex-1">

          {statusNotice && (
            <div
              role="status"
              aria-live="polite"
              className="bg-white/[0.06] backdrop-blur-md border-b border-white/15 text-zinc-100"
            >
              <div className="max-w-7xl mx-auto px-6 lg:px-8 py-3 flex items-center justify-between gap-4 text-sm">
                <p className="font-medium text-zinc-100">{statusNotice}</p>
                <button
                  type="button"
                  aria-label={t.dismissNotice}
                  onClick={() => setStatusNotice(null)}
                  className="p-1 text-zinc-400 hover:text-white cursor-pointer shrink-0 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          <div
            key={`${activePage}-${pageTransitionKey}`}
            className={`page-enter-${activePage}`}
          >
            {activePage === 'home' && (
              <HeroSection
                lang={lang}
                siteContent={activeSiteContent}
                projectCount={allProjects.length}
                eventCount={allEvents.length}
                onNavigate={navigateToPage}
              />
            )}

            {activePage === 'programs' && (
              <ProgramsSection
                lang={lang}
                siteContent={activeSiteContent}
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
                siteContent={activeSiteContent}
                tradingEvent={
                  allEvents.find((event) => event.id === 'evt-comp-trading') ??
                  null
                }
                isRegisteredForTrading={registeredEventIds.includes(
                  'evt-comp-trading'
                )}
                totalProjectCount={allProjects.length}
                onStartRsvp={(event) => setActiveRsvpEvent(event)}
                onCancelRsvp={(eventId) => void handleCancelRsvp(eventId)}
                onOpenEventsPage={() => navigateToPage('events')}
                onOpenProjectsPage={() => navigateToPage('projects')}
              />
            )}

            {activePage === 'projects' && (
              <ProjectsSection
                lang={lang}
                siteContent={activeSiteContent}
                projects={allProjects}
                filteredProjects={filteredProjects}
                selectedTrack={selectedTrack}
                searchQuery={searchQuery}
                endorsedIds={allEndorsedIds}
                onSelectTrack={setSelectedTrack}
                onSearchChange={setSearchQuery}
                onInspectProject={(project) => setInspectedProjectId(project.id)}
                onToggleEndorse={(project) => void handleToggleEndorse(project)}
              />
            )}

            {activePage === 'events' && (
              <EventsSection
                lang={lang}
                siteContent={activeSiteContent}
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
                siteContent={activeSiteContent}
                user={user}
                mentorSubmissionCount={mentorSubmissionCount}
                onSignIn={handleSignIn}
                onMentorSubmitted={handleMentorSubmitted}
              />
            )}

            {activePage === 'admin' && (
              <AdminPage
                uiLang={lang}
                user={user}
                authLoading={authLoading}
                isAdmin={isAdmin}
                isBootstrapAdmin={isBootstrapAdmin}
                siteContentByLang={siteContentByLang}
                cmsSyncMode={cmsSyncMode}
                adminPitches={adminPitches}
                contacts={adminContacts}
                rsvps={adminRsvps}
                events={allReservableEvents}
                mentors={adminMentors}
                adminsRoster={adminsRoster}
                onSignIn={handleSignIn}
                onNavigate={navigateToPage}
                onSaveSiteContent={handleSaveSiteContent}
                onResetSiteContent={handleResetSiteContent}
                onUpdateFullPitch={handleUpdateFullPitch}
                onDeletePitch={handleDeletePitch}
                onSyncEventStat={handleSyncEventStat}
                onDeleteRsvp={handleDeleteRsvp}
                onUpdateMentorStatus={handleUpdateMentorStatus}
                onDeleteMentorApplication={handleDeleteMentorApplication}
                onAddOrganizerAdmin={handleAddOrganizerAdmin}
                onRemoveOrganizerAdmin={handleRemoveOrganizerAdmin}
              />
            )}
          </div>
        </main>

        <Footer
          lang={lang}
          siteContent={activeSiteContent}
          isAdmin={isAdmin}
          onChangeLang={setLang}
          onNavigate={navigateToPage}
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

        <EventRsvpModal
          event={activeRsvpEvent}
          lang={lang}
          user={user}
          onSignIn={handleSignIn}
          onClose={() => setActiveRsvpEvent(null)}
          onConfirmRsvp={handleConfirmRsvp}
        />
      </div>
    </ErrorBoundary>
  );
}
