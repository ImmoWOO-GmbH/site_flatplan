import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Block } from "@/lib/posts";
import { imageUrl } from "@/lib/posts";
import { CheckIcon } from "@/components/site/blocks";

/** Kleiner, sicherer Inline-Parser: **fett**, *kursiv*, [Text](/link). Kein HTML. */
export function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1]) parts.push(<strong key={i++}>{m[1]}</strong>);
    else if (m[2]) parts.push(<em key={i++}>{m[2]}</em>);
    else if (m[3] && m[4]) {
      const href = m[4];
      parts.push(
        href.startsWith("/") ? (
          <Link key={i++} href={href}>
            {m[3]}
          </Link>
        ) : (
          <a key={i++} href={href} target="_blank" rel="noopener noreferrer">
            {m[3]}
          </a>
        ),
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

/** Absätze (durch Leerzeile getrennt) und einfache Listen ("- " am Zeilenanfang). */
export function Rich({ text }: { text: string }) {
  const chunks = text.split(/\n{2,}/);
  return (
    <>
      {chunks.map((c, i) => {
        const lines = c.split("\n");
        if (lines.every((l) => l.trim().startsWith("- "))) {
          return (
            <ul key={i}>
              {lines.map((l, j) => (
                <li key={j}>
                  <Inline text={l.trim().slice(2)} />
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i}>
            <Inline text={c} />
          </p>
        );
      })}
    </>
  );
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function H({ text }: { text?: string }) {
  return text ? <h2 id={slugify(text)}>{text}</h2> : null;
}

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "text":
      return (
        <section className="pb-section">
          <H text={block.heading} />
          <Rich text={block.body} />
        </section>
      );
    case "list": {
      const L = block.ordered ? "ol" : "ul";
      return (
        <section className="pb-section">
          <H text={block.heading} />
          {block.intro ? <Rich text={block.intro} /> : null}
          <L>
            {block.items.map((it, i) => (
              <li key={i}>
                <Inline text={it} />
              </li>
            ))}
          </L>
        </section>
      );
    }
    case "checklist":
      return (
        <section className="pb-section">
          <H text={block.heading} />
          <ul className="pb-checklist">
            {block.items.map((it, i) => (
              <li key={i}>
                <CheckIcon />
                <span>
                  <Inline text={it} />
                </span>
              </li>
            ))}
          </ul>
        </section>
      );
    case "steps":
      return (
        <section className="pb-section">
          <H text={block.heading} />
          {block.intro ? <Rich text={block.intro} /> : null}
          <ol className="pb-steps">
            {block.items.map((s, i) => (
              <li key={i}>
                <span className="pb-step-nr" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p>
                    <Inline text={s.text} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      );
    case "table":
      return (
        <section className="pb-section">
          <H text={block.heading} />
          {block.intro ? <Rich text={block.intro} /> : null}
          <div className="pb-table">
            <table>
              <thead>
                <tr>
                  {block.columns.map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((r, i) => (
                  <tr key={i}>
                    {r.map((c, j) => (
                      <td key={j}>
                        <Inline text={c} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      );
    case "code":
      return (
        <section className="pb-section">
          <H text={block.heading} />
          {block.intro ? <Rich text={block.intro} /> : null}
          <pre className="pb-code" tabIndex={0} role="group" aria-label={block.label}>
            <code>{block.code}</code>
          </pre>
        </section>
      );
    case "callout":
      return (
        <aside className={`pb-callout tone-${block.tone ?? "info"}`}>
          <p className="pb-callout-title">{block.title}</p>
          <Rich text={block.body} />
        </aside>
      );
    case "image":
      return (
        <div className="pb-image">
          <Image src={imageUrl(block.src)} alt={block.alt} width={1600} height={1000} sizes="(min-width:900px) 46rem, 100vw" />
        </div>
      );
    case "cards":
      return (
        <section className="pb-section">
          <H text={block.heading} />
          <div className="pb-cards">
            {block.items.map((c, i) => (
              <div key={i} className="pb-card">
                <h3>{c.title}</h3>
                <p>
                  <Inline text={c.text} />
                </p>
              </div>
            ))}
          </div>
        </section>
      );
    case "compare":
      return (
        <section className="pb-section">
          <H text={block.heading} />
          <div className="pb-compare">
            {[block.left, block.right].map((side, i) => (
              <div key={i} className={`pb-compare-col${i ? " is-right" : ""}`}>
                <h3>{side.title}</h3>
                <ul>
                  {side.items.map((it, j) => (
                    <li key={j}>
                      <Inline text={it} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      );
  }
}

export function tocOf(blocks: Block[]) {
  return blocks
    .map((b) => ("heading" in b && b.heading ? b.heading : null))
    .filter((h): h is string => Boolean(h))
    .map((h) => ({ id: slugify(h), text: h }));
}
