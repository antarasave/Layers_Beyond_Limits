import { useState } from "react";
import { SITE_IMAGES } from "../lib/siteImages";

type BrandLogoProps = {
  className?: string;
};

export function BrandLogo({ className = "" }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-stem-sky to-stem-lilac text-sm font-bold text-navy-900 shadow-sm ${className}`}
        aria-hidden
      >
        L
      </span>
    );
  }

  return (
    <img
      src={SITE_IMAGES.logo}
      alt="Layers Beyond Limits Inc."
      className={`h-9 w-auto max-h-10 object-contain sm:h-10 ${className}`}
      loading="eager"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
