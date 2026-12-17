import { ASSET_PATHS } from '../data/seedData';
import {
  getLocalizedMetrics,
  getLocalizedMiniWorkshops,
  getLocalizedPillars,
  getLocalizedSeedEvents,
  getLocalizedSeedProjects,
  getLocalizedTestimonials,
  getLocalizedTournamentStages,
  UI_COPY,
} from '../i18n/translations';
import type { Language, SiteContentBundle } from '../types';

const LOCAL_CMS_PREFIX = 'ger_mongolia_cms_override_v2_';

const ACTIVE_TRACK_SET = new Set<string>([
  'Education & Youth Development',
  'Business & Economic Empowerment',
  'Policy, Governance & Civic Engagement',
  'Technology & Innovation',
]);

function hasLegacyYcCopy(text?: string | null): boolean {
  if (!text) return false;
  return /y[-\s]?combinator|venture tournament|demo day|eight-week cohort|оюутны тэмцээн|найман долоо хоногийн ээлжийн/i.test(
    text
  );
}

export function getDefaultSiteContent(lang: Language): SiteContentBundle {
  const t = UI_COPY[lang];
  const defaultProjects = getLocalizedSeedProjects(lang);
  const featured =
    defaultProjects.find((p) => p.featured) ?? defaultProjects[0];

  return {
    lang,
    brand: t.brand,
    headerCta: t.headerCta,
    nav: {
      home: t.nav.home,
      programs: t.nav.programs,
      tournament: t.nav.tournament,
      projects: t.nav.projects,
      events: t.nav.events,
      impact: t.nav.impact,
    },
    hero: {
      eyebrow: t.hero.eyebrow,
      headline: t.hero.headline,
      body: t.hero.body,
      primaryCta: t.hero.primaryCta,
      secondaryCtaLabel:
        lang === 'mn'
          ? 'Удахгүй болох эвент ({count})'
          : 'Upcoming Events ({count})',
      trajectoryCaption: t.hero.trajectoryCaption,
      exploreEyebrow: t.hero.exploreEyebrow,
      exploreHeading: t.hero.exploreHeading,
      photoCaption: t.hero.photoCaption,
      heroImage: ASSET_PATHS.heroFoundry,
      trajectoryNodes: t.hero.trajectoryNodes.map((n) => ({ ...n })),
    },
    metrics: getLocalizedMetrics(lang).map((m) => ({ ...m })),
    programs: {
      eyebrow: t.programs.eyebrow,
      heading: t.programs.heading,
      body: t.programs.body,
      triptychCaptions: t.programs.triptych.map((item) => item.caption),
      miniWorkshopsEyebrow: t.programs.miniWorkshops.eyebrow,
      miniWorkshopsHeading: t.programs.miniWorkshops.heading,
      miniWorkshopsBody: t.programs.miniWorkshops.body,
    },
    pillars: getLocalizedPillars(lang).map((p) => ({
      ...p,
      deliverables: [...p.deliverables],
    })),
    tournament: {
      eyebrow: t.tournament.eyebrow,
      heading: t.tournament.heading,
      body: t.tournament.body,
      cta: t.tournament.cta,
      featuredLabel: t.tournament.featuredLabel,
      conventionalLabel: t.tournament.conventionalLabel,
      reimaginedLabel: t.tournament.reimaginedLabel,
      exploreAllSub: t.tournament.exploreAllSub,
      openDirectory: t.tournament.openDirectory,
      featuredProjectId: featured?.id ?? 'proj-nomad-studio',
    },
    tournamentStages: getLocalizedTournamentStages(lang).map((s) => ({ ...s })),
    projectsPage: {
      eyebrow: t.projects.eyebrow,
      heading: t.projects.heading,
      body: t.projects.body,
    },
    projects: defaultProjects.map((p) => ({
      ...p,
      metrics: p.metrics.map((m) => ({ ...m })),
    })),
    eventsPage: {
      eyebrow: t.events.eyebrow,
      heading: t.events.heading,
      miniWorkshopsCallout: t.events.miniWorkshopsCallout,
      miniWorkshopsLink: t.events.miniWorkshopsLink,
    },
    events: getLocalizedSeedEvents(lang).map((e) => ({ ...e })),
    miniWorkshops: getLocalizedMiniWorkshops(lang).map((w) => ({ ...w })),
    impact: {
      eyebrow: t.impact.eyebrow,
      heading: t.impact.heading,
      mentorEyebrow: t.impact.mentorEyebrow,
      mentorHeading: t.impact.mentorHeading,
      mentorBody: t.impact.mentorBody,
      activeMentorsBase: 42,
      partnerAimagsCount: 6,
      footerNote: t.impact.footerNote,
    },
    testimonials: getLocalizedTestimonials(lang).map((item) => ({ ...item })),
    footer: {
      description: t.footer.description,
      cohortHeading: t.footer.cohortHeading,
      cohortBody: t.footer.cohortBody,
      cohortCta: t.footer.cohortCta,
      copyright: t.footer.copyright,
      cities: t.footer.cities,
    },
  };
}

export function mergeSiteContent(
  lang: Language,
  override?: Partial<SiteContentBundle> | null
): SiteContentBundle {
  const base = getDefaultSiteContent(lang);
  if (!override) return base;

  // Detect stale CMS snapshots saved prior to removing Health/Environment tracks or YC tournament
  const hasLegacyTournamentOverride =
    hasLegacyYcCopy(override.tournament?.eyebrow) ||
    hasLegacyYcCopy(override.tournament?.heading) ||
    hasLegacyYcCopy(override.tournament?.body);

  const hasLegacyStagesOverride =
    Array.isArray(override.tournamentStages) &&
    override.tournamentStages.some(
      (s) => hasLegacyYcCopy(s.title) || hasLegacyYcCopy(s.description)
    );

  const hasLegacyHeroOverride =
    hasLegacyYcCopy(override.hero?.body) ||
    Boolean(
      override.hero?.trajectoryNodes?.some((n) => hasLegacyYcCopy(n.summary))
    );

  const hasLegacyPillars =
    Array.isArray(override.pillars) &&
    override.pillars.some((p) => !ACTIVE_TRACK_SET.has(p.track));

  const hasLegacyEvents =
    Array.isArray(override.events) &&
    override.events.some(
      (e) => e.id === 'evt-comp-foundry-demo' || !ACTIVE_TRACK_SET.has(e.track)
    );

  const mergedNav = {
    ...base.nav,
    ...(override.nav ?? {}),
  };
  if (
    hasLegacyTournamentOverride ||
    mergedNav.tournament === 'Tournament' ||
    mergedNav.tournament === 'Тэмцээн'
  ) {
    mergedNav.tournament = base.nav.tournament;
  }

  return {
    ...base,
    brand: override.brand || base.brand,
    headerCta: override.headerCta || base.headerCta,
    nav: mergedNav,
    hero: hasLegacyHeroOverride
      ? {
          ...base.hero,
          headline: override.hero?.headline || base.hero.headline,
          heroImage: override.hero?.heroImage || base.hero.heroImage,
        }
      : {
          ...base.hero,
          ...(override.hero ?? {}),
          trajectoryNodes:
            Array.isArray(override.hero?.trajectoryNodes) &&
            override.hero.trajectoryNodes.length > 0
              ? override.hero.trajectoryNodes
              : base.hero.trajectoryNodes,
        },
    metrics: Array.isArray(override.metrics)
      ? override.metrics
      : base.metrics,
    programs: hasLegacyPillars
      ? base.programs
      : {
          ...base.programs,
          ...(override.programs ?? {}),
          triptychCaptions:
            Array.isArray(override.programs?.triptychCaptions) &&
            override.programs.triptychCaptions.length > 0
              ? override.programs.triptychCaptions
              : base.programs.triptychCaptions,
        },
    pillars:
      Array.isArray(override.pillars) && !hasLegacyPillars
        ? override.pillars
        : base.pillars,
    tournament: hasLegacyTournamentOverride
      ? base.tournament
      : {
          ...base.tournament,
          ...(override.tournament ?? {}),
        },
    tournamentStages:
      Array.isArray(override.tournamentStages) && !hasLegacyStagesOverride
        ? override.tournamentStages
        : base.tournamentStages,
    projectsPage: {
      ...base.projectsPage,
      ...(override.projectsPage ?? {}),
    },
    projects: Array.isArray(override.projects)
      ? override.projects.map((p) =>
          ACTIVE_TRACK_SET.has(p.track)
            ? p
            : { ...p, track: 'Technology & Innovation' }
        )
      : base.projects,
    eventsPage: {
      ...base.eventsPage,
      ...(override.eventsPage ?? {}),
    },
    events:
      Array.isArray(override.events) && !hasLegacyEvents
        ? override.events
        : base.events,
    miniWorkshops: Array.isArray(override.miniWorkshops)
      ? override.miniWorkshops.map((w) =>
          ACTIVE_TRACK_SET.has(w.track)
            ? w
            : { ...w, track: 'Technology & Innovation' }
        )
      : base.miniWorkshops,
    impact: {
      ...base.impact,
      ...(override.impact ?? {}),
    },
    testimonials: Array.isArray(override.testimonials)
      ? override.testimonials
      : base.testimonials,
    footer: {
      ...base.footer,
      ...(override.footer ?? {}),
    },
    updatedAtMs: override.updatedAtMs,
    updatedByUid: override.updatedByUid,
  };
}

export function formatCountTemplate(template: string, count: number): string {
  if (template.includes('{count}')) {
    return template.replace(/\{count\}/g, String(count));
  }
  return `${template} (${count})`;
}

export function readLocalSiteContent(
  lang: Language
): Partial<SiteContentBundle> | null {
  try {
    const raw = window.localStorage.getItem(`${LOCAL_CMS_PREFIX}${lang}`);
    if (!raw) return null;
    return JSON.parse(raw) as Partial<SiteContentBundle>;
  } catch {
    return null;
  }
}

export function writeLocalSiteContent(
  lang: Language,
  content: SiteContentBundle | null
): void {
  try {
    const key = `${LOCAL_CMS_PREFIX}${lang}`;
    if (!content) {
      window.localStorage.removeItem(key);
      return;
    }
    window.localStorage.setItem(key, JSON.stringify(content));
  } catch {
    // Ignore storage quota errors
  }
}
