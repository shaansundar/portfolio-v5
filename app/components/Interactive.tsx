"use client";

import { useEffect, useRef, useState } from "react";

const formatBerlin = () =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone: "Europe/Berlin",
    hour12: false,
  }).format(new Date());

export function LiveClock() {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setNow(formatBerlin()));
    const id = window.setInterval(() => setNow(formatBerlin()), 1000);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearInterval(id);
    };
  }, []);

  return (
    <span className="inline-flex items-center gap-2" suppressHydrationWarning>
      Berlin
      <span aria-hidden className="size-1.5 rounded-full bg-cinnabar" />
      <span className="tabular-nums">{now ?? "00:00:00"}</span>
    </span>
  );
}

export function WorkCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const [active, setActive] = useState(false);
  const [coarse, setCoarse] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const update = () => setCoarse(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (coarse) return;
    const el = ref.current;
    if (!el) return;

    let raf = 0;

    const move = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
    };

    const tick = () => {
      const dx = target.current.x - current.current.x;
      const dy = target.current.y - current.current.y;
      current.current = {
        x: current.current.x + dx * 0.18,
        y: current.current.y + dy * 0.18,
      };
      el.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0)`;
      raf = window.requestAnimationFrame(tick);
    };

    const onEnter = () => setActive(true);
    const onLeave = () => setActive(false);

    const triggers = document.querySelectorAll<HTMLElement>('[data-cursor="view"]');
    triggers.forEach((t) => {
      t.addEventListener("mouseenter", onEnter);
      t.addEventListener("mouseleave", onLeave);
    });

    document.addEventListener("mousemove", move);
    raf = window.requestAnimationFrame(tick);

    return () => {
      document.removeEventListener("mousemove", move);
      window.cancelAnimationFrame(raf);
      triggers.forEach((t) => {
        t.removeEventListener("mouseenter", onEnter);
        t.removeEventListener("mouseleave", onLeave);
      });
    };
  }, [coarse]);

  if (coarse) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none fixed -left-[60px] -top-[60px] z-[60] hidden h-[120px] w-[120px] items-center justify-center rounded-full bg-cinnabar font-mono text-[10px] uppercase tracking-[0.22em] text-paper md:flex transition-[opacity,scale] duration-300 ease-out ${
        active ? "opacity-100 scale-100" : "opacity-0 scale-50"
      }`}
    >
      View ↗
    </div>
  );
}
