import * as React from "react";
import Markdoc, { type Config, type Node } from "@markdoc/markdoc";

const markdocConfig: Config = {
  nodes: {
    paragraph: { render: "Paragraph" },
    heading: {
      render: "Heading",
      attributes: { level: { type: Number } },
      children: ["inline"],
    },
  },
  tags: {
    quote: {
      render: "Quote",
      selfClosing: true,
      attributes: {
        text: { type: String, required: true },
        attribution: { type: String, required: true },
      },
    },
  },
};

function Paragraph({ children }: { children?: React.ReactNode }) {
  return (
    <p className="m-0 mb-[18px] [text-wrap:pretty] max-w-[56ch] text-ink-2">
      {children}
    </p>
  );
}

function Heading({ children }: { children?: React.ReactNode }) {
  return (
    <h2
      className="
        text-[19px] narrow:text-[22px] font-medium tracking-[-0.018em]
        mt-7 narrow:mt-9 mb-3 narrow:mb-3.5
        relative pl-[18px]
        before:content-[''] before:absolute before:left-0 before:top-[0.65em]
        before:w-2 before:h-px before:bg-accent
      "
    >
      {children}
    </h2>
  );
}

function Quote({
  text,
  attribution,
}: {
  text: string;
  attribution: string;
}) {
  return (
    <blockquote
      className="
        my-[22px] narrow:my-7
        px-4 py-3.5 narrow:px-6 narrow:py-[18px]
        border-l-[3px] border-accent
        bg-[rgba(183,51,24,0.04)] italic
      "
    >
      <p className="m-0 mb-2.5 text-[15.5px] narrow:text-[17px] leading-[1.55] text-ink">
        &ldquo;{text}&rdquo;
      </p>
      <cite className="block font-mono not-italic text-xs text-mute tracking-[0.02em]">
        — {attribution}
      </cite>
    </blockquote>
  );
}

const components = { Paragraph, Heading, Quote };

export function PostBody({ node }: { node: Node }) {
  const renderable = Markdoc.transform(node, markdocConfig);
  return <>{Markdoc.renderers.react(renderable, React, { components })}</>;
}
