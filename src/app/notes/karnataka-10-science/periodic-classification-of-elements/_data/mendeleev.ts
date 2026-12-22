import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_PC_MENDELEEV_NOTE: SubtopicNote = {
  subtopicName: "Mendeleev's Periodic Table",
  title: "Mendeleev's Periodic Table and Its Limitations",
  oneLineDefinition:
    "Mendeleev arranged the 63 elements known in his time by increasing atomic mass and similar properties, left gaps for elements still to be found, but could not give hydrogen or isotopes a fixed place.",
  whyItMatters:
    "1 question: a 2024 MCQ on one limitation of Mendeleev's table, with options that mix in the limits of Newlands' octaves. Learn which limitation belongs to which scientist.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktspc-limits",
      name: "Mendeleev's law, his merits and his limitations",
      intuition:
        "Mendeleev was like a person filling a seating chart at a wedding by family. When no relative had arrived for a chair, he kept the chair empty and said someone would come. Some guests, like hydrogen, belonged to two families at once and never got a fixed chair.",
      definition:
        "- **Mendeleev's periodic law:** the properties of elements are a **periodic function of their atomic masses**.\n" +
        "- He arranged the **63** elements then known by increasing atomic mass, and put elements with similar properties (as shown by their oxides and hydrides) in the same group.\n" +
        "- **Merits:** he left **gaps** for undiscovered elements and predicted their properties. Eka-boron, eka-aluminium and eka-silicon were later found as **scandium, gallium and germanium**. The **noble gases**, found later, fitted in as a **new group** without disturbing the table.\n" +
        "- **Limitation 1, hydrogen:** it has no fixed place, since it is like the alkali metals in some ways and like the halogens in others.\n" +
        "- **Limitation 2, isotopes:** isotopes of one element have different atomic masses but get no separate places.\n" +
        "- **Limitation 3, order of mass:** atomic masses do not always increase along the table: cobalt (58.9) is placed before nickel (58.7).\n" +
        "- **Not Mendeleev's:** \"worked only up to calcium\" and \"suited only light elements\" are the limits of **Newlands' law of octaves**.",
      table: {
        columns: ["Limitation", "What goes wrong"],
        rows: [
          { cells: ["Position of hydrogen", "Resembles both alkali metals and halogens, so no fixed place"], pyqExampleId: "bfc7b2b7-0123-4a4c-8fcf-5c9538a16cb2", noteAmber: "Board 2024 asked: one limitation of Mendeleev's periodic table" },
          { cells: ["Isotopes", "Different atomic masses, yet no separate places"] },
          { cells: ["Order of atomic mass", "Cobalt (58.9) comes before nickel (58.7)"] },
        ],
      },
      practiceSet: [
        { prompt: "On what basis did Mendeleev arrange the elements?", answer: "Increasing atomic mass and similarity in properties" },
        { prompt: "Which element was found to fill the place of eka-silicon?", answer: "Germanium" },
        { prompt: "Whose classification worked well only up to calcium?", answer: "Newlands' (law of octaves)" },
      ],
      pyqExampleId: "bfc7b2b7-0123-4a4c-8fcf-5c9538a16cb2",
      traps: [
        {
          title: "Newlands' limits given to Mendeleev",
          body: "\"Only up to calcium\" and \"only for light elements\" belong to Newlands' octaves. Mendeleev's limitations are hydrogen, isotopes and the order of atomic masses.",
        },
        {
          title: "Noble gases as a flaw",
          body: "The noble gases were found after Mendeleev, and they fitted in as a separate group without disturbing his table. This is counted as a strength.",
        },
        {
          title: "Atomic number for Mendeleev",
          body: "Mendeleev used atomic MASS. Atomic number is the basis of the modern periodic law.",
        },
      ],
    },
  ],
};
