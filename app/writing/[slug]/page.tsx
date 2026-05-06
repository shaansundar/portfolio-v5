import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, fnDate, fnYear } from "../../types";
import { getAllPosts, getPost, getPostSlugs } from "../../content";
import { FieldImage } from "../../components/FieldImage";
import { PostBody } from "../../components/PostBody";

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

type PageParams = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Not found — Shaan" };
  return {
    title: `${post.title} — Shaan`,
    description: post.excerpt,
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([getPost(slug), getAllPosts()]);

  if (!post) {
    notFound();
  }

  const idx = allPosts.findIndex((p) => p.slug === slug);
  const prev = allPosts[idx + 1]; // older
  const next = allPosts[idx - 1]; // newer

  return (
    <article
        className="
          max-w-[720px] mx-auto max-narrow:max-w-full
        "
      >
        <div className="block pt-1 pb-5 narrow:pt-2 narrow:pb-7">
          <Link
            href="/writing"
            className="font-mono text-[11.5px] text-ink-2 no-underline inline-block transition-[color,transform] duration-150 ease-out hover:text-accent hover:-translate-x-[3px]"
          >
            ← all 2 cents
          </Link>
        </div>

        <header className="mb-8">
          <div className="flex gap-2.5 narrow:gap-[14px] items-center flex-wrap font-mono text-[10.5px] narrow:text-[11px] text-mute tracking-[0.04em] mb-4 narrow:mb-5">
            <span className="text-accent">
              № {String(allPosts.length - idx).padStart(2, "0")}
            </span>
            <span className="text-ink-2">
              {fnDate(post.date)} {fnYear(post.date)}
            </span>
            <span>~{post.readTime} min</span>
          </div>
          <h1 className="text-[28px] narrow:text-[44px] max-tiny:text-[26px] font-medium tracking-[-0.03em] leading-[1.12] narrow:leading-[1.08] mt-0 mb-3.5 narrow:mb-5 mx-0 [text-wrap:pretty]">
            {post.title}
          </h1>
          <p className="text-[16.5px] narrow:text-[19px] leading-[1.5] text-ink-2 italic m-0 mb-[18px] narrow:mb-[22px] max-w-[56ch] [text-wrap:pretty]">
            {post.excerpt}
          </p>
          <div className="flex flex-wrap gap-1">
            {post.cats.map((cid) => {
              const c = CATEGORIES.find((x) => x.id === cid);
              return (
                <span
                  key={cid}
                  className="font-mono text-[10.5px] px-[7px] py-[2px] bg-paper-2 border border-rule text-ink-2 tracking-[0.02em]"
                >
                  {c?.label.toLowerCase()}
                </span>
              );
            })}
          </div>
        </header>

        <FieldImage
          tone={post.cover.tone}
          subject={post.cover.subject}
          aspect="16/8"
          className="mt-4 mb-7 narrow:mt-6 narrow:mb-9"
        />

        <div className="text-base narrow:text-[17px] leading-[1.65] narrow:leading-[1.7] text-ink">
          <PostBody node={post.body} />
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
              href={`/writing/${prev.slug}`}
              className="
                flex flex-col gap-1.5 py-3.5 narrow:py-4
                no-underline text-inherit
                transition-[transform,color] duration-200 ease-out-cubic
                hover:text-accent narrow:hover:-translate-x-[3px]
                max-narrow:border-b max-narrow:border-dashed max-narrow:border-rule
                last:max-narrow:border-b-0
              "
            >
              <span className="font-mono text-[11px] text-mute tracking-[0.06em]">← older</span>
              <span className="text-base font-medium tracking-[-0.015em]">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/writing/${next.slug}`}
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
              <span className="font-mono text-[11px] text-mute tracking-[0.06em]">newer →</span>
              <span className="text-base font-medium tracking-[-0.015em]">{next.title}</span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
    </article>
  );
}
