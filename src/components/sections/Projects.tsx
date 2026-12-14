import { projects } from "@/data/projects";
import { WordReveal } from "@/components/fx/WordReveal";
import { Caption } from "@/components/ui/Bits";
import { ProjectCard } from "@/components/ui/Cards";

/** Framer "Project Section" (jV48umwIn). First 5 CMS items in a 2fr/1fr row + 3-column grid. */
export function Projects() {
  const [a, b, c, d, e] = projects;
  return (
    <section className="flex w-full max-w-[1920px] flex-col items-start overflow-hidden bg-off-white px-[15px] pt-[120px] md:px-[30px] md:py-[150px] xl:px-[60px] xl:pt-[108px] xl:pb-[216px]">
      <div className="flex w-full flex-col items-start gap-20 overflow-hidden">
        {/* Top */}
        <div className="flex w-full flex-col items-start gap-3 overflow-hidden md:gap-[11px] xl:flex-row xl:gap-[184px]">
          <Caption>Project showcase</Caption>
          <div className="flex w-full flex-1 flex-col items-start gap-10 overflow-hidden md:gap-[60px]">
            <div className="flex w-full items-start">
              <WordReveal as="h2" className="t-h2-120 whitespace-nowrap">
                Selected Work.
              </WordReveal>
              <p className="t-p28-lh28 hidden flex-1 text-pale-gray md:block">(5)</p>
            </div>
            <div className="flex w-full flex-col items-start gap-[30px] overflow-hidden pr-[15px] md:flex-row md:items-center md:justify-between md:gap-0 md:pr-0">
              <p className="t-p16-lh24-r w-full max-w-[426px] text-left text-dark-gray md:flex-1">
                We’ve helped businesses across industries achieve their goals. Here are some of our recent projects.
              </p>
              <p className="t-p16-lh24-r text-left whitespace-nowrap text-pale-gray md:text-right">16-25®</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex w-full flex-col items-start gap-3 overflow-hidden">
          <div className="flex w-full flex-col items-center gap-3 overflow-hidden md:flex-row">
            <div className="w-full md:flex-1 xl:flex-[2]">
              <ProjectCard p={a} />
            </div>
            <div className="w-full md:flex-1">
              <ProjectCard p={b} />
            </div>
          </div>
          <div className="grid w-full grid-cols-1 gap-3 overflow-hidden md:grid-cols-2 xl:grid-cols-3">
            <ProjectCard p={c} />
            <ProjectCard p={d} />
            <div className="md:col-span-2 xl:col-span-1">
              <ProjectCard p={e} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
