import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_NU_COMPOSITION_NOTE: SubtopicNote = {
  subtopicName: "Atomic Masses and Composition of the Nucleus",
  title: "Composition of the Nucleus",
  oneLineDefinition:
    "A nucleus holds Z protons and N = A − Z neutrons (together, nucleons); isotopes share Z but differ in N, isobars share A, isotones share N, and nuclear masses are measured in atomic mass units, 1 u = 1.66 × 10⁻²⁷ kg.",
  whyItMatters:
    "4 questions, all MCQs, one in each year. Bihar asked the number of neutrons as A − Z (2022), the neutrons in thorium-230 (2024), how isotopes differ (2025) and what nucleons are (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpnu-composition",
      name: "Protons, neutrons, isotopes and isobars",
      intuition:
        "The atomic number says which element an atom is; the mass number counts every heavy particle in the nucleus. Change the number of neutrons and you get a heavier or lighter version of the same element.",
      definition:
        "- **Nucleons:** protons and neutrons, the particles in the nucleus.\n" +
        "- **Atomic number Z** = number of protons. **Mass number A** = protons + neutrons. **Neutrons** \\(N = A - Z\\). Written \\({}_{Z}^{A}X\\).\n" +
        "- **Isotopes:** same Z, different N (and A): \\({}^{1}_{1}\\text{H}\\), \\({}^{2}_{1}\\text{H}\\), \\({}^{3}_{1}\\text{H}\\).\n" +
        "- **Isobars:** same A, different Z: \\({}^{3}_{1}\\text{H}\\) and \\({}^{3}_{2}\\text{He}\\). **Isotones:** same N.\n" +
        "- **Atomic mass unit:** 1 u = 1/12 of the mass of a carbon-12 atom \\(= 1.66 \\times 10^{-27}\\) kg.",
      formula: { label: "Number of neutrons", latex: "N = A - Z" },
      authoredExample: {
        prompt: "How many protons, neutrons and nucleons are in \\({}^{56}_{26}\\text{Fe}\\)?",
        steps: ["Protons Z = 26; nucleons A = 56; neutrons N = 56 − 26 = 30."],
        answer: "26 protons, 30 neutrons, 56 nucleons",
      },
      selfCheckExample: {
        prompt: "Are \\({}^{14}_{6}\\text{C}\\) and \\({}^{14}_{7}\\text{N}\\) isotopes, isobars or isotones?",
        steps: ["Same A = 14, different Z: isobars."],
        answer: "Isobars",
      },
      practiceSet: [
        { prompt: "What are nucleons?", answer: "Protons and neutrons" },
        { prompt: "Isotopes of an element differ in the number of which particle?", answer: "Neutrons" },
      ],
      pyqExampleId: "dd468ee7-a06a-4cd3-b5dc-0a93d9cf53ea",
      traps: [
        {
          title: "A + Z for neutrons",
          body: "A already includes the protons, so N = A − Z.",
        },
        {
          title: "Isotopes differ in protons",
          body: "Isotopes are the SAME element, so they have the same number of protons (and electrons); only the neutrons differ.",
        },
      ],
    },
  ],
};
