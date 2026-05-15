import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
};

export function Section({
  id,
  children,
  className = "",
  containerClassName = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-10",
}: SectionProps) {
  return (
    <section id={id} className={className}>
      <div className={containerClassName}>{children}</div>
    </section>
  );
}
