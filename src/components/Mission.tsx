import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";
import { GalleryStrip } from "./GalleryStrip";

export function Mission() {
  return (
    <Section id="mission" className="scroll-mt-28 bg-white py-14 sm:py-16 lg:py-20">
      <SectionHeading
        eyebrow="Our mission"
        title="STEM belongs in every classroom — and in every child's hands."
        subtitle="Layers Beyond Limits empowers underserved students with accessible, hands-on STEM education rooted in creativity, robotics, coding, and real-world problem solving."
      />
      <a
        href="#story"
        className="mb-10 inline-flex items-center gap-1 border-b border-navy-900 pb-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-navy-900 transition hover:border-stem-sky sm:mb-12"
      >
        Learn our story
        <span aria-hidden>→</span>
      </a>
      <GalleryStrip />
    </Section>
  );
}
