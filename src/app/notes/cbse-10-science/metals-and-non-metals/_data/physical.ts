import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_MN_PHYSICAL_NOTE: SubtopicNote = {
  subtopicName: "Physical Properties of Metals and Non-metals",
  title: "Physical Properties of Metals and Non-metals",
  oneLineDefinition:
    "Metals are lustrous, hard, malleable, ductile, sonorous and good conductors of heat and electricity; non-metals are mostly the opposite, and both groups have well-known exceptions.",
  whyItMatters:
    "15 questions, eight of them from the board papers. The board asks which property lets copper be drawn into wires or used for utensils, which metal and non-metal are liquid at room temperature, and which metal is the poor conductor in a list. It also asks you to design an activity showing that metals conduct heat.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctsmn-physical",
      name: "Metals and non-metals compared",
      intuition:
        "Hit a metal sheet and it rings; beat it and it spreads into a thin sheet; pull it and it becomes a wire; touch it to a bulb circuit and the bulb glows. Try the same with sulphur or a piece of coal and it crumbles, stays dull and does not conduct.",
      definition:
        "- **Metallic lustre:** a freshly cut or rubbed metal surface shines.\n" +
        "- **Malleable:** can be beaten into thin sheets (gold and silver are the most malleable).\n" +
        "- **Ductile:** can be drawn into thin wires (gold is the most ductile; 1 g of gold gives a wire about 2 km long).\n" +
        "- **Conductors:** metals conduct heat and electricity; silver and copper are the best conductors of heat.\n" +
        "- **Sonorous:** metals make a ringing sound when struck, which is why school bells are made of metal.\n" +
        "- Metals are generally hard, with high melting points. Non-metals are solids or gases (bromine is a liquid), dull, brittle and poor conductors.\n" +
        "- Activity for heat: fix an aluminium or copper wire on a stand, stick a pin to its free end with wax and heat the wire near the clamp. The wax melts and the pin drops, and the wire itself does not melt.",
      table: {
        columns: ["Property", "Metals", "Non-metals"],
        rows: [
          { cells: ["Physical state", "Solids (mercury is a liquid)", "Solids or gases (bromine is a liquid)"] },
          { cells: ["Lustre", "Shiny", "Dull (iodine is lustrous)"] },
          {
            cells: ["Malleability and ductility", "Malleable and ductile", "Brittle"],
            pyqExampleId: "1a0c3098-508f-4c30-ae35-a93c6cb69a16",
          },
          { cells: ["Heat and electricity", "Good conductors", "Poor conductors (graphite conducts electricity)"] },
          { cells: ["Sound", "Sonorous", "Not sonorous"] },
          { cells: ["Oxides", "Basic (some amphoteric)", "Acidic or neutral"] },
        ],
      },
      practiceSet: [
        { prompt: "Explain the meanings of malleable and ductile.", answer: "Malleable: can be beaten into thin sheets. Ductile: can be drawn into thin wires." },
        { prompt: "Which property of metals lets copper be used for electric wires?", answer: "Ductility, together with good electrical conductivity" },
        { prompt: "Why are school bells made of metal?", answer: "Metals are sonorous: they ring when struck" },
      ],
      pyqExampleId: "3d9f0210-6f2f-4b59-82aa-2d5f0e65f0fa",
      traps: [
        {
          title: "Mixing up malleable and ductile",
          body: "Malleable is beaten into sheets; ductile is drawn into wires. Wires mean ductility.",
        },
        {
          title: "Calling every non-metal a non-conductor",
          body: "Graphite, a form of carbon, conducts electricity. It is the usual answer for a non-metal that conducts.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsmn-exceptions",
      name: "The exceptions",
      intuition:
        "The general rules have famous exceptions, and the board asks for them by name: a liquid metal, metals soft enough to cut with a knife, metals that melt in your hand, a lustrous non-metal and the hardest natural substance.",
      definition:
        "- **Mercury** is the only metal that is a liquid at room temperature; **bromine** is the only liquid non-metal.\n" +
        "- **Sodium, potassium and lithium** are so soft they can be cut with a knife, and have low densities and low melting points.\n" +
        "- **Gallium and caesium** melt if kept on the palm.\n" +
        "- **Lead and mercury** are comparatively poor conductors of heat.\n" +
        "- **Iodine** is a non-metal but lustrous. **Diamond**, a form of carbon, is the hardest natural substance, with a very high melting point. **Graphite** conducts electricity.",
      table: {
        columns: ["Asked for", "Answer"],
        rows: [
          {
            cells: ["Metal liquid at room temperature", "Mercury"],
            noteAmber: "Board 2024: the pair asked for is a metal and then a non-metal, so mercury and bromine, in that order.",
          },
          { cells: ["Non-metal liquid at room temperature", "Bromine"] },
          { cells: ["Metal cut with a knife", "Sodium, potassium, lithium"] },
          { cells: ["Metals that melt on the palm", "Gallium, caesium"] },
          {
            cells: ["Metal that is a poor conductor", "Lead (also mercury)"],
            pyqExampleId: "9424cd46-43c2-4572-917b-4efe5e909e01",
          },
          { cells: ["Best conductors of heat", "Silver, then copper"] },
          {
            cells: ["Metal of lowest density (of Li, Pb, Mg, Al)", "Lithium"],
            pyqExampleId: "5de1dc20-4814-49a7-b97b-270b67bd288a",
          },
          { cells: ["Lustrous non-metal", "Iodine"] },
          { cells: ["Non-metal that conducts; hardest substance", "Graphite; diamond"] },
        ],
      },
      practiceSet: [
        { prompt: "Give an example of a metal which is a liquid at room temperature.", answer: "Mercury" },
        { prompt: "Give an example of a metal which can be easily cut with a knife.", answer: "Sodium (or potassium, lithium)" },
        { prompt: "Give an example of a metal which is a poor conductor of heat.", answer: "Lead (or mercury)" },
      ],
      pyqExampleId: "994b350d-f227-49e0-a5a9-2bb3381cb436",
      traps: [
        {
          title: "Reversing the order in a pair",
          body: "When the question says a metal and a non-metal respectively, the metal comes first: mercury, then bromine.",
        },
        {
          title: "Naming iodine as the liquid non-metal",
          body: "Iodine is a solid; it is the lustrous non-metal. The liquid non-metal is bromine.",
        },
      ],
    },
  ],
};
