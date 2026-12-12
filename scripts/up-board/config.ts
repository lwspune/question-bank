// Config for the UP Board (UPMSP) Class 10 + Class 12 BOARD PYQ ingestion.
//
// ── SOURCE ────────────────────────────────────────────────────────────────────
// UPMSP's own site (upmsp.edu.in) publishes NO past papers: only next year's
// model papers and a Class 9 question bank (checked 2026-11-17). The past papers
// come from upboardonline.com as SCANS of the board's own print, which is what
// our source rule asks for (an image of the original, never a typed copy). The
// owner OK'd the source on 2026-11-17. Each scan carries the site's URL in the
// footer and some carry a student's ticks and circles on the options: a tick is
// NEVER an answer, and a figure crop must not carry the footer.
//
// Saved as C:\Vilas\PYQVault\PYQs\UP_Board\PYQPs\<the site's file name>.pdf, e.g.
// up-board-class-10-mathematics-822-bw-2025.pdf.
//
// ── SCOPE (owner, 2026-11-17) ─────────────────────────────────────────────────
// 2025 + 2026, Class 10 Mathematics (822) + Science (824), Class 12 Mathematics
// (324) + Physics (346) + Chemistry (347) + Biology (348): 82 papers, about seven
// SERIES per subject a year. Widened 2026-12-11 (owner): Class 12 Maths,
// Physics and Chemistry 2023 + 2024, and Biology 2023-2026 (135 papers). The series are DIFFERENT papers on one pattern
// (2025 Maths BW asks the probability of an odd number where BX asks an even
// one), so every paper is new work. A paper with no English (or whose scan lost
// the English pages) is LEFT OUT, not translated by us.
//
// ── LANGUAGE ──────────────────────────────────────────────────────────────────
// Every question is printed in Hindi AND English. English is the canonical row
// (content_hash is English, as for RAS and SSC); Hindi is a translation
// (migration 0118). The owner chose Hindi as UP's default language and
// solutions in BOTH languages. Two print layouts exist: 12 pages (a whole
// section in Hindi, then the same section in English) and 8 pages (each
// question in Hindi, then in English).
//
// ── ANSWERS ───────────────────────────────────────────────────────────────────
// UPMSP publishes NO answer key and NO marking scheme. Every MCQ answer is
// worked out twice, blind, and every disagreement is settled by hand. Every
// solution says so.
import { join } from "node:path";

export { ORG_ID, CREATED_BY } from "../practice/config";
import { NCERT_CHAPTERS_FOR } from "./ncertSubtopics";

export const SOURCE_ROOT = "C:\\Vilas\\PYQVault\\PYQs\\UP_Board\\PYQPs";
export const OUT = join(__dirname, "out"); // gitignored: rendered pages
export const DATA = join(__dirname, "data"); // committed: transcriptions + answers

/** Filled by seed-exam.ts --apply. Empty means "not seeded yet" and commit refuses. */
export const EXAM_ID_UP_10 = "0e6321b1-e1c8-4959-8823-97f12b492f61"; // seed-exam.ts, 2026-11-17
export const EXAM_ID_UP_12 = "89efd008-a1ac-4b58-8b02-5c8b337094f2"; // seed-exam.ts, 2026-11-17

export const EXAM_NAME_UP_10 = "UP Board Class 10";
export const EXAM_NAME_UP_12 = "UP Board Class 12";

export type UpClass = 10 | 12;
export type UpSubjectKey = "maths10" | "science10" | "maths12" | "physics12" | "chemistry12" | "biology12";

export type UpSubject = {
  key: UpSubjectKey;
  cls: UpClass;
  /** The board's subject code, printed on every page, e.g. 822. */
  code: string;
  /** The word upboardonline uses in its file names. */
  fileWord: string;
  /** The DB subject name. Must exist before the first commit (seed-subjects.ts). */
  subjectName: string;
};

export const SUBJECTS: Record<UpSubjectKey, UpSubject> = {
  maths10: { key: "maths10", cls: 10, code: "822", fileWord: "mathematics", subjectName: "Mathematics" },
  science10: { key: "science10", cls: 10, code: "824", fileWord: "science", subjectName: "Science" },
  maths12: { key: "maths12", cls: 12, code: "324", fileWord: "mathematics", subjectName: "Mathematics" },
  physics12: { key: "physics12", cls: 12, code: "346", fileWord: "physics", subjectName: "Physics" },
  chemistry12: { key: "chemistry12", cls: 12, code: "347", fileWord: "chemistry", subjectName: "Chemistry" },
  biology12: { key: "biology12", cls: 12, code: "348", fileWord: "biology", subjectName: "Biology" },
};

export function examIdFor(cls: UpClass): string {
  return cls === 10 ? EXAM_ID_UP_10 : EXAM_ID_UP_12;
}

/**
 * Chapters a UP paper may file a question on: the NCERT chapters (UP teaches
 * from the NCERT books) under the SAME names as CBSE, so a chapter reads the
 * same across boards, plus any chapter UP still teaches that NCERT dropped.
 * Those extras carry NO "[Outdated]" marker: for a UP student they are current.
 * Add one here only when a paper actually examines it.
 */
export const EXTRA_CHAPTERS: Partial<Record<UpSubjectKey, Record<string, string[]>>> = {
  // The 2025-26 paper instructions (x)-(xi) tell candidates how to answer
  // construction questions, so UP still examines Constructions.
  // Subtopic names are CBSE's (CLASS10_ADDENDUM §4, the old NCERT section
  // titles), so the two boards never fork a name.
  maths10: { Constructions: ["Division of a Line Segment", "Construction of Tangents to a Circle"] },
  // 2025 Science papers examine both (CN Q13 alkali metals; CN Q7, B4ii and CO
  // B3i electromagnetic induction). Periodic Classification uses CBSE's 2022
  // subtopic names (CLASS10_ADDENDUM §4) without its "[Outdated]" chapter mark.
  science10: {
    "Periodic Classification of Elements": [
      "Early Attempts at the Classification of Elements",
      "Mendeleev's Periodic Table",
      "The Modern Periodic Table",
    ],
    "Magnetic Effects of Electric Current": ["Electromagnetic Induction"],
  },
  // 2025 IY Q6a examines tangents and normals, which the rationalised NCERT
  // Class 12 book dropped (the cbse-12-pyq config notes the same gap).
  // The 2023-2024 papers also examine the old NCERT sections the rationalised
  // book dropped (2023 AX: the plane Q5d, the limit of a sum Q6d) and one
  // Class 11 linear inequality (AX Q2e). Names are the Bihar lane's
  // (scripts/bseb-inter/config.ts) and old NCERT section titles; the
  // inequality subtopic is the CUET lane's.
  maths12: {
    "Application of Derivatives": ["Tangents and Normals"],
    "Relations and Functions": ["Binary Operations"],
    "Three Dimensional Geometry": ["Plane", "Angle Between Two Planes", "Distance of a Point from a Plane", "Angle Between a Line and a Plane"],
    Probability: ["Random Variables and their Probability Distributions", "Bernoulli Trials and Binomial Distribution"],
    Integrals: ["Definite Integral as the Limit of a Sum"],
    "Linear Programming": ["Linear Inequalities and Half-Planes"],
    "Application of Integrals": ["Area Between Two Curves"], // 2023 AY Q6d; the Rajasthan lane's name
    "Vector Algebra": ["Scalar Triple Product"], // 2023 BB Q4c (coplanar points); the Rajasthan lane's name
  },
  // The 2023-2024 Chemistry papers examine the chapters the rationalised NCERT
  // Class 12 book dropped (2023 BZ: unit cells, adsorption, the p-block).
  // Names are the old NCERT Class 12 titles, copied from the Bihar Class 12
  // lane (scripts/bseb-inter/config.ts) so the chapter reads the same across
  // boards.
  chemistry12: {
    "The Solid State": [
      "General Characteristics of Solid State",
      "Amorphous and Crystalline Solids",
      "Classification of Crystalline Solids",
      "Crystal Lattices and Unit Cells",
      "Number of Atoms in a Unit Cell",
      "Close Packed Structures",
      "Packing Efficiency",
      "Calculations Involving Unit Cell Dimensions",
      "Imperfections in Solids",
      "Electrical Properties",
      "Magnetic Properties",
    ],
    "Surface Chemistry": [
      "Adsorption",
      "Catalysis",
      "Colloids",
      "Classification of Colloids",
      "Preparation of Colloids",
      "Purification of Colloidal Solutions",
      "Properties of Colloidal Solutions",
      "Emulsions",
      "Colloids Around Us",
    ],
    "General Principles and Processes of Isolation of Elements": [
      "Occurrence of Metals",
      "Concentration of Ores",
      "Extraction of Crude Metal from Concentrated Ore",
      "Thermodynamic Principles of Metallurgy",
      "Electrochemical Principles of Metallurgy",
      "Oxidation Reduction",
      "Refining",
      "Uses of Aluminium, Copper, Zinc and Iron",
    ],
    "The p-Block Elements": [
      "Group 15 Elements",
      "Dinitrogen",
      "Ammonia",
      "Oxides of Nitrogen",
      "Nitric Acid",
      "Phosphorus",
      "Phosphorus Halides",
      "Oxoacids of Phosphorus",
      "Group 16 Elements",
      "Dioxygen",
      "Ozone",
      "Sulphur",
      "Sulphur Dioxide",
      "Sulphuric Acid",
      "Group 17 Elements",
      "Chlorine",
      "Hydrogen Chloride",
      "Oxoacids of Halogens",
      "Interhalogen Compounds",
      "Group 18 Elements",
    ],
    Polymers: [
      "Classification of Polymers",
      "Types of Polymerisation Reactions",
      "Molecular Mass of Polymers",
      "Biodegradable Polymers",
      "Polymers of Commercial Importance",
    ],
    "Chemistry in Everyday Life": [
      "Drugs and their Classification",
      "Drug-Target Interaction",
      "Therapeutic Action of Different Classes of Drugs",
      "Chemicals in Food",
      "Cleansing Agents",
    ],
  },
  // The 2023-2026 Biology papers examine topics the rationalised NCERT Class 12
  // book dropped (2023 CG/CH/CI/CJ: adaptations, hibernation, Green Revolution,
  // animal breeding, photosynthesis). Names are the ones the Bihar Class 12 lane
  // (scripts/bseb-inter/config.ts) and IISER IAT already use, so the chapter
  // reads the same across boards.
  biology12: {
    "Organisms and Populations": ["Responses to Abiotic Factors and Adaptations"],
    "Strategies for Enhancement in Food Production": ["Animal Husbandry", "Plant Breeding", "Single Cell Proteins", "Tissue Culture"],
    "Reproduction in Organisms": ["Life Span", "Asexual Reproduction", "Sexual Reproduction"],
    "Environmental Issues": ["Air Pollution and Its Control", "Water Pollution and Its Control", "Ozone Depletion in the Stratosphere"],
    Ecosystem: ["Ecological Succession"],
    "Photosynthesis in Higher Plants": ["Photosynthetic Pigments", "The C4 Pathway"],
  },
};

/** chapter -> subtopics a UP row may use, for one subject. */
export function subtopicCatalog(subject: UpSubject): Map<string, string[]> {
  const out = new Map<string, string[]>(NCERT_CHAPTERS_FOR(subject));
  for (const [ch, subs] of Object.entries(EXTRA_CHAPTERS[subject.key] ?? {})) {
    out.set(ch, [...new Set([...(out.get(ch) ?? []), ...subs])]);
  }
  return out;
}
