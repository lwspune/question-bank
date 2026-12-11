import { describe, it, expect } from "vitest";
import { DATA_DOCS } from "@/lib/dataApi/docs";
import { parseInline } from "@/lib/dataApi/docsInline";
import { DATA_API_ERRORS } from "@/lib/dataApi/errors";
import { CHANGE_REASONS } from "@/lib/dataApi/portal";
import { newApiKey } from "@/lib/dataApi/keys";
import { DATA_LANGUAGES } from "@/lib/dataApi/languages";
import { REPORT_CATEGORIES, REPORT_STATUSES } from "@/lib/dataApi/reports";

// data.pyqvault.com/docs shows the partner guide, the API's contract. These
// checks keep the page and the API saying the same thing.

const allText = DATA_DOCS.map((b) => {
  if (b.kind === "ul" || b.kind === "ol") return b.items.join("\n");
  if (b.kind === "table") return [b.head.join(" | "), ...b.rows.map((r) => r.join(" | "))].join("\n");
  return b.text;
}).join("\n");

describe("the docs page names what the API does", () => {
  it("lists every call", () => {
    for (const call of ["GET /v1/exams", "GET /v1/exams/{exam}/snapshot", "GET /v1/changes", "GET /v1/questions/{id}", "POST /v1/reports", "GET /v1/reports", "GET /v1/reports/{id}"]) {
      expect(allText, call).toContain(call);
    }
  });

  it("has a row for every error code, with its HTTP status", () => {
    const errorRows = DATA_DOCS.filter((b) => b.kind === "table").flatMap((b) => b.rows);
    for (const [code, { status }] of Object.entries(DATA_API_ERRORS)) {
      const row = errorRows.find((r) => r.includes(`\`${code}\``));
      expect(row, code).toBeDefined();
      expect(row?.[0].split(/,\s*/), code).toContain(String(status));
    }
  });

  it("explains every reason a change can carry", () => {
    for (const reason of Object.keys(CHANGE_REASONS)) expect(allText, reason).toContain(`\`${reason}\``);
  });

  it("shows keys with the prefix we really issue", () => {
    const prefix = newApiKey().raw.slice(0, "pqv_live_".length);
    expect(prefix).toBe("pqv_live_");
    expect(allText).toContain(prefix);
    expect(allText).not.toMatch(/(?<!q)pv_live_/);
  });

  it("states the daily limits the database enforces, and the sync window", () => {
    expect(allText).toContain("500 calls a night");
    expect(allText).toContain("20 a day");
    expect(allText).toContain("500 a day");
    expect(allText).toContain("60 calls a minute");
    expect(allText).toContain("01:00 to 04:00 IST");
  });

  it("explains reports: every category, every status and the daily limit", () => {
    for (const c of Object.keys(REPORT_CATEGORIES)) expect(allText, c).toContain(`\`${c}\``);
    for (const st of Object.keys(REPORT_STATUSES)) expect(allText, st).toContain(`\`${st}\``);
    expect(allText).toContain("200 reports a day");
    expect(allText).not.toContain("A call for sending reports through the API is planned");
  });

  it("explains translations: the field, the language files and every language code", () => {
    expect(allText).toContain("`translations`");
    expect(allText).toContain("?lang=");
    for (const { code } of DATA_LANGUAGES) expect(allText, code).toContain(`\`${code}\``);
  });

  it("states the settled licence rules: no AI training, credit optional, no placeholders left", () => {
    const rules = DATA_DOCS.filter((b) => b.kind === "ul").flatMap((b) => b.items);
    const ai = rules.find((r) => r.includes("AI"));
    expect(ai).toBeDefined();
    expect(ai).not.toMatch(/unless|contract/i);
    expect(allText).toContain("Powered by PYQ Vault");
    expect(allText).not.toMatch(/\[TO (CONFIRM|BE AGREED)/);
  });

  it("is the live guide, not a draft", () => {
    expect(allText).not.toMatch(/draft for review/i);
    expect(allText).not.toMatch(/may change before launch/i);
  });

  it("carries no leftover markup from the conversion and no em dashes", () => {
    expect(allText).not.toContain("****");
    expect(allText).not.toMatch(/—| – /);
  });
});

describe("inline markup", () => {
  it("splits code, bold and links out of plain text", () => {
    expect(parseInline("Call `GET /v1/exams` **now**, see [KaTeX](https://katex.org).")).toEqual([
      { kind: "text", text: "Call " },
      { kind: "code", text: "GET /v1/exams" },
      { kind: "text", text: " " },
      { kind: "bold", text: "now" },
      { kind: "text", text: ", see " },
      { kind: "link", text: "KaTeX", href: "https://katex.org" },
      { kind: "text", text: "." },
    ]);
  });

  it("keeps a link that is not https as plain text", () => {
    expect(parseInline("[x](javascript:alert(1))")).toEqual([{ kind: "text", text: "[x](javascript:alert(1))" }]);
  });

  it("leaves text without markup alone", () => {
    expect(parseInline("plain")).toEqual([{ kind: "text", text: "plain" }]);
    expect(parseInline("")).toEqual([]);
  });
});
