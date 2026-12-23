import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  Check,
  Download,
  FolderKanban,
  ImageDown,
  Layers,
  Layout,
  LogIn,
  RotateCcw,
  Save,
  ShieldCheck,
  Trophy,
  Users,
} from 'lucide-react';
import type {
  AdminRecord,
  AuthUserSummary,
  GerEvent,
  Language,
  LiveEventRsvp,
  LiveMentorApplication,
  LivePitchContact,
  MentorStatus,
  PageId,
  PitchReviewStatus,
  ProjectStage,
  SiteContentBundle,
  TournamentProject,
  Track,
} from '../types';
import {
  ADMIN_DANGER_BTN_CLASS,
  ADMIN_PRIMARY_BTN_CLASS,
  ADMIN_SECONDARY_BTN_CLASS,
  downloadJsonFile,
  getAdminText,
} from './admin/adminStyles';
import { AdminSiteTab } from './admin/AdminSiteTab';
import { AdminProgramsTab } from './admin/AdminProgramsTab';
import { AdminTournamentTab } from './admin/AdminTournamentTab';
import { AdminProjectsTab } from './admin/AdminProjectsTab';
import { AdminEventsTab } from './admin/AdminEventsTab';
import { AdminOperationsTab } from './admin/AdminOperationsTab';
import { AdminAssetsTab } from './admin/AdminAssetsTab';

export type AdminTabId =
  | 'site'
  | 'programs'
  | 'tournament'
  | 'projects'
  | 'events'
  | 'operations'
  | 'assets';

interface AdminPageProps {
  uiLang: Language;
  user: AuthUserSummary | null;
  authLoading: boolean;
  isAdmin: boolean;
  isBootstrapAdmin: boolean;
  siteContentByLang: Record<Language, SiteContentBundle>;
  cmsSyncMode: 'firestore' | 'local-fallback';
  adminPitches: TournamentProject[];
  contacts: Record<string, LivePitchContact>;
  rsvps: LiveEventRsvp[];
  events: GerEvent[];
  mentors: LiveMentorApplication[];
  adminsRoster: AdminRecord[];
  onSignIn: () => Promise<void>;
  onNavigate: (page: PageId) => void;
  onSaveSiteContent: (
    editLang: Language,
    bundle: SiteContentBundle
  ) => Promise<'firestore' | 'local-fallback'>;
  onResetSiteContent: (editLang: Language) => Promise<void>;
  onUpdateFullPitch: (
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
  ) => Promise<void>;
  onDeletePitch: (pitchId: string) => Promise<void>;
  onSyncEventStat: (
    eventId: string,
    capacity: number,
    seatsTaken: number
  ) => Promise<void>;
  onDeleteRsvp: (rsvp: LiveEventRsvp) => Promise<void>;
  onUpdateMentorStatus: (
    applicationId: string,
    status: MentorStatus
  ) => Promise<void>;
  onDeleteMentorApplication: (applicationId: string) => Promise<void>;
  onAddOrganizerAdmin: (uid: string, label: string) => Promise<void>;
  onRemoveOrganizerAdmin: (uid: string) => Promise<void>;
}

export function AdminPage({
  uiLang,
  user,
  authLoading,
  isAdmin,
  isBootstrapAdmin,
  siteContentByLang,
  cmsSyncMode,
  adminPitches,
  contacts,
  rsvps,
  events,
  mentors,
  adminsRoster,
  onSignIn,
  onNavigate,
  onSaveSiteContent,
  onResetSiteContent,
  onUpdateFullPitch,
  onDeletePitch,
  onSyncEventStat,
  onDeleteRsvp,
  onUpdateMentorStatus,
  onDeleteMentorApplication,
  onAddOrganizerAdmin,
  onRemoveOrganizerAdmin,
}: AdminPageProps) {
  const copy = getAdminText(uiLang);
  const [editLang, setEditLang] = useState<Language>(uiLang);
  const [activeTab, setActiveTab] = useState<AdminTabId>('site');
  const [draft, setDraft] = useState<SiteContentBundle>(
    siteContentByLang[editLang]
  );
  const [isDirty, setIsDirty] = useState(false);
  const [savingCms, setSavingCms] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  // Sync incoming remote/default bundle when switching editing language or when clean
  useEffect(() => {
    if (!isDirty) {
      setDraft(siteContentByLang[editLang]);
    }
  }, [editLang, siteContentByLang, isDirty]);

  function handleSelectEditLang(nextLang: Language) {
    setEditLang(nextLang);
    setDraft(siteContentByLang[nextLang]);
    setIsDirty(false);
    setConfirmReset(false);
  }

  function handleDraftChange(next: SiteContentBundle) {
    setDraft(next);
    setIsDirty(true);
    setJustSaved(false);
  }

  async function handlePublishCms() {
    setSavingCms(true);
    try {
      await onSaveSiteContent(editLang, draft);
      setIsDirty(false);
      setJustSaved(true);
      window.setTimeout(() => setJustSaved(false), 2500);
    } finally {
      setSavingCms(false);
    }
  }

  async function handleResetDefaults() {
    setSavingCms(true);
    try {
      await onResetSiteContent(editLang);
      setIsDirty(false);
      setConfirmReset(false);
    } finally {
      setSavingCms(false);
    }
  }

  // Gate 1: Signed-out prompt
  if (!user) {
    return (
      <section className="obsidian-smoke min-h-[70vh] flex items-center justify-center px-6 py-16">
        <div className="obsidian-surface rounded-2xl max-w-md w-full p-8 text-center space-y-5">
          <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <div className="space-y-2">
            <h1 className="font-serif text-2xl font-medium text-white">
              {copy.gateSignInTitle}
            </h1>
            <p className="text-sm text-zinc-400 leading-relaxed">
              {copy.gateSignInBody}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              disabled={authLoading}
              onClick={() => void onSignIn()}
              className={ADMIN_PRIMARY_BTN_CLASS}
            >
              <LogIn className="w-4 h-4" />
              <span>{copy.gateSignInBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className={ADMIN_SECONDARY_BTN_CLASS}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{copy.backHome}</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Gate 2: Non-admin user
  if (!isAdmin) {
    return (
      <section className="obsidian-smoke min-h-[70vh] flex items-center justify-center px-6 py-16">
        <div className="obsidian-surface rounded-2xl max-w-md w-full p-8 text-center space-y-5">
          <div className="w-12 h-12 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center mx-auto">
            <AlertTriangle className="w-6 h-6 text-rose-300" />
          </div>
          <div className="space-y-2">
            <h1 className="font-serif text-2xl font-medium text-white">
              {copy.gateDeniedTitle}
            </h1>
            <p className="text-sm text-zinc-400 leading-relaxed">
              {copy.gateDeniedBody}
            </p>
            <p className="text-xs font-mono text-zinc-500 pt-1">{user.email}</p>
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className={ADMIN_PRIMARY_BTN_CLASS}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{copy.backHome}</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  const tabs: { id: AdminTabId; label: string; icon: typeof Layout }[] = [
    { id: 'site', label: copy.tabs.site, icon: Layout },
    { id: 'programs', label: copy.tabs.programs, icon: Layers },
    { id: 'tournament', label: copy.tabs.tournament, icon: Trophy },
    { id: 'projects', label: copy.tabs.projects, icon: FolderKanban },
    { id: 'events', label: copy.tabs.events, icon: Calendar },
    { id: 'operations', label: copy.tabs.operations, icon: Users },
    { id: 'assets', label: copy.tabs.assets, icon: ImageDown },
  ];

  return (
    <section id="admin" className="obsidian-smoke min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10 lg:py-12 space-y-6">
        {/* Console Header + Global CMS Toolbar */}
        <div className="obsidian-surface rounded-2xl p-6 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            <div>
              <p className="text-xs font-mono tracking-wider uppercase text-zinc-400">
                {copy.eyebrow}
              </p>
              <h1 className="mt-1.5 font-serif text-3xl font-medium tracking-tight text-silver-gradient">
                {copy.title}
              </h1>
              <p className="mt-2 text-sm text-zinc-400 max-w-2xl">
                {copy.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className={ADMIN_SECONDARY_BTN_CLASS}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{copy.viewSite}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadJsonFile(
                    `ger-mongolia-content-${editLang}.json`,
                    draft
                  )
                }
                className={ADMIN_SECONDARY_BTN_CLASS}
              >
                <Download className="w-3.5 h-3.5" />
                <span>{copy.exportJson}</span>
              </button>
            </div>
          </div>

          {cmsSyncMode === 'local-fallback' && (
            <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{copy.localFallbackNotice}</span>
            </div>
          )}

          {/* Language Selector + Save Controls */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-medium text-zinc-400">
                {copy.editingLanguage}
              </span>
              <div className="inline-flex rounded-full border border-white/15 bg-white/[0.03] p-0.5">
                <button
                  type="button"
                  onClick={() => handleSelectEditLang('en')}
                  className={`px-3 py-1 text-xs rounded-full transition-colors cursor-pointer ${
                    editLang === 'en'
                      ? 'bg-white text-zinc-950 font-semibold'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  English (EN)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectEditLang('mn')}
                  className={`px-3 py-1 text-xs rounded-full transition-colors cursor-pointer ${
                    editLang === 'mn'
                      ? 'bg-white text-zinc-950 font-semibold'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  Монгол (MN)
                </button>
              </div>
              <span
                className={`text-xs font-mono px-2.5 py-1 rounded-full border ${
                  isDirty
                    ? 'border-amber-400/40 text-amber-200 bg-amber-500/10'
                    : 'border-white/10 text-zinc-400 bg-white/[0.02]'
                }`}
              >
                {isDirty
                  ? copy.unsavedChanges
                  : cmsSyncMode === 'firestore'
                    ? copy.syncedFirestore
                    : copy.allSaved}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {confirmReset ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={savingCms}
                    onClick={() => void handleResetDefaults()}
                    className={ADMIN_DANGER_BTN_CLASS}
                  >
                    Confirm Reset ({editLang.toUpperCase()})
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className={ADMIN_SECONDARY_BTN_CLASS}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className={ADMIN_SECONDARY_BTN_CLASS}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{copy.resetDefaults}</span>
                </button>
              )}

              {isDirty && (
                <button
                  type="button"
                  onClick={() => {
                    setDraft(siteContentByLang[editLang]);
                    setIsDirty(false);
                  }}
                  className={ADMIN_SECONDARY_BTN_CLASS}
                >
                  {copy.discardDraft}
                </button>
              )}

              <button
                type="button"
                disabled={savingCms}
                onClick={() => void handlePublishCms()}
                data-testid="admin-save-publish"
                className={ADMIN_PRIMARY_BTN_CLASS}
              >
                {justSaved ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Save className="w-3.5 h-3.5" />
                )}
                <span>
                  {savingCms
                    ? copy.saving
                    : justSaved
                      ? copy.allSaved
                      : copy.savePublish}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Section Tabs */}
        <div
          role="tablist"
          aria-label="Admin sections"
          className="flex flex-wrap items-center gap-2"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-full border transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-zinc-950 border-white font-semibold'
                    : 'bg-white/[0.03] text-zinc-300 border-white/15 hover:border-white/35 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Content */}
        {activeTab === 'site' && (
          <AdminSiteTab
            editLang={editLang}
            draft={draft}
            onChange={handleDraftChange}
          />
        )}

        {activeTab === 'programs' && (
          <AdminProgramsTab
            editLang={editLang}
            draft={draft}
            onChange={handleDraftChange}
          />
        )}

        {activeTab === 'tournament' && (
          <AdminTournamentTab
            editLang={editLang}
            draft={draft}
            allAvailableProjects={adminPitches}
            onChange={handleDraftChange}
          />
        )}

        {activeTab === 'projects' && (
          <AdminProjectsTab
            editLang={editLang}
            uiLang={uiLang}
            draft={draft}
            adminPitches={adminPitches}
            contacts={contacts}
            onChange={handleDraftChange}
            onUpdateLivePitch={onUpdateFullPitch}
            onDeleteLivePitch={onDeletePitch}
          />
        )}

        {activeTab === 'events' && (
          <AdminEventsTab
            editLang={editLang}
            draft={draft}
            onChange={handleDraftChange}
            onSyncEventStat={onSyncEventStat}
          />
        )}

        {activeTab === 'operations' && (
          <AdminOperationsTab
            editLang={editLang}
            uiLang={uiLang}
            draft={draft}
            rsvps={rsvps}
            events={events}
            mentors={mentors}
            adminsRoster={adminsRoster}
            isBootstrapAdmin={isBootstrapAdmin}
            onChange={handleDraftChange}
            onDeleteRsvp={onDeleteRsvp}
            onUpdateMentorStatus={onUpdateMentorStatus}
            onDeleteMentorApplication={onDeleteMentorApplication}
            onAddOrganizerAdmin={onAddOrganizerAdmin}
            onRemoveOrganizerAdmin={onRemoveOrganizerAdmin}
          />
        )}

        {activeTab === 'assets' && (
          <AdminAssetsTab
            editLang={editLang}
            draft={draft}
            events={events}
            projects={adminPitches}
          />
        )}
      </div>
    </section>
  );
}
