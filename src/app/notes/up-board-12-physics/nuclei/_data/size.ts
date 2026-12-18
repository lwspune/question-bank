import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_NU_SIZE_NOTE: SubtopicNote = {
  subtopicName: "Size of the Nucleus",
  title: "Size and Density of the Nucleus",
  oneLineDefinition:
    "A nucleus has radius R = R₀A^(1/3) with R₀ ≈ 1.2 fm, so its volume grows as A and its density, about 2.3 × 10¹⁷ kg/m³, is the same for every nucleus.",
  whyItMatters:
    "6 questions, from every year from 2023 to 2026. The proof that nuclear density does not depend on the mass number was asked in 2023, 2025 and 2026, and a 2026 question asked for the density itself from the mass of a nucleon. The relation R = R₀A^(1/3) was asked on its own in 2024, along with an MCQ scaling the radius from ²⁷Al to ¹²⁵Te.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppnu-radius",
      name: "Radius and mass number",
      intuition:
        "Nucleons pack like marbles in a bag: each takes the same small space, so the volume of a nucleus is just A times one nucleon's volume. Volume goes as R³, so the radius grows only as the cube root of A.",
      definition:
        "- \\(R = R_0 A^{1/3}\\), with \\(R_0 \\approx 1.2 \\times 10^{-15}\\) m = 1.2 fm (1 fermi = 10⁻¹⁵ m).\n" +
        "- Volume \\(V = \\dfrac{4}{3}\\pi R_0^3 A\\), so V ∝ A.\n" +
        "- **Two nuclei:** \\(\\dfrac{R_1}{R_2} = \\left(\\dfrac{A_1}{A_2}\\right)^{1/3}\\).",
      formula: {
        label: "Nuclear radius",
        latex: "R = R_0 A^{1/3}, \\qquad \\frac{R_1}{R_2} = \\left(\\frac{A_1}{A_2}\\right)^{1/3}",
      },
      authoredExample: {
        prompt: "The radius of ⁸Be is 2.4 fm. Find the radius of ⁶⁴Cu.",
        steps: ["\\(R = 2.4 \\times \\left(\\dfrac{64}{8}\\right)^{1/3} = 2.4 \\times 2 = 4.8\\) fm."],
        answer: "4.8 fm",
      },
      selfCheckExample: {
        prompt: "One nucleus has 8 times the mass number of another. Compare their radii.",
        steps: ["R ∝ A^(1/3), and 8^(1/3) = 2."],
        answer: "Twice the radius",
      },
      practiceSet: [
        { prompt: "Find the radius of ²¹⁶Po, taking R₀ = 1.2 fm.", answer: "7.2 fm" },
      ],
      pyqExampleId: "4f09ef46-a62a-4b1c-9c89-2f72aebe4fce",
      traps: [
        {
          title: "R proportional to A",
          body: "It is the VOLUME that goes as A. The radius goes as the cube root, so doubling A raises R by only 1.26 times.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppnu-density",
      name: "Nuclear density",
      intuition:
        "Both the mass and the volume of a nucleus are proportional to A, so A cancels when you divide. Every nucleus, from hydrogen to uranium, is equally dense, and enormously so: a thimbleful would weigh hundreds of millions of tonnes.",
      definition:
        "- Mass of a nucleus ≈ A m, with m the mass of a nucleon (1.67 × 10⁻²⁷ kg).\n" +
        "- \\(\\rho = \\dfrac{Am}{\\frac{4}{3}\\pi R_0^3 A} = \\dfrac{3m}{4\\pi R_0^3}\\): A cancels, so the density is the **same for all nuclei**.\n" +
        "- Value: about 2.3 × 10¹⁷ kg/m³, some 10¹⁴ times the density of water.",
      formula: {
        label: "Nuclear density",
        latex: "\\rho = \\frac{3m}{4\\pi R_0^3} \\approx 2.3 \\times 10^{17}\\ \\text{kg/m}^3",
      },
      authoredExample: {
        prompt: "Taking m = 1.66 × 10⁻²⁷ kg and R₀ = 1.1 × 10⁻¹⁵ m, find the nuclear density.",
        steps: [
          "\\(R_0^3 = 1.331 \\times 10^{-45}\\) m³.",
          "\\(\\rho = \\dfrac{3 \\times 1.66 \\times 10^{-27}}{4 \\times 3.14 \\times 1.331 \\times 10^{-45}} \\approx 3.0 \\times 10^{17}\\) kg/m³.",
        ],
        answer: "About 3 × 10¹⁷ kg/m³",
      },
      selfCheckExample: {
        prompt: "Which nucleus is denser, ⁴He or ²³⁸U?",
        steps: ["ρ = 3m/(4πR₀³) has no A in it."],
        answer: "Neither: they have the same density",
      },
      practiceSet: [
        { prompt: "Why does nuclear density not depend on mass number?", answer: "Both the mass and the volume of a nucleus are proportional to A, so A cancels" },
      ],
      pyqExampleId: "cfc6d7b8-6746-4558-b10b-cd53fb53abbc",
      traps: [
        {
          title: "Using R₀ in centimetres",
          body: "R₀ is 1.2 × 10⁻¹⁵ m. A wrong power of ten in R₀ changes ρ by its cube.",
        },
      ],
    },
  ],
};
