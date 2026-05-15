import { BrandLogo } from "./BrandLogo";
import { ButtonLink } from "./ButtonLink";

const footerExplore = [
  { href: "#mission", label: "Mission" },
  { href: "#story", label: "Story" },
  { href: "#impact", label: "Impact" },
  { href: "#pathways", label: "Pathways" },
  { href: "#programs", label: "Programs" },
  { href: "#camps", label: "Camps" },
  { href: "#donate", label: "Support" },
  { href: "#partner", label: "Contact" },
];

export function Footer() {
  return (
    <footer id="footer-contact" className="border-t border-navy-100 bg-navy-950 text-stem-mist/90">
      <div className="border-b border-white/10 px-4 py-14 text-center sm:px-6 sm:py-16 lg:px-8">
        <p className="mx-auto max-w-4xl font-display text-2xl font-bold uppercase leading-snug tracking-tight text-white sm:text-3xl lg:text-[2.125rem]">
          Join us to make hands-on STEM a real option for every elementary student we can reach.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="#partner" variant="sky" className="!px-8 !py-3 text-xs font-bold uppercase tracking-[0.14em]">
            Partner with us
          </ButtonLink>
          <ButtonLink
            href="#donate"
            variant="secondary"
            className="!border-white/35 !bg-white/10 !text-white hover:!border-white/50 hover:!bg-white/15"
          >
            Support the mission
          </ButtonLink>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="w-fit border border-white/15 bg-white p-3">
                <BrandLogo className="h-12 w-auto sm:h-14" />
              </div>
              <div>
                <p className="font-display text-xl font-bold text-white">Layers Beyond Limits Inc.</p>
                <p className="mt-3 max-w-md text-sm leading-relaxed">
                  STEM summer camps, FIRST Robotics-inspired outreach, and hands-on learning for
                  elementary students in Title I schools — led by Westwood High School students who
                  believe every child deserves access.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-stem-lilac">Explore</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {footerExplore.map((l) => (
                <li key={l.href}>
                  <a className="font-medium text-stem-mist/90 hover:text-white" href={l.href}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-stem-lilac">Contact</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a className="hover:text-white" href="mailto:hello@layersbeyondlimits.org">
                  hello@layersbeyondlimits.org
                </a>
                <span className="mt-1 block text-xs text-stem-mist/60">Placeholder email — update when live.</span>
              </li>
              <li>
                <span className="text-stem-mist/70">Pflugerville, Texas area</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-stem-lilac">Social</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a className="hover:text-white" href="https://instagram.com" target="_blank" rel="noreferrer">
                  Instagram (coming soon)
                </a>
              </li>
              <li>
                <a className="hover:text-white" href="https://linkedin.com" target="_blank" rel="noreferrer">
                  LinkedIn (coming soon)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-stem-mist/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Layers Beyond Limits Inc. All rights reserved.</p>
          <p className="text-stem-mist/50">501(c)(3) status — update footer copy when confirmed.</p>
        </div>
      </div>
    </footer>
  );
}
