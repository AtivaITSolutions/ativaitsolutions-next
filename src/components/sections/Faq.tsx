"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Minus, Plus } from "@phosphor-icons/react";
import { WordReveal } from "@/components/fx/WordReveal";
import { Caption } from "@/components/ui/Bits";

const QA: [string, string][] = [
  ["What’s the Ativa IT Solutions process like?", "I specialize in UX/UI design, web development, and branding for individuals and businesses."],
  ["Design delivery time estimate?", "I typically deliver design projects within 1 to 2 weeks, depending on scope and complexity."],
  ["What services do you offer?", "I offer UX/UI design, web development, and branding tailored for individuals and businesses."],
  ["What if I don’t like design?", "I provide revisions and work closely with you to refine the design until it matches your vision."],
  ["Are there any refund?", "I offer partial refunds in special cases, outlined in my project agreement, to ensure fairness."],
];

const t04 = { type: "tween" as const, ease: [1, 0.06, 0.37, 0.82] as [number, number, number, number], duration: 0.4 };

/** Framer "FAQ Card" (yxqgpHyLL). Note: the template shows "+" on the open card and "−" on closed ones. */
function FaqCard({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <motion.div
      layout
      transition={t04}
      onClick={onToggle}
      className="flex w-full cursor-pointer items-center overflow-hidden rounded-xl bg-white px-6 py-7"
    >
      <div className="flex flex-1 flex-col justify-center">
        <p className="t-p24-lh30 w-full">{q}</p>
        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              key="a"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={t04}
              className="overflow-hidden"
            >
              <p className="t-p16-lh24-r w-full max-w-[492px] pt-6 text-dark-gray">{a}</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[27px] border border-black-10">
        {open ? <Plus size={18} color="var(--color-dark-black)" /> : <Minus size={18} color="var(--color-dark-black)" />}
      </span>
    </motion.div>
  );
}

/** Framer "FAQ Section" (djX8VwBqV). */
export function Faq({
  items = QA,
  caption = "Find your answer in seconds.",
  title = "Common  Asks",
}: {
  items?: [string, string][];
  caption?: string;
  title?: string;
} = {}) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="flex w-full max-w-[1920px] flex-col px-[15px] pt-[120px] md:flex-row md:px-[30px] md:pt-[150px] xl:px-[60px] xl:pt-[216px] xl:pb-[108px]">
      <div className="flex w-full flex-col items-center gap-10 md:gap-[60px]">
        <motion.div
          className="flex w-full flex-col items-center gap-3 md:gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ type: "tween", ease: [0.68, 0, 0.22, 0.83], duration: 0.8, delay: 0.2 }}
        >
          <Caption color="var(--color-black)">{caption}</Caption>
          <WordReveal as="h2" className="t-h2-120 w-full text-center whitespace-pre-wrap">
            {title}
          </WordReveal>
        </motion.div>
        <motion.div
          className="flex w-full max-w-[765px] flex-col gap-2 overflow-hidden"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ type: "tween", ease: [0.4, 0, 0.2, 1], duration: 0.8, delay: 0.2 }}
        >
          {items.map(([q, a], k) => (
            <FaqCard key={q} q={q} a={a} open={open === k} onToggle={() => setOpen(open === k ? null : k)} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
