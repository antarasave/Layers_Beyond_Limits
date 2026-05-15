import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";
import { ProgramCard } from "./ProgramCard";

const programs = [
  {
    icon: "🧱",
    title: "Elementary Robotics Program",
    description:
      "Foundational robotics using approachable kits, structured challenges, and mentors who meet students where they are.",
    bullets: [
      "Build and rebuild with purpose",
      "Introduce sensors and simple mechanisms",
      "Celebrate teamwork and communication",
    ],
  },
  {
    icon: "🏆",
    title: "FIRST LEGO League Preparation",
    description:
      "Skills and habits that prepare students for an official FLL team: research, design cycles, gracious professionalism, and match readiness.",
    bullets: ["Project storytelling", "Robot game strategy", "Core values in practice"],
  },
  {
    icon: "🧊",
    title: "3D Modeling and Printing Education",
    description:
      "Students discover how digital designs become physical objects — a powerful bridge between art, math, and engineering.",
    bullets: ["CAD basics tailored for young learners", "Design for print constraints", "Safe, supervised printing workflows"],
  },
  {
    icon: "🍎",
    title: "Teacher STEM Support",
    description:
      "We want educators to feel equipped, not overwhelmed. We help teachers bring hands-on STEM into classrooms with practical guidance.",
    bullets: ["3D modeling coaching for staff", "Lesson scaffolding ideas", "Equipment planning support"],
  },
  {
    icon: "☀️",
    title: "Summer Robotics Camps",
    description:
      "High-energy camps that deepen skills during break — and help fund printers and supplies for Title I partners.",
    bullets: ["Age-banded tracks (FLL & FTC themes)", "Build, code, and present", "Scholarship-minded pricing where possible"],
  },
];

export function Programs() {
  return (
    <Section id="programs" className="scroll-mt-28 border-t border-navy-100 bg-stem-cream py-14 sm:py-16 lg:py-20">
      <SectionHeading
        align="center"
        eyebrow="Programs"
        title="What we build alongside schools, families, and students"
        subtitle="Every program is designed to be hands-on, inclusive, and connected to real STEM careers — starting with the joy of making something work."
      />
      <div className="mt-4 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {programs.map((p) => (
          <ProgramCard key={p.title} {...p} />
        ))}
      </div>
    </Section>
  );
}
