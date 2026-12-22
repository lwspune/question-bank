import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_MN_PHYSICAL_NOTE: SubtopicNote = {
  subtopicName: "Physical Properties of Metals and Non-metals",
  title: "Physical Properties of Metals and Non-metals",
  oneLineDefinition:
    "Metals shine, flatten into sheets, stretch into wires, ring when struck and carry heat and electricity; each everyday use of a metal is explained by one or two of these properties.",
  whyItMatters:
    "1 question: the 2025 paper asked two reasons together, why gold is used to make jewellery and why ionic compounds in the solid state do not conduct electricity. The second reason is taught again with ionic compounds. A give-reason answer names the property and links it to the use.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsmn-use-reasons",
      name: "Properties that explain a metal's use",
      intuition:
        "Ask why a thing is made of a certain metal and the answer is always a property. Cooking pans need a metal that carries heat; electric wires need one that stretches into wire and carries current; a temple bell needs one that rings. Learn the property beside the use.",
      definition:
        "- **Lustre:** a freshly cut or polished metal surface shines.\n" +
        "- **Malleable:** can be hammered into thin sheets. **Ductile:** can be pulled into thin wires. Gold and silver are the most malleable metals, and gold is the most ductile.\n" +
        "- **Conductors:** metals let heat and electricity pass. Silver and copper are the best conductors of heat; lead and mercury are poor ones.\n" +
        "- **Sonorous:** metals make a ringing sound when hit.\n" +
        "- **Gold** also does not react with air or water, so it does not lose its shine.\n" +
        "- Non-metals are usually dull, brittle and poor conductors. Exceptions: iodine is shiny, graphite conducts electricity, and diamond is the hardest natural substance.",
      table: {
        columns: ["Use", "Property behind it"],
        rows: [
          { cells: ["Gold for ornaments", "Shines, very malleable and ductile, and keeps its shine because it does not react with air or water"], pyqExampleId: "61e26a1b-ab2e-4b58-b085-148bd94e7dea", noteAmber: "Asked as a give-reason in 2025" },
          { cells: ["Copper and aluminium for electric wires", "Ductile and good conductors of electricity"] },
          { cells: ["Iron, aluminium and copper for cooking vessels", "Good conductors of heat with high melting points"] },
          { cells: ["Aluminium foil for wrapping food", "Malleable, so it rolls into very thin sheets"] },
          { cells: ["Metal for school bells", "Sonorous: it rings when struck"] },
          { cells: ["Graphite for electrodes", "The one non-metal that conducts electricity"] },
        ],
      },
      practiceSet: [
        { prompt: "Give a reason: electric wires are made of copper.", answer: "Copper is ductile, so it draws into thin wires, and it is a good conductor of electricity" },
        { prompt: "Give a reason: cooking pans are made of aluminium.", answer: "Aluminium is a good conductor of heat and has a high melting point" },
        { prompt: "Name a non-metal that shines.", answer: "Iodine" },
      ],
      pyqExampleId: "61e26a1b-ab2e-4b58-b085-148bd94e7dea",
      traps: [
        {
          title: "Naming one property only",
          body: "A give-reason answer for jewellery needs more than \"gold is shiny\". Add that it is malleable and ductile, so it is easily shaped, and that it does not react with air or water, so the shine lasts.",
        },
        {
          title: "Malleable and ductile swapped",
          body: "Malleable is about SHEETS (beaten flat). Ductile is about WIRES (pulled long). Writing \"copper is malleable\" as the reason for wires loses the mark.",
        },
        {
          title: "Copper as the best heat conductor",
          body: "Silver conducts heat best; copper comes next. Lead and mercury are the poor conductors among metals.",
        },
      ],
    },
  ],
};
