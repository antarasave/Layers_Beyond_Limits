import { BrandImage } from "./BrandImage";
import { galleryPhotos } from "../lib/importedPhotos";

export function GalleryStrip() {
  if (galleryPhotos.length === 0) return null;

  return (
    <div className="mt-12 border-t border-navy-100 pt-12">
      <h3 className="border-b border-navy-200 pb-3 font-display text-lg font-bold uppercase tracking-[0.12em] text-navy-950 sm:text-xl">
        Snapshots from our programs
      </h3>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-navy-700">
        Real moments from classrooms, stages, and build sessions — the hands-on STEM access we are
        working to grow.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {galleryPhotos.map((p) => (
          <BrandImage
            key={p.url}
            src={p.url}
            alt={p.alt}
            minHeightClass="min-h-[200px] sm:min-h-[220px]"
          />
        ))}
      </div>
    </div>
  );
}
