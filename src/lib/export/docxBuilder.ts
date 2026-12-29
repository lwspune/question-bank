import { brandingParts, type BrandingParts } from "@/lib/export/branding";
import { formatKey, formatNumericKey } from "@/lib/questions/formatKey";
import {
  Document,
  ImageRun,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
  LevelFormat,
  LevelSuffix,
  PageOrientation,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  SectionType,
  VerticalAlign,
  Header,
  Footer,
  HorizontalPositionAlign,
  HorizontalPositionRelativeFrom,
  VerticalPositionAlign,
  VerticalPositionRelativeFrom,
  type ParagraphChild,
} from "docx";
import JSZip from "jszip";
import type { QuestionRow } from "@/lib/questions/query";
import { parseTableBlocks, type CodeBlock, type TableBlock } from "@/components/math/parseTableBlocks";
import { textWithMathToOmmlSegments } from "./ommlBuilder";
import { readImageDimensions, fitWithinBox } from "./imageDimensions";
import { groupBySet, type Group } from "./groupBySet";
import { headingLabel, headingsOnChange } from "./subtopicHeadings";
import { stripPassageCountPhrase } from "./stripPassageCount";
import { formatSourceTag } from "./sourceTag";
import { WATERMARK_PNG_BASE64, WATERMARK_PX } from "./watermark.generated";
import { marksTag, type PrintedLabel } from "./printedLabel";
import { LOGO_MAX_PX, normalizeTeacherHeader, type TeacherHeader } from "./teacherHeader";

const MARGIN = 720; // 0.5" in twips
const COL_SPACE = 720;
const PAGE_WIDTH = 12240; // US Letter
const PAGE_HEIGHT = 15840;
const FONT = "Cambria";
const SIZE_HALF_POINTS = 20; // 10pt
const TITLE_SIZE = 28; // 14pt
const SUBTITLE_SIZE = 24; // 12pt
const NUM_REF = "questions";
const MARKER_PREFIX = "OMML_";

/** Collects the OMML for each math zone; `mathRuns` fills it and `finalize` swaps it in. */
export type Builder = { ommlByIndex: string[] };

const sectionProperties = {
  page: {
    size: {
      width: PAGE_WIDTH,
      height: PAGE_HEIGHT,
      orientation: PageOrientation.PORTRAIT,
    },
    margin: {
      top: MARGIN,
      right: MARGIN,
      bottom: MARGIN,
      left: MARGIN,
      header: 0,
      footer: 0,
    },
  },
  column: { count: 2, space: COL_SPACE },
};

const documentDefaults = {
  styles: {
    default: {
      document: {
        // Word draws Devanagari (MPSC Marathi, migration 0118) from the
        // COMPLEX-SCRIPT font slot, and Cambria has no Devanagari glyphs.
        // Nirmala UI ships with Windows 8+; Latin text is unaffected because
        // it never uses the `cs` slot.
        run: {
          font: { ascii: FONT, hAnsi: FONT, eastAsia: FONT, cs: "Nirmala UI" },
          size: SIZE_HALF_POINTS,
          sizeComplexScript: SIZE_HALF_POINTS,
        },
      },
    },
  },
  numbering: {
    config: [
      {
        reference: NUM_REF,
        levels: [
          {
            level: 0,
            format: LevelFormat.DECIMAL,
            text: "%1.",
            alignment: AlignmentType.LEFT,
            // Flush-left: wrap lines come back to column 0 so the question
            // block aligns with options, Context, and the Set banner.
            // SPACE suffix replaces Word's default tab (which would push
            // the first-line body to the next tab stop, ~720 twips).
            suffix: LevelSuffix.SPACE,
            style: {
              paragraph: { indent: { left: 0, hanging: 0 } },
            },
          },
        ],
      },
    ],
  },
};

// ── Branding (pass downloads, 2026-10-01) ───────────────────────────────────
// A light diagonal "PYQ Vault" picture behind every page and the site address
// in every footer. The watermark lives in the HEADER, anchored to the page
// centre and behind the text — that is how Word itself draws a watermark, and
// unlike Word's own VML watermark a picture also shows in Google Docs and WPS,
// where most students open these files. Unbranded documents keep the
// header/footer distance of 0 they have always had.
const BRAND_URL = "www.pyqvault.com";
const BRAND_EDGE = 288; // 0.2" from the page edge, inside the 0.5" margin
const WATERMARK_WIDTH_PX = 560; // ~5.8" on an 8.5" page

function brandedSection<T extends { properties: typeof sectionProperties; children: unknown[] }>(
  section: T,
  brand: BrandingParts
) {
  if (!brand.watermark && !brand.siteUrl) return section;
  const height = Math.round((WATERMARK_WIDTH_PX * WATERMARK_PX.height) / WATERMARK_PX.width);
  return {
    ...section,
    properties: {
      ...section.properties,
      page: {
        ...section.properties.page,
        margin: {
          ...section.properties.page.margin,
          ...(brand.watermark ? { header: BRAND_EDGE } : {}),
          ...(brand.siteUrl ? { footer: BRAND_EDGE } : {}),
        },
      },
    },
    ...(brand.watermark
      ? {
          headers: {
            default: new Header({
              children: [
                new Paragraph({
                  children: [
                    new ImageRun({
                      type: "png",
                      data: Buffer.from(WATERMARK_PNG_BASE64, "base64"),
                      transformation: { width: WATERMARK_WIDTH_PX, height },
                      floating: {
                        horizontalPosition: {
                          relative: HorizontalPositionRelativeFrom.PAGE,
                          align: HorizontalPositionAlign.CENTER,
                        },
                        verticalPosition: {
                          relative: VerticalPositionRelativeFrom.PAGE,
                          align: VerticalPositionAlign.CENTER,
                        },
                        behindDocument: true,
                        allowOverlap: true,
                      },
                    }),
                  ],
                }),
              ],
            }),
          },
        }
      : {}),
    ...(brand.siteUrl
      ? {
          footers: {
            default: new Footer({
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: BRAND_URL, size: 16, color: "808080" })],
                }),
              ],
            }),
          },
        }
      : {}),
  };
}

export type QuestionPaperInput = {
  title: string;
  questions: QuestionRow[];
  /** Storage path → image bytes. If omitted or a path is missing, the image is silently skipped. */
  imageBytes?: Map<string, Buffer>;
  /** When true, print a bold subtopic heading before each new subtopic run. */
  groupBySubtopic?: boolean;
  /**
   * When true, print `[JEE Mains 2016]` after each question's stem — the
   * coaching-book source citation. Off by default so existing exports are
   * unchanged. Practice questions (no PYQ year) are never tagged; see
   * ./sourceTag.
   */
  includeSourceTag?: boolean;
  /**
   * A past paper downloaded whole: question id → its section ("Physics").
   * When given, the headings are the paper's sections, not subtopics.
   */
  sectionOf?: ReadonlyMap<string, string>;
  /**
   * Print the heading above EVERY question (or set), not only when it changes.
   * A homework day heads each question with how often it was asked, and two
   * different questions in a row can carry the same words (2026-10-09).
   */
  headingEveryQuestion?: boolean;
  /**
   * A board past paper (/question-papers): question id → its printed number,
   * marks and "OR". Absent, Word numbers the questions 1, 2, 3 as always.
   */
  printedOf?: ReadonlyMap<string, PrintedLabel>;
  /** PYQ Vault watermark + footer on every page — pass downloads only (see resolveExportAccess). */
  branded?: boolean;
  /** The owner's per-piece switches (lib/export/branding); a piece left out is on. */
  brandingParts?: Partial<BrandingParts>;
  /** A Teacher Plan download's own logo + name above the title (lib/export/teacherHeader). */
  teacherHeader?: TeacherHeader | null;
};

export type AnswerKeyInput = {
  title: string;
  questions: QuestionRow[];
  includeSolutions: boolean;
  /** Accepted for symmetry with QuestionPaperInput; ignored — answer key never embeds images. */
  imageBytes?: Map<string, Buffer>;
  /** When true, print a bold subtopic heading before each new subtopic run. */
  groupBySubtopic?: boolean;
  /**
   * A past paper downloaded whole: question id → its section ("Physics").
   * When given, the headings are the paper's sections, not subtopics.
   */
  sectionOf?: ReadonlyMap<string, string>;
  /** A board past paper's own numbers (see QuestionPaperInput.printedOf). */
  printedOf?: ReadonlyMap<string, PrintedLabel>;
  /** PYQ Vault watermark + footer on every page — pass downloads only (see resolveExportAccess). */
  branded?: boolean;
  /** The owner's per-piece switches (lib/export/branding); a piece left out is on. */
  brandingParts?: Partial<BrandingParts>;
  /** A Teacher Plan download's own logo + name above the title (lib/export/teacherHeader). */
  teacherHeader?: TeacherHeader | null;
};

/**
 * How a question is numbered: Word's own list numbering (1, 2, 3), or, on a
 * board past paper, its printed number as text ("18 (b). ").
 */
function numberLead(printed: PrintedLabel | undefined): {
  props: { numbering?: { reference: string; level: number } };
  runs: TextRun[];
} {
  if (!printed) return { props: { numbering: { reference: NUM_REF, level: 0 } }, runs: [] };
  return { props: {}, runs: [new TextRun({ text: `${printed.number}. `, bold: true })] };
}

/** The centred "OR" between the two halves of a board paper's choice. */
function orParagraph(): Paragraph {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 80 },
    children: [new TextRun({ text: "OR", bold: true })],
  });
}


// Maximum render boxes (px). Images smaller than the cap render at their
// natural size; larger images scale-to-fit while preserving aspect ratio.
// Caps are sized to keep the image inside one of the two columns
// (column width ~336 px at 96 dpi).
const QUESTION_IMAGE_MAX_WIDTH = 320;
const QUESTION_IMAGE_MAX_HEIGHT = 360;
const OPTION_IMAGE_MAX_WIDTH = 200;
const OPTION_IMAGE_MAX_HEIGHT = 200;
// Fallback when the image bytes can't be parsed (corrupt PNG/JPEG header):
// preserves the legacy fixed-rectangle behaviour rather than dropping the
// image entirely.
const FALLBACK_QUESTION_DIMS = { width: 320, height: 240 };
const FALLBACK_OPTION_DIMS = { width: 200, height: 150 };

export async function buildQuestionPaper(
  input: QuestionPaperInput
): Promise<Buffer> {
  const builder: Builder = { ommlByIndex: [] };
  const head: (Paragraph | Table)[] = [titleParagraph(input.title), blank()];
  const children: (Paragraph | Table)[] = [];

  // Group consecutive set siblings so the shared passage prints once at the
  // top of each unbroken run. Standalone questions go through unchanged.
  // The banner names the questions explicitly by their 1-indexed position
  // in the export ("Common context for questions X-Y:") so a student reading
  // the paper sees which questions share the context without inferring it
  // from visual grouping. A standalone question's context, and a set-of-1's
  // passage, print the same way above it: "Context for question N:". Until
  // 2026-10-28 they printed between stem and options, so "Which of the
  // statements given above…" sat above its statements.
  // Subtopic section headings (opt-in). Computed per set-group so a passage
  // set stays under one heading; the label comes from the group's first
  // question (set siblings are co-located on one subtopic by invariant).
  const groups = groupBySet(input.questions);
  const labels = groups.map((g) => groupHeadingLabel(g, input.sectionOf));
  const headings = input.groupBySubtopic || input.sectionOf
    ? input.headingEveryQuestion ? labels : headingsOnChange(labels)
    : [];

  const includeSourceTag = !!input.includeSourceTag;
  const printed = (q: QuestionRow) => input.printedOf?.get(q.id);
  const orFor = (q: QuestionRow) => (printed(q)?.orBefore ? [orParagraph()] : []);
  let position = 1;
  for (let gi = 0; gi < groups.length; gi++) {
    const group = groups[gi];
    if (headings[gi]) {
      children.push(subtopicHeading(headings[gi]!));
    }
    if (group.kind === "single" || group.questions.length === 1) {
      const q = group.kind === "single" ? group.question : group.questions[0];
      children.push(
        ...orFor(q),
        ...(q.context ? passageBanner(q.context, `Context for question ${printed(q)?.number ?? position}`, builder) : []),
        ...questionParagraphs(q, builder, input.imageBytes, includeSourceTag, printed(q))
      );
      children.push(blank());
      position += 1;
      continue;
    }
    const firstQ = printed(group.questions[0])?.number ?? position;
    const lastQ = printed(group.questions[group.questions.length - 1])?.number ?? position + group.questions.length - 1;
    children.push(...passageBanner(group.passage, `Common context for questions ${firstQ}-${lastQ}`, builder));
    for (const q of group.questions) {
      children.push(
        ...orFor(q),
        ...questionParagraphs(q, builder, input.imageBytes, includeSourceTag, printed(q))
      );
      children.push(blank());
    }
    position += group.questions.length;
  }

  const doc = new Document({
    ...documentDefaults,
    sections: paperSections(head, children, input),
  });
  return finalize(doc, builder);
}

export async function buildAnswerKey(input: AnswerKeyInput): Promise<Buffer> {
  const builder: Builder = { ommlByIndex: [] };
  // (Paragraph | Table) — a solution may contain a GFM pipe-table, which
  // renders as a native Word table rather than a paragraph.
  const children: (Paragraph | Table)[] = [];

  const head: (Paragraph | Table)[] = [
    titleParagraph(input.title),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({ text: "Answer Key", bold: true, size: SUBTITLE_SIZE }),
      ],
    }),
    blank(),
  ];

  const keyHeadings = input.groupBySubtopic || input.sectionOf
    ? headingsOnChange(
        input.questions.map((q) => headingLabel(q, input.sectionOf))
      )
    : [];

  for (let i = 0; i < input.questions.length; i++) {
    const q = input.questions[i];
    if (keyHeadings[i]) {
      children.push(subtopicHeading(keyHeadings[i]!));
    }
    const lead = numberLead(input.printedOf?.get(q.id));
    if (q.questionFormat === "subjective") {
      // Subjective questions have no A/B/C/D letter — the "answer" is the model
      // answer itself. Print it inline (or a pending note); never `(?)`.
      if (q.solution) {
        children.push(
          ...solutionBlocks("Model answer: ", q.solution, builder, { numbered: true, lead })
        );
      } else {
        children.push(
          new Paragraph({
            ...lead.props,
            children: [
              ...lead.runs,
              new TextRun({
                text: "(subjective — model answer pending)",
                italics: true,
              }),
            ],
          })
        );
      }
      if (input.includeSolutions) {
        const solImg = solutionImagePara(q, input.imageBytes);
        if (solImg) children.push(solImg);
        children.push(blank());
      }
      continue;
    }

    if (q.cancelledNote) {
      // Officially cancelled (migration 0119): there is no correct letter to
      // print, and `(?)` would read as our omission. Say what happened.
      children.push(
        new Paragraph({
          ...lead.props,
          children: [
            ...lead.runs,
            new TextRun({ text: "Cancelled. ", italics: true, bold: true }),
            new TextRun({ text: q.cancelledNote, italics: true }),
          ],
        })
      );
      if (input.includeSolutions) children.push(blank());
      continue;
    }

    if (q.questionFormat === "numeric") {
      // NAT: no A/B/C/D letter — the answer is the exact numerical value.
      children.push(
        new Paragraph({
          ...lead.props,
          children: [
            ...lead.runs,
            new TextRun({ text: "Answer: ", italics: true, bold: true }),
            new TextRun({ text: formatNumericKey(q.numericAnswer ?? null, q.numericAnswerMax ?? null) ?? "(pending)" }),
          ],
        })
      );
      if (input.includeSolutions && q.solution) {
        children.push(
          ...solutionBlocks("Solution: ", q.solution, builder, { indent: 720 })
        );
      }
      if (input.includeSolutions) {
        const solImg = solutionImagePara(q, input.imageBytes);
        if (solImg) children.push(solImg);
        children.push(blank());
      }
      continue;
    }

    children.push(
      new Paragraph({
        ...lead.props,
        children: [
          ...lead.runs,
          new TextRun({
            // Every correct letter of a multiple-select question, one of an MCQ (lib/questions/formatKey).
            text: formatKey(q, { style: "paper" }) ?? "(?)",
            bold: true,
          }),
        ],
      })
    );
    if (input.includeSolutions && q.solution) {
      children.push(
        ...solutionBlocks("Solution: ", q.solution, builder, { indent: 720 })
      );
    }
    if (input.includeSolutions) {
      const solImg = solutionImagePara(q, input.imageBytes);
      if (solImg) children.push(solImg);
    }
    // Plain answer key stays tight (one paragraph per question, easy to
    // skim). Solution mode adds a blank between blocks so each solution
    // breathes — mirrors the paper's per-question rhythm.
    if (input.includeSolutions) {
      children.push(blank());
    }
  }

  const doc = new Document({
    ...documentDefaults,
    sections: paperSections(head, children, input),
  });
  return finalize(doc, builder);
}

/**
 * The document's sections. Without a paper header, one two-column section, the
 * title at the top of its first column. With one, the name, logo and title are
 * a band across the whole page, and the two columns start below it on the same
 * page: inside a column a long institute name wrapped to five lines.
 */
function paperSections(
  head: (Paragraph | Table)[],
  body: (Paragraph | Table)[],
  input: { teacherHeader?: TeacherHeader | null; branded?: boolean; brandingParts?: Partial<BrandingParts> }
) {
  const parts = brandingParts(input.branded, input.brandingParts);
  const top = teacherHeaderBlocks(input.teacherHeader);
  if (top.length === 0) return [brandedSection({ properties: sectionProperties, children: [...head, ...body] }, parts)];
  return [
    brandedSection({ properties: { ...sectionProperties, column: { ...sectionProperties.column, count: 1 } }, children: [...top, ...head] }, parts),
    brandedSection({ properties: { ...sectionProperties, type: SectionType.CONTINUOUS }, children: body }, parts),
  ];
}

/**
 * A paper header (lib/export/teacherHeader), a Teacher Plan's or an institute's: with a logo, a
 * borderless row of logo | name, centred | an empty cell as wide as the logo's,
 * so the name sits in the middle of the page; the name alone is a centred
 * line. Nothing for an empty header, so a download without one is unchanged.
 */
function teacherHeaderBlocks(header: TeacherHeader | null | undefined): (Paragraph | Table)[] {
  const h = normalizeTeacherHeader(header);
  if (!h) return [];
  const nameParagraph = new Paragraph({
    alignment: AlignmentType.CENTER,
    children: h.name ? [new TextRun({ text: h.name, bold: true, size: TITLE_SIZE })] : [],
  });
  if (!h.logo) return [nameParagraph, blank()];
  const natural = readImageDimensions(h.logo) ?? LOGO_MAX_PX;
  const box = fitWithinBox(natural, LOGO_MAX_PX.width, LOGO_MAX_PX.height);
  const none = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" } as const;
  const cell = (children: Paragraph[], pct: number) =>
    new TableCell({ width: { size: pct, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.CENTER, children });
  return [
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none },
      rows: [
        new TableRow({
          children: [
            cell([new Paragraph({ children: [new ImageRun({ type: detectImageType(h.logo), data: h.logo, transformation: box })] })], 20),
            cell([nameParagraph], 60),
            cell([new Paragraph({})], 20),
          ],
        }),
      ],
    }),
    blank(),
  ];
}

function titleParagraph(title: string): Paragraph {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: title, bold: true, size: TITLE_SIZE })],
  });
}

/** Heading of a set-group, taken from its first question (siblings co-located). */
function groupHeadingLabel(group: Group, sectionOf?: ReadonlyMap<string, string>): string {
  return headingLabel(group.kind === "single" ? group.question : group.questions[0], sectionOf);
}

/** Bold, underlined section heading printed before a new subtopic run. */
function subtopicHeading(name: string): Paragraph {
  return new Paragraph({
    spacing: { before: 160, after: 40 },
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 4, color: "999999", space: 1 },
    },
    children: [new TextRun({ text: name, bold: true, size: SUBTITLE_SIZE })],
  });
}

function questionParagraphs(
  q: QuestionRow,
  builder: Builder,
  imageBytes: Map<string, Buffer> | undefined,
  includeSourceTag: boolean,
  printed?: PrintedLabel
): (Paragraph | Table)[] {
  const out: (Paragraph | Table)[] = [];
  // Word's list numbering, or a board paper's printed number as text.
  const lead = numberLead(printed);
  // A board paper's marks ride on the end of the stem, like the source tag.
  const marksRuns =
    printed && printed.marks !== null ? [new TextRun({ text: ` ${marksTag(printed.marks)}`, bold: true })] : [];

  // Source citation — `[JEE Mains 2016]` — rides on the END of the stem, before
  // the options, per the coaching-book convention. null when the flag is off or
  // the question isn't a PYQ (see ./sourceTag).
  const sourceTag = includeSourceTag ? formatSourceTag(q) : null;

  // Stem: split into prose + GFM-table blocks. The question NUMBER rides on the
  // first PARAGRAPH; if the stem opens with a table, emit a numbered empty
  // paragraph first so the number still prints.
  const stemBlocks = parseTableBlocks(q.text);
  // The tag can't ride inside a table cell, so it attaches to the LAST prose
  // block; a stem that ends in a table gets it as its own paragraph below.
  const lastTextBlock = stemBlocks.reduce(
    (acc, b, i) => (b.kind === "text" ? i : acc),
    -1
  );
  let numbered = false;
  let tagPrinted = false;
  for (let i = 0; i < stemBlocks.length; i++) {
    const b = stemBlocks[i];
    if (b.kind === "text") {
      const withTag = sourceTag !== null && i === lastTextBlock;
      out.push(
        new Paragraph({
          ...(numbered ? {} : lead.props),
          children: [
            ...(numbered ? [] : lead.runs),
            ...mathRuns(b.text, builder),
            ...(withTag
              ? [new TextRun({ text: ` ${sourceTag}`, italics: true })]
              : []),
            ...(i === lastTextBlock ? marksRuns : []),
          ],
        })
      );
      if (withTag) tagPrinted = true;
      numbered = true;
    } else {
      if (!numbered) {
        out.push(new Paragraph({ ...lead.props, children: [...lead.runs] }));
        numbered = true;
      }
      out.push(...blockOut(b, builder));
    }
  }
  if (!numbered) {
    out.push(new Paragraph({ ...lead.props, children: [...lead.runs, ...marksRuns] }));
  } else if (lastTextBlock === -1 && marksRuns.length) {
    // A stem that is only a table: the marks get their own line under it.
    out.push(new Paragraph({ indent: { left: 0 }, children: marksRuns }));
  }
  if (sourceTag !== null && !tagPrinted) {
    out.push(
      new Paragraph({
        indent: { left: 0 },
        children: [new TextRun({ text: sourceTag, italics: true })],
      })
    );
  }

  if (q.imageUrl && imageBytes?.has(q.imageUrl)) {
    const data = imageBytes.get(q.imageUrl)!;
    const dims = pickDims(
      data,
      QUESTION_IMAGE_MAX_WIDTH,
      QUESTION_IMAGE_MAX_HEIGHT,
      FALLBACK_QUESTION_DIMS
    );
    out.push(imageParagraph(data, dims.width, dims.height, 0));
  }

  for (const opt of q.options) {
    out.push(
      new Paragraph({
        indent: { left: 0 },
        children: [
          new TextRun({ text: `(${opt.label.toLowerCase()}) ` }),
          ...mathRuns(opt.text, builder),
        ],
      })
    );
    if (opt.imageUrl && imageBytes?.has(opt.imageUrl)) {
      const data = imageBytes.get(opt.imageUrl)!;
      const dims = pickDims(
        data,
        OPTION_IMAGE_MAX_WIDTH,
        OPTION_IMAGE_MAX_HEIGHT,
        FALLBACK_OPTION_DIMS
      );
      out.push(imageParagraph(data, dims.width, dims.height, 0));
    }
  }

  return out;
}

/**
 * Render a SOLUTION (or subjective model answer) as prose + native Word tables.
 *
 * The stem and context paths have always gone through `parseTableBlocks`; the
 * solution path did not, so a GFM pipe-table in a solution printed as raw
 * `| a | b |` text in the downloaded answer key. Same defect the web renderer
 * had until 2026-07-06. Long-form fields (text / context / solution) must all
 * handle prose + math + table — see tests/docx-solution-table.test.ts.
 *
 * The `label` ("Solution: " / "Model answer: ") rides on the first PARAGRAPH;
 * if the solution opens with a table, the label gets its own paragraph first so
 * it is never lost.
 */
function solutionBlocks(
  label: string,
  solution: string,
  builder: Builder,
  opts: { numbered?: boolean; indent?: number; lead?: ReturnType<typeof numberLead> } = {}
): (Paragraph | Table)[] {
  const out: (Paragraph | Table)[] = [];
  const lead = opts.lead ?? numberLead(undefined);
  const labelRun = () => new TextRun({ text: label, italics: true, bold: true });
  const paraProps = () => ({
    ...(opts.indent ? { indent: { left: opts.indent } } : {}),
  });

  const blocks = parseTableBlocks(solution);
  let labelled = false;
  for (const b of blocks) {
    const first = !labelled;
    const numbering = first && opts.numbered ? lead.props : {};
    const leadRuns = first && opts.numbered ? lead.runs : [];
    if (b.kind === "text") {
      out.push(
        new Paragraph({
          ...numbering,
          ...paraProps(),
          children: [...leadRuns, ...(first ? [labelRun()] : []), ...mathRuns(b.text, builder)],
        })
      );
      labelled = true;
    } else {
      if (first) {
        out.push(new Paragraph({ ...numbering, ...paraProps(), children: [...leadRuns, labelRun()] }));
        labelled = true;
      }
      out.push(...blockOut(b, builder));
    }
  }
  if (!labelled) {
    // Solution was empty/whitespace-only — still print the label paragraph so
    // the numbering (subjective) isn't dropped.
    out.push(
      new Paragraph({
        ...(opts.numbered ? lead.props : {}),
        ...paraProps(),
        children: [...(opts.numbered ? lead.runs : []), labelRun()],
      })
    );
  }
  return out;
}

/**
 * A non-prose block: a pipe-table as a native Word table, fenced code as monospace lines
 * (one paragraph per line, its spaces kept). Every block path in this file goes through
 * here, so a new block kind cannot reach one path and miss another (tests/code-blocks).
 */
function blockOut(block: TableBlock | CodeBlock, builder: Builder, indent?: number): (Paragraph | Table)[] {
  return block.kind === "table" ? [docxTable(block, builder)] : codeParagraphs(block, indent);
}

/** Code exactly as written: no maths, no bold, no table reading. Consolas at 9.5 pt. */
function codeParagraphs(block: CodeBlock, indent = 0): Paragraph[] {
  return block.code.split("\n").map(
    (line) =>
      new Paragraph({
        indent: { left: indent + 284 },
        spacing: { before: 0, after: 0 },
        keepLines: true,
        children: line ? [new TextRun({ text: line, font: "Consolas", size: 19 })] : [],
      })
  );
}

function docxTable(block: TableBlock, builder: Builder): Table {
  const ncols = Math.max(1, block.headers.length);
  const colPct = Math.floor(100 / ncols);
  const edge = { style: BorderStyle.SINGLE, size: 4, color: "999999" } as const;
  const cell = (content: string, header: boolean): TableCell =>
    new TableCell({
      width: { size: colPct, type: WidthType.PERCENTAGE },
      shading: header ? { fill: "EEEEEE" } : undefined,
      // mathRuns (not a plain TextRun) so a math header like \(x\) renders;
      // the header row's shading is what visually distinguishes it.
      children: [new Paragraph({ children: mathRuns(content, builder) })],
    });
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: edge,
      bottom: edge,
      left: edge,
      right: edge,
      insideHorizontal: edge,
      insideVertical: edge,
    },
    rows: [
      new TableRow({
        tableHeader: true,
        children: block.headers.map((h) => cell(h, true)),
      }),
      ...block.rows.map(
        (r) => new TableRow({ children: r.map((c) => cell(c, false)) })
      ),
    ],
  });
}

function pickDims(
  data: Buffer,
  maxW: number,
  maxH: number,
  fallback: { width: number; height: number }
): { width: number; height: number } {
  const natural = readImageDimensions(data);
  if (!natural) return fallback;
  return fitWithinBox(natural, maxW, maxH);
}

// A per-question SOLUTION diagram (migration 0042), rendered under the answer
// in the WITH-solutions answer key only. Returns null when there's no diagram
// or its bytes weren't fetched (graceful fallback, same as stem images).
function solutionImagePara(
  q: QuestionRow,
  imageBytes: Map<string, Buffer> | undefined
): Paragraph | null {
  if (!q.solutionImageUrl || !imageBytes?.has(q.solutionImageUrl)) return null;
  const data = imageBytes.get(q.solutionImageUrl)!;
  const dims = pickDims(
    data,
    QUESTION_IMAGE_MAX_WIDTH,
    QUESTION_IMAGE_MAX_HEIGHT,
    FALLBACK_QUESTION_DIMS
  );
  return imageParagraph(data, dims.width, dims.height, 720);
}

function imageParagraph(
  data: Buffer,
  width: number,
  height: number,
  indentLeft: number
): Paragraph {
  return new Paragraph({
    indent: { left: indentLeft },
    children: [
      new ImageRun({
        type: detectImageType(data),
        data,
        transformation: { width, height },
      }),
    ],
  });
}

function detectImageType(bytes: Buffer): "png" | "jpg" {
  // PNG: 89 50 4E 47
  if (bytes.length >= 4 && bytes[0] === 0x89 && bytes[1] === 0x50) return "png";
  // JPEG: FF D8 FF
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8) return "jpg";
  // Default to png; we accept only png/jpeg at upload, so this is unreachable
  // unless someone seeds bytes manually. The docx library still needs *some*
  // type, so picking png keeps the file from breaking outright.
  return "png";
}

/**
 * Text with `\(...\)` math as Word runs. Exported for documents built outside
 * this module (scripts/cross-exam/handout.ts): build with these runs, then
 * pass the Document through `finalize` with the same builder, or every
 * formula prints as a placeholder.
 */
export function mathRuns(text: string, builder: Builder): ParagraphChild[] {
  const segments = textWithMathToOmmlSegments(text);
  const out: ParagraphChild[] = [];
  for (const seg of segments) {
    if (seg.type === "text") {
      const lines = seg.content.split("\n");
      lines.forEach((line, i) => {
        if (i > 0) out.push(new TextRun({ break: 1 }));
        // Markdown **bold** becomes a native Word bold run. Math inside a bold
        // span stays unbolded: it goes through the OMML path, which carries no
        // run properties (the web renderer is the same — KaTeX sets its font).
        // Markdown *italic* becomes a native italic run the same way.
        if (line)
          out.push(
            new TextRun({ text: line, bold: seg.bold ? true : undefined, italics: seg.italic ? true : undefined })
          );
      });
    } else if (seg.type === "underlined-text") {
      // Native Word underline run — bypasses the OMML borderBox path
      // whose bottom border doesn't render under our inline-math defaults.
      out.push(
        new TextRun({
          text: seg.content,
          underline: { type: "single" },
          italics: seg.italic ? true : undefined,
        })
      );
    } else {
      const idx = builder.ommlByIndex.length;
      builder.ommlByIndex.push(seg.content);
      out.push(new TextRun({ text: `${MARKER_PREFIX}${idx}` }));
    }
  }
  return out;
}

function blank(): Paragraph {
  return new Paragraph({ children: [] });
}

/**
 * Print a context above the question(s) it serves, naming them by their
 * 1-indexed position in the export so the student reading the paper sees
 * exactly which questions inherit it: a set's shared passage once, or a lone
 * question's own context ("Context for question N"). The passage's
 * own count phrase ("for the three (03) items that follow") is stripped
 * at render so it can't contradict the banner when the user has selected
 * a subset of the original siblings.
 */
function passageBanner(passage: string, labelText: string, builder: Builder): (Paragraph | Table)[] {
  if (!passage) return [];
  const text = stripPassageCountPhrase(passage);
  const label = new TextRun({ text: `${labelText}: `, italics: true, bold: true });

  // A SHARED context can carry a pipe-table just as a solo one can — the
  // co-ordinate table that several "are these segments congruent?" siblings all
  // read is exactly that shape. This path rendered through `mathRuns` alone
  // until 2026-08-11, so those tables printed as raw `| a | b |` pipes in every
  // downloaded paper (36 PUBLIC rows across 10 sets). Same conversion the solo
  // context and the stem already had; the contract is pinned by
  // tests/docx-solution-table.test.ts.
  const blocks = parseTableBlocks(text);
  if (!blocks.some((b) => b.kind !== "text")) {
    return [new Paragraph({ indent: { left: 0 }, children: [label, ...mathRuns(text, builder)] })];
  }

  // Table-bearing: the banner label rides on the first prose paragraph so the
  // "Common context for questions X-Y:" framing is not orphaned above a table.
  const out: (Paragraph | Table)[] = [];
  let labelPlaced = false;
  for (const b of blocks) {
    if (b.kind === "text") {
      out.push(
        new Paragraph({
          indent: { left: 0 },
          children: labelPlaced ? mathRuns(b.text, builder) : [label, ...mathRuns(b.text, builder)],
        })
      );
      labelPlaced = true;
    } else {
      if (!labelPlaced) {
        out.push(new Paragraph({ indent: { left: 0 }, children: [label] }));
        labelPlaced = true;
      }
      out.push(...blockOut(b, builder));
    }
  }
  return out;
}

// Word's built-in math defaults (defJc="centerGroup", wrapIndent="1440",
// non-zero margins) cause paragraphs with a 2-D math element (e.g. <m:f>)
// to render with extra left indent — option "(A) -3/4" lands ~1" to the
// right of a plain-text option on the next question. Forcing these values
// makes inline math align flush with the surrounding text.
const MATH_PR_BLOCK =
  "<m:mathPr>" +
  '<m:mathFont m:val="Cambria Math"/>' +
  '<m:brkBin m:val="before"/>' +
  '<m:brkBinSub m:val="--"/>' +
  '<m:smallFrac m:val="0"/>' +
  "<m:dispDef/>" +
  '<m:lMargin m:val="0"/>' +
  '<m:rMargin m:val="0"/>' +
  '<m:defJc m:val="left"/>' +
  '<m:wrapIndent m:val="0"/>' +
  '<m:intLim m:val="subSup"/>' +
  '<m:naryLim m:val="undOvr"/>' +
  "</m:mathPr>";

export async function finalize(doc: Document, builder: Builder): Promise<Buffer> {
  const buf = (await Packer.toBuffer(doc)) as Buffer;
  return patchZip(buf, builder.ommlByIndex);
}

async function patchZip(
  buf: Buffer,
  ommlByIndex: string[]
): Promise<Buffer> {
  const zip = await JSZip.loadAsync(buf);

  const docFile = zip.file("word/document.xml");
  if (docFile && ommlByIndex.length > 0) {
    const xml = await docFile.async("text");
    // ONE pass over the document, not one pass PER MARKER.
    //
    // The per-marker loop this replaces was quadratic: it compiled a regex and
    // rescanned the whole of document.xml for each placeholder, allocating a
    // fresh multi-megabyte string every time. Invisible on a question paper
    // (the export route caps at 200 questions) and fatal on a four-series
    // solution book at ~10,000 math zones — ~100 GB of scanning, and being
    // SYNCHRONOUS it blocks the event loop, so it cannot even be timed out.
    //
    // Two incidental improvements come free with the callback form, and both
    // are in the safe direction:
    //  - a replacement is inserted VERBATIM, where the old string form gave
    //    `$&`, `$1` and `$'` inside the OMML their special meaning;
    //  - a replacement is never rescanned, so OMML that happened to contain
    //    something marker-shaped cannot be substituted a second time.
    const re = new RegExp(
      `<w:r>(?:<w:rPr>[\\s\\S]*?</w:rPr>)?<w:t[^>]*>${escapeRegex(MARKER_PREFIX)}(\\d+)</w:t></w:r>`,
      "g"
    );
    const patched = xml.replace(re, (whole, digits: string) => {
      const i = Number(digits);
      // Out of range: leave the run exactly as it was, as the old loop did —
      // it only ever replaced markers it had payloads for.
      return i >= 0 && i < ommlByIndex.length ? ommlByIndex[i] : whole;
    });
    zip.file("word/document.xml", patched);
  }

  const settingsFile = zip.file("word/settings.xml");
  if (settingsFile) {
    let settings = await settingsFile.async("text");
    if (!settings.includes("<m:mathPr")) {
      settings = settings.replace("</w:settings>", `${MATH_PR_BLOCK}</w:settings>`);
      zip.file("word/settings.xml", settings);
    }
  }

  return (await zip.generateAsync({ type: "nodebuffer" })) as Buffer;
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/* ------------------------------------------------------------------------- *
 * Solution book — every series' answer key, then every series' solutions.
 *
 * Built for a paper issued as several SIBLING SERIES: the same questions in a
 * different printed order (NDA prints four). A teacher wants one document that
 * opens with all four keys side by side for marking, then carries a full set of
 * solutions per series so a student holding any booklet can follow it by their
 * OWN question numbers.
 *
 * It lives here, rather than in the script that calls it, for the reason
 * `scripts/mh-sb-11/build-unit-test.ts` states in its own header: the LaTeX ->
 * OMML pipeline (`mathRuns` -> `patchZip`) is module-internal, and a standalone
 * builder would render every formula as raw LaTeX.
 *
 * Two things it deliberately does NOT reuse from `buildAnswerKey`:
 *  - **Numbering.** That path rides Word's auto-numbering off a single shared
 *    counter, which would run 1-480 straight through four 120-question sections
 *    instead of restarting per series. Numbers are printed as text.
 *  - **The question itself.** An answer key is a companion to a printed paper;
 *    a solution book has to stand alone, so each entry restates the stem and
 *    options before answering them.
 * ------------------------------------------------------------------------- */

export type SolutionBookQuestion = {
  /** The number printed in THIS series. */
  number: number;
  /** Same question's number in the reference series, for cross-referencing. */
  baseNumber?: number;
  /** Shared passage. Printed once per unbroken run of questions that share it. */
  context?: string | null;
  stem: string;
  options: { label: string; text: string }[];
  /** Correct option label, in THIS series' lettering. */
  answer: string;
  solution?: string | null;
};

export type SolutionBookSeries = {
  /** e.g. "A". Printed in headings as `Series A`. */
  series: string;
  questions: SolutionBookQuestion[];
};

export type SolutionBookInput = {
  title: string;
  subtitle?: string;
  /** Printed under the title — provenance, method, caveats. */
  note?: string;
  series: SolutionBookSeries[];
  /** Number-and-letter pairs per row in the key grid. */
  keyPairsPerRow?: number;
  /** Label for the reference series in cross-references. Defaults to the first. */
  baseSeriesLabel?: string;
};

const KEY_GRID_BORDER = { style: BorderStyle.SINGLE, size: 4, color: "999999" } as const;

function keyGridTable(
  questions: SolutionBookQuestion[],
  pairsPerRow: number
): Table {
  const sorted = [...questions].sort((a, b) => a.number - b.number);
  const rows: TableRow[] = [];
  // Row-major: a marker reading a key looks up a number, and numbers running
  // left-to-right is how every printed key this bank has seen is laid out.
  for (let i = 0; i < sorted.length; i += pairsPerRow) {
    const slice = sorted.slice(i, i + pairsPerRow);
    const cells: TableCell[] = [];
    for (let j = 0; j < pairsPerRow; j++) {
      const q = slice[j];
      cells.push(
        new TableCell({
          width: { size: Math.floor(100 / (pairsPerRow * 2)), type: WidthType.PERCENTAGE },
          borders: { top: KEY_GRID_BORDER, bottom: KEY_GRID_BORDER, left: KEY_GRID_BORDER, right: KEY_GRID_BORDER },
          children: [
            new Paragraph({
              children: [new TextRun({ text: q ? String(q.number) : "", bold: true })],
            }),
          ],
        })
      );
      cells.push(
        new TableCell({
          width: { size: Math.floor(100 / (pairsPerRow * 2)), type: WidthType.PERCENTAGE },
          borders: { top: KEY_GRID_BORDER, bottom: KEY_GRID_BORDER, left: KEY_GRID_BORDER, right: KEY_GRID_BORDER },
          children: [
            new Paragraph({
              children: [new TextRun({ text: q ? `(${q.answer.toLowerCase()})` : "" })],
            }),
          ],
        })
      );
    }
    rows.push(new TableRow({ children: cells }));
  }
  return new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows });
}

/** Prose + GFM-table blocks, as a run of paragraphs. */
function richBlocks(
  text: string,
  builder: Builder,
  lead: TextRun | null,
  indent?: number
): (Paragraph | Table)[] {
  const out: (Paragraph | Table)[] = [];
  const blocks = parseTableBlocks(text);
  let ledIn = false;
  for (const b of blocks) {
    const props = indent ? { indent: { left: indent } } : {};
    if (b.kind === "text") {
      out.push(
        new Paragraph({
          ...props,
          children: [...(!ledIn && lead ? [lead] : []), ...mathRuns(b.text, builder)],
        })
      );
      ledIn = true;
    } else {
      if (!ledIn && lead) {
        out.push(new Paragraph({ ...props, children: [lead] }));
        ledIn = true;
      }
      out.push(...blockOut(b, builder));
    }
  }
  if (!out.length && lead) out.push(new Paragraph({ children: [lead] }));
  return out;
}

function sectionHeading(text: string): Paragraph {
  return new Paragraph({
    spacing: { before: 240, after: 120 },
    children: [new TextRun({ text, bold: true, size: SUBTITLE_SIZE })],
  });
}

export async function buildSolutionBook(input: SolutionBookInput): Promise<Buffer> {
  const builder: Builder = { ommlByIndex: [] };
  const pairs = input.keyPairsPerRow ?? 6;
  const baseLabel = input.baseSeriesLabel ?? input.series[0]?.series ?? "A";

  // --- Section 1: the keys. Single column, because a 12-column grid cannot
  // fit inside one half of the two-column solution layout.
  const keyChildren: (Paragraph | Table)[] = [];
  keyChildren.push(titleParagraph(input.title));
  if (input.subtitle) {
    keyChildren.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: input.subtitle, bold: true, size: SUBTITLE_SIZE })],
      })
    );
  }
  if (input.note) {
    keyChildren.push(blank());
    keyChildren.push(...richBlocks(input.note, builder, null));
  }
  for (const s of input.series) {
    keyChildren.push(sectionHeading(`Answer Key — Series ${s.series}`));
    keyChildren.push(keyGridTable(s.questions, pairs));
  }

  // --- Section 2: the solutions, two columns like a printed paper.
  const solChildren: (Paragraph | Table)[] = [];
  for (const s of input.series) {
    solChildren.push(sectionHeading(`Solutions — Series ${s.series}`));
    let lastContext: string | null = null;
    for (const q of [...s.questions].sort((a, b) => a.number - b.number)) {
      const ctx = (q.context ?? "").trim() || null;
      // A shared passage prints once at the top of each unbroken run that
      // carries it, exactly as the paper prints it.
      if (ctx && ctx !== lastContext) {
        solChildren.push(
          ...richBlocks(
            stripPassageCountPhrase(ctx),
            builder,
            new TextRun({ text: "Common context: ", italics: true, bold: true })
          )
        );
      }
      lastContext = ctx;

      const ref =
        q.baseNumber != null && s.series !== baseLabel
          ? ` [= Series ${baseLabel} Q${q.baseNumber}]`
          : "";
      solChildren.push(
        ...richBlocks(
          q.stem,
          builder,
          new TextRun({ text: `${q.number}. `, bold: true })
        )
      );
      if (ref) {
        solChildren.push(
          new Paragraph({ children: [new TextRun({ text: ref.trim(), italics: true })] })
        );
      }
      for (const o of q.options) {
        solChildren.push(
          new Paragraph({
            children: [
              new TextRun({ text: `(${o.label.toLowerCase()}) ` }),
              ...mathRuns(o.text, builder),
            ],
          })
        );
      }
      solChildren.push(
        new Paragraph({
          children: [
            new TextRun({ text: "Answer: ", italics: true, bold: true }),
            new TextRun({ text: `(${q.answer.toLowerCase()})`, bold: true }),
          ],
        })
      );
      if (q.solution) {
        solChildren.push(
          ...richBlocks(
            q.solution,
            builder,
            new TextRun({ text: "Solution: ", italics: true, bold: true }),
            720
          )
        );
      }
      solChildren.push(blank());
    }
  }

  const singleColumn = { ...sectionProperties, column: { count: 1, space: COL_SPACE } };
  const doc = new Document({
    ...documentDefaults,
    sections: [
      { properties: singleColumn, children: keyChildren },
      { properties: sectionProperties, children: solChildren },
    ],
  });
  return finalize(doc, builder);
}
