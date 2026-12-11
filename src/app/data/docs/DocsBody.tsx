import type { ReactNode } from "react";
import type { DocBlock } from "@/lib/dataApi/docs";
import { parseInline } from "@/lib/dataApi/docsInline";

/** One line of the guide, its `code`, **bold** and links as elements (never HTML). */
function Inline({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((t, i) => {
        if (t.kind === "code") return <code key={i} className="rounded bg-muted px-1 py-0.5 font-mono text-[0.85em]">{t.text}</code>;
        if (t.kind === "bold") return <strong key={i}>{t.text}</strong>;
        if (t.kind === "link") {
          return (
            <a key={i} href={t.href} className="text-brand-accent underline" target="_blank" rel="noopener noreferrer">
              {t.text}
            </a>
          );
        }
        return <span key={i}>{t.text}</span>;
      })}
    </>
  );
}

/** A heading's id, for links within the page. */
export function headingId(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function Block({ b }: { b: DocBlock }): ReactNode {
  switch (b.kind) {
    case "h2":
      return <h2 id={headingId(b.text)} className="mt-10 scroll-mt-6 text-xl font-semibold tracking-tight">{b.text}</h2>;
    case "h3":
      return <h3 id={headingId(b.text)} className="mt-6 scroll-mt-6 font-mono text-base font-semibold">{b.text}</h3>;
    case "p":
      return <p className="mt-3 leading-relaxed"><Inline text={b.text} /></p>;
    case "ul":
      return (
        <ul className="mt-3 list-disc space-y-1.5 pl-6 leading-relaxed">
          {b.items.map((it, i) => <li key={i}><Inline text={it} /></li>)}
        </ul>
      );
    case "ol":
      return (
        <ol start={b.start} className="mt-3 list-decimal space-y-1.5 pl-6 leading-relaxed">
          {b.items.map((it, i) => <li key={i}><Inline text={it} /></li>)}
        </ol>
      );
    case "code":
      return (
        <pre className="mt-3 overflow-x-auto rounded-lg border bg-muted p-4 text-[13px] leading-relaxed" aria-label={`${b.lang} example`}>
          <code>{b.text}</code>
        </pre>
      );
    case "table":
      return (
        <div className="mt-3 overflow-x-auto rounded-lg border bg-card">
          <table className="w-full text-sm">
            <thead className="border-b text-left">
              <tr>{b.head.map((h, i) => <th key={i} scope="col" className="px-3 py-2 font-semibold"><Inline text={h} /></th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i} className="border-b last:border-0 align-top">
                  {r.map((c, j) => <td key={j} className="px-3 py-2"><Inline text={c} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default function DocsBody({ blocks }: { blocks: DocBlock[] }) {
  return <>{blocks.map((b, i) => <Block key={i} b={b} />)}</>;
}
