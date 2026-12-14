import { getPosts } from "@/lib/cms";
import { WordReveal } from "@/components/fx/WordReveal";
import { Caption } from "@/components/ui/Bits";
import { BlogCard } from "@/components/sections/BlogCard";

export { BlogCard };

/** Framer "Blog Section" (iknSg1Jie): the three newest posts from Payload. */
export async function Blog() {
  const posts = (await getPosts(3)).slice(0, 3);
  if (posts.length === 0) return null;
  return (
    <section className="flex w-full max-w-[1920px] flex-col items-center overflow-hidden px-[15px] pt-[108px] pb-[30px] md:flex-row md:px-[30px] md:pb-[60px] xl:px-[60px] xl:pb-[100px]">
      <div className="flex w-full flex-col items-start gap-20 overflow-hidden">
        <div className="flex w-full flex-col items-start overflow-hidden xl:flex-row">
          <Caption className="z-[2]">Our Insights</Caption>
          <div className="h-3 w-full shrink-0 overflow-hidden xl:h-[224px] xl:w-[361px]" />
          <div className="flex w-full flex-1 flex-col items-start gap-10 md:gap-12">
            <WordReveal as="h3" className="t-h3-64 w-full max-w-[656px] text-left text-black-90 md:max-w-[580px] xl:max-w-[656px]">
              Insights that Shape Digital Futures.
            </WordReveal>
            <p className="t-p16-lh24-r w-full max-w-[342px] text-left text-dark-gray md:max-w-[426px]">
              Ativa IT Solutions shares practical insight on SEO, e-commerce, and the technology driving modern business growth.
            </p>
          </div>
        </div>
        <div className="grid w-full grid-cols-1 items-center gap-3 overflow-hidden md:grid-cols-2 xl:flex">
          {posts.map((b, i) => (
            <div key={b.slug} className={`w-full xl:flex-1${i === 2 ? " md:col-span-2" : ""}`}>
              <BlogCard b={b} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
