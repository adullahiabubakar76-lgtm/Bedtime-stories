# Security Specification — Bobo Bedtime Stories

## Data Invariants
1. **Admin RBAC (`isAdmin()`)**: Only verified users (`request.auth.token.email_verified == true`) whose verified email matches the bootstrapped owner email OR who have an active record in `admins/{uid}` have admin privileges. Self-assignment to `admins` is strictly forbidden.
2. **Stories (`stories/{storyId}`)**: Public visitors can only `get` or `list` stories where `status == 'published'`. Only verified admins can `create`, `update`, `delete`, or read `draft` stories. Every write enforces `isValidStory()`, bounded strings, `updatedBy == request.auth.uid`, and `updatedAt == request.time`.
3. **Frontend Control (`siteConfig/frontend`)**: Public visitors can `get` `siteConfig/frontend` (non-PII display settings and section toggles). Only verified admins can write `siteConfig/frontend`, validated by `isValidSiteConfig()` with bounded fields, `updatedBy == request.auth.uid`, and `updatedAt == request.time`.
4. **Characters (`characters/{characterId}`)**: Public readers can `get`/`list` character cards (`order >= 1`). Only verified admins can update character profiles.
5. **Community Interactions (`storyStats`, `storyLikes`, `storyComments`)**: Retain atomic counter invariants (`+1`/`-1`), verified Google login for likes/comments, own-comment deletion, and admin moderation deletion on `storyComments`.

## Dirty Dozen Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. Non-admin verified user trying to create or publish a document in `stories/{storyId}` -> denied (`!isAdmin()`).
2. Unverified-email user matching the admin email string attempting any write -> denied (`email_verified == false`).
3. Non-admin attempting to register their own UID in `admins/{uid}` (privilege escalation) -> denied (`!isAdmin()`).
4. Admin sending a shadow/ghost field (`"hacked": true`) on `stories` or `siteConfig` -> denied (`hasOnly` check).
5. Non-admin attempting to list `draft` stories via unfiltered `collection(db, 'stories')` query -> denied (`allow list` requires `resource.data.status == 'published' || isAdmin()`).
6. Forged `updatedBy` UID or client-forged past `updatedAt` timestamp on `stories` or `siteConfig` -> denied (`updatedBy == request.auth.uid` and `updatedAt == request.time`).
7. Non-admin attempting to edit `siteConfig/frontend` hero copy or visibility toggles -> denied (`!isAdmin()`).
8. Oversized or invalid-character `storyId` (`../etc` or >100 chars) on `stories/{storyId}` -> denied (`isValidStorySlug`).
9. `stories` payload with 0 paragraphs or >40 paragraphs or invalid `ageRange`/`moral` length -> denied (`isValidStory`).
10. Non-owner, non-admin user attempting to delete another family's `storyComments` document -> denied.
11. Unauthenticated `storyLikes` creation or liking someone else's `likeId` -> denied.
12. Modifying `storyStats.likesCount` by `+50` in a single batch -> denied (`== existing().likesCount + 1`).
