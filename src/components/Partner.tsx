import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";
import { ContactForm } from "./ContactForm";

const audiences = [
  {
    title: "Schools & teachers",
    body: "Bring robotics, 3D skills, and co-designed STEM experiences to your campus — especially Title I partners ready to pilot or expand.",
  },
  {
    title: "Parents & families",
    body: "Register interest for summer camps, ask questions about after-school opportunities, or invite us to connect with your PTA.",
  },
  {
    title: "Local businesses",
    body: "Sponsor kits, printers, or camp scholarships. We'll work with you on meaningful recognition that fits your brand values.",
  },
];

export function Partner() {
  return (
    <Section id="partner" className="scroll-mt-28 border-t border-navy-100 bg-stem-soft/30 py-14 sm:py-16 lg:py-20">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
        <div>
          <SectionHeading
            eyebrow="Partner with us"
            title="Let's build confident young engineers — together"
            subtitle="Whether you represent a school, a classroom, a family, or a business in Central Texas, we would love to hear from you. Tell us who you are and what you're hoping to create for students."
          />
          <div className="mt-8 space-y-4">
            {audiences.map((a) => (
              <div
                key={a.title}
                className="border border-navy-200 bg-white/90 p-5 backdrop-blur"
              >
                <h3 className="font-display text-lg font-semibold text-navy-900">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-700">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
        <ContactForm id="interest" />
      </div>
    </Section>
  );
}
