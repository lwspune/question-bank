import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_DF_LANTHANOIDS_NOTE: SubtopicNote = {
  subtopicName: "The Lanthanoids",
  title: "Inner Transition Elements and the Lanthanoids",
  oneLineDefinition:
    "The f-block has 28 inner transition elements, 14 lanthanoids (Ce to Lu, filling 4f) and 14 actinoids (Th to Lr, filling 5f), with the general configuration (n−2)f¹⁻¹⁴(n−1)d⁰⁻¹ns²; the lanthanoids keep mainly to +3 and shrink steadily along the series.",
  whyItMatters:
    "3 questions: a 2023 MCQ asks which element is an inner transition element, a 2024 written question (an OR choice) asks the definition of f-block elements with two of their characteristics, and 2026 asks the total number and the general electronic configuration of the inner transition elements.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcdf-ite-members",
      name: "Members and configuration of the inner transition elements",
      intuition:
        "After lanthanum, and again after actinium, fourteen elements in a row put their new electrons into an f subshell buried two shells deep. The outer shell hardly changes, so these elements resemble one another closely.",
      definition:
        "- **Lanthanoids:** the fourteen elements after lanthanum, Ce (58) to Lu (71), filling 4f. **Actinoids:** the fourteen after actinium, Th (90) to Lr (103), filling 5f. So there are 14 + 14 = 28 inner transition elements.\n" +
        "- Lanthanum and actinium are discussed with their series because they resemble them closely, but they are not counted among the fourteen.\n" +
        "- **General configuration:** \\((n-2)f^{1-14}\\,(n-1)d^{0-1}\\,ns^2\\). For the lanthanoids n = 6: \\([\\text{Xe}]\\,4f^{1-14}\\,5d^{0-1}\\,6s^2\\).\n" +
        "- To pick an inner transition element from a list, check the atomic number: 58 to 71, or 90 to 103.",
      table: {
        columns: ["Series", "Subshell filled", "Members", "Atomic numbers", "Count"],
        rows: [
          { cells: ["Lanthanoids", "4f", "Ce to Lu", "58 to 71", "14"] },
          {
            cells: ["Actinoids", "5f", "Th to Lr", "90 to 103", "14"],
            noteAmber: "Board 2026 asked the total number and the general electronic configuration of the inner transition elements.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Which of these is an inner transition element: Zr, Nd or Ni?", answer: "Neodymium (Z = 60), a lanthanoid" },
        { prompt: "Write the outer electronic configuration of gadolinium (Z = 64).", answer: "[Xe]4f⁷5d¹6s²: the half-filled 4f keeps the next electron in 5d" },
        { prompt: "Which subshell is filled in the actinoids?", answer: "5f" },
      ],
      pyqExampleId: "2871f025-b27c-4802-acc5-2f0f66605d99",
      traps: [
        {
          title: "Counting La and Ac in the total",
          body: "Each series is the fourteen elements AFTER lanthanum or actinium. The total is 14 + 14 = 28, not 30.",
        },
        {
          title: "Taking hafnium for a lanthanoid",
          body: "Hafnium (72) comes just after lutetium (71) and belongs to the 5d transition series.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcdf-ln-traits",
      name: "Characteristics of the lanthanoids",
      intuition:
        "Each step along the series adds one proton to the nucleus and one electron to the 4f subshell. A 4f electron shields the others poorly, so the nucleus pulls the whole atom a little tighter at every step.",
      definition:
        "- **+3** is the principal oxidation state of every lanthanoid. Ce also shows +4 (4f⁰); Eu and Yb show +2 (4f⁷, 4f¹⁴).\n" +
        "- **Lanthanoid contraction:** a steady decrease in atomic and ionic radii from lanthanum to lutetium, because 4f electrons shield the rising nuclear charge imperfectly.\n" +
        "- **Its result:** Zr (160 pm) and Hf (159 pm) have almost the same radius, so they occur together in nature and are hard to separate.\n" +
        "- Many Ln³⁺ ions are coloured, in the solid and in water, because of their f electrons; La³⁺ and Lu³⁺ show no colour.\n" +
        "- The metals are soft and silvery white, and react easily with water to give solutions of +3 ions.",
      table: {
        columns: ["Characteristic", "What to write"],
        rows: [
          { cells: ["Common oxidation state", "+3 for all; +4 for Ce, +2 for Eu and Yb"] },
          {
            cells: ["Size along the series", "Decreases steadily: the lanthanoid contraction"],
            noteAmber: "Board 2024 asked the definition of f-block elements with any two characteristics.",
          },
          { cells: ["Colour of the +3 ions", "Most are coloured; La³⁺ and Lu³⁺ are colourless"] },
          { cells: ["The metals", "Soft, silvery white, react with water to give +3 ions"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the lanthanoid well known for the +4 oxidation state.", answer: "Cerium (Z = 58)" },
        { prompt: "What is the main result of the lanthanoid contraction?", answer: "Zr and Hf have almost the same radius and very similar properties" },
        { prompt: "Why are La³⁺ and Lu³⁺ colourless?", answer: "La³⁺ is 4f⁰ and Lu³⁺ is 4f¹⁴, so no f electron can be excited within the f level" },
      ],
      pyqExampleId: "4d39f1cd-06e0-45f4-a026-e3de98916a34",
      traps: [
        {
          title: "Blaming the contraction on the extra proton alone",
          body: "Every element adds a proton. The cause is the POOR SHIELDING of one 4f electron by another, so the added charge is felt more.",
        },
        {
          title: "Calling +4 the common state because of cerium",
          body: "Ce⁴⁺ (4f⁰) is a special case. The state every lanthanoid shows is +3.",
        },
      ],
    },
  ],
};
