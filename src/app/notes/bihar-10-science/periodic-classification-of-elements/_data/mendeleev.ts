import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_PC_MENDELEEV_NOTE: SubtopicNote = {
  subtopicName: "Mendeleev's Periodic Table",
  title: "Mendeleev's Periodic Table",
  oneLineDefinition:
    "Mendeleev arranged the 63 elements then known by increasing atomic mass and similar properties, left gaps for undiscovered elements, and could not settle the place of hydrogen or of isotopes.",
  whyItMatters:
    "1 question: an MCQ on a defect of Mendeleev's table (2025), the position of hydrogen. Learn his law, what he got right, and the three defects.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btspc-mendeleev",
      name: "Mendeleev's periodic law, merits and defects",
      intuition:
        "Mendeleev trusted the pattern so much that he left empty boxes for elements nobody had found yet, and even guessed their properties. Most of his guesses came true; a few elements still refused to sit neatly.",
      definition:
        "- **Mendeleev's periodic law:** the properties of elements are a periodic function of their **atomic masses**.\n" +
        "- He arranged the **63** elements known then by increasing atomic mass, and grouped them by the formulas of their **oxides and hydrides**. Vertical columns are **groups**, horizontal rows **periods**.\n" +
        "- **Merits:** he left **gaps** for undiscovered elements and named them eka-boron, eka-aluminium and eka-silicon; scandium, gallium and germanium were found later and fitted. The **noble gases**, found later, went into a new group without disturbing the order.\n" +
        "- **Defects:** **hydrogen** has no fixed place, as it is like both the alkali metals and the halogens; **isotopes** of an element have different masses but no separate places; atomic masses do not rise in a regular way, so he could not tell how many elements lay between two others.",
      table: {
        columns: ["Defect", "Why it is a problem"],
        rows: [
          { cells: ["Position of hydrogen", "It resembles both alkali metals (group 1) and halogens (group 17)"] },
          { cells: ["Isotopes", "Same element, different masses, yet one place"] },
          { cells: ["Irregular atomic masses", "The number of elements between two known ones could not be predicted"] },
        ],
      },
      practiceSet: [
        { prompt: "Which element was later found to fill the gap Mendeleev called eka-aluminium?", answer: "Gallium" },
        { prompt: "On what basis did Mendeleev arrange the elements?", answer: "Increasing atomic mass, with similar properties (formulas of oxides and hydrides)" },
        { prompt: "How many elements were known when Mendeleev made his table?", answer: "63" },
      ],
      pyqExampleId: "5939316f-cb6f-47df-81b0-44462f37722c",
      traps: [
        {
          title: "Oxygen or chlorine as the misfit",
          body: "Oxygen and chlorine sat properly in Mendeleev's table. The element with NO fixed place was HYDROGEN.",
        },
        {
          title: "Mendeleev used atomic number",
          body: "Mendeleev used ATOMIC MASS. Atomic number came later, in the modern periodic law.",
        },
      ],
    },
  ],
};
