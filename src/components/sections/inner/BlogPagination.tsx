import Link from "next/link";

/** Clean query-string href; page 1 stays on the bare /blog URL. */
function hrefFor(page: number) {
  return page <= 1 ? "/blog" : `/blog?page=${page}`;
}

/** 1 … c-1 c c+1 … N — always show first/last and a one-page window around current. */
function pageItems(current: number, total: number): (number | "ellipsis")[] {
  const out: (number | "ellipsis")[] = [];
  for (let n = 1; n <= total; n++) {
    if (n === 1 || n === total || (n >= current - 1 && n <= current + 1)) out.push(n);
    else if (out[out.length - 1] !== "ellipsis") out.push("ellipsis");
  }
  return out;
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={dir === "right" ? "rotate-180" : ""} aria-hidden>
      <path d="M10 3.5 5.5 8 10 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const pill =
  "flex h-11 min-w-[44px] items-center justify-center rounded-[50px] px-4 font-[family-name:var(--font-inter)] text-[16px] font-semibold leading-5 transition-colors duration-300";

/** /blog pagination: dark-black active pill, black-10 outlined links, prev/next chevrons. */
export function BlogPagination({ page, totalPages }: { page: number; totalPages: number }) {
  if (totalPages <= 1) return null;
  const items = pageItems(page, totalPages);
  const prevDisabled = page <= 1;
  const nextDisabled = page >= totalPages;

  return (
    <nav aria-label="Blog pagination" className="flex w-full flex-wrap items-center justify-center gap-2">
      {prevDisabled ? (
        <span className={`${pill} cursor-not-allowed border border-black-10 text-black-30`} aria-disabled="true">
          <Chevron dir="left" />
        </span>
      ) : (
        <Link href={hrefFor(page - 1)} aria-label="Previous page" className={`${pill} border border-black-10 text-dark-black hover:bg-dark-black hover:text-white`}>
          <Chevron dir="left" />
        </Link>
      )}

      {items.map((it, i) =>
        it === "ellipsis" ? (
          <span key={`e${i}`} className="flex h-11 w-6 items-center justify-center text-black-30">
            &hellip;
          </span>
        ) : it === page ? (
          <span key={it} aria-current="page" className={`${pill} bg-dark-black text-white`}>
            {it}
          </span>
        ) : (
          <Link key={it} href={hrefFor(it)} aria-label={`Page ${it}`} className={`${pill} border border-black-10 text-dark-black hover:bg-off-white`}>
            {it}
          </Link>
        ),
      )}

      {nextDisabled ? (
        <span className={`${pill} cursor-not-allowed border border-black-10 text-black-30`} aria-disabled="true">
          <Chevron dir="right" />
        </span>
      ) : (
        <Link href={hrefFor(page + 1)} aria-label="Next page" className={`${pill} border border-black-10 text-dark-black hover:bg-dark-black hover:text-white`}>
          <Chevron dir="right" />
        </Link>
      )}
    </nav>
  );
}
