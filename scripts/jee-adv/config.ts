/**
 * JEE Advanced lane constants. README.md has the method; lib.ts the pure core.
 */
import { existsSync } from "node:fs";
import { join } from "node:path";

export { ORG_ID, CREATED_BY } from "../practice/config";

/** The exams.name of the row every JEE Advanced question hangs off. */
export const EXAM_NAME = "JEE Advanced";

/** Sources (papers/, keys/) and cut figures (figures/<paper>/) live outside the repo. */
export const ROOT = "C:/Vilas/PYQVault/PYQs/JEE_Advanced";
export const DATA = join(__dirname, "data");

/** A question's figure: figures/<paper>/Q<nn>.png (nn = the paper-wide number), .jpg when over 1 MB. */
export const figurePath = (paper: string, n: number) => {
  const stem = join(ROOT, "figures", paper, `Q${String(n).padStart(2, "0")}`);
  return existsSync(`${stem}.jpg`) ? `${stem}.jpg` : `${stem}.png`;
};

/**
 * Chapters: JEE Mains' own chapter names (owner, 2026-12-08), so a student who knows one
 * exam's map knows the other's. A transcription naming any other chapter is refused.
 */
export const CATALOG = {
  Maths: [
    "Relations and Functions",
    "Complex Numbers",
    "Quadratic Equations",
    "Sequences and Series",
    "Permutations and Combinations",
    "Binomial Theorem",
    "Matrices",
    "Determinants",
    "Trigonometric Identities",
    "Trigonometric Equations",
    "Inverse Trigonometric Functions",
    "Properties of Triangle",
    "Height & Distance",
    "Straight Lines",
    "Conic Sections",
    "Limits and Continuity",
    "Differentiation",
    "Application of Derivatives",
    "Indefinite Integration",
    "Definite Integration",
    "Application of Integrals",
    "Differential Equations",
    "Vector Algebra",
    "Three Dimensional Geometry",
    "Probability",
    "Statistics",
    "Mathematical Reasoning",
  ],
  Physics: [
    "Units and Measurements",
    "Motion in a Straight Line",
    "Motion in a Plane",
    "Laws of Motion",
    "Work, Energy and Power",
    "System of Particles and Rotational Motion",
    "Gravitation",
    "Mechanical Properties of Solids",
    "Mechanical Properties of Fluids",
    "Thermal Properties of Matter",
    "Thermodynamics",
    "Kinetic Theory",
    "Oscillations",
    "Waves",
    "Electrostatics",
    "Current Electricity",
    "Moving Charges and Magnetism",
    "Magnetism and Matter",
    "Electromagnetic Induction",
    "Alternating Current",
    "Electromagnetic Waves",
    "Ray Optics",
    "Wave Optics",
    "Dual Nature of Radiation and Matter",
    "Atoms",
    "Nuclei",
    "Semiconductor Electronics",
    "Communication Systems",
  ],
  Chemistry: [
    "Some Basic Concepts of Chemistry",
    "Structure of Atom",
    "Classification of Elements and Periodicity",
    "Chemical Bonding and Molecular Structure",
    "Chemical Thermodynamics",
    "Equilibrium",
    "Hydrogen",
    "The s-Block Elements",
    "The p-Block Elements",
    "The d- and f-Block Elements",
    "Coordination Compounds",
    "General Principles and Processes of Isolation of Elements",
    "Solid State",
    "Solutions",
    "Electrochemistry",
    "Chemical Kinetics",
    "Surface Chemistry",
    "Organic Chemistry - Some Basic Principles and Techniques",
    "Organic Reaction Mechanisms",
    "Hydrocarbons",
    "Haloalkanes and Haloarenes",
    "Alcohols, Phenols and Ethers",
    "Aldehydes, Ketones and Carboxylic Acids",
    "Amines",
    "Biomolecules",
    "Polymers",
    "Chemistry in Everyday Life",
    "Environmental Chemistry",
  ],
} as const satisfies Record<string, readonly string[]>;

/** Each year's organising institute (the credit on every row, and the key's authority). */
export const ORGANISER: Record<number, string> = {
  2022: "IIT Bombay",
  2023: "IIT Guwahati",
  2024: "IIT Madras",
  2025: "IIT Kanpur",
  2026: "IIT Roorkee",
};
