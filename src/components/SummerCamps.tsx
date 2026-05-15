import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";
import { ButtonLink } from "./ButtonLink";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { BrandImage } from "./BrandImage";
import { pickSummerCampPhoto } from "../lib/importedPhotos";

const camps = [
  {
    name: "FLL Discovery–style Camp",
    ages: "Ages 7–10",
    body: "Imaginative builds, guided programming puzzles, and teamwork challenges inspired by the spirit of FIRST LEGO League.",
  },
  {
    name: "FTC Foundations Camp",
    ages: "Ages 10–13",
    body: "Deeper mechanics and logic: drivetrains, sensors, autonomous thinking, and collaborative problem solving inspired by FIRST Tech Challenge.",
  },
];

export function SummerCamps() {
  const campPhoto = pickSummerCampPhoto();

  return (
    <Section id="camps" className="scroll-mt-28 border-t border-navy-100 bg-gradient-to-b from-stem-lavender/25 via-stem-cream to-stem-soft/50 py-14 sm:py-16 lg:py-20">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Summer 2026"
            title="Summer camps that fund classroom technology where it's needed most"
            subtitle="Camp tuition and sponsorships help us purchase 3D printers, filament, robotics kits, and classroom supplies for Title I schools like Ruth Barron Elementary. Parents get an exceptional week; students across our community get lasting access."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {camps.map((c) => (
              <div
                key={c.name}
                className="border border-navy-200 bg-white/90 p-5 backdrop-blur"
              >
                <p className="text-xs font-bold uppercase tracking-wide text-stem-lilac">{c.ages}</p>
                <h3 className="mt-2 font-display text-lg font-semibold text-navy-900">{c.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-700">{c.body}</p>
              </div>
            ))}
          </div>
          <ul className="mt-8 space-y-2 text-sm text-navy-800">
            {[
              "Hands-on robotics and programming",
              "Engineering notebooks and design habits",
              "Teamwork, creativity, and resilience",
              "A celebratory showcase for families",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-stem-sky" aria-hidden>
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#interest">Register Interest</ButtonLink>
            <ButtonLink href="#donate" variant="secondary">
              Sponsor a Camper
            </ButtonLink>
          </div>
          <p className="mt-4 text-xs text-navy-600">
            Dates, locations, and registration details will be posted here. Use the interest form
            and we'll keep you informed first.
          </p>
        </div>
        {campPhoto ? (
          <BrandImage
            src={campPhoto.url}
            alt={`${campPhoto.alt} — summer robotics camp`}
            className="shadow-card lg:min-h-[420px]"
            minHeightClass="min-h-[320px]"
          />
        ) : (
          <ImagePlaceholder
            label="Summer camp — robotics in action"
            className="min-h-[320px] shadow-card lg:min-h-[420px]"
          />
        )}
      </div>
    </Section>
  );
}
