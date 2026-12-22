import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_MN_PHYSICAL_NOTE: SubtopicNote = {
  subtopicName: "Physical Properties of Metals and Non-metals",
  title: "Physical Properties of Metals and Non-metals",
  oneLineDefinition:
    "Metals are lustrous, hard, malleable, ductile and good conductors of heat and electricity, non-metals mostly are not, and a short list of elements breaks these rules.",
  whyItMatters:
    "6 questions, the most of any page in this chapter, nearly all one mark. The papers asked the most ductile metal (2026) and the more ductile of gold and iron (2025), the best conductor of heat (2024), the liquid non-metal (2024) and the hardest of iodine, diamond and sodium (2023). The 2024 paper also asked for a drawing of the set-up that shows metals conduct electricity.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtsmn-metal-traits",
      name: "Properties that mark a metal",
      intuition:
        "Think of a steel tumbler, a copper wire and a gold chain. They shine, they bend instead of breaking, they can be pulled into wires or beaten flat, a hot tea makes the tumbler hot, and wires carry current. Those everyday facts are the physical properties of metals.",
      definition:
        "- **Metallic lustre:** metals in the pure state have a shining surface.\n" +
        "- **Malleability:** metals can be beaten into thin sheets. Gold and silver are the most malleable.\n" +
        "- **Ductility:** metals can be drawn into thin wires. Gold is the most ductile metal; a wire about 2 km long can be drawn from one gram of gold.\n" +
        "- **Conduction:** metals are good conductors of heat and electricity. Silver and copper are the best conductors of heat; lead and mercury are comparatively poor.\n" +
        "- **Sonorous:** metals make a ringing sound when struck. Most metals are hard and have high melting points.",
      table: {
        columns: ["Property", "Meaning", "Metal that shows it best"],
        rows: [
          { cells: ["Ductility", "Can be drawn into thin wires", "Gold"] },
          { cells: ["Malleability", "Can be beaten into thin sheets", "Gold and silver"] },
          {
            cells: ["Conduction of heat", "Lets heat pass through quickly", "Silver and copper"],
            pyqExampleId: "113016cd-c5ab-4522-9754-0c8d5a2e0021",
            noteAmber: "Board 2024 asked the best conductor of heat among copper, lead, mercury and zinc: copper.",
          },
          { cells: ["Conduction of electricity", "Lets current pass through", "Silver and copper"] },
        ],
      },
      practiceSet: [
        { prompt: "Aluminium is beaten into thin foil for wrapping food. Name the property used.", answer: "Malleability" },
        { prompt: "Name two metals that are comparatively poor conductors of heat.", answer: "Lead and mercury" },
        { prompt: "Why are school bells made of metal?", answer: "Metals are sonorous: they ring when struck" },
      ],
      pyqExampleId: "ec872211-fd37-435f-b8d3-e8d63014bb90",
      traps: [
        {
          title: "Mixing up ductile and malleable",
          body: "Ductile is wire (think of a duct, a long pipe). Malleable is sheet, beaten with a mallet. Gold leads both lists.",
        },
        {
          title: "Naming silver alone for heat",
          body: "When the choices are copper, lead, mercury and zinc, silver is not on the list. Pick copper; lead and mercury are the poor conductors.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtsmn-bulb-test",
      name: "Testing whether a material conducts electricity",
      intuition:
        "A bulb lights only when current flows all the way round a circuit. Leave a gap in the circuit and hold a strip of the material across it. If the bulb glows, the strip has carried the current, so it is a conductor.",
      definition:
        "- **Set-up:** a cell (battery), a bulb and a switch joined by connecting wires, ending in two crocodile clips with a gap between them.\n" +
        "- Hold the metal strip or wire between the two clips and close the switch.\n" +
        "- **Result:** the bulb glows, so current passes through the metal. Metals are good conductors of electricity.\n" +
        "- Repeat with a non-metal such as sulphur: the bulb does not glow. Graphite, a non-metal, is the exception: the bulb glows.\n" +
        "- Label the cell, bulb, switch, wires, clips and the metal on the drawing.",
      formula: {
        label: "The circuit in words",
        latex: "\\text{cell} \\rightarrow \\text{switch} \\rightarrow \\text{bulb} \\rightarrow \\text{clip} \\rightarrow \\text{test strip} \\rightarrow \\text{clip} \\rightarrow \\text{cell}",
      },
      authoredExample: {
        prompt: "A student puts a pencil lead (graphite) and then a piece of rubber between the clips of a bulb circuit. What will happen in each case, and what does it show?",
        steps: [
          "Graphite: the bulb glows. Graphite is a non-metal, but it conducts electricity.",
          "Rubber: the bulb does not glow. Rubber does not let current pass.",
          "So the bulb test sorts conductors from non-conductors, and graphite is a non-metal that conducts.",
        ],
        answer: "The bulb glows with graphite and stays off with rubber; graphite conducts though it is a non-metal",
      },
      selfCheckExample: {
        prompt: "Why are electric wires made of copper but covered with plastic?",
        steps: [
          "Copper is a good conductor, so it carries the current.",
          "Plastic does not conduct, so the cover keeps the current from reaching our hands.",
        ],
        answer: "Copper conducts the current; the plastic cover does not conduct and keeps us safe",
      },
      practiceSet: [
        { prompt: "Will the bulb glow if a strip of sulphur is held between the clips? Give a reason.", answer: "No. Sulphur is a non-metal and does not conduct electricity" },
        { prompt: "Name a non-metal that conducts electricity.", answer: "Graphite, a form of carbon" },
        { prompt: "What part of the circuit is used to close and open it?", answer: "The switch" },
      ],
      pyqExampleId: "23e75ea0-6727-4320-bb6e-7299a8ae24f1",
      traps: [
        {
          title: "A drawing with no labels",
          body: "The set-up question is marked for the parts. Name the cell, bulb, switch, clips and the metal strip, or the marks go.",
        },
        {
          title: "Forgetting graphite",
          body: "'All non-metals are bad conductors' is wrong. Graphite conducts electricity.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsmn-exceptions",
      name: "Exceptions to the rules",
      intuition:
        "The general rules for metals and non-metals hold for most elements, and examiners love the few that break them. Learn these as a short list: one liquid metal, one liquid non-metal, one shiny non-metal, the hardest substance and the soft metals.",
      definition:
        "- **Mercury** is the only metal that is a liquid at room temperature.\n" +
        "- **Bromine** is the only non-metal that is a liquid at room temperature. Other non-metals are solids or gases.\n" +
        "- **Iodine** is a non-metal but it is lustrous.\n" +
        "- **Diamond**, an allotrope of carbon, is the hardest natural substance known. **Graphite**, another allotrope, conducts electricity.\n" +
        "- **Sodium and potassium** are so soft that they can be cut with a knife; gallium and caesium melt on the palm.",
      table: {
        columns: ["Element", "Usual rule", "How it breaks the rule"],
        rows: [
          { cells: ["Mercury", "Metals are solids", "Liquid at room temperature"] },
          { cells: ["Bromine", "Non-metals are solids or gases", "Liquid at room temperature"] },
          { cells: ["Iodine", "Non-metals are dull", "Shiny (lustrous)"] },
          {
            cells: ["Diamond (carbon)", "Non-metals are soft", "The hardest natural substance"],
            pyqExampleId: "4382db5d-6729-4c2c-94b5-21d4ede5fcc8",
            noteAmber: "Board 2023 asked the hardest of iodine, diamond and sodium: diamond.",
          },
          { cells: ["Sodium, potassium", "Metals are hard", "Soft enough to cut with a knife"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the only metal that is a liquid at room temperature.", answer: "Mercury" },
        { prompt: "Name a non-metal that has lustre.", answer: "Iodine" },
        { prompt: "Name two metals that can be cut with a knife.", answer: "Sodium and potassium" },
      ],
      pyqExampleId: "59bb806f-03f3-4e21-9d4e-9cc679ae6837",
      traps: [
        {
          title: "Mercury and bromine swapped",
          body: "Mercury is the liquid METAL; bromine is the liquid NON-METAL. A question that lists only non-metals wants bromine.",
        },
        {
          title: "Calling sodium hard",
          body: "Sodium is a metal, but it is soft enough to cut with a knife. Diamond, a non-metal, is the hardest.",
        },
      ],
    },
  ],
};
