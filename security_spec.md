# Firestore Security Specification (`hti.com.pk` Blog CMS)

## 1. Data Invariants
1. **Master Admin Authority**: Only a verified administrator (`request.auth.token.email == 'hairtransplantinstituteislmbd@gmail.com' && request.auth.token.email_verified == true` or an existing UID in `/admins/{uid}`) can create, update, list drafts, or delete documents in `/blog_posts`.
2. **Public Draft Isolation**: Unauthenticated visitors and non-admin users can NEVER read (`get` or `list`) any `blog_posts` document whose `status` is `'draft'`. Only `status == 'published'` is publicly readable.
3. **Self-Escalation Lockout**: No user (other than the primary bootstrapped owner email with `email_verified == true`) can create or modify `/admins/{uid}`.
4. **Strict Document IDs & Schema**: Every document ID (`postSlug`, `adminId`) must match strict regex + length bounds (`<= 128` chars) and every incoming write must satisfy `hasAll` + `hasOnly` (no shadow/ghost fields like `isAdmin: true`).
5. **Immutable Audit Trail & Temporal Integrity**: `createdAt` must equal `request.time` on creation and never change on update; `updatedAt` must equal `request.time` on both create and update; `authorUid` must equal `request.auth.uid` on create and remain unchanged on update.

## 2. Adversarial Payloads Blocked (Red Team Check)
1. Unauthenticated `create` / `update` / `delete` on `/blog_posts/hack` -> `PERMISSION_DENIED`.
2. Unauthenticated `get` on draft `/blog_posts/secret-draft` (`status: 'draft'`) -> `PERMISSION_DENIED`.
3. Unauthenticated `list` without filtering `where('status', '==', 'published')` -> `PERMISSION_DENIED`.
4. Non-admin signed-in user attempting to write `/admins/{myUid}` -> `PERMISSION_DENIED`.
5. Spoofed token with `email == 'hairtransplantinstituteislmbd@gmail.com'` and `email_verified == false` -> `PERMISSION_DENIED`.
6. Ghost field injection (`isSuperAdmin: true` or `extra: 1`) on `create` or `update` -> `PERMISSION_DENIED` (`hasOnly` rejection).
7. Oversized slug (>128 chars) or invalid characters (`/../../etc`) -> `PERMISSION_DENIED` (`isValidId`).
8. Invalid category (`categoryId: 'spam'`) or status (`status: 'deleted'`) -> `PERMISSION_DENIED`.
9. Unbounded `sections` array (>15 sections) or `keyTakeaways` (>8 items) -> `PERMISSION_DENIED`.
10. Backdated or forged client `createdAt` / `updatedAt` timestamp != `request.time` -> `PERMISSION_DENIED`.
11. Mutating `slug`, `createdAt`, or `authorUid` during `update` -> `PERMISSION_DENIED`.
12. Non-string / oversized `h1` (>180 chars) or `metaDescription` (>260 chars) -> `PERMISSION_DENIED`.
