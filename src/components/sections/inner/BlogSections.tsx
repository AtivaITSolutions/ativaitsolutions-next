"use client";

import { motion } from "motion/react";
import { useState, type FormEvent, type ReactNode } from "react";
import { coverGradient, type PostCard, type PostDetail } from "@/lib/posts";
import { WordReveal } from "@/components/fx/WordReveal";
import { Caption, SocialIcon } from "@/components/ui/Bits";
import { SOCIAL_LINKS } from "@/data/social";
import { BlogCard } from "@/components/sections/BlogCard";
import { FormButton, type Status } from "@/components/sections/Contact";
import { MountFade } from "@/components/sections/inner/PageHero";

/** /blog list: the current page of posts laid out three per row, with optional pagination footer. */
export function BlogGrid({ posts, footer }: { posts: PostCard[]; footer?: ReactNode }) {
  const rows: PostCard[][] = [];
  for (let i = 0; i < posts.length; i += 3) rows.push(posts.slice(i, i + 3));
  return (
    <section className="flex w-full max-w-[1920px] flex-col items-center overflow-hidden px-[15px] pt-5 pb-[60px] md:px-[30px] md:pt-[108px] md:pb-[75px] xl:px-[60px] xl:pb-[108px]">
      <MountFade className="flex w-full flex-col items-center gap-10 overflow-clip xl:gap-20">
        {rows.map((r, k) => (
          <div key={k} className="flex w-full flex-col items-center gap-3 overflow-hidden xl:flex-row">
            {r.map((b) => (
              <div key={b.slug} className="w-full xl:flex-1">
                <BlogCard b={b} />
              </div>
            ))}
            {/* keep the last row's cards left-aligned at desktop width */}
            {r.length < 3 ? Array.from({ length: 3 - r.length }).map((_, i) => <div key={`sp${i}`} className="hidden w-full xl:block xl:flex-1" />) : null}
          </div>
        ))}
        {footer ? <div className="flex w-full justify-center">{footer}</div> : null}
      </MountFade>
    </section>
  );
}

const inputCls =
  "w-full border-0 border-b border-black-10 bg-transparent pb-3 font-[family-name:var(--font-inter)] text-[18px] leading-[28px] font-medium tracking-[-0.36px] text-black-70 outline-none placeholder:text-black-30";

/** /blog "Form Section": newsletter signup. */
export function Newsletter() {
  const [status, setStatus] = useState<Status>("idle");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("pending");
    // TODO: connect to your newsletter provider.
    await new Promise((r) => setTimeout(r, 800));
    setStatus("success");
  }
  return (
    <section className="relative z-[2] flex w-full max-w-[1920px] flex-col overflow-hidden px-[15px] py-[60px] md:flex-row md:px-[30px] md:pt-[75px] md:pb-[108px] xl:px-[60px] xl:py-[108px]">
      <div className="flex w-full flex-col items-start gap-[15px] overflow-hidden xl:flex-row xl:gap-0">
        <Caption>Newsletter Form</Caption>
        <div className="flex w-full flex-1 flex-col items-center gap-11 overflow-hidden">
          <div className="flex w-full flex-col items-start justify-end gap-11 overflow-hidden md:flex-row md:items-start xl:items-end">
            <div className="flex w-full max-w-[656px] flex-1 flex-col items-start gap-12">
              <WordReveal as="h3" className="t-h3-64 w-full text-black-90">
                Subscribe To Newsletter
              </WordReveal>
              <p className="t-p16-lh24-r w-full max-w-[426px] text-dark-gray">
                Get the latest insights, tips, and trends delivered to your inbox every week, Subscribe now!
              </p>
            </div>
            <div className="flex items-center justify-center gap-2.5 overflow-hidden">
              {SOCIAL_LINKS.map((s) => (
                <SocialIcon key={s.key} icon={s.key} href={s.href} variant="light" />
              ))}
            </div>
          </div>
          <div className="flex w-full max-w-[566px] items-center justify-center gap-[30px] overflow-clip">
            <form onSubmit={onSubmit} className="flex w-full flex-col items-start gap-10 overflow-hidden rounded-3xl pt-8">
              <label className="flex w-full flex-col items-start gap-7">
                <span className="t-p14-lh20-m w-full">Your Email*</span>
                <input className={inputCls} type="email" name="Email" placeholder="Enter the Email" required />
              </label>
              <FormButton status={status} label="Subscribe" />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Avatar({ src, name }: { src: string | null; name: string }) {
  if (src) {
    return <div className="h-10 w-10 shrink-0 rounded-full bg-cover bg-center" style={{ backgroundImage: `url(${src})` }} />;
  }
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-dark-black text-[16px] font-semibold text-green">
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

/**
 * /blog/[slug] — Framer "blog single" shell (u806NZpm_) with the title hero,
 * meta table and sticky author rail preserved. The rigid Framer sub/desc + two
 * "Visual Highlights" image slots are replaced by the post's WordPress HTML
 * body, since freeform content can't fill fixed slots.
 */
export function BlogDetail({ post }: { post: PostDetail }) {
  const hero = post.image ? { backgroundImage: `url(${post.image})` } : { backgroundImage: coverGradient(post.slug) };
  const meta: [string, string][] = [
    ["Published", post.publishedDate],
    ["Written by", post.author.name],
    ["Read Time", post.readTime],
  ];
  return (
    <div className="flex w-full flex-col items-center gap-[160px]">
      <section className="flex w-full max-w-[1920px] items-center overflow-hidden bg-off-white px-[15px] pt-[178px] pb-[62px] md:px-[30px] xl:pr-[70px] xl:pl-[60px]">
        <MountFade className="flex w-full flex-col items-start gap-[35px] overflow-hidden">
          <div className="flex w-full max-w-[892px] flex-col items-start overflow-hidden">
            <h1 className="t-h2-120 w-full whitespace-pre-wrap">{post.title}</h1>
          </div>
          <div className="flex w-full items-center justify-start overflow-hidden xl:justify-end">
            <div className="flex w-full max-w-[464px] flex-col items-center overflow-hidden">
              {meta.map(([k, v]) => (
                <div key={k} className="flex w-full items-center justify-between overflow-hidden border-b border-black-10 py-5">
                  <p className="t-p16-lh24 text-dark-black">{k}</p>
                  <p className="t-p16-lh24 text-right text-black-70">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </MountFade>
      </section>

      <section className="flex w-full max-w-[1920px] flex-col items-center justify-center overflow-hidden px-3 md:flex-row md:pt-[108px]">
        <motion.div
          className="aspect-[2.17] w-full overflow-hidden rounded-3xl bg-cover bg-center xl:aspect-auto xl:h-[654px]"
          style={hero}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "tween", ease: [0.68, 0, 0.16, 0.97], duration: 1, delay: 0.35 }}
        />
      </section>

      <section className="relative z-[2] flex w-full max-w-[1920px] flex-col px-[15px] pt-[108px] md:flex-row md:px-[30px] md:pb-[108px] xl:px-[60px]">
        <div className="flex w-full flex-col items-start gap-10 md:gap-[109px] xl:flex-row xl:gap-[218px]">
          <motion.aside
            className="z-[1] flex w-full max-w-[226px] flex-col items-start gap-12 overflow-hidden xl:sticky xl:top-[100px] xl:flex-1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ type: "tween", ease: [0.22, 1, 0.36, 1], duration: 1.2, delay: 0.2 }}
          >
            {post.excerpt ? <p className="t-p16-lh24 w-full text-pale-gray">{post.excerpt}</p> : null}
            <div className="flex w-full items-center gap-4 overflow-hidden">
              <Avatar src={post.author.avatar} name={post.author.name} />
              <div className="flex flex-1 flex-col items-start overflow-hidden">
                <p className="t-p16-lh24 w-full text-black">{post.author.name}</p>
                <p className="w-full text-[12px] leading-4 text-dim-gray">{post.author.role}</p>
              </div>
            </div>
          </motion.aside>

          <div className="flex w-full flex-col items-start gap-20 overflow-hidden xl:flex-1">
            <motion.article
              className="article-html w-full max-w-[871px]"
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0 }}
              transition={{ type: "spring", stiffness: 111, damping: 30, mass: 1 }}
              dangerouslySetInnerHTML={{ __html: post.bodyHtml }}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
