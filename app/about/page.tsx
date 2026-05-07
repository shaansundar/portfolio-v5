import { getAbout } from "../content";
import { FieldImage } from "../components/FieldImage";

export async function generateMetadata() {
  const about = await getAbout();
  return {
    title: "About — Shaan",
    description: about.intro,
  };
}

export default async function AboutPage() {
  const ABOUT = await getAbout();
  return (
    <>
      <header
        className="
          pt-3 pb-9 narrow:pt-6 narrow:pb-14 max-w-[720px]
        "
      >
        <div className="flex items-center gap-3 font-mono text-[11px] text-mute uppercase tracking-[0.1em] mb-[22px] narrow:mb-8">
          <span className="w-8 h-px bg-ink inline-block" />
          <span>section iv — about</span>
        </div>
        <h1 className="text-[30px] narrow:text-[44px] max-tiny:text-[26px] font-medium tracking-[-0.025em] leading-[1.1] mt-0 mb-4 narrow:mb-6 mx-0 [text-wrap:pretty]">
          About me, briefly.
        </h1>
        <p className="text-[15.5px] narrow:text-[17px] leading-[1.6] text-ink-2 m-0 max-w-[56ch] [text-wrap:pretty]">
          {ABOUT.intro}
        </p>
      </header>

      <div
        className="
          grid grid-cols-1 gap-7 items-start
          narrow:grid-cols-[1fr_280px] narrow:gap-12
        "
      >
        <div className="max-w-[56ch]">
          {ABOUT.paragraphs.map((p, i) => (
            <p key={i} className="text-[15.5px] narrow:text-[17px] leading-[1.7] text-ink-2 m-0 mb-[18px] [text-wrap:pretty]">
              {p}
            </p>
          ))}
          <p className="text-[15.5px] narrow:text-[17px] leading-[1.7] text-ink-2 m-0 mb-[18px] [text-wrap:pretty]">
            If you&rsquo;d like to talk, write me at{" "}
            <a
              href="mailto:shaan.idtindia@gmail.com"
              className="text-accent border-b border-current no-underline pb-px transition-opacity duration-150 ease-out hover:opacity-75"
            >
              shaan.idtindia@gmail.com
            </a>
            . I read everything; I reply to most things within a week.
          </p>
          {/* <div className="flex items-center gap-[14px] mt-14 mb-0">
            <span className="flex-1 h-px bg-rule" />
            <span className="font-mono text-xs text-mute tracking-[0.06em]">— S.</span>
            <span className="flex-1 h-px bg-rule" />
          </div> */}
        </div>

        <aside className="flex flex-col gap-5 max-narrow:order-first">
          <FieldImage
            tone="warm"
            subject="a portrait of the author, mid-thought"
            src="/author.jpg"
            aspect="3/4"
          />
          <div className="flex flex-col gap-1.5 py-4 border-y border-dashed border-rule">
            <div className="font-mono text-[10.5px] text-mute uppercase tracking-[0.1em] mb-1.5">facts</div>
            {ABOUT.facts.map((f) => (
              <div
                key={f.k}
                className="grid grid-cols-[72px_1fr] narrow:grid-cols-[80px_1fr] mb-1 gap-2 font-mono text-[11.5px]"
              >
                <span className="text-mute uppercase tracking-[0.06em]">{f.k}</span>
                <span className="text-ink-2">{f.v}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </>
  );
}
