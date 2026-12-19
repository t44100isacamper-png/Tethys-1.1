# Security Specification — Amethyst General Intelligence System (Firestore Rules)

## 1. Data Invariants
1. **Default Deny**: Every unmatched path under `/databases/{database}/documents` is strictly denied for both reads and writes.
2. **Published-Only Public Catalog Reads**: Non-admin clients may only `get` or `list` documents in `/dossiers/{dossierId}` where `resource.data.isPublished == true` (enforced inside the rule so client queries MUST include `where('isPublished', '==', true)`). No PII, emails, or passcodes are ever stored in `/dossiers`.
3. **Empress-Only Verified Writes**: Only verified Firebase Auth users (`request.auth != null && request.auth.token.email_verified == true`) matching the bootstrapped owner email (`t44100isacamper@gmail.com`) or an existing `/admins/{uid}` document may create, update, or delete `/dossiers/{dossierId}`.
4. **Immutable Creation Metadata & Server Timestamps**: `createdAt` and `isCustom` cannot be altered after creation; `createdAt` on create and `updatedAt` on create/update must strictly equal `request.time`.
5. **Strict Key Allowlist, Size Bounds & Array Guarding**: Every string field has explicit `.size()` bounds matching `firebase-blueprint.json`, every document ID satisfies `isValidId()`, `fileBase` matches `^[a-zA-Z0-9_\-]+$`, and every array field enforces max size and first-element map type checks.
6. **PII / Admin Isolation**: `/admins/{adminUid}` forbids `list` queries and restricts `get` strictly to the owner UID or bootstrapped owner email (`email_verified == true`).
7. **Shared Playlist Synchronization (`/playlistTracks/{trackId}`)**: Public/all-login reads (`get`/`list`) are permitted strictly when `resource.data.isPublished == true` (zero PII stored); `create`, `update`, and `delete` are strictly restricted to verified `isEmpressAdmin()` accounts, with strict `kind`-specific format checks (`spotifyUri`, `youtubeId`, `audioUrl`), strict string `.size()` bounds, `addedByUid == request.auth.uid`, and immutable `createdAt`/`kind`/`addedByUid`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Anonymous Write**: Unauthenticated client attempts `setDoc('/dossiers/asia', validPayload)` or `setDoc('/playlistTracks/sp_1', validTrack)` → DENIED (Fails Pillar 1 / Auth Gate).
2. **Unverified Email Spoofing**: Authenticated user with `email: 't44100isacamper@gmail.com'` and `email_verified: false` attempts write → DENIED (Fails Verified Email Gate).
3. **Non-Admin Verified User Write**: Authenticated user with `email: 'attacker@example.com'`, `email_verified: true` attempts write to `/dossiers` or `/playlistTracks` → DENIED (Fails `isEmpressAdmin()`).
4. **Shadow Field Injection (Create)**: Admin attempts create on `/dossiers` or `/playlistTracks` with extra ghost field `isAdminOverride: true` → DENIED (Fails `keys().hasOnly(...)`).
5. **Shadow Field Injection (Update)**: Admin attempts update adding ghost field `shadowFlag: 1` → DENIED (Fails `affectedKeys().hasOnly(...)` + validation helper).
6. **ID Poisoning**: Admin attempts create at `/dossiers/bad$id..with..spaces` or `/playlistTracks/bad..id` or 200-char ID → DENIED (Fails `isValidId(...)`).
7. **Identity Spoofing**: Admin attempts create with `updatedByUid` or `addedByUid` set to `'some-other-uid'` → DENIED (Fails `== request.auth.uid`).
8. **Client-Forged Timestamp**: Admin attempts create/update with `updatedAt: Timestamp.fromMillis(0)` instead of `serverTimestamp()` → DENIED (Fails `updatedAt == request.time`).
9. **Immortal Field Tampering**: Admin attempts update mutating `createdAt`, `isCustom` (dossier), or `kind`/`addedByUid` (playlistTrack) → DENIED (Fails immutability & `affectedKeys().hasOnly(...)`).
10. **Value / Size / Scheme Poisoning**: Admin attempts write with `catalogTitle` of 500 characters, `javascript:alert(1)` in `audioUrl`/`sourceUrl`, malformed `spotifyUri`, or invalid `youtubeId` → DENIED (Fails `.size()` and regex bounds in `isValidDossier()` / `isValidPlaylistTrack()`).
11. **Unfiltered Draft Scraping (`list`)**: Unauthenticated client queries `/dossiers` or `/playlistTracks` without `where('isPublished', '==', true)` → DENIED (Fails `allow list: if existing().isPublished == true || isEmpressAdmin()`).
12. **Admin Allowlist Escalation**: Regular verified user attempts `setDoc('/admins/' + myUid, { role: 'empress', ... })` → DENIED (Fails bootstrapped owner check).
