import { Shell } from "@/components/sections/Shell";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { OurProducts } from "@/components/sections/Products";
import { Testimonials } from "@/components/sections/Testimonials";
import { Partners } from "@/components/sections/Partners";
import { Showreel } from "@/components/sections/Showreel";
import { Awards } from "@/components/sections/Awards";
import { Process } from "@/components/sections/Process";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { Blog } from "@/components/sections/Blog";
import { TextTicker } from "@/components/sections/TextTicker";
import { Contact } from "@/components/sections/Contact";

/** Framer "Home" page (augiA20Il), sections in the same order as the canvas. */
export default function Home() {
  return (
    <Shell>
      <Hero />
      <About />
      <Projects />
      <OurProducts />
      <Testimonials />
      <Partners />
      <Showreel />
      <Awards />
      <Process />
      <Pricing />
      <Faq />
      <Blog />
      <TextTicker />
      <Contact />
    </Shell>
  );
}
