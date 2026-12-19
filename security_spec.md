# Security Specification — Amethyst General Intelligence System (Firestore Rules)

## 1. Data Invariants
1. **Default Deny**: Every unmatched path under `/databases/{database}/documents` is strictly denied for both reads and writes.
2. **Published-Only Public Catalog Reads**: Non-admin clients may only `get` or `list` documents in `/dossiers/{dossierId}` where `resource.data.isPublished == true` (enforced inside the rule so client queries MUST include `where('isPublished', '==', true)`). No PII, emails, or passcodes are ever stored in `/dossiers`.
3. **Empress-Only Verified Writes**: Only verified Firebase Auth users (`request.auth != null && request.auth.token.email_verified == true`) matching the bootstrapped owner email (`t44100isacamper@gmail.com`) or an existing `/admins/{uid}` document may create, update, or delete `/dossiers/{dossierId}`.
4. **Immutable Creation Metadata & Server Timestamps**: `createdAt` and `isCustom` cannot be altered after creation; `createdAt` on create and `updatedAt` on create/update must strictly equal `request.time`.
5. **Strict Key Allowlist, Size Bounds & Array Guarding**: Every string field has explicit `.size()` bounds matching `firebase-blueprint.json`, every document ID satisfies `isValidId()`, `fileBase` matches `^[a-zA-Z0-9_\-]+$`, and every array field enforces max size and first-element map type checks.
6. **PII / Admin Isolation**: `/admins/{adminUid}` forbids `list` queries and restricts `get` strictly to the owner UID or bootstrapped owner email (`email_verified == true`).

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Anonymous Write**: Unauthenticated client attempts `setDoc('/dossiers/asia', validPayload)` → DENIED (Fails Pillar 1 / Auth Gate).
2. **Unverified Email Spoofing**: Authenticated user with `email: 't44100isacamper@gmail.com'` and `email_verified: false` attempts write → DENIED (Fails Verified Email Gate).
3. **Non-Admin Verified User Write**: Authenticated user with `email: 'attacker@example.com'`, `email_verified: true` attempts write → DENIED (Fails `isEmpressAdmin()`).
4. **Shadow Field Injection (Create)**: Admin attempts create with extra ghost field `isAdminOverride: true` → DENIED (Fails `keys().hasOnly(...)`).
5. **Shadow Field Injection (Update)**: Admin attempts update adding ghost field `shadowFlag: 1` → DENIED (Fails `affectedKeys().hasOnly(...)` + `isValidDossier()`).
6. **ID Poisoning**: Admin attempts create at `/dossiers/bad$id..with..spaces` or 200-char ID → DENIED (Fails `isValidId(dossierId)`).
7. **Identity Spoofing**: Admin attempts create with `updatedByUid: 'some-other-uid'` → DENIED (Fails `updatedByUid == request.auth.uid`).
8. **Client-Forged Timestamp**: Admin attempts create/update with `updatedAt: Timestamp.fromMillis(0)` instead of `serverTimestamp()` → DENIED (Fails `updatedAt == request.time`).
9. **Immortal Field Tampering**: Admin attempts update mutating `createdAt` or `isCustom` → DENIED (Fails `incoming().createdAt == existing().createdAt` & `affectedKeys().hasOnly(...)`).
10. **Value / Size Poisoning**: Admin attempts write with `catalogTitle` of 500 characters or `actors` array of 25 items → DENIED (Fails `.size()` bounds in `isValidDossier()`).
11. **Unfiltered Draft Scraping (`list`)**: Unauthenticated client queries `/dossiers` without `where('isPublished', '==', true)` → DENIED (Fails `allow list: if existing().isPublished == true || isEmpressAdmin()`).
12. **Admin Allowlist Escalation**: Regular verified user attempts `setDoc('/admins/' + myUid, { role: 'empress', ... })` → DENIED (Fails bootstrapped owner check).
