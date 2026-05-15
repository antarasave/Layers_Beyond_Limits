const pillars = [
  {
    headline: "Hands-on",
    body: "Students learn by building, testing, and iterating — not just watching. That mindset builds persistence and pride.",
  },
  {
    headline: "Confidence",
    body: "From lines of code to lines on a 3D model, every small win helps students see themselves as capable creators.",
  },
  {
    headline: "Access",
    body: "We prioritize Title I schools and communities where cost or logistics would otherwise keep STEM out of reach.",
  },
] as const;

export function PillarsStrip() {
  return (
    <section
      aria-labelledby="pillars-heading"
      className="border-y border-navy-900 bg-navy-950 py-14 text-white sm:py-16 lg:py-20"
    >
      <h2 id="pillars-heading" className="sr-only">
        How we approach STEM access
      </h2>
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:grid-cols-3 sm:gap-10 sm:px-6 lg:gap-16 lg:px-10">
        {pillars.map((p) => (
          <div key={p.headline}>
            <p className="font-display text-xl font-bold uppercase tracking-[0.18em] text-stem-sky sm:text-2xl">{p.headline}</p>
            <p className="mt-5 text-sm leading-relaxed text-stem-mist/90 sm:text-[0.9375rem]">{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
