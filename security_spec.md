# Ger Mongolia Security Specification (Phase 0 — Payload-First TDD)

## 1. Data Invariants
1. **Identity Integrity**: Every user-authored pitch, contact, endorsement, RSVP, and mentor application MUST bind `authorUid` / `userId` strictly to `request.auth.uid`, and require `request.auth.token.email_verified == true`.
2. **PII Isolation**: Public collections (`pitches`, `eventStats`) NEVER contain `email`, phone, or personal attendee details. Applicant emails live exclusively in `pitchContacts/{pitchId}`, attendee RSVPs in `eventRsvps/{rsvpId}`, and mentor details in `mentorApplications/{applicationId}`, readable only by the owning user or a verified organizer admin.
3. **Strict Keys & Size Bounds**: Every `create` validates both `hasAll(...)` and `hasOnly(...)`; every `update` uses action-based `affectedKeys().hasOnly(...)` wrapped by `isValid[Entity](incoming())`. Every string enforces explicit `minLength` / `maxLength` matching `firebase-blueprint.json`.
4. **Master Gate & Atomicity**: Endorsements under `pitches/{pitchId}/endorsements/{userId}` require the parent pitch to exist and require `endorsementCount` on `pitches/{pitchId}` to increment/decrement by exactly `1` atomically in the same batch (`getAfter` / `existsAfter`).
5. **Terminal & Admin State Locking**: Students can only submit pitches with `reviewStatus == 'submitted'` and `endorsementCount == 0`, and cannot self-promote to `finalist` or `awarded`. Only verified organizers (`isAdmin()`) may update `reviewStatus`, `grantStatus`, or mentor `status`.
6. **Temporal Integrity**: `createdAt` and `updatedAt` MUST equal `request.time` on write, and `createdAt` + `authorUid`/`userId` are immutable after creation.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Identity Spoofing on Pitch Create**: Creating `/pitches/p1` with `authorUid: "victim-uid"` while authenticated as `"attacker-uid"`. -> `PERMISSION_DENIED`.
2. **Self-Promotion on Pitch Create**: Creating `/pitches/p1` with `reviewStatus: "awarded"` or `endorsementCount: 999`. -> `PERMISSION_DENIED`.
3. **Shadow Field Injection on Pitch Create**: Creating `/pitches/p1` with an extra ghost field `isVerified: true`. -> `PERMISSION_DENIED`.
4. **Oversized String / Resource Poisoning**: Creating `/pitches/p1` with `reimaginedApproach` of 5,000 characters or ID containing invalid characters (`../hack`). -> `PERMISSION_DENIED`.
5. **Client Timestamp Forgery**: Creating `/pitches/p1` with a backdated `createdAt` instead of `request.time`. -> `PERMISSION_DENIED`.
6. **Unverified Admin Email Spoof**: Accessing `/pitchContacts/p1` with `email == "baasankhuu1470@gmail.com"` when `email_verified == false`. -> `PERMISSION_DENIED`.
7. **Cross-User PII Read**: Reading `/pitchContacts/p1` or `/eventRsvps/evt1_other` as a non-owner non-admin user. -> `PERMISSION_DENIED`.
8. **Orphaned Endorsement / Count Desync**: Incrementing `pitches/p1.endorsementCount` without atomically creating `pitches/p1/endorsements/{uid}`. -> `PERMISSION_DENIED`.
9. **Double Endorsement Jump**: Incrementing `pitches/p1.endorsementCount` by `+5` instead of `+1`. -> `PERMISSION_DENIED`.
10. **Editing Locked Finalist Pitch**: Non-admin author attempting to edit a pitch whose `reviewStatus` is already `'finalist'` or `'awarded'`. -> `PERMISSION_DENIED`.
11. **Mentor Self-Approval**: Authenticated user updating their own `mentorApplications/{id}` to `status: "approved"`. -> `PERMISSION_DENIED`.
12. **Seat Count Tampering**: User modifying `eventStats/{eventId}.capacity` or setting `seatsTaken` above `capacity`. -> `PERMISSION_DENIED`.
13. **Unauthorized CMS Write**: Non-admin authenticated user writing to `/siteContent/en` or creating `/siteContent/hack`. -> `PERMISSION_DENIED`.
14. **Admin Roster Escalation**: Non-bootstrap user creating `/admins/{uid}` to grant themselves organizer permissions. -> `PERMISSION_DENIED`.

