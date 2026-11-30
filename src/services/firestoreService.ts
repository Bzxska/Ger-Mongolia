import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
  type DocumentData,
  type Unsubscribe,
} from 'firebase/firestore';
import { auth, BOOTSTRAP_ADMIN_EMAIL, db } from '../firebase';
import type {
  AuthUserSummary,
  GerEvent,
  LiveEventRsvp,
  LiveEventStat,
  LiveMentorApplication,
  LivePitchContact,
  MentorApplicationInput,
  MentorStatus,
  PitchReviewStatus,
  PitchSubmissionInput,
  RsvpInput,
  TournamentProject,
} from '../types';
import { generatePitchSlugId } from '../utils/gerLogic';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData.map((provider) => ({
          providerId: provider.providerId,
          displayName: provider.displayName,
          email: provider.email,
          photoUrl: provider.photoURL,
        })) || [],
    },
    operationType,
    path,
  };
  const serialized = JSON.stringify(errInfo);
  console.error('Firestore Error: ', serialized);
  throw new Error(serialized);
}

function toMillis(value: unknown): number {
  if (value instanceof Timestamp) {
    return value.toMillis();
  }
  return Date.now();
}

function docToProject(id: string, data: DocumentData): TournamentProject {
  const track = data.track as TournamentProject['track'];
  const stage = data.stage as TournamentProject['stage'];
  const cohort = String(data.cohort ?? 'Winter 2026 Applicant');
  const reviewStatus = (data.reviewStatus ?? 'submitted') as PitchReviewStatus;

  return {
    id,
    title: String(data.title ?? ''),
    founder: String(data.founder ?? ''),
    institution: String(data.institution ?? ''),
    city: String(data.city ?? ''),
    track,
    cohort,
    stage,
    conventionalApproach: String(data.conventionalApproach ?? ''),
    reimaginedApproach: String(data.reimaginedApproach ?? ''),
    summary: String(data.summary ?? data.reimaginedApproach ?? ''),
    metrics: [
      { label: 'Track', value: track },
      { label: 'Stage', value: stage },
      { label: 'Cohort', value: cohort },
    ],
    grantStatus: String(data.grantStatus ?? 'Under Cohort 05 Review'),
    endorsements: Number(data.endorsementCount ?? 0),
    source: 'firestore',
    authorUid: String(data.authorUid ?? ''),
    reviewStatus,
    createdAtMs: toMillis(data.createdAt),
  };
}

export async function checkIsOrganizerAdmin(
  user: AuthUserSummary | null
): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (user.email.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL.toLowerCase()) {
    return true;
  }
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists() && snap.data()?.role === 'organizer';
  } catch {
    return false;
  }
}

export function subscribeToPublicPitches(
  onUpdate: (projects: TournamentProject[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = 'pitches';
  const q = query(
    collection(db, path),
    where('reviewStatus', 'in', ['submitted', 'finalist', 'awarded'])
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs
        .map((d) => docToProject(d.id, d.data()))
        .sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
      onUpdate(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export function subscribeToAdminPitches(
  onUpdate: (projects: TournamentProject[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = 'pitches';
  const q = query(collection(db, path));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs
        .map((d) => docToProject(d.id, d.data()))
        .sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
      onUpdate(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export function subscribeToEventStats(
  onUpdate: (stats: Record<string, LiveEventStat>) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = 'eventStats';
  const q = query(collection(db, path), where('capacity', '>', 0));
  return onSnapshot(
    q,
    (snapshot) => {
      const map: Record<string, LiveEventStat> = {};
      snapshot.docs.forEach((d) => {
        const data = d.data();
        map[d.id] = {
          eventId: String(data.eventId ?? d.id),
          capacity: Number(data.capacity ?? 0),
          seatsTaken: Number(data.seatsTaken ?? 0),
        };
      });
      onUpdate(map);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export function subscribeToUserRsvps(
  userId: string,
  onUpdate: (eventIds: string[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = 'eventRsvps';
  const q = query(collection(db, path), where('userId', '==', userId));
  return onSnapshot(
    q,
    (snapshot) => {
      const ids = snapshot.docs.map((d) => String(d.data().eventId ?? ''));
      onUpdate(ids.filter(Boolean));
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export function subscribeToAdminRsvps(
  onUpdate: (rsvps: LiveEventRsvp[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = 'eventRsvps';
  const q = query(collection(db, path));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: LiveEventRsvp[] = snapshot.docs
        .map((d) => {
          const data = d.data();
          return {
            id: d.id,
            eventId: String(data.eventId ?? ''),
            userId: String(data.userId ?? ''),
            fullName: String(data.fullName ?? ''),
            email: String(data.email ?? ''),
            schoolOrOrg: String(data.schoolOrOrg ?? ''),
            role: data.role as RsvpInput['role'],
            createdAtMs: toMillis(data.createdAt),
          };
        })
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
      onUpdate(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export function subscribeToAdminContacts(
  onUpdate: (contacts: Record<string, LivePitchContact>) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = 'pitchContacts';
  const q = query(collection(db, path));
  return onSnapshot(
    q,
    (snapshot) => {
      const map: Record<string, LivePitchContact> = {};
      snapshot.docs.forEach((d) => {
        const data = d.data();
        map[d.id] = {
          pitchId: String(data.pitchId ?? d.id),
          authorUid: String(data.authorUid ?? ''),
          email: String(data.email ?? ''),
        };
      });
      onUpdate(map);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export function subscribeToAdminMentorApplications(
  onUpdate: (apps: LiveMentorApplication[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = 'mentorApplications';
  const q = query(collection(db, path));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: LiveMentorApplication[] = snapshot.docs
        .map((d) => {
          const data = d.data();
          return {
            id: d.id,
            userId: String(data.userId ?? ''),
            fullName: String(data.fullName ?? ''),
            email: String(data.email ?? ''),
            organization: String(data.organization ?? ''),
            expertise: data.expertise as LiveMentorApplication['expertise'],
            contributionType:
              data.contributionType as LiveMentorApplication['contributionType'],
            note: String(data.note ?? ''),
            status: (data.status ?? 'pending') as MentorStatus,
            createdAtMs: toMillis(data.createdAt),
          };
        })
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
      onUpdate(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export function subscribeToUserMentorCount(
  userId: string,
  onUpdate: (count: number) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = 'mentorApplications';
  const q = query(collection(db, path), where('userId', '==', userId));
  return onSnapshot(
    q,
    (snapshot) => {
      onUpdate(snapshot.size);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export async function fetchUserEndorsedPitchIds(
  pitchIds: string[],
  userId: string
): Promise<string[]> {
  if (!pitchIds.length) return [];
  const results = await Promise.all(
    pitchIds.map(async (pitchId) => {
      try {
        const snap = await getDoc(
          doc(db, 'pitches', pitchId, 'endorsements', userId)
        );
        return snap.exists() ? pitchId : null;
      } catch {
        return null;
      }
    })
  );
  return results.filter((id): id is string => id !== null);
}

export async function submitPitchToFirestore(
  input: PitchSubmissionInput,
  user: AuthUserSummary,
  existingIds: string[]
): Promise<string> {
  const randomSuffix = Math.random().toString(36).slice(2, 7);
  const pitchId = generatePitchSlugId(input.title, existingIds, randomSuffix);
  const path = `pitches/${pitchId}`;

  const trimmedReimagined = input.reimaginedApproach.trim().slice(0, 800);
  const batch = writeBatch(db);

  batch.set(doc(db, 'pitches', pitchId), {
    title: input.title.trim().slice(0, 120),
    founder: input.founder.trim().slice(0, 100),
    institution: input.institution.trim().slice(0, 120),
    city: input.city.trim().slice(0, 60),
    track: input.track,
    cohort: 'Winter 2026 Applicant',
    stage: input.stage,
    conventionalApproach: input.conventionalApproach.trim().slice(0, 600),
    reimaginedApproach: trimmedReimagined,
    summary: trimmedReimagined,
    grantStatus: 'Under Cohort 05 Review',
    reviewStatus: 'submitted',
    endorsementCount: 0,
    authorUid: user.uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  batch.set(doc(db, 'pitchContacts', pitchId), {
    pitchId,
    authorUid: user.uid,
    email: input.email.trim().slice(0, 160),
    createdAt: serverTimestamp(),
  });

  try {
    await batch.commit();
    return pitchId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function togglePitchEndorsementInFirestore(
  pitchId: string,
  user: AuthUserSummary,
  currentlyEndorsed: boolean
): Promise<void> {
  const pitchRef = doc(db, 'pitches', pitchId);
  const endorsementRef = doc(db, 'pitches', pitchId, 'endorsements', user.uid);
  const path = `pitches/${pitchId}/endorsements/${user.uid}`;

  try {
    const pitchSnap = await getDoc(pitchRef);
    if (!pitchSnap.exists()) {
      throw new Error('Pitch record not found.');
    }
    const currentCount = Number(pitchSnap.data().endorsementCount ?? 0);
    const batch = writeBatch(db);

    if (currentlyEndorsed) {
      batch.delete(endorsementRef);
      batch.update(pitchRef, {
        endorsementCount: Math.max(0, currentCount - 1),
        updatedAt: serverTimestamp(),
      });
    } else {
      batch.set(endorsementRef, {
        pitchId,
        userId: user.uid,
        createdAt: serverTimestamp(),
      });
      batch.update(pitchRef, {
        endorsementCount: currentCount + 1,
        updatedAt: serverTimestamp(),
      });
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function reserveEventSeatInFirestore(
  event: GerEvent,
  input: RsvpInput,
  user: AuthUserSummary
): Promise<void> {
  const statRef = doc(db, 'eventStats', event.id);
  const rsvpId = `${event.id}_${user.uid}`;
  const rsvpRef = doc(db, 'eventRsvps', rsvpId);
  const path = `eventRsvps/${rsvpId}`;

  try {
    const statSnap = await getDoc(statRef);
    const batch = writeBatch(db);

    if (statSnap.exists()) {
      const currentTaken = Number(statSnap.data().seatsTaken ?? 0);
      batch.update(statRef, {
        seatsTaken: currentTaken + 1,
        updatedAt: serverTimestamp(),
      });
    } else {
      batch.set(statRef, {
        eventId: event.id,
        capacity: event.capacity,
        seatsTaken: event.seatsTaken + 1,
        updatedAt: serverTimestamp(),
      });
    }

    batch.set(rsvpRef, {
      eventId: event.id,
      userId: user.uid,
      fullName: input.fullName.trim().slice(0, 100),
      email: input.email.trim().slice(0, 160),
      schoolOrOrg: input.schoolOrOrg.trim().slice(0, 120),
      role: input.role,
      createdAt: serverTimestamp(),
    });

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function cancelEventSeatInFirestore(
  eventId: string,
  user: AuthUserSummary
): Promise<void> {
  const statRef = doc(db, 'eventStats', eventId);
  const rsvpId = `${eventId}_${user.uid}`;
  const rsvpRef = doc(db, 'eventRsvps', rsvpId);
  const path = `eventRsvps/${rsvpId}`;

  try {
    const statSnap = await getDoc(statRef);
    if (!statSnap.exists()) {
      return;
    }
    const currentTaken = Number(statSnap.data().seatsTaken ?? 0);
    const batch = writeBatch(db);
    batch.delete(rsvpRef);
    batch.update(statRef, {
      seatsTaken: Math.max(0, currentTaken - 1),
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function submitMentorApplicationToFirestore(
  input: MentorApplicationInput,
  user: AuthUserSummary
): Promise<string> {
  const appId = `mentor-${user.uid.slice(0, 12)}-${Date.now().toString(36)}`;
  const path = `mentorApplications/${appId}`;

  try {
    await setDoc(doc(db, 'mentorApplications', appId), {
      userId: user.uid,
      fullName: input.fullName.trim().slice(0, 100),
      email: input.email.trim().slice(0, 160),
      organization: input.organization.trim().slice(0, 120),
      expertise: input.expertise,
      contributionType: input.contributionType,
      note: input.note.trim().slice(0, 1000),
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return appId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updatePitchReviewInFirestore(
  pitchId: string,
  reviewStatus: PitchReviewStatus,
  grantStatus: string
): Promise<void> {
  const path = `pitches/${pitchId}`;
  try {
    await updateDoc(doc(db, 'pitches', pitchId), {
      reviewStatus,
      grantStatus: grantStatus.trim().slice(0, 80) || 'Under Cohort 05 Review',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateMentorStatusInFirestore(
  applicationId: string,
  status: MentorStatus
): Promise<void> {
  const path = `mentorApplications/${applicationId}`;
  try {
    await updateDoc(doc(db, 'mentorApplications', applicationId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
