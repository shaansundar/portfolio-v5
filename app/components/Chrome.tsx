"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";

const trackSocial = (platform: string, location: "sidebar" | "footer") =>
  track("social_click", { platform, location });

export type Active =
  | "home"
  | "writing"
  | "projects"
  | "about"
  | "post"
  | "project";

function activeFromPathname(pathname: string): Active {
  if (pathname === "/") return "home";
  if (pathname === "/about") return "about";
  if (pathname === "/projects") return "projects";
  if (pathname.startsWith("/projects/")) return "project";
  if (pathname === "/writing") return "writing";
  if (pathname.startsWith("/writing/")) return "post";
  return "home";
}

const NAV: { label: string; num: string; active: Active; href: string }[] = [
  { label: "Home",     num: "i.",   active: "home",     href: "/" },
  { label: "2 Cents",  num: "ii.",  active: "writing",  href: "/writing" },
  { label: "Projects", num: "iii.", active: "projects", href: "/projects" },
  { label: "About",    num: "iv.",  active: "about",    href: "/about" },
];

const SECTION_LABEL: Record<Active, { num: string; label: string }> = {
  home:     { num: "i",   label: "Home" },
  writing:  { num: "ii",  label: "2 Cents" },
  post:     { num: "ii",  label: "2 Cents" },
  projects: { num: "iii", label: "Projects" },
  project:  { num: "iii", label: "Projects" },
  about:    { num: "iv",  label: "About" },
};

function navIsActive(linkActive: Active, current: Active): boolean {
  if (linkActive === current) return true;
  if (linkActive === "writing" && current === "post") return true;
  if (linkActive === "projects" && current === "project") return true;
  return false;
}

function Monogram({ small = false }: { small?: boolean }) {
  if (small) {
    return (
      <div className="relative grid place-items-center w-9 h-9 m-0 border border-ink text-base font-semibold text-ink">
        <span>S</span>
        <span className="absolute w-[5px] h-[5px] rounded-full bg-accent bottom-[5px] right-[5px]" />
      </div>
    );
  }
  return (
    <div className="relative grid place-items-center w-11 h-11 mb-4 border border-ink text-xl font-semibold text-ink">
      <span>S</span>
      <span className="absolute w-1.5 h-1.5 rounded-full bg-accent bottom-1.5 right-1.5" />
    </div>
  );
}

function NowBlock() {
  return (
    <div className="text-[12.5px] leading-[1.55] mb-[18px]">
      <div className="font-mono text-[10.5px] text-mute uppercase tracking-[0.1em] mb-2">now</div>
      <div className="flex gap-1.5 items-baseline text-ink-2 italic mb-[2px]">
        <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block self-center animate-fn-pulse" />
        writing in Bengaluru
      </div>
      <div className="flex gap-1.5 items-baseline text-ink-2 italic mb-[2px]">
        <span className="text-mute-2 not-italic">↳</span>
        thinking about scale &amp; mercy
      </div>
      <div className="flex gap-1.5 items-baseline text-ink-2 italic mb-[2px]">
        <span className="text-mute-2 not-italic">↳</span>
        averaging 6 coffees / day
      </div>
    </div>
  );
}

// Outer <a> stays put (hover target); inner <span> translates on group-hover so
// the cursor never leaves the link's layout box. No flicker.
const ELSEWHERE_LINK_CLASS = "group/social w-fit no-underline";
const ELSEWHERE_LINK_INNER_CLASS =
  "inline-block font-mono text-[11.5px] text-ink-2 [transition:color_150ms_ease,translate_150ms_ease] group-hover/social:text-accent group-hover/social:translate-x-[2px]";

function Elsewhere() {
  return (
    <div className="flex flex-col gap-1 pt-[14px] border-t border-dashed border-rule">
      <a
        href="mailto:shaan.idtindia@gmail.com"
        className={ELSEWHERE_LINK_CLASS}
        onClick={() => trackSocial("email", "sidebar")}
      >
        <span className={ELSEWHERE_LINK_INNER_CLASS}>email →</span>
      </a>
      <a
        href="https://x.com/0xNotthatsundar"
        target="_blank"
        rel="noreferrer noopener"
        className={ELSEWHERE_LINK_CLASS}
        onClick={() => trackSocial("twitter", "sidebar")}
      >
        <span className={ELSEWHERE_LINK_INNER_CLASS}>twitter →</span>
      </a>
      <a
        href="https://github.com/shaansundar"
        target="_blank"
        rel="noreferrer noopener"
        className={ELSEWHERE_LINK_CLASS}
        onClick={() => trackSocial("github", "sidebar")}
      >
        <span className={ELSEWHERE_LINK_INNER_CLASS}>github →</span>
      </a>
      <a
        href="https://linkedin.com/in/notthatsundar"
        target="_blank"
        rel="noreferrer noopener"
        className={ELSEWHERE_LINK_CLASS}
        onClick={() => trackSocial("linkedin", "sidebar")}
      >
        <span className={ELSEWHERE_LINK_INNER_CLASS}>linkedin →</span>
      </a>
      <a
        href="https://t.me/shaansundar"
        target="_blank"
        rel="noreferrer noopener"
        className={ELSEWHERE_LINK_CLASS}
        onClick={() => trackSocial("telegram", "sidebar")}
      >
        <span className={ELSEWHERE_LINK_INNER_CLASS}>telegram →</span>
      </a>
    </div>
  );
}

// Footer "find me" — same wrapper pattern, slightly larger typography.
const FOOTER_FIND_LINK_CLASS = "group/social w-fit no-underline";
const FOOTER_FIND_LINK_INNER_CLASS =
  "inline-block text-[13.5px] text-ink [transition:color_150ms_ease,translate_150ms_ease] group-hover/social:text-accent group-hover/social:translate-x-[2px]";

function NavLink({
  item,
  active,
  size = "default",
  onClick,
}: {
  item: typeof NAV[number];
  active: Active;
  size?: "default" | "drawer";
  onClick?: () => void;
}) {
  const isActive = navIsActive(item.active, active);
  const sizeCls =
    size === "drawer"
      ? "py-2.5 text-base"
      : "py-1.5 text-sm";
  // The outer <Link> stays put (its layout box is the hover target). The inner
  // <span> is what visually translates on hover, so the cursor never leaves
  // the Link's bounds — no flicker.
  const dotCls = isActive
    ? "before:content-[''] before:absolute before:-left-3 before:top-1/2 before:w-1 before:h-1 before:bg-accent before:rounded-full before:-translate-y-1/2"
    : "";
  const colorCls = isActive ? "text-accent" : "text-ink";
  const numCls = isActive ? "text-accent" : "text-mute";
  return (
    <Link
      href={item.href}
      onClick={onClick}
      className={`group/navlink relative block ${sizeCls} no-underline ${dotCls}`}
    >
      <span
        className={`flex items-baseline gap-2.5 ${colorCls} [transition:color_150ms_ease,translate_150ms_ease] group-hover/navlink:text-accent group-hover/navlink:translate-x-[3px]`}
      >
        <span className={`font-mono text-[11px] w-[18px] ${numCls}`}>{item.num}</span>
        {item.label}
      </span>
    </Link>
  );
}

function Sidebar({ active }: { active: Active }) {
  return (
    <aside
      className="
        hidden narrow:flex narrow:flex-col narrow:justify-between
        sticky top-0 self-start h-screen
        narrow:pt-10 narrow:pr-6 narrow:pb-8 narrow:pl-12
        border-r border-rule bg-paper z-[2]
        transition-[opacity,transform] duration-[480ms] ease-out-cubic
        group-data-[mounted=false]/root:opacity-0 group-data-[mounted=false]/root:translate-y-2
        group-data-[mounted=true]/root:delay-[0ms]
      "
    >
      <div>
        <Link
          href="/"
          className="inline-block w-fit no-underline transition-transform duration-200 ease-out-cubic active:scale-[0.97]"
          aria-label="Home"
        >
          <Monogram />
        </Link>
        <div className="mb-[18px]">
          <Link href="/" className="block text-[17px] font-semibold text-ink no-underline tracking-[-0.01em]">
            Shaan
          </Link>
          <div className="font-mono text-[11px] text-mute tracking-[0.04em] mt-[2px]">Design Engineer</div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex justify-between font-mono text-[10.5px] text-mute tracking-[0.04em]">
            <span>notebook</span>
            <span className="text-ink-2">№ 005</span>
          </div>
          <div className="flex justify-between font-mono text-[10.5px] text-mute tracking-[0.04em]">
            <span>started</span>
            <span className="text-ink-2">may 2026</span>
          </div>
          <div className="flex justify-between font-mono text-[10.5px] text-mute tracking-[0.04em]">
            <span>currently</span>
            <span className="text-ink-2">boremaxxing</span>
          </div>
        </div>
      </div>

      <nav className="flex flex-col gap-[2px] my-7 py-[18px] border-y border-dashed border-rule">
        {NAV.map((item) => (
          <NavLink key={item.href} item={item} active={active} />
        ))}
      </nav>

      <div>
        <NowBlock />
        <Elsewhere />
      </div>
    </aside>
  );
}

function MobileBar({
  active,
  onOpen,
}: {
  active: Active;
  onOpen: () => void;
}) {
  const here = SECTION_LABEL[active];
  return (
    <header
      className="
        flex items-center gap-3 sticky top-0 z-[5]
        px-5 py-[14px] max-tiny:px-4 max-tiny:py-3 max-tiny:gap-2.5
        [background:color-mix(in_srgb,var(--color-paper)_92%,transparent)]
        [backdrop-filter:saturate(140%)_blur(8px)]
        [-webkit-backdrop-filter:saturate(140%)_blur(8px)]
        border-b border-rule
        narrow:hidden
      "
    >
      <Link href="/" className="flex items-center gap-2.5 no-underline text-inherit" aria-label="Home">
        <Monogram small />
        <div className="flex flex-col leading-[1.1] max-tiny:hidden">
          <span className="text-sm font-semibold text-ink tracking-[-0.01em]">Shaan</span>
          <span className="font-mono text-[10px] text-mute tracking-[0.04em] mt-[1px]">Design Engineer</span>
        </div>
      </Link>
      <div className="flex-1" />
      <div className="flex items-baseline gap-1.5 font-mono text-[11px] text-ink-2 tracking-[0.04em]">
        <span className="text-mute">{here.num}.</span>
        <span>{here.label}</span>
      </div>
      <button
        type="button"
        className="appearance-none bg-transparent border border-rule size-10 grid place-items-center cursor-pointer p-0 transition-[border-color] duration-150 ease-out active:border-ink"
        aria-label="Open menu"
        onClick={onOpen}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu-icon lucide-menu"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg>
      </button>
    </header>
  );
}

function MobileDrawer({
  active,
  open,
  onClose,
}: {
  active: Active;
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const orig = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = orig;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      data-open={open}
      aria-hidden={!open}
      className="
        group/drawer
        fixed inset-0 z-50 pointer-events-none
        data-[open=true]:pointer-events-auto
        narrow:hidden
      "
    >
      <div
        onClick={onClose}
        className="
          absolute inset-0 bg-[rgba(26,24,19,0.35)] opacity-0
          transition-opacity duration-[220ms] ease-out-cubic
          group-data-[open=true]/drawer:opacity-100
        "
      />
      <div
        role="dialog"
        aria-label="Navigation"
        className="
          absolute top-0 right-0 bottom-0 w-[min(86vw,360px)]
          bg-paper border-l border-rule
          pt-[22px] px-7 pb-8
          translate-x-full
          transition-transform duration-[280ms] ease-out-quart
          flex flex-col overflow-y-auto
          group-data-[open=true]/drawer:translate-x-0
        "
      >
        <div className="flex items-center justify-between mb-2 pb-[14px] border-b border-dashed border-rule">
          <div className="font-mono text-[11px] text-mute tracking-[0.04em] mt-[2px]">
            Field Notes · navigation
          </div>
          <button
            type="button"
            className="appearance-none bg-transparent border border-rule w-8 h-8 relative cursor-pointer p-0"
            aria-label="Close menu"
            onClick={onClose}
          >
            <span className="absolute left-[7px] right-[7px] top-1/2 h-[1.5px] bg-ink -translate-y-1/2 rotate-45" />
            <span className="absolute left-[7px] right-[7px] top-1/2 h-[1.5px] bg-ink -translate-y-1/2 -rotate-45" />
          </button>
        </div>

        <nav className="flex flex-col gap-[2px] mt-[18px] mb-6 py-[18px] border-y border-dashed border-rule">
          {NAV.map((item) => (
            <NavLink key={item.href} item={item} active={active} size="drawer" onClick={onClose} />
          ))}
        </nav>

        <div className="mt-auto pt-[18px] border-t border-dashed border-rule">
          <NowBlock />
          <Elsewhere />
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer
      className="
        pt-20 max-narrow:pt-14
        transition-[opacity,transform] duration-[480ms] ease-out-cubic
        group-data-[mounted=false]/root:opacity-0 group-data-[mounted=false]/root:translate-y-2
      "
    >
      <div className="flex items-center gap-[14px] mb-9 max-narrow:mb-6">
        <span className="flex-1 h-px bg-rule" />
        <span className="font-mono text-[10.5px] text-mute uppercase tracking-[0.12em]">
          end of page
        </span>
        <span className="flex-1 h-px bg-rule" />
      </div>
      <div className="grid grid-cols-[1fr_1fr_2fr] gap-8 max-narrow:grid-cols-1 max-narrow:gap-6">
        <div className="flex flex-col gap-1.5">
          <div className="font-mono text-[10.5px] text-mute uppercase tracking-[0.1em] mb-2">find me</div>
          <a
            href="mailto:shaan.idtindia@gmail.com"
            className={FOOTER_FIND_LINK_CLASS}
            onClick={() => trackSocial("email", "footer")}
          >
            <span className={FOOTER_FIND_LINK_INNER_CLASS}>email →</span>
          </a>
          <a
            href="https://x.com/0xNotthatsundar"
            target="_blank"
            rel="noreferrer noopener"
            className={FOOTER_FIND_LINK_CLASS}
            onClick={() => trackSocial("twitter", "footer")}
          >
            <span className={FOOTER_FIND_LINK_INNER_CLASS}>twitter →</span>
          </a>
          <a
            href="https://github.com/shaansundar"
            target="_blank"
            rel="noreferrer noopener"
            className={FOOTER_FIND_LINK_CLASS}
            onClick={() => trackSocial("github", "footer")}
          >
            <span className={FOOTER_FIND_LINK_INNER_CLASS}>github →</span>
          </a>
          <a
            href="https://linkedin.com/in/notthatsundar"
            target="_blank"
            rel="noreferrer noopener"
            className={FOOTER_FIND_LINK_CLASS}
            onClick={() => trackSocial("linkedin", "footer")}
          >
            <span className={FOOTER_FIND_LINK_INNER_CLASS}>linkedin →</span>
          </a>
          <a
            href="https://t.me/shaansundar"
            target="_blank"
            rel="noreferrer noopener"
            className={FOOTER_FIND_LINK_CLASS}
            onClick={() => trackSocial("telegram", "footer")}
          >
            <span className={FOOTER_FIND_LINK_INNER_CLASS}>telegram →</span>
          </a>
        </div>
        <div className="flex flex-col gap-1.5">
          {/* <div className="font-mono text-[10.5px] text-mute uppercase tracking-[0.1em] mb-2">pages</div>
          <Link href="/about" className="text-[13.5px] text-ink no-underline w-fit [transition:color_150ms_ease,transform_180ms_var(--ease-out-cubic)] hover:text-accent group-hover/social:translate-x-[2px]">about</Link>
          <a href="#" className="text-[13.5px] text-ink no-underline w-fit [transition:color_150ms_ease,transform_180ms_var(--ease-out-cubic)] hover:text-accent group-hover/social:translate-x-[2px]">resume / cv</a>
          <a href="#" className="text-[13.5px] text-ink no-underline w-fit [transition:color_150ms_ease,transform_180ms_var(--ease-out-cubic)] hover:text-accent group-hover/social:translate-x-[2px]">rss</a> */}
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="font-mono text-[10.5px] text-mute uppercase tracking-[0.1em] mb-2">colophon</div>
          <p className="text-[13px] leading-[1.6] text-ink-2 m-0 max-w-[60ch] max-narrow:text-[12.5px]">
            Set in Inter Tight &amp; JetBrains Mono. Hand-written by a person,
            not a model. The accent red is the only saturated color on the
            page; you&rsquo;ll find it on roughly four (4) elements per
            spread. <br/><br/> © 2026 Shaan. Be kind to one another.
          </p>
        </div>
      </div>
    </footer>
  );
}

export function PageShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const active = activeFromPathname(pathname);

  const [mounted, setMounted] = useState(false);
  const [pageMounted, setPageMounted] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Sidebar / footer entrance — fires once on initial layout mount.
  useEffect(() => {
    const t = window.setTimeout(() => setMounted(true), 30);
    return () => window.clearTimeout(t);
  }, []);

  // Page-content entrance — re-fires on every route change so the
  // hero / sections / posts cascade in but the chrome stays put.
  useEffect(() => {
    setPageMounted(false);
    const t = window.setTimeout(() => setPageMounted(true), 30);
    return () => window.clearTimeout(t);
  }, [pathname]);

  // Keystatic admin renders standalone — bypass the notebook chrome.
  if (pathname.startsWith("/keystatic")) {
    return <>{children}</>;
  }

  return (
    <div
      data-mounted={mounted}
      className="
        group/root ruled-paper
        relative grid grid-cols-1 narrow:grid-cols-[260px_1fr]
        min-h-screen bg-paper
      "
    >
      <Sidebar active={active} />
      <MobileBar active={active} onOpen={() => setDrawerOpen(true)} />
      <MobileDrawer
        active={active}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
      <main
        className="
          relative z-[1]
          pt-6 px-5 pb-14 max-w-full
          narrow:pt-14 narrow:px-20 narrow:pb-[72px] narrow:max-w-[1080px]
          max-tiny:pt-5 max-tiny:px-4 max-tiny:pb-12
        "
      >
        <div data-mounted={pageMounted} className="contents group/page fn-page">
          {children}
        </div>
        <Footer />
      </main>
    </div>
  );
}
