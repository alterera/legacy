import Image from "next/image";
import { Check } from "lucide-react";
import {
  PortableText,
  type PortableTextBlock,
  type PortableTextBlockComponent,
  type PortableTextComponents,
} from "@portabletext/react";
import { cn } from "@/lib/utils";

/** Plain text of a Portable Text block (used for heading anchors). */
export function blockText(block: PortableTextBlock): string {
  const children = (block as { children?: { text?: string }[] }).children;
  return Array.isArray(children) ? children.map((c) => c?.text ?? "").join("").trim() : "";
}

/** Stable id for a heading, shared by the article and its table of contents. */
export function headingId(text: string) {
  return text.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]+/g, "") || "section";
}

type Tone = "light" | "dark";

function components(tone: Tone, anchors: boolean): PortableTextComponents {
  const dark = tone === "dark";
  const heading =
    (Tag: "h2" | "h3" | "h4", cls: string): PortableTextBlockComponent =>
    function Heading({ children, value }) {
      return (
      <Tag
        id={anchors ? headingId(blockText(value)) : undefined}
        className={cn(
          "scroll-mt-28 text-balance font-display font-semibold",
          dark ? "text-white" : "text-navy-900",
          cls
        )}
      >
        {children}
      </Tag>
      );
    };

  return {
    block: {
      normal: ({ children }) => <p className="mb-5 leading-relaxed">{children}</p>,
      // Content h1s render as h2: the page title is the only h1.
      h1: heading("h2", "mb-4 mt-10 text-3xl first:mt-0"),
      h2: heading("h2", "mb-4 mt-10 text-2xl md:text-3xl first:mt-0"),
      h3: heading("h3", "mb-3 mt-8 text-xl md:text-2xl first:mt-0"),
      h4: heading("h4", "mb-3 mt-6 text-lg first:mt-0"),
      blockquote: ({ children }) => (
        <blockquote
          className={cn(
            "my-8 border-l-4 border-brand py-1 pl-6 text-lg",
            dark ? "text-slate-200" : "text-navy-800"
          )}
        >
          {children}
        </blockquote>
      ),
    },
    list: {
      bullet: ({ children }) => <ul className="mb-6 space-y-3">{children}</ul>,
      number: ({ children }) => (
        <ol className="mb-6 list-decimal space-y-3 pl-6 marker:font-semibold marker:text-brand-ink">
          {children}
        </ol>
      ),
    },
    listItem: {
      bullet: ({ children }) => (
        <li className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className={cn(
              "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
              dark ? "bg-brand/20 text-brand-soft" : "bg-brand/15 text-brand-ink"
            )}
          >
            <Check className="size-3" strokeWidth={3} />
          </span>
          <span className="leading-relaxed">{children}</span>
        </li>
      ),
      number: ({ children }) => <li className="pl-1 leading-relaxed">{children}</li>,
    },
    marks: {
      strong: ({ children }) => (
        <strong className={cn("font-semibold", dark ? "text-white" : "text-navy-900")}>
          {children}
        </strong>
      ),
      em: ({ children }) => <em className="italic">{children}</em>,
      code: ({ children }) => (
        <code className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[0.875em] text-navy-800">
          {children}
        </code>
      ),
      link: ({ children, value }) => {
        const external = /^https?:\/\//.test(value?.href ?? "");
        return (
          <a
            href={value?.href}
            target={value?.blank || external ? "_blank" : undefined}
            rel={value?.blank || external ? "noopener noreferrer" : undefined}
            className={cn(
              "font-medium underline decoration-2 underline-offset-4",
              dark ? "text-brand-soft decoration-brand/40" : "text-brand-ink decoration-brand/40 hover:decoration-brand-ink"
            )}
          >
            {children}
          </a>
        );
      },
    },
    types: {
      image: ({ value }) => {
        const src = value?.asset?.url;
        if (!src) return null;
        return (
          <figure className="my-8">
            <Image
              src={src}
              alt={value.alt || ""}
              width={1200}
              height={700}
              sizes="(max-width: 1024px) 100vw, 760px"
              className="h-auto w-full rounded-2xl border border-slate-200"
            />
            {value.caption && (
              <figcaption className="mt-3 text-center text-sm text-slate-500">
                {value.caption}
              </figcaption>
            )}
          </figure>
        );
      },
    },
  };
}

interface RichTextProps {
  value?: PortableTextBlock[] | null;
  tone?: Tone;
  /** Give headings ids so a table of contents can link to them. */
  anchors?: boolean;
  className?: string;
}

/** Sanity Portable Text in the Alterera type style. */
export function RichText({ value, tone = "light", anchors = false, className }: RichTextProps) {
  if (!value?.length) return null;
  return (
    <div
      className={cn(
        "text-base md:text-[17px]",
        tone === "dark" ? "text-slate-300" : "text-slate-700",
        className
      )}
    >
      <PortableText value={value} components={components(tone, anchors)} />
    </div>
  );
}
