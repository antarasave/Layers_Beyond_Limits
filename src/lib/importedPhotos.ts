/**
 * Program photos load from either location (no code edits needed when you add files):
 *
 * - `public/images/` — any JPG/PNG/WebP except `.gitkeep` (served as `/images/...` in dev & prod)
 * - `src/assets/photos/` — same extensions (bundled by Vite)
 *
 * Use descriptive filenames (they become alt text hints). After adding files, restart `npm run dev`
 * if the dev server was already running (so Vite rescans globs).
 */

import { SITE_IMAGES } from "./siteImages";

const eagerFromAssets = import.meta.glob<string>("../assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}", {
  eager: true,
  query: "?url",
  import: "default",
});

const eagerFromPublic = import.meta.glob<string>("../../public/images/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}", {
  eager: true,
  query: "?url",
  import: "default",
});

const eagerUrlModules = { ...eagerFromAssets, ...eagerFromPublic };

export type ImportedPhoto = { url: string; alt: string; fileName: string };

function fileStemToAlt(fileName: string): string {
  const stem = fileName.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
  if (!stem) return "Layers Beyond Limits program photo";
  const words = stem.split(/\s+/).map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
  return words.join(" ");
}

export const importedPhotos: ImportedPhoto[] = Object.entries(eagerUrlModules)
  .map(([path, url]) => {
    const fileName = path.split("/").pop() ?? "photo";
    return { url, fileName, alt: fileStemToAlt(fileName) };
  })
  .sort((a, b) => a.fileName.localeCompare(b.fileName, undefined, { sensitivity: "base" }));

/** Hero / story / impact / logo — not repeated in the mission “Snapshots” grid */
const canonicalImageFiles = new Set<string>(
  Object.values(SITE_IMAGES).map((path) => path.split("/").pop() ?? ""),
);

export const galleryPhotos = importedPhotos.filter((p) => !canonicalImageFiles.has(p.fileName));

function matchPhoto(test: (p: ImportedPhoto) => boolean): ImportedPhoto | undefined {
  return importedPhotos.find(test);
}

export function pickSummerCampPhoto(): ImportedPhoto | undefined {
  const withoutLogo = importedPhotos.filter((p) => p.fileName !== "lbl-logo.png");
  return (
    matchPhoto(
      (p) =>
        p.fileName !== "lbl-logo.png" &&
        (/summer|camp|fll|ftc|robot/i.test(p.fileName) || /summer|camp|fll|ftc|robot/i.test(p.alt)),
    ) ?? withoutLogo[0]
  );
}

export function pickMakerspacePhoto(): ImportedPhoto | undefined {
  return matchPhoto(
    (p) =>
      /3d|print|maker|cad|filament|model/i.test(p.fileName) ||
      /3d|print|maker|cad|filament|model/i.test(p.alt),
  );
}
