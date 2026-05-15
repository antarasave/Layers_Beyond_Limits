import { ButtonLink } from "./ButtonLink";
import { BrandImage } from "./BrandImage";
import { SITE_IMAGES } from "../lib/siteImages";

export function Hero() {
  return (
    <div id="top" className="border-b border-navy-200 bg-stem-cream pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-navy-600">
              Student-led · Community-rooted · STEM-forward
            </p>
            <h1 className="mt-6 font-display text-[2.1rem] font-bold uppercase leading-[1.05] tracking-[0.06em] text-navy-950 sm:text-5xl sm:leading-[1.02] lg:text-6xl xl:text-[4.25rem]">
              <span className="block">Expanding access to</span>
              <span className="mt-2 block">hands-on STEM education.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-navy-800 sm:text-lg">
              We bring robotics, coding, 3D modeling, and 3D printing to elementary students who
              deserve the same spark of curiosity and confidence that changed our lives through{" "}
              <span className="font-semibold text-navy-900">FIRST Robotics</span>.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="#donate">Support our mission</ButtonLink>
              <ButtonLink href="#partner" variant="secondary">
                Partner with us
              </ButtonLink>
              <ButtonLink href="#camps" variant="ghost">
                Explore camps
              </ButtonLink>
            </div>
            <p className="mt-10 max-w-md text-[10px] font-bold uppercase leading-relaxed tracking-[0.22em] text-navy-600">
              Serving Title I schools and families in Central Texas — starting with Ruth Barron
              Elementary in Pflugerville.
            </p>
          </div>

          <div className="lg:col-span-6">
            <BrandImage
              src={SITE_IMAGES.outreachFtc}
              alt="LBL founders on stage presenting a FIRST Tech Challenge match to an auditorium of elementary students"
              className="sm:min-h-[300px]"
              minHeightClass="min-h-[240px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
