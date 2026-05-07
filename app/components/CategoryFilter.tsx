"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { track } from "@vercel/analytics";
import type { Category, PostMeta } from "../types";
import { fnDate, fnYear } from "../types";

type Variant = "compact" | "wide";

type Props = {
  posts: PostMeta[];
  categories: Category[];
  variant?: Variant;
  limit?: number;
  showCounts?: boolean;
};

export function CategoryFilter({
  posts,
  categories,
  variant = "compact",
  limit,
  showCounts = false,
}: Props) {
  const [activeCat, setActiveCat] = useState<string>("all");

  const selectCategory = (id: string) => {
    setActiveCat(id);
    track("category_filter", { category: id });
  };

  const filtered = useMemo(() => {
    const list = activeCat === "all"
      ? posts
      : posts.filter((p) => p.cats.includes(activeCat));
    return limit ? list.slice(0, limit) : list;
  }, [posts, activeCat, limit]);

  // Mobile defaults: horizontal scroll, full-bleed via negative margins.
  // Desktop (narrow:): wrap, with variant-specific paddings + dashed borders.
  const catsScrollMobile =
    "flex flex-nowrap overflow-x-auto -mx-5 max-tiny:-mx-4 px-5 max-tiny:px-4 pt-3 pb-[14px] [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
  const catsDesktopShared =
    "narrow:flex-wrap narrow:overflow-x-visible narrow:mx-0 narrow:px-0";
  const catsVariantDesktop =
    variant === "wide"
      ? "narrow:gap-x-2 narrow:gap-y-1.5 narrow:pt-4 narrow:pb-[22px] narrow:mb-6 narrow:border-y narrow:border-dashed narrow:border-rule"
      : "narrow:gap-x-1.5 narrow:gap-y-1 narrow:pt-0 narrow:pb-[18px] narrow:mb-8 narrow:border-b narrow:border-dashed narrow:border-rule";

  return (
    <>
      <div className={`${catsScrollMobile} ${catsDesktopShared} ${catsVariantDesktop}`}>
        <CatButton onClick={() => selectCategory("all")} active={activeCat === "all"}>
          <span className="font-semibold text-mute-2 group-data-[active=true]/cat:text-paper group-data-[active=true]/cat:opacity-70">+</span>
          all
          {showCounts && (
            <span className="ml-1 text-mute group-data-[active=true]/cat:text-paper group-data-[active=true]/cat:opacity-70">
              {posts.length}
            </span>
          )}
        </CatButton>
        {categories.map((c) => {
          const count = posts.filter((p) => p.cats.includes(c.id)).length;
          return (
            <CatButton key={c.id} onClick={() => selectCategory(c.id)} active={activeCat === c.id}>
              <span className="font-semibold text-mute-2 group-data-[active=true]/cat:text-paper group-data-[active=true]/cat:opacity-70">+</span>
              {c.label.toLowerCase()}
              {showCounts && (
                <span className="ml-1 text-mute group-data-[active=true]/cat:text-paper group-data-[active=true]/cat:opacity-70">
                  {count}
                </span>
              )}
            </CatButton>
          );
        })}
      </div>

      <ol className="list-none p-0 m-0">
        {filtered.map((p, i) => (
          <li key={p.slug} className="border-t border-rule last:border-b last:border-rule">
            <Link
              href={`/writing/${p.slug}`}
              className="
                group/entry
                grid grid-cols-1 gap-2 py-[18px]
                narrow:grid-cols-[110px_1fr] narrow:gap-7 narrow:py-[22px]
                no-underline text-inherit
                transition-[padding] duration-[220ms] ease-out-cubic
                hover:pl-2
              "
            >
              <div className="
                flex flex-row items-baseline gap-2 pt-0
                narrow:flex-col narrow:items-stretch narrow:gap-[2px] narrow:pt-1
                font-mono text-[11px] text-mute tracking-[0.02em]
              ">
                <span className="
                  text-ink-2 transition-colors duration-[160ms] ease-out
                  group-hover/entry:text-accent
                  after:content-['·'] after:ml-2 after:text-mute-2
                  narrow:after:content-none
                ">
                  № {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-medium">{fnDate(p.date)}</span>
                <span className="text-mute-2">{fnYear(p.date)}</span>
              </div>
              <div>
                <h3 className="
                  text-xl font-medium tracking-[-0.018em]
                  mt-0 mb-2 mx-0
                  transition-colors duration-[160ms] ease-out
                  group-hover/entry:text-accent
                  max-narrow:text-[18px]
                ">
                  {p.title}
                </h3>
                <p className="
                  text-[14.5px] leading-[1.55] text-ink-2
                  mt-0 mb-3 mx-0 max-w-[64ch] [text-wrap:pretty]
                  max-narrow:text-[14px]
                ">
                  {p.excerpt}
                </p>
                <div className="flex items-center gap-[14px] flex-wrap">
                  <span className="flex flex-wrap gap-1">
                    {p.cats.map((cid) => {
                      const c = categories.find((x) => x.id === cid);
                      return (
                        <span
                          key={cid}
                          className="font-mono text-[10.5px] px-[7px] py-[2px] bg-paper-2 border border-rule text-ink-2 tracking-[0.02em]"
                        >
                          {c?.label.toLowerCase()}
                        </span>
                      );
                    })}
                  </span>
                  <span className="font-mono text-[11px] text-mute italic">~{p.readTime} min</span>
                </div>
              </div>
            </Link>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="py-8 italic text-mute border-t border-rule">
            No entries in this category yet. Soon.
          </li>
        )}
      </ol>
    </>
  );
}

function CatButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      data-active={active}
      onClick={onClick}
      className="
        group/cat max-narrow:flex-none
        inline-flex items-baseline gap-[5px]
        px-2.5 py-[5px]
        font-mono text-[11.5px]
        border border-dashed border-transparent
        bg-transparent text-ink-2 cursor-pointer
        transition-[background-color,color,border-color] duration-150 ease-out
        hover:border-rule
        data-[active=true]:bg-ink data-[active=true]:text-paper data-[active=true]:border-ink
      "
    >
      {children}
    </button>
  );
}
