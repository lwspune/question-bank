// Copied from Concept Ladder (src/components/RenderedRichText.tsx, afca8bf).
import "katex/dist/katex.min.css";
import { CODE_LANGS, type RenderedBlock, type RenderedInline } from "@/lib/learn/renderedText";

/**
 * Displays server-rendered rich text. Usable from server and client components;
 * imports no KaTeX. Only `html` fields (KaTeX output, trust: false) reach innerHTML.
 */
export function RenderedInlineNodes({ nodes }: { nodes: RenderedInline[] }) {
  return nodes.map((n, i) => {
    if (n.type === "math") {
      const math = <span dangerouslySetInnerHTML={{ __html: n.html }} />;
      const inner = n.bold ? <strong>{math}</strong> : <span>{math}</span>;
      if (!n.before && !n.after) return <span key={i}>{inner}</span>;
      // Punctuation stays on the formula's line; a formula wider than the whole line may break between its own pieces.
      return (
        <span key={i} className="inline-block max-w-full whitespace-nowrap [&_.katex-html]:whitespace-normal">
          {n.before}
          {inner}
          {n.after}
        </span>
      );
    }
    if (n.type === "code") {
      return (
        <code key={i} className="rounded bg-muted px-1 py-0.5 font-mono text-[0.9em]">
          {n.text}
        </code>
      );
    }
    let el: React.ReactNode = n.text;
    if (n.italic) el = <em>{el}</em>;
    if (n.bold) el = <strong>{el}</strong>;
    return <span key={i}>{el}</span>;
  });
}

export function RenderedRichText({ blocks, className }: { blocks: RenderedBlock[]; className?: string }) {
  return (
    <div className={`space-y-3 ${className ?? ""}`}>
      {blocks.map((b, i) => {
        if (b.type === "math") return <div key={i} dangerouslySetInnerHTML={{ __html: b.html }} />;
        if (b.type === "code") {
          // Focusable, so a keyboard can scroll a long line sideways on a phone.
          return (
            <pre
              key={i}
              tabIndex={0}
              role="region"
              aria-label={CODE_LANGS[b.lang] ? `${CODE_LANGS[b.lang]} code` : "Code"}
              className="overflow-x-auto rounded-lg border bg-muted p-3 font-mono text-sm leading-relaxed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <code>{b.text}</code>
            </pre>
          );
        }
        if (b.type === "list") {
          return (
            <ul key={i} className="list-disc space-y-1 pl-5">
              {b.items.map((item, j) => (
                <li key={j}>
                  <RenderedInlineNodes nodes={item} />
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i}>
            <RenderedInlineNodes nodes={b.inline} />
          </p>
        );
      })}
    </div>
  );
}
