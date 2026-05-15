type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "";

  return (
    <div className={`max-w-3xl mb-10 sm:mb-14 ${alignClass}`}>
      {eyebrow ? (
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.28em] text-navy-600">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-navy-950 sm:text-4xl lg:text-[2.5rem] text-balance">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-lg text-navy-700/90 leading-relaxed">{subtitle}</p>
      ) : null}
    </div>
  );
}
