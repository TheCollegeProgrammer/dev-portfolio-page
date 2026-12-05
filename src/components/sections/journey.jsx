import JourneyMemoryProtocol from "@/components/journey/JourneyMemoryProtocol";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { displayHeadings } from "@/lib/data/display-headings";

export function Journey() {
  return (
    <section id="journey" className="section-shell overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -left-20 bottom-1/4 h-[26rem] w-[26rem] rounded-full bg-brand/[0.05] blur-[130px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="04"
            label="Journey"
            title={"The\njourney."}
            heading={displayHeadings.journey}
            className="max-w-2xl"
          />
          <Reveal className="lg:pb-3">
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              A timeline of the parts that actually happened — no invented
              awards, no borrowed milestones.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-16 lg:mt-24">
          <JourneyMemoryProtocol />
        </div>
      </div>
    </section>
  );
}
