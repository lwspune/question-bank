import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_MN_IONIC_NOTE: SubtopicNote = {
  subtopicName: "Ionic Compounds and their Properties",
  title: "Electrovalent (Ionic) Compounds",
  oneLineDefinition:
    "A metal atom hands electrons to a non-metal atom, the two become ions of opposite charge, and the pull between them makes an electrovalent compound with its own set of properties.",
  whyItMatters:
    "1 question: \"What is an electrovalent compound?\" (2026). Two marks go to the meaning (electron transfer from a metal to a non-metal) and an example; the electron arrangements make the answer complete.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtsmn-electron-giving",
      name: "Electrovalent compounds: formation and properties",
      intuition:
        "Calcium has two electrons more than a stable arrangement and chlorine has one electron too few. So one calcium atom gives one electron to each of two chlorine atoms. All three now have full outer shells, but calcium is positive and each chlorine is negative, and opposite charges hold on to each other tightly.",
      definition:
        "- **Electrovalent (ionic) compound:** a compound formed by the transfer of electrons from a metal to a non-metal.\n" +
        "- The metal loses electrons and becomes a **cation** (positive ion). The non-metal gains them and becomes an **anion** (negative ion). Each ion gets the arrangement of a noble gas.\n" +
        "- The strong force of attraction between the oppositely charged ions is the **ionic (electrovalent) bond**.\n" +
        "- **Properties:** hard solids that break into pieces under pressure; high melting and boiling points; soluble in water but not in kerosene or petrol; they conduct electricity when melted or dissolved in water, because the ions can then move.",
      formula: {
        label: "Calcium chloride by electron transfer",
        latex: "\\text{Ca} \\rightarrow \\text{Ca}^{2+} + 2e^-;\\quad 2\\text{Cl} + 2e^- \\rightarrow 2\\text{Cl}^-;\\quad \\text{Ca}^{2+} + 2\\text{Cl}^- \\rightarrow \\text{CaCl}_2",
      },
      authoredExample: {
        prompt: "Show how calcium chloride forms. Calcium (atomic number 20) is 2, 8, 8, 2 and chlorine (atomic number 17) is 2, 8, 7.",
        steps: [
          "Calcium loses its two outer electrons: \\(\\text{Ca} \\rightarrow \\text{Ca}^{2+} + 2e^-\\). It is now 2, 8, 8, like argon.",
          "Each chlorine atom needs one electron, so two chlorine atoms take the two: \\(2\\text{Cl} + 2e^- \\rightarrow 2\\text{Cl}^-\\). Each is now 2, 8, 8.",
          "One Ca²⁺ and two Cl⁻ attract each other: \\(\\text{Ca}^{2+} + 2\\text{Cl}^- \\rightarrow \\text{CaCl}_2\\).",
          "Charges: +2 and 2 × (−1) add up to zero, so the compound is neutral.",
        ],
        answer: "Ca gives one electron to each of two Cl atoms; Ca²⁺ and 2Cl⁻ form CaCl₂",
      },
      selfCheckExample: {
        prompt: "Show the formation of calcium oxide. Calcium is 2, 8, 8, 2 and oxygen (atomic number 8) is 2, 6.",
        steps: [
          "Calcium loses two electrons: \\(\\text{Ca} \\rightarrow \\text{Ca}^{2+} + 2e^-\\) (now 2, 8, 8).",
          "Oxygen gains two electrons: \\(\\text{O} + 2e^- \\rightarrow \\text{O}^{2-}\\) (now 2, 8).",
          "The ions attract: \\(\\text{Ca}^{2+} + \\text{O}^{2-} \\rightarrow \\text{CaO}\\). Charges +2 and −2 add up to zero.",
        ],
        answer: "Ca gives two electrons to O; Ca²⁺ and O²⁻ form CaO",
      },
      practiceSet: [
        { prompt: "In an electrovalent compound, which atom loses electrons, the metal or the non-metal?", answer: "The metal" },
        { prompt: "Why does molten calcium chloride conduct electricity while the solid does not?", answer: "In the melt the ions are free to move; in the solid they are held in place" },
        { prompt: "Name a liquid in which ionic compounds do not dissolve.", answer: "Kerosene (also petrol)" },
      ],
      pyqExampleId: "93a223b9-1976-453b-ba20-7f3da965693a",
      traps: [
        {
          title: "Electrons going the wrong way",
          body: "The METAL gives electrons and becomes positive; the NON-METAL takes them and becomes negative. Writing Cl⁺ or Ca²⁻ loses the mark.",
        },
        {
          title: "\"Sharing\" instead of \"transfer\"",
          body: "Sharing electrons makes a covalent compound. An electrovalent compound is made by the TRANSFER of electrons. Use that word in the definition.",
        },
        {
          title: "A definition with no example",
          body: "A 2-mark \"What is\" answer needs an example with it, such as calcium chloride, CaCl₂, with the ions Ca²⁺ and Cl⁻.",
        },
      ],
    },
  ],
};
