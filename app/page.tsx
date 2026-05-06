import Link from "next/link";
import { CATEGORIES } from "./types";
import { getAllPosts, getAllProjects } from "./content";
import { CategoryFilter } from "./components/CategoryFilter";
import { FieldImage } from "./components/FieldImage";

export default async function HomePage() {
  const [posts, projects] = await Promise.all([
    getAllPosts(),
    getAllProjects(),
  ]);

  return (
    <>
      <header
        className="
          pt-2 pb-12 narrow:pt-6 narrow:pb-20
        "
      >
        <div className="flex items-center gap-3 font-mono text-[11px] text-mute uppercase tracking-[0.1em] mb-[22px] narrow:mb-8">
          <span className="w-8 h-px bg-ink inline-block" />
          <span>Vol. v — Edition 5</span>
        </div>
        <h1
          className="
            text-[34px] narrow:text-5xl max-tiny:text-3xl
            font-medium tracking-[-0.025em] leading-[1.15]
            mt-0 mb-6 narrow:mb-9
            [text-wrap:pretty] max-w-[18ch] narrow:max-w-[22ch]
            [&_em]:italic [&_em]:font-normal [&_em]:text-ink-2
          "
        >
          I&rsquo;m{" "}
          <span
            className="
              relative inline-block
              after:content-[''] after:absolute after:-left-[2px] after:-right-[2px]
              after:bottom-[3px] narrow:after:bottom-1
              after:h-[7px] narrow:after:h-[9px]
              after:bg-accent after:opacity-[0.85] after:-z-10
              after:[transform-origin:left_center]
              after:[transform:skewX(-6deg)_scaleX(0)]
              after:[transition:transform_720ms_var(--ease-out-quart)]
              after:[transition-delay:380ms]
              group-data-[mounted=true]/page:after:[transform:skewX(-6deg)_scaleX(1)]
            "
          >
            Shaan
          </span>
          , a design engineer.
          <br />
          I keep this notebook so I can <em>think out loud</em>
          <br />
          without getting in anyone&rsquo;s way.
        </h1>
        <div className="grid grid-cols-1 gap-[22px] max-w-[760px] narrow:grid-cols-[1fr_200px] narrow:gap-8">
          <p className="text-[15.5px] narrow:text-base leading-[1.6] text-ink-2 m-0 [text-wrap:pretty]">
            Six years building frontends in Web3 — prediction markets, DeFi tools and wallets, the
            kind of work where every removed step is a small civic good. I write
            here about engineering, the people I meet, philosophy I&rsquo;m
            chewing on, and occasionally what the inside of my head looks like
            after a date with shrooms 🍄
          </p>
        </div>
      </header>

      <section
        id="writing"
        className="
          py-6 narrow:pt-8 narrow:pb-12
        "
      >
        <SectionHead num="i" title="Recent 2 cents" moreHref="/writing" moreLabel="all 2 cents →" />
        <CategoryFilter posts={posts} categories={CATEGORIES} variant="compact" limit={5} />
      </section>

      <section
        className="
          py-6 narrow:pt-8 narrow:pb-12
        "
      >
        <SectionHead num="ii" title="Projects" moreHref="/projects" moreLabel="all projects →" />
        <div className="flex flex-col gap-12 narrow:gap-16">
          {projects.slice(0, 3).map((pr, i) => {
            const flip = i % 2 === 1;
            return (
              <Link
                key={pr.slug}
                href={`/projects/${pr.slug}`}
                className="block no-underline text-inherit"
              >
                <article
                  className={`
                    group/card grid grid-cols-1 gap-[18px] items-start
                    ${flip ? "narrow:grid-cols-[1fr_360px]" : "narrow:grid-cols-[360px_1fr]"}
                    narrow:gap-9
                  `}
                >
                  <div className={flip ? "narrow:order-2" : ""}>
                    <FieldImage tone={pr.cover.tone} subject={pr.cover.subject} aspect="4/3" />
                  </div>
                  <div className={`${flip ? "narrow:order-1 narrow:text-right" : ""}`}>
                    <div
                      className={`
                        flex items-center gap-2 mb-3 font-mono text-[11px] text-mute uppercase tracking-[0.06em]
                        ${flip ? "narrow:justify-end" : ""}
                      `}
                    >
                      <span className="text-ink font-medium">{pr.year}</span>
                      <span className="text-mute-2">·</span>
                      <span>{pr.client}</span>
                    </div>
                    <h3 className="text-[22px] narrow:text-[28px] font-medium tracking-[-0.02em] m-0 mb-3 transition-colors duration-[160ms] ease-out group-hover/card:text-accent">
                      {pr.title}
                    </h3>
                    <p className="text-[14.5px] narrow:text-[15px] leading-[1.6] text-ink-2 m-0 mb-[18px] max-w-[56ch] [text-wrap:pretty]">
                      {pr.summary}
                    </p>
                    <div
                      className={`
                        flex flex-col gap-1 mb-[18px]
                        ${flip ? "narrow:items-end" : ""}
                      `}
                    >
                      <div className="flex gap-2.5 font-mono text-[11px]">
                        <span className="text-mute uppercase tracking-[0.08em] min-w-9">role</span>
                        <span className="text-ink-2">{pr.role}</span>
                      </div>
                      <div className="flex gap-2.5 font-mono text-[11px]">
                        <span className="text-mute uppercase tracking-[0.08em] min-w-9">tags</span>
                        <span className="text-ink-2">{pr.tags.join(" / ")}</span>
                      </div>
                    </div>
                    <div className="font-mono text-[11.5px] text-ink border-b border-ink pb-px inline-block w-fit transition-[color,border-color] duration-[160ms] ease-out group-hover/card:text-accent group-hover/card:border-accent">
                      read the case study →
                    </div>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}

function SectionHead({
  num,
  title,
  moreHref,
  moreLabel,
}: {
  num: string;
  title: string;
  moreHref: string;
  moreLabel: string;
}) {
  return (
    <div className="flex items-center gap-2.5 narrow:gap-[14px] mb-5 narrow:mb-7">
      <div className="font-mono text-[11px] text-accent uppercase tracking-[0.1em]">{num}</div>
      <h2 className="text-[19px] narrow:text-2xl font-medium tracking-[-0.02em] m-0">{title}</h2>
      <div className="flex-1 h-px bg-rule" />
      <Link
        href={moreHref}
        className="font-mono text-[11px] narrow:text-[11.5px] text-ink-2 no-underline transition-[color,transform] duration-150 ease-out hover:text-accent group-hover/social:translate-x-[2px]"
      >
        {moreLabel}
      </Link>
    </div>
  );
}
