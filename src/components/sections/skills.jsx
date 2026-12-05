import ToolkitLivingCards from "@/components/skills/ToolkitLivingCards";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { displayHeadings } from "@/lib/data/display-headings";
export function Skills() {
    return (<section id="skills" className="section-shell overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent"/>
        <div className="absolute -right-32 top-1/3 h-[30rem] w-[30rem] rounded-full bg-brand/[0.05] blur-[120px]"/>
      </div>

      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading index="03" label="Skills" title={"My\ntoolkit."} heading={displayHeadings.skills} className="max-w-2xl"/>
          <Reveal className="lg:pb-3">
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              No percentages. No invented proficiency bars. Just the tools I
              reach for and the problems they help me solve.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 lg:mt-20">
          <ToolkitLivingCards iconBase="/images/skills/"/>
        </div>
      </div>
    </section>);
}
