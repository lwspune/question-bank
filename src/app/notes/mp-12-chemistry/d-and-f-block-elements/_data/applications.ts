import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_DF_APPLICATIONS_NOTE: SubtopicNote = {
  subtopicName: "Some Applications of d- and f-Block Elements",
  title: "Uses of d- and f-Block Elements",
  oneLineDefinition:
    "Iron and steel are the main construction materials, transition metals and their compounds catalyse key industrial reactions, and mischmetall, a lanthanoid and iron alloy, is used for bullets, shells and lighter flints.",
  whyItMatters:
    "1 question: a 2025 written question (an OR choice) asks any two applications of d- and f-block elements.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcdf-industry-uses",
      name: "Industrial uses and catalysts",
      intuition:
        "Strong, hard metals, many oxidation states and surfaces that hold reacting molecules: the properties studied in this chapter are exactly what make these elements useful in industry.",
      definition:
        "- **Construction:** iron and steels, made with alloying metals such as Cr, Mn and Ni.\n" +
        "- **Catalysts:** V₂O₅ for the oxidation of SO₂ in making sulphuric acid; iron in the Haber process for ammonia; nickel for the hydrogenation of fats; TiCl₄ with Al(CH₃)₃, the Ziegler catalyst, for polythene.\n" +
        "- **Other compounds:** MnO₂ in dry battery cells, TiO₂ in the pigment industry; Zn and Ni/Cd in batteries.\n" +
        "- **Coinage metals:** Cu, Ag and Au of group 11.\n" +
        "- **f-block:** mischmetall, about 95% lanthanoid metal and 5% iron with traces of S, C, Ca and Al, is used in a magnesium-based alloy for bullets and shells, and in lighter flints.\n" +
        "- For \"any two applications of d- and f-block elements\", give one of each block, each with its use.",
      table: {
        columns: ["Substance", "Use"],
        rows: [
          { cells: ["Iron and steel", "Most important construction materials"] },
          {
            cells: ["V₂O₅", "Catalyst for the oxidation of SO₂ in the manufacture of sulphuric acid"],
            noteAmber: "Board 2025 asked any two applications of d- and f-block elements.",
          },
          { cells: ["Iron", "Catalyst in the Haber process for ammonia"] },
          { cells: ["Nickel", "Catalyst for the hydrogenation of fats"] },
          { cells: ["TiCl₄ with Al(CH₃)₃", "Ziegler catalyst for making polythene"] },
          { cells: ["MnO₂", "Dry battery cells"] },
          { cells: ["Mischmetall", "Magnesium-based alloy for bullets and shells; lighter flints"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the catalyst used in the Haber process.", answer: "Iron" },
        { prompt: "What is mischmetall used for?", answer: "In a magnesium-based alloy for bullets and shells, and in lighter flints" },
        { prompt: "Which oxide catalyses the oxidation of SO₂ in the manufacture of sulphuric acid?", answer: "V₂O₅ (vanadium pentoxide)" },
      ],
      pyqExampleId: "5bc324d7-3146-410c-9a72-db5458e2c64d",
      traps: [
        {
          title: "Naming only d-block uses",
          body: "The question says d- AND f-block. Give at least one f-block use, such as mischmetall, beside a d-block one.",
        },
        {
          title: "Calling mischmetall a pure metal",
          body: "It is an ALLOY: about 95% lanthanoid metal and 5% iron, with traces of S, C, Ca and Al.",
        },
      ],
    },
  ],
};
