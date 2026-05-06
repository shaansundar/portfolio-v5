import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { getAllProjects, getProject, getProjectSlugs } from "../../content";
import { FieldImage } from "../../components/FieldImage";

export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

type PageParams = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: "Not found — Shaan" };
  return {
    title: `${project.title} — Shaan`,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getProject(slug),
    getAllProjects(),
  ]);

  if (!project) {
    notFound();
  }

  const idx = allProjects.findIndex((p) => p.slug === slug);
  const prev = allProjects[idx - 1];
  const next = allProjects[idx + 1];

  return (
    <article
        className="
          max-w-[720px] mx-auto max-narrow:max-w-full
        "
      >
        <div className="block pt-1 pb-5 narrow:pt-2 narrow:pb-7">
          <Link
            href="/projects"
            className="font-mono text-[11.5px] text-ink-2 no-underline inline-block transition-[color,transform] duration-150 ease-out hover:text-accent hover:-translate-x-[3px]"
          >
            ← all projects
          </Link>
        </div>

        <header className="mb-8">
          <div className="flex gap-2.5 narrow:gap-[14px] items-center flex-wrap font-mono text-[10.5px] narrow:text-[11px] text-mute tracking-[0.04em] mb-4 narrow:mb-5">
            <span className="text-accent">{project.year}</span>
            <span className="text-ink-2">{project.client}</span>
            <span>{project.duration}</span>
          </div>
          <h1 className="text-[28px] narrow:text-[44px] max-tiny:text-[26px] font-medium tracking-[-0.03em] leading-[1.12] narrow:leading-[1.08] mt-0 mb-3.5 narrow:mb-5 mx-0 [text-wrap:pretty]">
            {project.title}
          </h1>
          <p className="text-[16.5px] narrow:text-[19px] leading-[1.5] text-ink-2 italic m-0 mb-[18px] narrow:mb-[22px] max-w-[56ch] [text-wrap:pretty]">
            {project.summary}
          </p>
          <div className="grid grid-cols-2 narrow:grid-cols-3 gap-x-4 gap-y-3 narrow:gap-4 px-0 py-3.5 narrow:py-[18px] border-y border-dashed border-rule">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[10.5px] text-mute uppercase tracking-[0.08em]">role</span>
              <span className="text-sm text-ink">{project.role}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[10.5px] text-mute uppercase tracking-[0.08em]">team</span>
              <span className="text-sm text-ink">{project.team}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[10.5px] text-mute uppercase tracking-[0.08em]">tags</span>
              <span className="text-sm text-ink">{project.tags.join(" · ")}</span>
            </div>
          </div>
        </header>

        <FieldImage
          tone={project.cover.tone}
          subject={project.cover.subject}
          aspect="16/9"
          className="mt-4 mb-7 narrow:mt-6 narrow:mb-9"
        />

        <div className="text-base narrow:text-[17px] leading-[1.65] narrow:leading-[1.7] text-ink">
          {project.sections.map((s, i) => (
            <Fragment key={i}>
              <h2
                className="
                  text-[19px] narrow:text-[22px] font-medium tracking-[-0.018em]
                  mt-7 narrow:mt-9 mb-3 narrow:mb-3.5
                  relative pl-[18px]
                  before:content-[''] before:absolute before:left-0 before:top-[0.65em]
                  before:w-2 before:h-px before:bg-accent
                "
              >
                {s.h}
              </h2>
              <p className="m-0 mb-[18px] [text-wrap:pretty] max-w-[56ch] text-ink-2">{s.p}</p>
              {project.shots[i] && (
                <FieldImage
                  tone={project.shots[i].tone}
                  subject={project.shots[i].subject}
                  aspect="16/10"
                  caption={project.shots[i].subject}
                  className="my-[22px] narrow:my-7"
                />
              )}
            </Fragment>
          ))}
          {project.shots.slice(project.sections.length).map((sh, i) => (
            <FieldImage
              key={`extra-${i}`}
              tone={sh.tone}
              subject={sh.subject}
              aspect="16/10"
              caption={sh.subject}
              className="my-[22px] narrow:my-7"
            />
          ))}
          <div className="flex items-center gap-[14px] mt-14 mb-0">
            <span className="flex-1 h-px bg-rule" />
            <span className="font-mono text-xs text-mute tracking-[0.06em]">— S.</span>
            <span className="flex-1 h-px bg-rule" />
          </div>
        </div>

        <nav className="
          grid grid-cols-1 gap-0 mt-10
          narrow:grid-cols-2 narrow:gap-4 narrow:mt-14
          narrow:pt-7 narrow:border-t narrow:border-rule
        ">
          {prev ? (
            <Link
              href={`/projects/${prev.slug}`}
              className="
                flex flex-col gap-1.5 py-3.5 narrow:py-4
                no-underline text-inherit
                transition-[transform,color] duration-200 ease-out-cubic
                hover:text-accent narrow:hover:-translate-x-[3px]
                max-narrow:border-b max-narrow:border-dashed max-narrow:border-rule
                last:max-narrow:border-b-0
              "
            >
              <span className="font-mono text-[11px] text-mute tracking-[0.06em]">← previous</span>
              <span className="text-base font-medium tracking-[-0.015em]">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="
                flex flex-col gap-1.5 py-3.5 narrow:py-4
                no-underline text-inherit
                transition-[transform,color] duration-200 ease-out-cubic
                narrow:text-right
                hover:text-accent narrow:hover:translate-x-[3px]
                max-narrow:border-b max-narrow:border-dashed max-narrow:border-rule
                last:max-narrow:border-b-0
              "
            >
              <span className="font-mono text-[11px] text-mute tracking-[0.06em]">next →</span>
              <span className="text-base font-medium tracking-[-0.015em]">{next.title}</span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
    </article>
  );
}
