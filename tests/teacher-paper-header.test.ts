/**
 * A Teacher Plan download is headed by the teacher's own logo (top left) and
 * institute name (centred, above the paper's title), in Word and PDF alike
 * (owner, 2026-12-05). A header with neither prints nothing, and a download
 * without a header is byte-for-byte what it was.
 */
import { describe, it, expect } from "vitest";
import JSZip from "jszip";
import { buildAnswerKey, buildQuestionPaper } from "@/lib/export/docxBuilder";
import { buildKeyHtml, buildPaperHtml } from "@/lib/export/pdf/paperHtml";
import type { QuestionRow } from "@/lib/questions/query";

const Q: QuestionRow = {
  id: "q1",
  text: "What is \\(2 + 2\\)?",
  context: null,
  solution: "Add them: 4.",
  difficulty: "EASY",
  imageUrl: null,
  solutionImageUrl: null,
  setId: null,
  exam: { id: "e", name: "NDA" },
  subject: { id: "s", name: "Mathematics" },
  chapter: { id: "c", name: "Arithmetic" },
  subtopic: null,
  questionNumber: null,
  pyqYear: null,
  pyqMonth: null,
  pyqNote: null,
  options: [
    { label: "A", text: "3", isCorrect: false, imageUrl: null },
    { label: "B", text: "4", isCorrect: true, imageUrl: null },
    { label: "C", text: "5", isCorrect: false, imageUrl: null },
    { label: "D", text: "6", isCorrect: false, imageUrl: null },
  ],
};

// A 1x1 PNG.
const PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
  "base64"
);
const NAME = "Sunrise Academy & Sons";

async function docXml(buf: Buffer): Promise<{ xml: string; media: string[] }> {
  const zip = await JSZip.loadAsync(buf);
  return {
    xml: await zip.file("word/document.xml")!.async("text"),
    media: Object.keys(zip.files).filter((n) => n.startsWith("word/media/") && !n.endsWith("/")),
  };
}

describe("teacher header in Word", () => {
  it("puts the logo and the name above the title on the question paper", async () => {
    const { xml, media } = await docXml(
      await buildQuestionPaper({ title: "Unit Test 1", questions: [Q], teacherHeader: { name: NAME, logo: PNG } })
    );
    expect(media.length).toBe(1);
    const nameAt = xml.indexOf("Sunrise Academy &amp; Sons");
    expect(nameAt).toBeGreaterThan(-1);
    expect(nameAt).toBeLessThan(xml.indexOf("Unit Test 1"));
    expect(xml.indexOf("<w:drawing>")).toBeLessThan(xml.indexOf("Unit Test 1"));
  });

  it("heads the answer key the same way", async () => {
    const { xml, media } = await docXml(
      await buildAnswerKey({ title: "Unit Test 1", questions: [Q], includeSolutions: true, teacherHeader: { name: NAME, logo: PNG } })
    );
    expect(media.length).toBe(1);
    expect(xml.indexOf("Sunrise Academy &amp; Sons")).toBeLessThan(xml.indexOf("Unit Test 1"));
  });

  it("heads the page across its full width, with the questions in two columns below", async () => {
    const teacherHeader = { name: NAME, logo: PNG };
    for (const buf of [
      await buildQuestionPaper({ title: "Unit Test 1", questions: [Q], teacherHeader }),
      await buildAnswerKey({ title: "Unit Test 1", questions: [Q], includeSolutions: true, teacherHeader }),
    ]) {
      const { xml } = await docXml(buf);
      const sections = xml.match(/<w:sectPr\b[\s\S]*?<\/w:sectPr>/g)!;
      expect(sections).toHaveLength(2);
      expect(sections[0]).not.toContain('w:num="2"');
      expect(sections[1]).toContain('w:num="2"');
      // On the same page, not a new one.
      expect(sections[1]).toContain('<w:type w:val="continuous"/>');
      expect(xml.indexOf("Unit Test 1")).toBeLessThan(xml.indexOf(sections[0]));
    }
    expect((await docXml(await buildQuestionPaper({ title: "T", questions: [Q] }))).xml.match(/<w:sectPr\b/g)).toHaveLength(1);
  });

  it("prints the name alone when there is no logo, with no picture", async () => {
    const { xml, media } = await docXml(
      await buildQuestionPaper({ title: "T", questions: [Q], teacherHeader: { name: NAME, logo: null } })
    );
    expect(xml).toContain("Sunrise Academy &amp; Sons");
    expect(media).toEqual([]);
  });

  it("prints nothing for an empty header, the same file as no header", async () => {
    const empty = await docXml(await buildQuestionPaper({ title: "T", questions: [Q], teacherHeader: { name: "  ", logo: null } }));
    const none = await docXml(await buildQuestionPaper({ title: "T", questions: [Q] }));
    expect(empty.xml).toBe(none.xml);
  });
});

describe("teacher header in the PDF", () => {
  const base = { title: "Unit Test 1", head: "", questions: [Q] };

  it("puts the logo and the escaped name above the title on the paper and the key", () => {
    for (const html of [
      buildPaperHtml({ ...base, teacherHeader: { name: NAME, logo: PNG } }),
      buildKeyHtml({ ...base, includeSolutions: true, teacherHeader: { name: NAME, logo: PNG } }),
    ]) {
      const head = html.indexOf('class="teacherhead"');
      expect(head).toBeGreaterThan(-1);
      expect(html).toContain("data:image/png;base64,");
      expect(html).toContain("Sunrise Academy &amp; Sons");
      expect(head).toBeLessThan(html.indexOf("<h1>"));
    }
  });

  it("leaves the masthead as it was without a header", () => {
    expect(buildPaperHtml(base)).not.toContain(`class="teacherhead"`);
    expect(buildPaperHtml({ ...base, teacherHeader: { name: "", logo: null } })).toBe(buildPaperHtml(base));
  });

  it("never prints PYQ Vault on an unbranded teacher paper", () => {
    const html = buildPaperHtml({ ...base, teacherHeader: { name: NAME, logo: null } });
    expect(html).not.toMatch(/PYQ Vault/);
  });
});
