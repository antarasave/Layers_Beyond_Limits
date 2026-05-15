/**
 * Navbar logo + main story photos live under `public/images/` (URLs are `/images/<filename>`):
 *
 * - lbl-logo.png — wordmark + infinity mark
 * - outreach-ftc-presentation.png — auditorium / FIRST Tech Challenge outreach
 * - ruth-barron-robotics-stage.png — hands-on robot session on stage
 * - classroom-lego-mentoring.png — LEGO + laptop in the classroom
 *
 * **Any other** JPG/PNG/WebP in `public/images/` is picked up automatically for the mission
 * gallery, summer camps, and keyword-matched 3D pathway shots (see `src/lib/importedPhotos.ts`).
 * Restart `npm run dev` after adding or renaming images so Vite rescans them.
 *
 * You can also add photos under `src/assets/photos/`; they merge into the same gallery.
 */

export const SITE_IMAGES = {
  logo: "/images/lbl-logo.png",
  outreachFtc: "/images/outreach-ftc-presentation.png",
  ruthBarronStage: "/images/ruth-barron-robotics-stage.png",
  classroomLego: "/images/classroom-lego-mentoring.png",
} as const;
