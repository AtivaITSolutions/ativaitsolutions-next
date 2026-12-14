"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { Globe } from "@phosphor-icons/react";
import { asset, img } from "@/lib/framer";
import { projects } from "@/data/projects";
import { WordReveal } from "@/components/fx/WordReveal";
import { Avatar, Caption } from "@/components/ui/Bits";
import { ProjectCard } from "@/components/ui/Cards";
import { ClientCard } from "@/components/sections/Testimonials";
import { MountFade } from "@/components/sections/inner/PageHero";

const AVATARS = ["njU9JjL31nw7yOlBv5qla7bTwM.png", "KN2C6NlwY6tE3kQEkL6WLq0w.png", "oJt9gh1po21MmWlnCMyIsb0Nu8.png"];

/** Avatar row used on About pages: 3 photos + "12" count, sliding in from the right. */
export function AvatarRow() {
  return (
    <div className="flex items-center justify-center">
      {[...AVATARS, null].map((a, k) => (
        <motion.div
          key={k}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ type: "spring", duration: 1.5, bounce: 0.2, delay: 0.6 + k * 0.05 }}
        >
          {a ? <Avatar src={img(a)} /> : <Avatar count="12" />}
        </motion.div>
      ))}
    </div>
  );
}

/** /about-us "About Section": intro copy + 3 client stat cards. */
export function StudioAbout() {
  return (
    <section className="flex w-full max-w-[1920px] flex-col items-start overflow-hidden bg-off-white px-[15px] pt-5 pb-[108px] md:px-[30px] md:pt-[108px] xl:px-[60px]">
      <MountFade className="flex w-full flex-col items-start gap-[120px] overflow-hidden md:gap-[108px]">
        <div className="z-[2] flex w-full flex-col items-start gap-[60px] overflow-hidden xl:flex-row xl:gap-0">
          <div className="xl:flex-1">
            <Caption>Built with Purpose</Caption>
          </div>
          <div className="flex w-full flex-col items-start gap-8 overflow-hidden xl:flex-1 xl:pr-[30px]">
            <WordReveal as="h5" className="t-h5-sb w-full whitespace-pre-wrap" stagger={0.02}>
              {[
                { text: "                  At Ativa IT Solutions, we bring together designers, strategists," },
                {
                  text: " and makers to craft bold, thoughtful digital experiences made with care and curiosity. We help you grow through bold ideas and purposeful designs ahead.",
                  className: "text-black-50",
                },
              ]}
            </WordReveal>
            <div className="flex w-full flex-col items-start gap-10 border-t border-black-10 pt-5 md:flex-row md:items-center md:gap-0">
              <div className="flex flex-1 items-center gap-3 overflow-hidden">
                <span className="flex h-6 w-11 items-center justify-center">
                  <Globe size={24} color="var(--color-dim-gray)" weight="light" />
                </span>
                <div className="flex flex-1 flex-col items-start overflow-hidden">
                  <p className="t-p16-lh24 w-full">Over 100 Fields</p>
                  <p className="t-p16-lh24 w-full">12 Countries Over World</p>
                </div>
              </div>
              <AvatarRow />
            </div>
          </div>
        </div>

        <div className="grid w-full grid-cols-1 gap-3 overflow-hidden md:grid-cols-2 xl:flex">
          <div className="relative z-[3] xl:flex-1">
            <ClientCard variant="primary" title="Happy people" start={1} end={3} />
          </div>
          <motion.div
            className="relative z-[2] xl:flex-1"
            initial={{ opacity: 0, x: -240 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ type: "tween", ease: [0.73, 0.06, 0, 0.94], duration: 1, delay: 0.1 }}
          >
            <ClientCard variant="secondary" title="ROI Improvement" text="Clients reported better ROI within 1 month." start={50} end={95} />
          </motion.div>
          <motion.div
            className="relative z-[1] md:col-span-2 xl:flex-1"
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ type: "tween", ease: [0.72, 0.06, 0.04, 0.95], duration: 1.2, delay: 0.1 }}
          >
            <ClientCard variant="secondary" title="Client Retention" text="Come back for second or third projects." start={50} end={88} />
          </motion.div>
        </div>
      </MountFade>
    </section>
  );
}

/** Full-width video card that scales 1.25 → 1 as it enters the viewport (spring 400/60). */
export function ImageSection({ video = "MLWPbW1dUQawJLhhun3dBwpgJak.mp4" }: { video?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const scale = useSpring(useTransform(scrollYProgress, [0, 1], [1.25, 1]), { stiffness: 400, damping: 60, mass: 1 });
  return (
    <section className="relative z-[3] flex w-full max-w-[1920px] flex-col items-center justify-center overflow-hidden bg-off-white px-3 md:flex-row">
      <div ref={ref} className="flex aspect-[1.93] w-full items-center overflow-hidden rounded-3xl xl:h-[735px]">
        <motion.div className="h-full w-full overflow-hidden rounded-[15px]" style={{ scale }}>
          <video className="h-full w-full object-cover" src={asset(video)} autoPlay muted loop playsInline />
        </motion.div>
      </div>
    </section>
  );
}

/** /about-us "Project Section": heading + first two CMS projects. */
export function StudioProjects() {
  return (
    <section className="flex w-full max-w-[1920px] flex-col items-start overflow-hidden bg-off-white px-[15px] pt-[120px] md:px-[30px] md:pt-[108px] xl:px-[60px]">
      <div className="flex w-full flex-col items-start gap-20 overflow-hidden">
        <div className="flex w-full flex-col items-start gap-5 overflow-hidden xl:flex-row xl:justify-between xl:gap-0">
          <Caption>Project showcase</Caption>
          <div className="flex w-full max-w-[654px] flex-1 flex-col items-start gap-10 overflow-hidden">
            <WordReveal as="h3" className="t-h3-64 w-full whitespace-pre-wrap text-black-90">
              {"Stories In Our Design  And Strategy"}
            </WordReveal>
            <p className="t-p16-lh24-r w-full max-w-[426px] text-left text-dark-gray">
              From breakthrough portfolios to performance-driven platforms, our numbers speak louder than words.
            </p>
          </div>
        </div>
        <div className="flex w-full flex-col items-center gap-3 overflow-hidden md:flex-row">
          <div className="w-full md:flex-1 xl:flex-[2]">
            <ProjectCard p={projects[0]} />
          </div>
          <div className="w-full md:flex-1">
            <ProjectCard p={projects[1]} />
          </div>
        </div>
      </div>
    </section>
  );
}
