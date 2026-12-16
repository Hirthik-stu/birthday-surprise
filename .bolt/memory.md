# Project memory

## Product intent & audience

- Romantic, cinematic birthday surprise website; two audiences: the developer (admin/owner) and his girlfriend (sole viewer). Strict separation: **Viewer mode** (read-only presentation flow) and **Admin mode** (login → dashboard with editing, reset, preview, logout). Viewer login never exposes editing; admin login never opens the presentation. Discreet "Admin" link on viewer login is the only admin entry point.
- Page flow (five stages): celebration → love letter ("How Your Presence Made My Life Better") → **Our Little Memories** (photo gallery) → **Find Yourself in My 2026 Vision Board** → apology. User mandates existing pages/content never be rewritten or redesigned — additions only.
- Gallery requirement (new): fourth photo slot is **optional** — show only uploaded photos, never empty frames or broken images; currently 3 photos ready, fourth to be uploaded later via dashboard. Gallery must be editable post-deployment without rebuild/redeploy.
- Supabase auth/DB/image upload **deferred but now required for gallery**: user wants persistent cloud storage with cross-device sync and live edits on the hosted site. Not yet wired (ran out of budget) — next step is a storage bucket + small photos table and pointing admin upload panels at it. Until then, frontend-only persistence.

## Brand personality & voice

- Premium, romantic, intimate, cinematic — warm, sincere letter tone; not playful-generic.
- Placeholder personas "Isabella" (recipient) / "Daniel" (sender); all content user-editable, never hard-coded as final.
- Memory page copy stays generic (no invented events/dates/places); personal text is admin-editable.

## Visual design & UX direction

- Palette: pastel pink, lavender, rose gold, cream; neutral `ink` palette for text.
- Typography: Playfair Display, Great Vibes (glowing celebration headline), Quicksand (body/UI).
- Mobile-first, responsive; smooth fades between stages; dreamy animated backgrounds (drifting orbs, twinkling stars, floating hearts), frosted-glass cards.
- **Memories page:** Polaroid/scrapbook gallery — tilted frames straighten on hover, script captions, floating hearts on hover, sparkles, staggered fade-ins. **Updated:** renders only uploaded photos (variable count 0–4); no placeholder/empty frames; photos appear immediately after upload + save.
- **Vision board page:** full image at original aspect ratio (never cropped) in frosted-glass frame, subtle scale-in reveal, editable message below; no stock/generated imagery.
- Admin login/dashboard use a separate neutral visual language; presentation screens are pure display views ("Relive the Magic" replays presentation only). Functional buttons only; validation nudge on empty login fields.

## Decisions, constraints & rationale

- Earlier restructure fixed presentation/editor UI overlap by splitting into separate mode components; keep that separation for all future additions.
- Persistence (current, interim): `src/contentStore.ts` (site text → localStorage) plus **separate image store (`useSiteImages`)** with its own localStorage key — images stored as saved image data; reset restores text defaults but intentionally leaves uploaded images untouched.
- **Pending work:** migrate gallery images to Supabase (bucket + photos table with read/write rules) so uploads sync across devices and remain editable on the deployed site; admin upload panels to be repointed at it. Deliberately not half-wired to avoid leaving the app broken.
- Memories gallery dashboard panel: upload/replace photos, remove, rearrange via arrows, captions — must continue supporting variable gallery length.
- Key files: `contentStore.ts`, `AdminDashboard.tsx`, `AdminLoginScreen.tsx` (frontend-only gate; password value never stored in memory), `BirthdayPresentation.tsx`, `App.tsx` (mode state), `LoginScreen.tsx`.
- Stack: Vite + React + TypeScript, Tailwind, lucide-react, `@/` alias; minimal dependencies per `.bolt/prompt` (effects hand-rolled). Typecheck + build verified clean after gallery change.
- No Supabase/secure auth yet — admin gate is explicitly not secure.

## Open questions & assumptions

- Supabase storage setup is the confirmed next step for the gallery; whether other content (text, vision board image) should also migrate or stay local is unresolved.
- localStorage size limits: large photo uploads may approach quota until DB storage lands; compression is a possible interim fallback.
- localStorage persistence is temporary; to be replaced by database + real auth; session/admin state persistence across refresh may also be needed.
- Viewer login validates non-empty fields only; DOB verification presumably part of future auth — unconfirmed.
- Whether letter → apology auto-advances or stays button-driven (currently button) may warrant confirmation.
- Admin credentials eventually need hashing/server-side (Supabase step).
- Single-user flow; no routing library — mode switching is local state in `App`; may need routing for future phases.