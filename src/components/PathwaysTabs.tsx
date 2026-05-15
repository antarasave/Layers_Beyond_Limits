import { useCallback, useEffect, useState } from "react";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";
import { BrandImage } from "./BrandImage";
import { SITE_IMAGES } from "../lib/siteImages";
import { pickMakerspacePhoto } from "../lib/importedPhotos";

type TabId = "robotics" | "modeling";

function readTabFromHash(): TabId {
  if (typeof window === "undefined") return "robotics";
  return window.location.hash === "#3d-modeling" ? "modeling" : "robotics";
}

export function PathwaysTabs() {
  const [tab, setTab] = useState<TabId>(readTabFromHash);
  const makerspacePhoto = pickMakerspacePhoto();

  const applyHash = useCallback(() => {
    setTab(readTabFromHash());
  }, []);

  useEffect(() => {
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [applyHash]);

  function selectTab(next: TabId) {
    setTab(next);
    const id = next === "robotics" ? "robotics-teams" : "3d-modeling";
    window.history.replaceState(null, "", `#${id}`);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  return (
    <Section id="pathways" className="scroll-mt-28 border-t border-navy-100 bg-white py-14 sm:py-16 lg:py-20">
      <SectionHeading
        eyebrow="STEM pathways"
        title="Choose the track that fits your school or student"
        subtitle="We grow robotics culture alongside real design-and-print skills. Explore each pathway — then tell us how you'd like to collaborate."
      />

      <div
        role="tablist"
        aria-label="STEM focus areas"
        className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="inline-flex flex-wrap border border-navy-200 bg-stem-cream/50 p-0">
          <button
            type="button"
            role="tab"
            id="robotics-teams"
            aria-selected={tab === "robotics"}
            aria-controls="robotics-teams-panel"
            tabIndex={tab === "robotics" ? 0 : -1}
            onClick={() => selectTab("robotics")}
            className={`scroll-mt-28 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.16em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-navy-700 ${
              tab === "robotics"
                ? "bg-navy-900 text-white"
                : "bg-transparent text-navy-800 hover:bg-white"
            }`}
          >
            Robotics teams
          </button>
          <button
            type="button"
            role="tab"
            id="3d-modeling"
            aria-selected={tab === "modeling"}
            aria-controls="3d-modeling-panel"
            tabIndex={tab === "modeling" ? 0 : -1}
            onClick={() => selectTab("modeling")}
            className={`scroll-mt-28 border-l border-navy-200 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.16em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-navy-700 ${
              tab === "modeling"
                ? "bg-navy-900 text-white"
                : "bg-transparent text-navy-800 hover:bg-white"
            }`}
          >
            3D modeling & printing
          </button>
        </div>
        <p className="max-w-md text-sm text-navy-600">
          Deep dives for schools deciding where to start — robotics culture, CAD &amp; printers, or both.
        </p>
      </div>

      <div className="relative">
        <div
          role="tabpanel"
          id="robotics-teams-panel"
          aria-labelledby="robotics-teams"
          hidden={tab !== "robotics"}
          className={tab === "robotics" ? "animate-fadeIn" : ""}
        >
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <h3 className="font-display text-2xl font-bold leading-tight text-navy-950">
                Robotics teams &amp; mentorship
              </h3>
              <p className="mt-3 text-navy-700 leading-relaxed">
                Our robotics pathway is built from lived experience in{" "}
                <span className="font-semibold text-navy-900">FIRST</span> — from explaining match video
                in a packed auditorium to kneeling beside a student as their drivetrain finally behaves.
                We mentor elementary teams with LEGO platforms, scaffold programming concepts, and help
                schools move toward sustainable teams — including an official{" "}
                <span className="font-semibold text-navy-900">FIRST LEGO League</span> future at Ruth
                Barron Elementary.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-navy-700">
                {[
                  "Hands-on builds, sensors, and driver practice",
                  "Story-driven challenges that feel like play — but read like engineering",
                  "Older student mentors modeling curiosity and patience",
                  "Pathway from outreach → after-school → competition-ready culture",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-0.5 text-stem-teal" aria-hidden>
                      ●
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <BrandImage
              src={SITE_IMAGES.classroomLego}
              alt="LBL mentors working with elementary students on LEGO robots and a laptop in a science classroom"
              minHeightClass="min-h-[280px] lg:min-h-[320px]"
            />
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <BrandImage
              src={SITE_IMAGES.outreachFtc}
              alt="LBL founders presenting a FIRST Tech Challenge match on screen to an auditorium of elementary students"
              minHeightClass="min-h-[240px]"
            />
            <BrandImage
              src={SITE_IMAGES.ruthBarronStage}
              alt="Students and mentors gathered around a small robot on a stage mat during a Ruth Barron robotics session"
              minHeightClass="min-h-[240px]"
            />
          </div>
        </div>

        <div
          role="tabpanel"
          id="3d-modeling-panel"
          aria-labelledby="3d-modeling"
          hidden={tab !== "modeling"}
          className={tab === "modeling" ? "animate-fadeIn" : ""}
        >
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h3 className="font-display text-2xl font-bold leading-tight text-navy-950">
                3D modeling &amp; printing for real classrooms
              </h3>
              <p className="mt-3 text-navy-700 leading-relaxed">
                Our 3D pathway helps students see ideas become objects — and helps teachers feel
                supported bringing CAD and printers into everyday instruction. Summer camp proceeds are
                earmarked for printers and filament at Title I partners so modeling is not just a
                workshop — it becomes a lasting part of the STEM ecosystem.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-navy-700">
                {[
                  "Age-appropriate CAD habits: sketch, dimension, iterate",
                  "Print-readiness: supports, tolerances, and safe machine culture",
                  "Classroom connections to science and math vocabulary",
                  "Teacher coaching so the tools stay used long after we visit",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-0.5 text-stem-coral" aria-hidden>
                      ●
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              {makerspacePhoto ? (
                <BrandImage
                  src={makerspacePhoto.url}
                  alt={`${makerspacePhoto.alt} — students exploring 3D design and printing`}
                  minHeightClass="min-h-[220px] sm:min-h-[260px]"
                />
              ) : null}
              <div className="border border-navy-200 bg-stem-cream/40 p-6 sm:p-8">
                <p className="text-center text-[10px] font-bold uppercase tracking-[0.22em] text-navy-600">
                  Brand mark — layers, limits, and the print head motif
                </p>
                <div className="mx-auto mt-4 flex max-w-sm justify-center">
                  <BrandImage
                    src={SITE_IMAGES.logo}
                    alt="Layers Beyond Limits logo with layered infinity symbol and wordmark"
                    imgClassName="h-full w-full object-contain p-2"
                    minHeightClass="min-h-[160px] sm:min-h-[180px]"
                    frameless
                  />
                </div>
                <p className="mt-4 text-center text-sm text-navy-600">
                  Add a makerspace or CAD classroom shot to{" "}
                  <code className="border border-navy-200 bg-navy-50 px-1.5 py-0.5 text-xs text-navy-800">
                    src/assets/photos/
                  </code>{" "}
                  (filenames with “3d”, “print”, or “maker” surface here first).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </Section>
  );
}
