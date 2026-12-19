import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_PB_XACIDS_NOTE: SubtopicNote = {
  subtopicName: "Oxoacids of Halogens",
  title: "Oxoacids and Oxides of Chlorine",
  oneLineDefinition:
    "The oxoacids of chlorine grow stronger with more oxygen, HClO₄ > HClO₃ > HClO₂ > HOCl, so their anions grow weaker as bases the same way; ClO₂, with an odd electron, is paramagnetic.",
  whyItMatters:
    "2 questions, both MCQs: a 2025 one asks which oxide is paramagnetic (ClO₂), and a 2026 one asks which chlorine oxoanion is the strongest base (ClO⁻).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcpb-cl-oxoacids",
      name: "Acid strength, conjugate bases and ClO₂",
      intuition:
        "More oxygen atoms spread the negative charge of the anion over more atoms, so the anion is more stable and the acid gives up its proton more readily. A strong acid always has a weak conjugate base.",
      definition:
        "- Acid strength: **HClO₄ > HClO₃ > HClO₂ > HOCl** (Cl at +7, +5, +3, +1).\n" +
        "- Conjugate base strength is the reverse: **ClO⁻ > ClO₂⁻ > ClO₃⁻ > ClO₄⁻**.\n" +
        "- **ClO₂:** 7 + 2 × 6 = 19 valence electrons, an odd number, so one is unpaired: **paramagnetic**. It is a bleach for paper pulp.\n" +
        "- CO₂, SO₂ and SiO₂ have all electrons paired.",
      table: {
        columns: ["Acid", "Oxidation state of Cl", "Acid strength", "Its anion as a base"],
        rows: [
          { cells: ["HOCl", "+1", "Weakest", "Strongest (ClO⁻)"] },
          { cells: ["HClO₂", "+3", "Weak", "Strong"] },
          { cells: ["HClO₃", "+5", "Strong", "Weak"] },
          { cells: ["HClO₄", "+7", "Strongest", "Weakest (ClO₄⁻)"] },
        ],
      },
      practiceSet: [
        { prompt: "Which is the strongest oxoacid of chlorine?", answer: "HClO₄" },
        { prompt: "What is the oxidation state of Cl in ClO₂?", answer: "+4" },
        { prompt: "Which is the weakest base: ClO⁻, ClO₃⁻ or ClO₄⁻?", answer: "ClO₄⁻" },
      ],
      pyqExampleId: "91b4711f-3113-4292-99d6-c94b6046d0d9",
      traps: [
        {
          title: "ClO₄⁻ as the strongest base",
          body: "HClO₄ is the strongest acid, so ClO₄⁻ is the WEAKEST base. The strongest base is ClO⁻.",
        },
        {
          title: "SO₂ as paramagnetic",
          body: "SO₂ has 18 valence electrons, all paired. ClO₂, with 19, is the paramagnetic oxide.",
        },
      ],
    },
  ],
};
