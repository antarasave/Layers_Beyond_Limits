import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";
import { BrandImage } from "./BrandImage";
import { SITE_IMAGES } from "../lib/siteImages";

export function Story() {
  return (
    <Section id="story" className="scroll-mt-28 bg-stem-soft/40 py-14 sm:py-16 lg:py-20">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="order-2 lg:order-1">
          <BrandImage
            src={SITE_IMAGES.classroomLego}
            alt="LBL mentors alongside elementary students programming LEGO robots at a laptop in a science classroom"
            className="shadow-card"
            minHeightClass="min-h-[260px] lg:min-h-[300px]"
          />
        </div>
        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Our story"
            title="Two students. One shared belief: younger kids should get a head start in STEM."
            subtitle="Layers Beyond Limits Inc. was founded by two Westwood High School students who compete on FIRST Robotics teams. FIRST taught us how to dream bigger, work as a team, and believe we could engineer real solutions. We started this nonprofit because we wished we'd had that same hands-on exposure earlier — especially in elementary school."
          />
          <blockquote className="mt-8 border-l-4 border-stem-sky bg-white p-6 text-navy-800 shadow-none">
            <p className="text-lg leading-relaxed italic">
              When you see a third grader light up because their robot finally turns the corner they
              coded — that is the moment you know access matters.
            </p>
            <footer className="mt-4 text-sm font-medium text-navy-600 not-italic">
              — Co-founders, Layers Beyond Limits Inc.
            </footer>
          </blockquote>
        </div>
      </div>
    </Section>
  );
}
