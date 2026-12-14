"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Asterisk, Globe } from "@phosphor-icons/react";
import { img } from "@/lib/framer";
import { WordReveal } from "@/components/fx/WordReveal";
import { Counter } from "@/components/fx/Counter";
import { Caption } from "@/components/ui/Bits";

const T = [
  {
    lead: "           We were struggling to create a unified design experience until we worked with Botly. ",
    rest: "The team not only brought consistency but elevated every screen with thoughtful detail.",
    photo: "RIWMHH3cseuGIveRivJ4uZiZl64.png",
    name: "Liam Chen",
    role: "Product Manager, ALYN",
    logo: "tcBBt5Ysv2kroZotCH4EVgEz5k.png",
    company: "ALYN",
  },
  {
    lead: "           We had trouble simplifying our workflows until we partnered with Botly. ",
    rest: "Their solutions streamlined every process and gave our platform a smooth, intuitive flow.",
    photo: "RhqlbrxMOZBo4QlPMyOybTXrg.png",
    name: "Luther Beck",
    role: "Design Manager, BLOCK IN",
    logo: "1mxWB5iMLhOea6w0k95RiwpV4E4.png",
    company: "BLOCK IN",
  },
  {
    lead: "           Before Botly, our product felt disjointed and hard to scale. ",
    rest: "The team transformed our vision into a cohesive system that looks and feels professional at every touchpoint.",
    photo: "dSV0iIqfSkodc7ylNADKlt0lBI.png",
    name: "Brandon Miles",
    role: "Director of Marketing, FRAMER",
    logo: "DwitoK2AIIoIEQX3Eapo9XqMSM.png",
    company: "AUREA",
  },
  {
    lead: "           We lacked clarity in our design direction until Botly stepped in. ",
    rest: "They unified our brand experience and delivered interfaces that feel both consistent and engaging.",
    photo: "3WB0Yze1Vw4bAZL6AVXHmN16Jc.png",
    name: "Frankie Cao",
    role: "Head of Investor, HARD",
    logo: "dAkSkwOlFg7AV8pAbdFF4zZ2o.png",
    company: "LUMEN",
  },
];

const fade = { type: "tween" as const, ease: [0.4, 0, 0.2, 1] as [number, number, number, number], duration: 0.6 };

function Quote() {
  return (
    <svg width="40" height="34" viewBox="0 0 40 34" fill="none" aria-hidden>
      <g transform="translate(2 2)" fill="rgb(242,242,242)">
        <path d="M 11.034 0 L 15.046 0 L 15.046 7.416 L 11.257 7.416 C 9.362 7.416 8.471 7.865 8.471 10.225 L 8.471 12.584 L 15.158 12.584 L 15.158 30 L 0 30 L 0 10.337 C 0 3.371 4.124 0 11.034 0 Z" />
        <path d="M 31.765 0 L 35.777 0 L 35.777 7.416 L 32.099 7.416 C 30.204 7.416 29.313 7.865 29.313 10.225 L 29.313 12.584 L 36 12.584 L 36 30 L 20.731 30 L 20.731 10.337 C 20.731 3.371 24.855 0 31.765 0 Z" />
      </g>
    </svg>
  );
}

const STAR =
  "M 9.049 2.927 C 9.348 2.006 10.652 2.006 10.951 2.927 L 12.021 6.219 C 12.155 6.631 12.539 6.91 12.972 6.91 L 16.433 6.91 C 17.402 6.91 17.804 8.149 17.021 8.719 L 14.221 10.753 C 13.87 11.008 13.723 11.459 13.857 11.871 L 14.927 15.163 C 15.226 16.084 14.172 16.851 13.388 16.281 L 10.588 14.247 C 10.237 13.992 9.763 13.992 9.412 14.247 L 6.612 16.281 C 5.828 16.851 4.774 16.084 5.073 15.163 L 6.143 11.871 C 6.277 11.459 6.13 11.008 5.78 10.753 L 2.979 8.719 C 2.196 8.149 2.598 6.91 3.567 6.91 L 7.028 6.91 C 7.462 6.91 7.846 6.631 7.979 6.219 Z";

function Stars() {
  return (
    <svg className="h-5 w-full max-w-[429px]" viewBox="0 0 429 20" preserveAspectRatio="xMinYMid meet" fill="none" aria-label="5 stars">
      {[0, 24, 48, 72, 96].map((x) => (
        <path key={x} d={STAR} transform={`translate(${x} 0)`} fill="rgb(255,167,25)" />
      ))}
      <path d="M 128 9.5 L 425 9.5" stroke="rgba(0,0,0,0.1)" strokeWidth={1} />
    </svg>
  );
}

/** Framer "Testimonial Card" (gztgSOBkx): 4 slides × desktop/tablet/mobile variants. */
function TestimonialCard() {
  const [i, setI] = useState(0);
  const t = T[i];
  const go = (d: number) => setI((v) => (v + d + T.length) % T.length);

  return (
    <div className="flex w-full flex-col items-start gap-[74px] overflow-hidden rounded-3xl bg-white px-8 pt-[29px] pb-[35px] md:flex-row">
      <div className="flex w-full flex-1 items-start gap-14 overflow-hidden">
        <div className="flex flex-1 flex-col items-start gap-[60px] overflow-hidden xl:gap-[120px]">
          <div className="flex w-full flex-col items-start gap-6 overflow-hidden">
            <Quote />
            <div className="flex w-full flex-col items-start gap-12 overflow-hidden">
              <WordReveal key={i} as="h6" className="t-h6-24 w-full max-w-[429px] whitespace-pre-wrap text-dark-black">
                {[{ text: t.lead }, { text: t.rest, className: "text-black-50" }]}
              </WordReveal>
              <div className="flex w-full items-center overflow-hidden">
                <Stars />
              </div>
            </div>
          </div>
          <div className="flex w-full items-center gap-[11px]">
            <span className="flex h-6 w-11 items-center justify-center">
              <Globe size={24} color="var(--color-dim-gray)" weight="light" />
            </span>
            <div className="flex flex-1 items-center overflow-hidden border-l border-pale-gray pl-[11px]">
              <p className="t-p14-lh20-m w-full max-w-[175px] text-dim-gray">Ativa IT Solutions supports clients all over the world</p>
            </div>
          </div>
        </div>

        {/* Large portrait — desktop only */}
        <div className="relative hidden h-[468px] w-[446px] shrink-0 overflow-hidden rounded-3xl xl:block">
          <AnimatePresence initial={false}>
            <motion.div
              key={t.photo}
              className="absolute inset-0 flex flex-col justify-end bg-cover bg-center pb-8 pl-8"
              style={{ backgroundImage: `url(${img(t.photo)})` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={fade}
            >
              <div className="absolute right-0 bottom-0 z-[1] h-[126px] w-full bg-[linear-gradient(0deg,rgb(0,0,0)_0%,rgba(0,0,0,0)_100%)]" />
              <div className="relative z-[1] flex w-full flex-col items-start gap-4 overflow-hidden">
                <p className="t-p20-lh30-ls0 w-full">{t.name}</p>
                <p className="t-p16-lh20-m w-full text-gray">{t.role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="relative flex w-full flex-col items-start gap-5 rounded-3xl md:max-w-[251px] md:flex-1 md:gap-10 xl:gap-[120px]">
        <div className="flex w-full flex-col items-center justify-center gap-5">
          <div className="flex w-full flex-col items-start gap-5 overflow-hidden">
            <div className="relative h-[229px] w-[251px] max-w-full overflow-hidden rounded-3xl">
              <AnimatePresence initial={false}>
                <motion.div
                  key={t.logo}
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${img(t.logo)})` }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={fade}
                />
              </AnimatePresence>
            </div>
            <div className="flex w-full items-start overflow-hidden border-b border-black-10 pb-4">
              <p className="t-p16-lh20-m flex-1 text-dark-black">{t.company}</p>
              <p className="t-p14-lh18 flex-1 text-right text-pale-gray">{`0${i + 1}/04`}</p>
            </div>
          </div>
          <div className="flex w-full items-center justify-start gap-3 overflow-hidden xl:justify-end">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => go(-1)}
              className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-[100px] border border-dark-black bg-transparent"
            >
              <ArrowLeft size={20} color="var(--color-dark-black)" />
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => go(1)}
              className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-[100px] bg-dark-black"
            >
              <ArrowRight size={20} color="var(--color-white)" />
            </button>
          </div>
        </div>
        <div className="z-[1] flex h-3 w-[258px] max-w-full items-center justify-between gap-2.5 overflow-hidden px-2.5">
          <Asterisk size={12} color="var(--color-black-10)" />
          <Asterisk size={12} color="var(--color-black-10)" />
        </div>
      </div>
    </div>
  );
}

const CLIENT_AVATARS = ["ecg246nauG2WvS5tCsYDzxFf2js.jpg", "iwUFb1nXTLb6Q0EUfKxfAEu06U.png", "H5u7lBBNWApT2iwrqEI0wnug0M.png"];

/** Framer "Client Card" (bTp9l4YNW). */
export function ClientCard({
  title,
  text,
  start,
  end,
  variant,
}: {
  title: string;
  text?: string;
  start: number;
  end: number;
  variant: "primary" | "secondary";
}) {
  const counterCls =
    "font-[family-name:var(--font-clash)] text-[80px] leading-[54px] font-semibold tracking-[-2.4px] text-dark-black text-center";
  return (
    <div className="flex h-[340px] w-full flex-col items-start justify-between rounded-3xl bg-white p-8">
      <div className="flex w-full items-start">
        <p className="t-p20-lh30 flex-1 text-dark-black">{title}</p>
        <Asterisk size={24} color="var(--color-black-10)" />
      </div>
      {variant === "primary" ? (
        <div className="flex w-full items-center justify-between">
          <Counter as="h3" start={start} end={end} suffix="M+" className={counterCls} />
          <div className="relative flex h-11 w-[120px] items-center justify-end overflow-hidden">
            {/* eslint-disable @next/next/no-img-element */}
            <img src={img(CLIENT_AVATARS[2])} alt="" className="absolute right-[69px] bottom-0 h-11 w-11 rounded-full border border-white object-cover" />
            <img src={img(CLIENT_AVATARS[1])} alt="" className="absolute right-[34px] bottom-0 h-11 w-11 rounded-full border border-white object-cover" />
            <img src={img(CLIENT_AVATARS[0])} alt="" className="relative h-11 w-11 rounded-[50px] border border-white object-cover" />
            {/* eslint-enable @next/next/no-img-element */}
          </div>
        </div>
      ) : (
        <div className="flex w-full items-center gap-5">
          <Counter as="h3" start={start} end={end} suffix="%" className={counterCls} />
          <p className="t-p14-lh18-m w-full max-w-[175px] flex-1 text-dim-gray">{text}</p>
        </div>
      )}
    </div>
  );
}

/** Framer "Testimonial Section" (eVXrWo0Zu). */
export function Testimonials() {
  return (
    <section className="flex w-full max-w-[1920px] flex-col items-center overflow-hidden bg-off-white px-[15px] pt-[140px] md:px-[30px] md:pt-[150px] xl:px-[60px] xl:pt-[216px] xl:pb-[108px]">
      <div className="flex w-full flex-col items-start gap-20 overflow-hidden">
        <div className="flex w-full flex-col items-start gap-3 overflow-hidden xl:flex-row xl:gap-[144px]">
          <Caption>What Our Clients Says</Caption>
          <div className="flex w-full flex-1 flex-col items-start gap-10 md:gap-[60px]">
            <WordReveal as="h2" className="t-h2-120 w-full text-left text-dark-black">
              Testimonials.
            </WordReveal>
            <p className="t-p16-lh24-r w-full max-w-[320px] text-left text-dim-gray md:max-w-[432px]">
              We’ve helped businesses across industries achieve their goals. Here are some of our recent projects.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col items-start gap-3 overflow-hidden">
          <TestimonialCard />
          <div className="grid w-full grid-cols-1 gap-3 overflow-hidden md:grid-cols-2 xl:grid-cols-3">
            <div className="relative z-[3]">
              <ClientCard variant="primary" title="Happy people" start={1} end={3} />
            </div>
            <motion.div
              className="relative z-[2]"
              initial={{ opacity: 0, x: -240 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0 }}
              transition={{ type: "tween", ease: [0.73, 0.06, 0, 0.94], duration: 1, delay: 0.1 }}
            >
              <ClientCard variant="secondary" title="ROI Improvement" text="Clients reported better ROI within 1 month." start={50} end={95} />
            </motion.div>
            <motion.div
              className="relative z-[1] md:col-span-2 xl:col-span-1"
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0 }}
              transition={{ type: "tween", ease: [0.72, 0.06, 0.04, 0.95], duration: 1.2, delay: 0.1 }}
            >
              <ClientCard variant="secondary" title="Client Retention" text="Come back for second or third projects." start={40} end={88} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
