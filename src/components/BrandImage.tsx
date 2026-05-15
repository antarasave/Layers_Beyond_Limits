import { useState } from "react";
import { ImagePlaceholder } from "./ImagePlaceholder";

type BrandImageProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  minHeightClass?: string;
  /** Logos on soft panels — lighter chrome */
  frameless?: boolean;
};

export function BrandImage({
  src,
  alt,
  className = "",
  imgClassName = "h-full w-full object-cover",
  minHeightClass = "min-h-[220px]",
  frameless = false,
}: BrandImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <ImagePlaceholder label={alt} className={`${minHeightClass} ${className}`} />;
  }

  const frame = frameless
    ? "border-0 bg-transparent shadow-none ring-0"
    : "border border-navy-200 bg-navy-50 shadow-none";

  return (
    <figure className={`relative overflow-hidden rounded-none ${frame} ${minHeightClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        className={imgClassName}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    </figure>
  );
}
