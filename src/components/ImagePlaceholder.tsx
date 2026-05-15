type ImagePlaceholderProps = {
  label: string;
  className?: string;
};

export function ImagePlaceholder({ label, className = "" }: ImagePlaceholderProps) {
  return (
    <div
      className={`relative overflow-hidden border border-navy-200 bg-stem-soft ${className}`}
      role="img"
      aria-label={label}
    >
      <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(90deg,transparent_49%,#1e2a4a_49%,#1e2a4a_51%,transparent_51%),linear-gradient(0deg,transparent_49%,#1e2a4a_49%,#1e2a4a_51%,transparent_51%)] bg-[length:24px_24px]" />
      <div className="relative flex h-full min-h-[200px] flex-col items-center justify-center gap-3 p-8 text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center border border-navy-200 bg-white text-xl">
          📷
        </span>
        <p className="font-display text-sm font-semibold text-navy-800">{label}</p>
        <p className="max-w-xs text-xs text-navy-600">
          Add your robotics or camp photo here when ready.
        </p>
      </div>
    </div>
  );
}
