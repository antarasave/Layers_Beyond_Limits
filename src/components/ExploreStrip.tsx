const items = [
  {
    href: "#pathways",
    kicker: "STEM pathways",
    title: "Robotics teams & 3D printing",
    blurb:
      "We grow robotics culture alongside CAD and printers — explore each pathway, then tell us how you would like to collaborate.",
    cta: "Explore pathways",
  },
  {
    href: "#impact",
    kicker: "From the schools",
    title: "Ruth Barron Elementary impact",
    blurb:
      "Our first Title I partner in Pflugerville — LEGO robotics, real programming, and a capstone students still talk about.",
    cta: "See the impact",
  },
  {
    href: "#camps",
    kicker: "Summer 2026",
    title: "Camps that fund classroom technology",
    blurb:
      "Tuition and sponsorships help us buy printers, kits, and supplies for partners — parents get a great week; students get lasting access.",
    cta: "View summer camps",
  },
] as const;

export function ExploreStrip() {
  return (
    <section className="border-b border-navy-100 bg-white py-14 sm:py-16 lg:py-20" aria-labelledby="explore-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 id="explore-heading" className="sr-only">
          Explore programs and impact
        </h2>
        <div className="grid gap-6 md:grid-cols-3 md:gap-0 md:divide-x md:divide-navy-100">
          {items.map((item) => (
            <article
              key={item.href}
              className="flex flex-col justify-between md:px-8 md:first:pl-0 md:last:pr-0"
            >
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-navy-600">{item.kicker}</p>
                <h3 className="mt-4 font-display text-lg font-bold leading-snug tracking-tight text-navy-950 sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-700 sm:text-[0.9375rem]">{item.blurb}</p>
              </div>
              <a
                href={item.href}
                className="mt-8 inline-flex items-center gap-1 border-b border-navy-900 pb-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-navy-900 transition hover:border-stem-sky hover:text-navy-700"
              >
                {item.cta}
                <span aria-hidden>→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
