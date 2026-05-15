import { Section } from "./Section";
import { BrandImage } from "./BrandImage";
import { SITE_IMAGES } from "../lib/siteImages";

const milestones = [
  {
    title: "LEGO robotics in the classroom",
    detail:
      "Week after week, students learned to build, program, and operate LEGO robots with guidance from our team.",
  },
  {
    title: "Coding that moves something real",
    detail:
      "Programming wasn't abstract — it powered wheels, sensors, and strategies students could see and refine.",
  },
  {
    title: "Capstone obstacle course",
    detail:
      "At the end of the year, students coded their robots through an obstacle course challenge that celebrated growth and teamwork.",
  },
  {
    title: "What's next: FIRST LEGO League",
    detail:
      "We're working toward an official FIRST LEGO League team so students can experience friendly competition and extended mentorship.",
  },
];

export function ImpactBarron() {
  return (
    <Section id="impact" className="scroll-mt-28 bg-navy-900 py-14 text-white sm:py-16 lg:py-20">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-stem-sky">Ruth Barron Elementary</p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl text-balance">
            A Title I school in Pflugerville — and the first home of our robotics program
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-stem-mist/95">
            Partnering with Ruth Barron Elementary, we launched an after-school robotics experience
            designed for students who might not otherwise touch engineering tools until much later.
            Together, we proved that elementary students are ready for serious, joyful STEM when the
            environment is welcoming and the projects are hands-on.
          </p>
          <dl className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="border border-white/20 bg-white/5 p-4">
              <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-stem-lavender">School type</dt>
              <dd className="mt-2 font-display text-xl font-bold text-white">Title I</dd>
            </div>
            <div className="border border-white/20 bg-white/5 p-4">
              <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-stem-lavender">Focus</dt>
              <dd className="mt-2 font-display text-xl font-bold text-white">LEGO Robotics</dd>
            </div>
          </dl>
        </div>
        <ol className="space-y-4">
          {milestones.map((m, i) => (
            <li
              key={m.title}
              className="flex gap-4 border border-white/15 bg-white/[0.04] p-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/25 bg-stem-sky font-display text-xs font-bold uppercase tracking-wider text-navy-950">
                {i + 1}
              </span>
              <div>
                <h3 className="font-display text-base font-semibold text-white">{m.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-stem-mist/90">{m.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-14">
        <BrandImage
          src={SITE_IMAGES.ruthBarronStage}
          alt="Elementary students and Westwood mentors testing a small robot on a stage mat during a Ruth Barron robotics session"
          frameless
          className="bg-navy-950/30 ring-1 ring-white/15"
          minHeightClass="min-h-[260px] sm:min-h-[320px]"
        />
      </div>
    </Section>
  );
}
