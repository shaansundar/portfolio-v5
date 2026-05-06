import Link from "next/link";
import { getAllProjects } from "../content";
import { FieldImage } from "../components/FieldImage";

export const metadata = {
  title: "Selected work — Shaan",
  description: "Six years of frontends, mostly in Web3, plus side projects.",
};

export default async function ProjectsIndexPage() {
  const projects = await getAllProjects();
  return (
    <>
      <header
        className="
          pt-3 pb-9 narrow:pt-6 narrow:pb-14 max-w-[720px]
        "
      >
        <div className="flex items-center gap-3 font-mono text-[11px] text-mute uppercase tracking-[0.1em] mb-[22px] narrow:mb-8">
          <span className="w-8 h-px bg-ink inline-block" />
          <span>section iii — projects</span>
        </div>
        <h1 className="text-[30px] narrow:text-[44px] max-tiny:text-[26px] font-medium tracking-[-0.025em] leading-[1.1] mt-0 mb-4 narrow:mb-6 mx-0 [text-wrap:pretty]">
          Selected work
        </h1>
        <p className="text-[15.5px] narrow:text-[17px] leading-[1.6] text-ink-2 m-0 max-w-[56ch] [text-wrap:pretty]">
          Six years of frontends, mostly in Web3, with a few side projects I
          made for myself and quietly let other people use.
          Reverse-chronological. Each opens to a longer write-up.
        </p>
      </header>

      <div className="flex flex-col gap-12 narrow:gap-16">
        {projects.map((pr, i) => {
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
                <div className={flip ? "narrow:order-1 narrow:text-right" : ""}>
                  <div
                    className={`
                      flex items-center gap-2 mb-3
                      font-mono text-[11px] text-mute uppercase tracking-[0.06em]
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
                  <div className={`flex flex-col gap-1 mb-[18px] ${flip ? "narrow:items-end" : ""}`}>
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
    </>
  );
}
