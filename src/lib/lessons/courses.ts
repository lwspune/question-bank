import { slugify } from "@/lib/slug";
import { sessionsByChapter, type ChapterSessions } from "./registry";

/**
 * The Class slides page shows one subject at a time, its chapters under short
 * headings. A new chapter needs a heading here: until it has one it shows under
 * "Other chapters", and tests/lesson-courses.test.ts fails.
 */
const HEADINGS: Record<string, [heading: string, chapters: string[]][]> = {
  "afcat-numerical-ability": [
    ["Arithmetic", ["Speed, Time and Distance", "Percentage", "Ratio and Proportion", "Average", "Profit and Loss", "Simple and Compound Interest", "Time and Work", "Mixture and Alligation", "Clock"]],
    ["Numbers", ["Number System", "LCM and HCF", "Decimal and Fractions", "Squares, Cubes and Roots", "Indices and Surds", "Sequence and Series"]],
    ["Mensuration and heights", ["Area and Perimeter", "Surface Area and Volume", "Heights and Distances"]],
    ["Statistics and probability", ["Statistics", "Probability"]],
  ],
  "cds-elementary-mathematics": [
    ["Arithmetic", ["Number System", "Ratio, Proportion and Variation", "Time, Speed and Distance", "Averages", "Percentage, Profit and Loss", "Simple and Compound Interest", "Time and Work"]],
    ["Algebra", ["Algebraic Identities and Simplification", "Quadratic Equations", "Polynomials", "Surds, Indices and Simplification", "Logarithms", "Linear Equations", "Inequalities", "Sequence and Series", "Sets"]],
    ["Geometry and mensuration", ["Lines, Angles and Polygons", "Triangles", "Quadrilaterals", "Circles", "Mensuration 2D", "Mensuration 3D"]],
    ["Trigonometry", ["Trigonometric Ratios and Identities", "Heights and Distances"]],
    ["Statistics", ["Statistics", "Data Interpretation"]],
  ],
  "nda-mathematics": [
    ["Algebra", ["Sets & Relations", "Functions", "Quadratic Equations", "Linear Inequalities", "Logarithms", "Binary Numbers", "Complex Numbers", "Sequence & Series", "Permutation & Combination", "Binomial Theorem", "Matrices & Determinants"]],
    ["Trigonometry", ["Trigonometric Identities", "Trigonometric Equations", "Inverse Trigonometry", "Properties of Triangle", "Height & Distance"]],
    ["Coordinate geometry and vectors", ["Lines", "Circles", "Conics", "Vectors", "3D Geometry"]],
    ["Calculus", ["Limits & Continuity", "Differentiation", "Application of Derivatives", "Indefinite Integration", "Definite Integration", "Applications of Integration", "Differential Equations"]],
    ["Statistics and probability", ["Statistics", "Probability", "Binomial Distribution"]],
  ],
  "mht-cet-maths": [
    ["Class 11", ["Trigonometry - II", "Sets, Relations and Functions", "Complex Numbers", "Quadratic Equations", "Sequences and Series", "Permutations and Combinations", "Measures of Dispersion", "Straight Line", "Circle", "Conic Sections", "Limits", "Differentiation"]],
    ["Class 12", ["Mathematical Logic", "Determinants and Matrices", "Trigonometric Functions", "Pair of Straight Lines", "Vectors", "Line and Plane", "Linear Programming", "Applications of Derivative", "Indefinite Integration", "Definite Integration", "Applications of Definite Integral", "Differential Equations", "Probability Distribution", "Binomial Distribution"]],
  ],
  "mht-cet-physics": [
    ["Class 11", ["Units and Measurement", "Motion in a Plane", "Laws of Motion", "Gravitation", "Mechanical Properties of Solids", "Thermal Properties of Matter", "Sound", "Optics (Ray)", "Electrostatics", "Current Electricity", "Semiconductor Devices"]],
    ["Class 12", ["Rotational Dynamics", "Mechanical Properties of Fluids", "Kinetic Theory of Gases", "Thermodynamics", "Oscillations", "Superposition of Waves", "Wave Optics", "Magnetic Fields Due to Electric Current", "Magnetic Materials", "Electromagnetic Induction", "AC Circuits", "Dual Nature of Radiation and Matter", "Structure of Atoms and Nuclei"]],
  ],
  "mht-cet-chemistry": [
    ["Class 11", ["Some Basic Concepts of Chemistry", "Structure of Atom", "Chemical Bonding and Molecular Structure", "Redox Reactions", "Modern Periodic Table", "Elements of Group 1 and 2", "Elements of Group 13, 14 and 15", "States of Matter", "Surface Chemistry", "Basic Principles of Organic Chemistry", "Alkanes", "Alkenes", "Alkynes", "Aromatic Compounds"]],
    ["Class 12", ["Solid State", "Solutions and Colligative Properties", "Ionic Equilibria", "Chemical Thermodynamics and Energetics", "Electrochemistry", "Chemical Kinetics", "Elements of Group 16, 17 and 18", "Transition and Inner Transition Elements", "Coordination Compounds", "Halogen Derivatives of Alkanes", "Alcohols, Phenols and Ethers", "Aldehydes, Ketones and Carboxylic Acids", "Amines", "Biomolecules", "Introduction to Polymer Chemistry", "Green Chemistry and Nanochemistry"]],
  ],
};

/** The last subject a teacher opened, kept in the browser. */
export const COURSE_COOKIE = "qb_slides";

export type LessonCourse = {
  slug: string;
  exam: string;
  subject: string;
  headings: { title: string; chapters: ChapterSessions[] }[];
  /** Chapters named above that have no slides: a rename the headings missed. */
  unknown: string[];
};

type CourseOf = { exam: string; subject: string };

export const courseSlug = (c: CourseOf) => slugify(`${c.exam} ${c.subject}`);
export const courseHref = (c: CourseOf) => `/dashboard/lessons?course=${courseSlug(c)}`;

export function lessonCourses(): LessonCourse[] {
  const bySlug = new Map<string, ChapterSessions[]>();
  for (const g of sessionsByChapter()) bySlug.set(courseSlug(g), [...(bySlug.get(courseSlug(g)) ?? []), g]);
  return [...bySlug].map(([slug, all]) => {
    const named = HEADINGS[slug] ?? [];
    const placed = new Set(named.flatMap(([, chapters]) => chapters));
    const headings = [
      ...named.map(([title, chapters]) => ({ title, chapters: all.filter((g) => chapters.includes(g.chapter)) })),
      { title: "Other chapters", chapters: all.filter((g) => !placed.has(g.chapter)) },
    ].filter((h) => h.chapters.length > 0);
    const have = new Set(all.map((g) => g.chapter));
    return { slug, exam: all[0].exam, subject: all[0].subject, headings, unknown: [...placed].filter((c) => !have.has(c)) };
  });
}

/** The first exam with slides that a batch's exam or name mentions: "LWS_CDS_(Sep26)", "CET 2027". */
function courseOfBatch(courses: LessonCourse[], batch: string): LessonCourse | undefined {
  for (const word of batch.toLowerCase().split(/[^a-z0-9]+/)) {
    const hit = courses.find((c) => c.exam.toLowerCase().split("-").pop() === word);
    if (hit) return hit;
  }
  return undefined;
}

/** The subject asked for, else the last one used, else the exam of a batch, else the first. */
export function pickCourse(
  courses: LessonCourse[],
  { asked, remembered, batches }: { asked?: string; remembered?: string; /** Each batch's exam, or its name when no exam is set. */ batches: string[] }
): LessonCourse {
  const slug = (s?: string) => courses.find((c) => c.slug === s);
  const ofBatch = batches.map((b) => courseOfBatch(courses, b)).find(Boolean);
  return slug(asked) ?? slug(remembered) ?? ofBatch ?? courses[0];
}
