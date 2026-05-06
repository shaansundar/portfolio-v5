import { CATEGORIES } from "../types";
import { getAllPosts } from "../content";
import { CategoryFilter } from "../components/CategoryFilter";

export const metadata = {
  title: "All 2 cents — Shaan",
  description: "Everything I've written here, sorted newest first.",
};

export default async function WritingIndexPage() {
  const posts = await getAllPosts();
  return (
    <>
      <header
        className="
          pt-3 pb-9 narrow:pt-6 narrow:pb-14 max-w-[720px]
        "
      >
        <div className="flex items-center gap-3 font-mono text-[11px] text-mute uppercase tracking-[0.1em] mb-[22px] narrow:mb-8">
          <span className="w-8 h-px bg-ink inline-block" />
          <span>section ii — 2 cents</span>
        </div>
        <h1
          className="
            text-[30px] narrow:text-[44px] max-tiny:text-[26px]
            font-medium tracking-[-0.025em] leading-[1.1]
            mt-0 mb-4 narrow:mb-6 mx-0 [text-wrap:pretty]
          "
        >
          All 2 cents
        </h1>
        <p className="text-[15.5px] narrow:text-[17px] leading-[1.6] text-ink-2 m-0 max-w-[56ch] [text-wrap:pretty] [&_em]:italic">
          Everything I&rsquo;ve written here, sorted newest first. Categories
          are editable; a single piece can wear several. Pieces under{" "}
          <em>Psychedelics</em> are written carefully and are not, despite
          first appearances, advice.
        </p>
      </header>

      <CategoryFilter posts={posts} categories={CATEGORIES} variant="wide" showCounts />
    </>
  );
}
