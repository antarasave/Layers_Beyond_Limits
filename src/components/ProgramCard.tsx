import type { ReactNode } from "react";

type ProgramCardProps = {
  icon: string;
  title: string;
  description: string;
  bullets?: string[];
  footer?: ReactNode;
};

export function ProgramCard({ icon, title, description, bullets, footer }: ProgramCardProps) {
  return (
    <article className="flex h-full flex-col border border-navy-200 bg-white p-6 transition hover:border-navy-400">
      <div className="flex items-start gap-4">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center border border-navy-200 bg-stem-soft text-lg"
          aria-hidden
        >
          {icon}
        </span>
        <div>
          <h3 className="font-display text-base font-bold leading-snug text-navy-950">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-navy-700">{description}</p>
        </div>
      </div>
      {bullets && bullets.length > 0 ? (
        <ul className="mt-4 flex-1 space-y-2 text-sm text-navy-700">
          {bullets.map((b) => (
            <li key={b} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-stem-sky" aria-hidden />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {footer ? <div className="mt-5 border-t border-navy-100 pt-4">{footer}</div> : null}
    </article>
  );
}
