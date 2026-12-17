import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_EVENTS,
  INITIAL_MINI_WORKSHOPS,
  INITIAL_PROJECTS,
} from '../data/seedData';
import {
  getLocalizedMetrics,
  getLocalizedMiniWorkshops,
  getLocalizedPillars,
  getLocalizedSeedEvents,
  getLocalizedSeedProjects,
  getLocalizedTestimonials,
  getLocalizedTournamentStages,
} from '../i18n/translations';
import {
  formatCountTemplate,
  getDefaultSiteContent,
  mergeSiteContent,
} from '../services/siteContentService';
import {
  createProjectEntry,
  filterEvents,
  filterMiniWorkshops,
  filterProjects,
  generatePitchSlugId,
  getHashForPage,
  getRemainingSeats,
  mergeEventsWithLiveStats,
  parsePageFromHash,
  parseStoredLanguage,
  toggleEndorsement,
  validateMentorApplication,
  validatePitchSubmission,
  validateRsvp,
} from './gerLogic';

test('parsePageFromHash and getHashForPage resolve valid pages including admin and default unknown hashes to home', () => {
  assert.equal(parsePageFromHash(''), 'home');
  assert.equal(parsePageFromHash('#'), 'home');
  assert.equal(parsePageFromHash('#programs'), 'programs');
  assert.equal(parsePageFromHash('#/tournament'), 'tournament');
  assert.equal(parsePageFromHash('#PROJECTS'), 'projects');
  assert.equal(parsePageFromHash('#events'), 'events');
  assert.equal(parsePageFromHash('#impact'), 'impact');
  assert.equal(parsePageFromHash('#admin'), 'admin');
  assert.equal(parsePageFromHash('#unknown-page'), 'home');
  assert.equal(getHashForPage('home'), '#home');
  assert.equal(getHashForPage('tournament'), '#tournament');
  assert.equal(getHashForPage('admin'), '#admin');
});

test('parseStoredLanguage returns mn for mn and defaults all other values to en', () => {
  assert.equal(parseStoredLanguage('mn'), 'mn');
  assert.equal(parseStoredLanguage('en'), 'en');
  assert.equal(parseStoredLanguage(null), 'en');
  assert.equal(parseStoredLanguage('fr'), 'en');
});

test('bilingual seed content preserves exact item counts and IDs across EN and MN', () => {
  assert.equal(getLocalizedMetrics('mn').length, getLocalizedMetrics('en').length);
  const enPillars = getLocalizedPillars('en');
  const mnPillars = getLocalizedPillars('mn');
  assert.equal(enPillars.length, 4);
  assert.equal(mnPillars.length, enPillars.length);
  assert.equal(
    getLocalizedTournamentStages('mn').length,
    getLocalizedTournamentStages('en').length
  );
  assert.equal(
    getLocalizedTestimonials('mn').length,
    getLocalizedTestimonials('en').length
  );

  const enProjects = getLocalizedSeedProjects('en');
  const mnProjects = getLocalizedSeedProjects('mn');
  assert.equal(mnProjects.length, enProjects.length);
  assert.deepEqual(
    mnProjects.map((p) => p.id),
    enProjects.map((p) => p.id)
  );
  assert.notEqual(mnProjects[0].title, enProjects[0].title);

  const enEvents = getLocalizedSeedEvents('en');
  const mnEvents = getLocalizedSeedEvents('mn');
  assert.equal(mnEvents.length, enEvents.length);
  assert.deepEqual(
    mnEvents.map((e) => e.id),
    enEvents.map((e) => e.id)
  );
  assert.notEqual(mnEvents[0].title, enEvents[0].title);
  assert.ok(enEvents.some((e) => e.id === 'evt-comp-trading'));
  assert.ok(enEvents.some((e) => e.id === 'evt-comp-mock-trial'));
});

test('filterProjects narrows by track and search keyword across conventional/reimagined approaches', () => {
  const educationOnly = filterProjects(INITIAL_PROJECTS, 'Education & Youth Development', '');
  assert.equal(educationOnly.length, 2);
  assert.ok(educationOnly.every((p) => p.track === 'Education & Youth Development'));

  const socraticMatch = filterProjects(INITIAL_PROJECTS, 'All', 'socratic');
  assert.equal(socraticMatch.length, 1);
  assert.equal(socraticMatch[0].title, 'Nomad Studio Learning Lab');

  const noMatch = filterProjects(INITIAL_PROJECTS, 'Technology & Innovation', 'bakery');
  assert.equal(noMatch.length, 0);
});

test('validatePitchSubmission enforces blueprint length bounds in both English and Mongolian', () => {
  const invalidEn = validatePitchSubmission(
    {
      title: '',
      founder: 'A',
      institution: '',
      city: '',
      track: 'Education & Youth Development',
      stage: 'Running Pilot',
      conventionalApproach: 'Too short',
      reimaginedApproach: 'Also short',
      email: 'invalid-email',
    },
    'en'
  );

  assert.equal(invalidEn.valid, false);
  assert.ok(invalidEn.errors.title);
  assert.ok(invalidEn.errors.founder);
  assert.ok(invalidEn.errors.institution);
  assert.ok(invalidEn.errors.city);
  assert.ok(invalidEn.errors.conventionalApproach);
  assert.ok(invalidEn.errors.reimaginedApproach);
  assert.ok(invalidEn.errors.email);

  const invalidMn = validatePitchSubmission(
    {
      title: 'A',
      founder: 'B',
      institution: '',
      city: '',
      track: 'Education & Youth Development',
      stage: 'Running Pilot',
      conventionalApproach: 'Богино',
      reimaginedApproach: 'Бас богино',
      email: 'bad',
    },
    'mn'
  );
  assert.equal(invalidMn.valid, false);
  assert.ok(invalidMn.errors.title?.includes('3–120'));

  const valid = validatePitchSubmission(
    {
      title: 'Steppe Code Academy',
      founder: 'Temuulen B.',
      institution: 'National University of Mongolia',
      city: 'Ulaanbaatar',
      track: 'Education & Youth Development',
      stage: 'Running Pilot',
      conventionalApproach:
        'Traditional academies lecture syntax slides without letting students build real software.',
      reimaginedApproach:
        'Pairs six high-school students per mentor to ship community tools in Mongolian every four weeks.',
      email: 'temuulen@num.edu.mn',
    },
    'en'
  );

  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('createProjectEntry and generatePitchSlugId produce valid Firestore-safe IDs', () => {
  const entry = createProjectEntry(
    {
      title: 'Nomad Studio Learning Lab',
      founder: '  Bayar Bold  ',
      institution: 'MUST',
      city: 'Darkhan',
      track: 'Education & Youth Development',
      stage: 'Idea & Prototype',
      conventionalApproach: 'Lecture-heavy prep centers with large rooms.',
      reimaginedApproach: 'Hands-on peer workshop pods with open critique sessions.',
      email: 'bayar@must.edu.mn',
    },
    ['proj-nomad-studio-learning-lab']
  );

  assert.equal(entry.id, 'proj-nomad-studio-learning-lab-2');
  assert.equal(entry.founder, 'Bayar Bold');
  assert.equal(entry.cohort, 'Winter 2026 Applicant');
  assert.equal(entry.endorsements, 1);

  const cyrillicId = generatePitchSlugId('Монгол Код Студи', [], 'abc12');
  assert.match(cyrillicId, /^[a-zA-Z0-9_-]+$/);
});

test('mergeEventsWithLiveStats prevents double-counting seats when live Firestore stats exist', () => {
  const merged = mergeEventsWithLiveStats(INITIAL_EVENTS, {
    [INITIAL_EVENTS[0].id]: {
      eventId: INITIAL_EVENTS[0].id,
      capacity: 120,
      seatsTaken: 95,
    },
  });

  // Live stat already reflects the registered user (seatsTaken = 95 -> 25 remaining whether registered or not)
  assert.equal(merged[0].hasLiveStat, true);
  assert.equal(getRemainingSeats(merged[0], true), 25);
  assert.equal(getRemainingSeats(merged[0], false), 25);

  // Non-live event still adjusts locally
  assert.equal(merged[1].hasLiveStat, false);
  assert.equal(
    getRemainingSeats(merged[1], true),
    getRemainingSeats(merged[1], false) - 1
  );
});

test('filterEvents returns matching event categories', () => {
  const speakers = filterEvents(INITIAL_EVENTS, 'Speaker Series');
  assert.equal(speakers.length, 2);
  assert.ok(speakers.every((e) => e.category === 'Speaker Series'));
});

test('validateRsvp enforces required fields, email validity, and remaining capacity', () => {
  const soldOut = validateRsvp(
    {
      fullName: 'Ariunaa M.',
      email: 'ariunaa@example.mn',
      schoolOrOrg: 'NUM',
      role: 'Student',
    },
    0,
    'mn'
  );
  assert.equal(soldOut.valid, false);
  assert.ok(soldOut.errors.capacity);

  const valid = validateRsvp(
    {
      fullName: 'Ariunaa M.',
      email: 'ariunaa@example.mn',
      schoolOrOrg: 'NUM',
      role: 'Student',
    },
    12,
    'en'
  );
  assert.equal(valid.valid, true);
});

test('toggleEndorsement deterministically adds and removes project endorsements', () => {
  const added = toggleEndorsement([], 'proj-nomad-studio');
  assert.deepEqual(added.nextEndorsedIds, ['proj-nomad-studio']);
  assert.equal(added.delta, 1);

  const removed = toggleEndorsement(added.nextEndorsedIds, 'proj-nomad-studio');
  assert.deepEqual(removed.nextEndorsedIds, []);
  assert.equal(removed.delta, -1);
});

test('validateMentorApplication validates required mentor/speaker fields in EN and MN', () => {
  const invalid = validateMentorApplication(
    {
      fullName: '',
      email: 'nope',
      organization: '',
      expertise: 'Technology & Innovation',
      contributionType: 'Speaker Series',
      note: 'Hi',
    },
    'mn'
  );
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.organization);
  assert.ok(invalid.errors.note);

  const valid = validateMentorApplication(
    {
      fullName: 'Erdenechimeg T.',
      email: 'erdene@tech.mn',
      organization: 'Steppe Cloud',
      expertise: 'Technology & Innovation',
      contributionType: 'Weekly Office Hours',
      note: 'Happy to host weekly software architecture reviews for Cohort 05.',
    },
    'en'
  );
  assert.equal(valid.valid, true);
});

test('mini workshops filter by track, merge live stats, and maintain EN/MN parity', () => {
  const enWorkshops = getLocalizedMiniWorkshops('en');
  const mnWorkshops = getLocalizedMiniWorkshops('mn');

  assert.equal(enWorkshops.length, INITIAL_MINI_WORKSHOPS.length);
  assert.equal(mnWorkshops.length, enWorkshops.length);
  assert.deepEqual(
    mnWorkshops.map((w) => w.id),
    enWorkshops.map((w) => w.id)
  );
  assert.notEqual(mnWorkshops[0].title, enWorkshops[0].title);
  assert.notEqual(mnWorkshops[0].deliverable, enWorkshops[0].deliverable);
  assert.notEqual(mnWorkshops[0].workshopType, enWorkshops[0].workshopType);
  assert.notEqual(mnWorkshops[0].organizer, enWorkshops[0].organizer);
  assert.ok(enWorkshops.every((w) => w.speakerPhoto.endsWith('.jpg') && w.organizer.length > 0));

  assert.equal(filterMiniWorkshops(enWorkshops, 'All').length, 4);
  const techOnly = filterMiniWorkshops(enWorkshops, 'Technology & Innovation');
  assert.equal(techOnly.length, 2);
  assert.ok(techOnly.some((w) => w.id === 'ws-mongolian-webapp'));

  const merged = mergeEventsWithLiveStats(enWorkshops, {
    'ws-arduino-sensor': {
      eventId: 'ws-arduino-sensor',
      capacity: 20,
      seatsTaken: 18,
    },
  });
  const arduino = merged.find((w) => w.id === 'ws-arduino-sensor');
  assert.ok(arduino);
  assert.equal(arduino.hasLiveStat, true);
  assert.equal(getRemainingSeats(arduino, true), 2);
  assert.equal(getRemainingSeats(arduino, false), 2);
});

test('mergeSiteContent and formatCountTemplate preserve defaults while applying CMS overrides', () => {
  const defaults = getDefaultSiteContent('en');
  const merged = mergeSiteContent('en', {
    brand: 'Ger Custom Hub',
    hero: {
      ...defaults.hero,
      headline: 'Custom Headline',
    },
    events: [],
  });

  assert.equal(merged.brand, 'Ger Custom Hub');
  assert.equal(merged.hero.headline, 'Custom Headline');
  assert.equal(merged.hero.primaryCta, defaults.hero.primaryCta);
  assert.equal(merged.events.length, 0);
  assert.equal(merged.pillars.length, defaults.pillars.length);

  assert.equal(formatCountTemplate('Upcoming Events ({count})', 7), 'Upcoming Events (7)');
  assert.equal(formatCountTemplate('Events', 4), 'Events (4)');

  // Legacy YC tournament / removed tracks CMS snapshot upgrades cleanly
  const upgraded = mergeSiteContent('en', {
    nav: {
      ...defaults.nav,
      tournament: 'Tournament',
    },
    tournament: {
      ...defaults.tournament,
      eyebrow: 'Flagship Venture Tournament · Y-Combinator-Style Student Cohorts',
    },
  });
  assert.equal(upgraded.nav.tournament, 'Trading Comp');
  assert.equal(upgraded.tournament.eyebrow, defaults.tournament.eyebrow);
});


