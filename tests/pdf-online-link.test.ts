import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  ONLINE_LINK_COPY,
  browseSearch,
  onlineLinkFor,
  pdfLinkArm,
  wantsOnlineLink,
  type OnlineLinkSource,
} from "@/lib/export/onlineLink";
import { pyqsTabArm } from "@/lib/pyqs/tabSplit";
import { buildKeyHtml, buildPaperHtml } from "@/lib/export/pdf/paperHtml";
import { buildFormulaSheetHtml } from "@/lib/export/pdf/formulaSheetHtml";

/**
 * The online link in a downloaded PDF (owner, 2026-12-09): a branded download
 * names the page where the same questions can be done online, tagged
 * utm_source=pdf so visits and signups attribute. A 50/50 split by account.
 */

const UID = (secondLast: string, last: string) => `aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeee${secondLast}${last}`;

describe("pdfLinkArm", () => {
  it("is decided by the second-to-last character of the account id", () => {
    expect(pdfLinkArm(UID("1", "0"))).toBe("link");
    expect(pdfLinkArm(UID("2", "0"))).toBe("none");
    expect(pdfLinkArm(UID("f", "3"))).toBe("link");
    expect(pdfLinkArm(UID("a", "3"))).toBe("none");
  });

  it("does not line up with the PYQs tab split (last character)", () => {
    const combos = new Set<string>();
    for (const a of "0123456789abcdef") for (const b of "0123456789abcdef") {
      const id = UID(a, b);
      combos.add(`${pdfLinkArm(id)}/${pyqsTabArm(id)}`);
    }
    expect(combos).toEqual(new Set(["link/new", "link/old", "none/new", "none/old"]));
  });

  it("puts an unreadable id in the no-link half", () => {
    expect(pdfLinkArm("")).toBe("none");
    expect(pdfLinkArm("zz")).toBe("none");
  });
});

describe("wantsOnlineLink", () => {
  const linkUser = UID("1", "0");
  it("only for a branded download with the site-url switch on, in the link half", () => {
    expect(wantsOnlineLink({ branded: true, siteUrl: true, userId: linkUser })).toBe(true);
    expect(wantsOnlineLink({ branded: false, siteUrl: true, userId: linkUser })).toBe(false);
    expect(wantsOnlineLink({ branded: true, siteUrl: false, userId: linkUser })).toBe(false);
    expect(wantsOnlineLink({ branded: true, siteUrl: true, userId: UID("2", "0") })).toBe(false);
    expect(wantsOnlineLink({ branded: true, siteUrl: true, userId: null })).toBe(false);
  });

  it("treats a switch left out as on, like the branding itself", () => {
    expect(wantsOnlineLink({ branded: true, siteUrl: undefined, userId: linkUser })).toBe(true);
  });
});

describe("onlineLinkFor", () => {
  const url = (s: OnlineLinkSource, kind: "paper" | "key" | "formula" = "paper") => new URL(onlineLinkFor(s, kind).url);

  it("sends a past paper to its timed mock", () => {
    const u = url({ mode: "mock", slug: "nda-2024-1-maths" });
    expect(u.origin).toBe("https://www.pyqvault.com");
    expect(u.pathname).toBe("/mock/nda-2024-1-maths");
  });

  it("sends a board paper to its question-papers page", () => {
    expect(url({ mode: "board", exam: "cbse-12", subjectName: "Physics", groupSlug: "2025-55-1" }).pathname).toBe(
      "/question-papers/cbse-12/physics/2025-55-1"
    );
  });

  it("sends top PYQs to the plan and a homework day to that day", () => {
    expect(url({ mode: "top", plan: "nda-maths" }).pathname).toBe("/homework/nda-maths");
    expect(url({ mode: "homework", plan: "nda-maths", day: 4 }).pathname).toBe("/homework/nda-maths/day/4");
  });

  it("sends filters to /browse with the same filters, and an own selection to /browse", () => {
    const u = url({ mode: "filters", search: "examId=e1&chapterIds=c1,c2" });
    expect(u.pathname).toBe("/browse");
    expect(u.searchParams.get("examId")).toBe("e1");
    expect(u.searchParams.get("chapterIds")).toBe("c1,c2");
    expect(url({ mode: "ids" }).pathname).toBe("/browse");
  });

  it("sends a formula sheet to its notes chapter", () => {
    expect(url({ mode: "formula", subjectRoute: "nda-maths", chapterSlug: "matrices" }, "formula").pathname).toBe(
      "/notes/nda-maths/matrices"
    );
  });

  it("tags every link so visits and signups attribute to the PDF", () => {
    const u = url({ mode: "mock", slug: "x" }, "key");
    expect(u.searchParams.get("utm_source")).toBe("pdf");
    expect(u.searchParams.get("utm_medium")).toBe("download");
    expect(u.searchParams.get("utm_campaign")).toBe("mock-key");
  });

  it("prints a short address without the query, for a printed copy", () => {
    const link = onlineLinkFor({ mode: "filters", search: "examId=e1" }, "paper");
    expect(link.shown).toBe("www.pyqvault.com/browse");
    expect(onlineLinkFor({ mode: "mock", slug: "x" }, "paper").shown).toBe("www.pyqvault.com/mock/x");
  });

  it("offers what paper cannot: a timer for a past paper, checked answers and V elsewhere", () => {
    expect(onlineLinkFor({ mode: "mock", slug: "x" }, "paper").lead).toMatch(/timed/i);
    expect(onlineLinkFor({ mode: "filters", search: "" }, "paper").lead).toMatch(/V/);
    expect(onlineLinkFor({ mode: "mock", slug: "x" }, "key").lead).toMatch(/V/);
  });
});

describe("browseSearch", () => {
  it("keeps a download's filters for /browse, without the page", () => {
    const sp = new URLSearchParams(
      browseSearch({ examId: "11111111-1111-4111-8111-111111111111", chapterIds: ["22222222-2222-4222-8222-222222222222"], page: 3 })
    );
    expect(sp.get("examId")).toBe("11111111-1111-4111-8111-111111111111");
    expect(sp.get("chapterIds")).toBe("22222222-2222-4222-8222-222222222222");
    expect(sp.get("page")).toBeNull();
  });

  it("gives the bare /browse for anything malformed", () => {
    expect(browseSearch(null)).toBe("");
    expect(browseSearch("x")).toBe("");
    expect(browseSearch({ chapterIds: 5 })).toBe("");
  });
});

describe("copy", () => {
  it("has no dashes and promises nothing a page does not do", () => {
    const all = JSON.stringify(ONLINE_LINK_COPY);
    expect(all).not.toMatch(/—|–| -- /);
    expect(all).not.toMatch(/free|report/i);
  });
});

describe("the PDF pages", () => {
  const link = onlineLinkFor({ mode: "mock", slug: "nda-2024-1" }, "paper");
  const base = { title: "NDA 2024 I", questions: [], head: "", branded: true };

  it("prints the link once, under a paper's title", () => {
    const html = buildPaperHtml({ ...base, onlineLink: link });
    const hrefs = html.match(/<a class="pdf-link" href="([^"]+)"/g) ?? [];
    expect(hrefs).toHaveLength(1);
    expect(html.indexOf("pdf-link")).toBeLessThan(html.indexOf("</header>"));
    expect(html).toContain(link.url.replace(/&/g, "&amp;"));
    expect(html).toContain(link.shown);
  });

  it("prints it once, under the title, on an answer key", () => {
    const key = onlineLinkFor({ mode: "mock", slug: "nda-2024-1" }, "key");
    const html = buildKeyHtml({ ...base, includeSolutions: true, onlineLink: key });
    expect(html.match(/class="pdf-link/g) ?? []).toHaveLength(1);
    expect(html.indexOf("pdf-link")).toBeLessThan(html.indexOf("</header>"));
  });

  it("prints nothing without a link", () => {
    expect(buildPaperHtml(base)).not.toContain("pdf-link");
    expect(buildKeyHtml({ ...base, includeSolutions: true })).not.toContain("pdf-link");
  });

  it("prints it under a formula sheet's title, never in its columns", () => {
    const chapter = {
      subjectDisplay: "NDA Maths",
      chapter: { chapterName: "Matrices" },
      slugs: [],
      notes: {},
    } as unknown as Parameters<typeof buildFormulaSheetHtml>[0]["chapter"];
    const f = onlineLinkFor({ mode: "formula", subjectRoute: "nda-maths", chapterSlug: "matrices" }, "formula");
    const html = buildFormulaSheetHtml({ chapter, head: "", branded: true, onlineLink: f });
    expect(html.match(/class="pdf-link/g) ?? []).toHaveLength(1);
    expect(html.indexOf("pdf-link")).toBeLessThan(html.indexOf('<main class="cols">'));
    expect(buildFormulaSheetHtml({ chapter, head: "", branded: true })).not.toContain("pdf-link");
  });
});

describe("the export routes", () => {
  it("decide the link with wantsOnlineLink and pass it to the PDF only", () => {
    for (const file of ["src/app/api/export/route.ts", "src/app/api/export/formula-sheet/route.ts"]) {
      const src = readFileSync(file, "utf8");
      expect(src, file).toMatch(/wantsOnlineLink\(/);
      expect(src, file).toMatch(/onlineLink/);
    }
  });
});
