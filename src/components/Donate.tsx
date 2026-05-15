import { Section } from "./Section";
import { ButtonLink } from "./ButtonLink";

const tiers = [
  { amount: "$25", label: "Basic robotics supplies", detail: "Consumables and small parts that keep builds moving." },
  { amount: "$75", label: "Filament & classroom materials", detail: "3D printing filament plus essentials teachers reach for daily." },
  { amount: "$150", label: "Robotics kit support", detail: "Meaningful progress toward a new kit or replacement components." },
  { amount: "$500+", label: "Major classroom technology", detail: "Printer purchases, larger kit bundles, or competition resources." },
];

export function Donate() {
  return (
    <Section id="donate" className="scroll-mt-28 border-t border-navy-100 bg-white py-14 sm:py-16 lg:py-20">
      <div className="border border-navy-200 bg-gradient-to-br from-navy-900 via-navy-900 to-navy-800 p-8 text-white sm:p-12 lg:p-14">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-stem-lilac">
              Donate and sponsor
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl text-balance text-white">
              Fuel kits, printers, and the mentors who show up for kids
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-stem-mist/95">
              Donations directly support LEGO robotics kits, 3D printers, filament, classroom supplies,
              and competition resources. Sponsors help us keep programs free or low-cost for Title I
              partners and expand to more schools.
            </p>
            <p className="mt-4 text-stem-mist/90">
              Layers Beyond Limits Inc. is a nonprofit built by students who volunteer countless hours
              because we believe access changes trajectories. Your support multiplies that time into
              tools, training, and opportunities that outlast any single school year.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#partner" variant="sky">
                Donate
              </ButtonLink>
              <ButtonLink
                href="#partner"
                variant="secondary"
                className="!border-white/30 !bg-white/10 !text-white hover:!bg-white/20 hover:!border-white/40"
              >
                Become a Sponsor
              </ButtonLink>
            </div>
            <p className="mt-4 text-xs text-stem-mist/70">
              Online giving link coming soon — for now, reach out through our partner form and we'll
              share the best way to contribute.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {tiers.map((t) => (
              <div
                key={t.amount}
                className="border border-white/20 bg-white/[0.06] p-5"
              >
                <p className="font-display text-2xl font-bold text-stem-sky">{t.amount}</p>
                <p className="mt-1 font-semibold text-white">{t.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-stem-mist/85">{t.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
