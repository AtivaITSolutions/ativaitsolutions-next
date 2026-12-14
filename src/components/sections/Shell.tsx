"use client";

import { AnimatePresence } from "motion/react";
import { useState, type ReactNode } from "react";
import { Header } from "@/components/sections/Header";
import { Menu } from "@/components/sections/Menu";
import { Footer } from "@/components/sections/Footer";

/**
 * Framer layout templates: "main" = Main-Template (Z0mXAS1zh, light header),
 * "inner" = Inner-Template (npWpiTrjQ, dark header). Off-white page, header,
 * page content, footer. Holds the tablet/phone menu overlay state.
 */
export function Shell({ children, template = "main" }: { children: ReactNode; template?: "main" | "inner" }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center bg-off-white">
      <Header dark={template === "inner"} onMenu={() => setOpen(true)} />
      <AnimatePresence>{open ? <Menu key="menu" onClose={() => setOpen(false)} /> : null}</AnimatePresence>
      <main className="relative z-[2] flex w-full flex-col items-center">{children}</main>
      <Footer />
    </div>
  );
}
