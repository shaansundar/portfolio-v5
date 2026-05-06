import type { CSSProperties } from "react";
import type { Tone } from "../types";

type Props = {
  tone?: Tone;
  subject: string;
  src?: string;
  aspect?: string;
  caption?: string;
  className?: string;
};

const DUOTONE_BY_TONE: Record<Tone, { gradient: string; opacity: string }> = {
  warm:  { gradient: "[background-image:linear-gradient(135deg,#d9b67c_0%,#b6692f_100%)]", opacity: "opacity-[0.35]" },
  muted: { gradient: "[background-image:linear-gradient(135deg,#cabfa6_0%,#807659_100%)]", opacity: "opacity-[0.30]" },
  cool:  { gradient: "[background-image:linear-gradient(135deg,#b9b39e_0%,#5d6571_100%)]", opacity: "opacity-[0.30]" },
  deep:  { gradient: "[background-image:linear-gradient(135deg,#6b3a25_0%,#1a1813_100%)]", opacity: "opacity-[0.45]" },
};

export function FieldImage({
  tone = "warm",
  subject,
  src,
  aspect = "4/3",
  caption,
  className = "",
}: Props) {
  const style = { ["--aspect" as string]: aspect } as CSSProperties;
  const duo = DUOTONE_BY_TONE[tone];
  return (
    <figure className={`m-0 flex flex-col gap-[10px] ${className}`} style={style}>
      <div className="relative aspect-[var(--aspect)] w-full bg-paper-2 border border-rule overflow-hidden isolate transition-transform duration-[240ms] ease-out-cubic group-hover/card:-translate-y-[3px]">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="absolute inset-0 w-full h-full object-cover [filter:sepia(0.55)_saturate(0.45)_contrast(1.05)_brightness(0.96)]"
            src={src}
            alt={subject}
          />
        ) : (
          <div className="absolute inset-0" aria-hidden>
            <div className="absolute inset-0 [background-image:repeating-linear-gradient(-45deg,transparent_0,transparent_8px,rgba(26,24,19,0.06)_8px,rgba(26,24,19,0.06)_9px)]" />
            <span className="absolute left-[14px] bottom-[14px] font-mono text-[10.5px] text-mute bg-paper px-2 py-[3px] tracking-[0.04em]">
              [ {subject} ]
            </span>
          </div>
        )}
        <div
          aria-hidden
          className={`absolute inset-0 pointer-events-none mix-blend-multiply ${duo.gradient} ${duo.opacity}`}
        />
        <div
          aria-hidden
          className="noise-grain absolute inset-0 pointer-events-none mix-blend-overlay opacity-50"
        />
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none [box-shadow:inset_0_0_60px_rgba(26,24,19,0.18)]"
        />
      </div>
      {caption && (
        <figcaption className="font-mono text-[11px] text-mute tracking-[0.02em] italic before:content-['—_'] before:text-mute-2 before:not-italic">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
