import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { RenderedInlineNodes, RenderedRichText } from "@/components/learn/RenderedRichText";
import { buildDeck } from "@/lib/learn/lesson/deck";
import type { LessonBody } from "@/lib/learn/types";
import { parseInline, parseRichText, renderInlineText, renderRichText } from "@/lib/learn/richText";

/**
 * Code in lesson text (HSC Computer Science: C++, HTML, 8085). Until 2026-12-27's import no lesson had any, and the
 * live ones showed raw backticks with the whole program on one line.
 */
const fence = "`".repeat(3);

describe("code in lesson text", () => {
  it("reads `code` as code, with no emphasis or math inside it", () => {
    expect(parseInline("write `int *p; $x$` here")).toEqual([
      { type: "text", text: "write ", bold: false, italic: false },
      { type: "code", text: "int *p; $x$" },
      { type: "text", text: " here", bold: false, italic: false },
    ]);
  });

  it("leaves an unclosed backtick or fence as text", () => {
    expect(parseInline("a ` b")).toEqual([{ type: "text", text: "a ` b", bold: false, italic: false }]);
    expect(parseRichText(`${fence}cpp\nint x;`).map((b) => b.type)).toEqual(["paragraph"]);
  });

  it("keeps a fenced block's lines, blank lines and indents, nothing parsed inside", () => {
    const blocks = parseRichText(`Run this:\n${fence}cpp\nint main() {\n\n  int *p = 0; // $5\n- not a list\n}\n${fence}\nThen **stop**.`);
    expect(blocks).toEqual([
      { type: "paragraph", inline: parseInline("Run this:") },
      { type: "code", lang: "cpp", text: "int main() {\n\n  int *p = 0; // $5\n- not a list\n}" },
      { type: "paragraph", inline: parseInline("Then **stop**.") },
    ]);
  });

  it("drops the indent every line of a fenced block shares", () => {
    expect(parseRichText(`${fence}asm\n    MVI A, 05H\n      JNZ LOOP\n${fence}`)).toEqual([{ type: "code", lang: "asm", text: "MVI A, 05H\n  JNZ LOOP" }]);
  });

  it("never splits a program across two slides at its blank line", () => {
    const body = {
      hook: { prompt: "p", reveal: "r" },
      explanation: { formal: `Run it\n${fence}cpp\nint a;\n\nint b;\n${fence}\n\nNext.`, worked: { prompt: "w", steps: ["s"], answer: "a" } },
    } as unknown as LessonBody;
    const formal = buildDeck(body).filter((s) => s.id.startsWith("formal-"));
    expect(formal.map((s) => s.kind === "text" && s.body)).toEqual([`Run it\n${fence}cpp\nint a;\n\nint b;\n${fence}`, "Next."]);
  });

  it("shows inline code escaped, in a code element", () => {
    const out = renderToStaticMarkup(createElement(RenderedInlineNodes, { nodes: renderInlineText("the `<br>` tag") }));
    expect(out).toMatch(/<code class="[^"]*font-mono[^"]*">&lt;br&gt;<\/code>/);
  });

  it("shows a block as preformatted text a keyboard can reach and a screen reader can name", () => {
    const out = renderToStaticMarkup(createElement(RenderedRichText, { blocks: renderRichText(`${fence}html\n<p>\n  a & b\n</p>\n${fence}`) }));
    expect(out).toContain("<code>&lt;p&gt;\n  a &amp; b\n&lt;/p&gt;</code>");
    expect(out).toMatch(/<pre [^>]*tabindex="0"/);
    expect(out).toMatch(/<pre [^>]*aria-label="HTML code"/);
    expect(out).toMatch(/<pre [^>]*class="[^"]*overflow-x-auto[^"]*focus-visible:/);
  });
});
