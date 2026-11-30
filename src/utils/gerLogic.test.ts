import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_EVENTS, INITIAL_PROJECTS } from '../data/seedData';
import {
  createProjectEntry,
  filterEvents,
  filterProjects,
  getHashForPage,
  getRemainingSeats,
  parsePageFromHash,
  toggleEndorsement,
  validateMentorApplication,
  validatePitchSubmission,
  validateRsvp,
} from './gerLogic';

test('parsePageFromHash and getHashForPage resolve valid pages and default unknown hashes to home', () => {
  assert.equal(parsePageFromHash(''), 'home');
  assert.equal(parsePageFromHash('#'), 'home');
  assert.equal(parsePageFromHash('#programs'), 'programs');
  assert.equal(parsePageFromHash('#/tournament'), 'tournament');
  assert.equal(parsePageFromHash('#PROJECTS'), 'projects');
  assert.equal(parsePageFromHash('#events'), 'events');
  assert.equal(parsePageFromHash('#impact'), 'impact');
  assert.equal(parsePageFromHash('#unknown-page'), 'home');
  assert.equal(getHashForPage('home'), '#home');
  assert.equal(getHashForPage('tournament'), '#tournament');
});

test('filterProjects narrows by track and search keyword across conventional/reimagined approaches', () => {
  const educationOnly = filterProjects(INITIAL_PROJECTS, 'Education', '');
  assert.equal(educationOnly.length, 2);
  assert.ok(educationOnly.every((p) => p.track === 'Education'));

  const socraticMatch = filterProjects(INITIAL_PROJECTS, 'All', 'socratic');
  assert.equal(socraticMatch.length, 1);
  assert.equal(socraticMatch[0].title, 'Nomad Studio Learning Lab');

  const noMatch = filterProjects(INITIAL_PROJECTS, 'Engineering', 'bakery');
  assert.equal(noMatch.length, 0);
});

test('validatePitchSubmission rejects empty or incomplete inputs and accepts complete entries', () => {
  const invalid = validatePitchSubmission({
    title: '',
    founder: 'A',
    institution: '',
    city: '',
    track: 'Education',
    stage: 'Running Pilot',
    conventionalApproach: 'Too short',
    reimaginedApproach: 'Also short',
    email: 'invalid-email',
  });

  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.title);
  assert.ok(invalid.errors.founder);
  assert.ok(invalid.errors.institution);
  assert.ok(invalid.errors.city);
  assert.ok(invalid.errors.conventionalApproach);
  assert.ok(invalid.errors.reimaginedApproach);
  assert.ok(invalid.errors.email);

  const valid = validatePitchSubmission({
    title: 'Steppe Code Academy',
    founder: 'Temuulen B.',
    institution: 'National University of Mongolia',
    city: 'Ulaanbaatar',
    track: 'Education',
    stage: 'Running Pilot',
    conventionalApproach:
      'Traditional academies lecture syntax slides without letting students build real software.',
    reimaginedApproach:
      'Pairs six high-school students per mentor to ship community tools in Mongolian every four weeks.',
    email: 'temuulen@num.edu.mn',
  });

  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('createProjectEntry generates unique slug IDs and normalized applicant fields', () => {
  const entry = createProjectEntry(
    {
      title: 'Nomad Studio Learning Lab',
      founder: '  Bayar Bold  ',
      institution: 'MUST',
      city: 'Darkhan',
      track: 'Education',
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
});

test('filterEvents and getRemainingSeats accurately reflect category and user RSVP state', () => {
  const speakers = filterEvents(INITIAL_EVENTS, 'Speaker Series');
  assert.equal(speakers.length, 2);
  assert.ok(speakers.every((e) => e.category === 'Speaker Series'));

  const target = INITIAL_EVENTS[0];
  const beforeRsvp = getRemainingSeats(target, false);
  const afterRsvp = getRemainingSeats(target, true);
  assert.equal(afterRsvp, beforeRsvp - 1);
});

test('validateRsvp enforces required fields, email validity, and remaining capacity', () => {
  const soldOut = validateRsvp(
    {
      fullName: 'Ariunaa M.',
      email: 'ariunaa@example.mn',
      schoolOrOrg: 'NUM',
      role: 'Student',
    },
    0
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
    12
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

test('validateMentorApplication validates required mentor/speaker fields', () => {
  const invalid = validateMentorApplication({
    fullName: '',
    email: 'nope',
    organization: '',
    expertise: 'Software',
    contributionType: 'Speaker Series',
    note: 'Hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.organization);
  assert.ok(invalid.errors.note);

  const valid = validateMentorApplication({
    fullName: 'Erdenechimeg T.',
    email: 'erdene@tech.mn',
    organization: 'Steppe Cloud',
    expertise: 'Software',
    contributionType: 'Weekly Office Hours',
    note: 'Happy to host weekly software architecture reviews for Cohort 05.',
  });
  assert.equal(valid.valid, true);
});
