import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_PD_THINKERS_NOTE: SubtopicNote = {
  subtopicName: "Growth, Development and Its Thinkers",
  title: "Growth, Development and Its Thinkers",
  oneLineDefinition:
    "How growth differs from development, and which economist said what: Nurkse's vicious circle, balanced growth, Schumpeter, Myrdal's spread and backwash effects, Higgins, Goulet and Kindleberger.",
  whyItMatters:
    "Ten questions in the bank, each matching an idea about growth or development to the economist behind it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscspdth-thinkers",
      name: "Ideas and their authors",
      intuition: "Pin each quotation or theory to one name; the options swap the names around.",
      definition:
        "- **Kindleberger**: economic growth is an increase in **output only**; development adds structural change. **Schumpeter**: development is a **discontinuous, spontaneous** change in the stationary state, growth a **gradual** one.\n" +
        "- **Ragnar Nurkse**: 'a country is poor because it is poor' (the **vicious circle of poverty**). **Balanced growth** needs balance among **all sectors** of the economy.\n" +
        "- **Gunnar Myrdal**: the state should **strengthen spread effects** and **neutralise backwash effects**. **Higgins**: population growth motivates **autonomous investment** in **developed** countries.\n" +
        "- **Goulet** (with Sen): the core values of development are **sustenance, self-esteem and freedom**, with capabilities and entitlements.\n" +
        "- **Robert McNamara**: about **40 per cent** of the developing world gained nothing from growth in the 1950s and 1960s.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Balanced growth rate aims at", "Equal growth of income, output and natural resources"], pyqExampleId: "02a0c8ae-2e33-4ce8-bc6e-5996c0c2fce1" },
          { cells: ["Balanced growth theory needs balance between", "All sectors of the economy"], pyqExampleId: "6524791a-b07c-4c79-9fd1-7ecabab6d75c" },
          { cells: ["Core values of development (Sen and Goulet)", "Sustenance, self-esteem, freedom, capabilities, entitlement"], pyqExampleId: "acf0af21-473a-40a7-bc95-91a83cd474be" },
          { cells: ["'Economic growth is the increase in output only'", "Kindleberger"], pyqExampleId: "f50900c7-90ca-4580-9f84-c85573ef917c" },
          { cells: ["'About 40% of the developing world did not benefit from growth'", "Robert McNamara"], pyqExampleId: "410a5570-c27b-40ca-8426-fbc768a35e40" },
          { cells: ["Higgins: population growth can be", "A motivator of autonomous investment in developed countries"], pyqExampleId: "2ec56991-7249-4df9-8aa1-a6dae753f33c" },
          { cells: ["Myrdal's role for government", "Effect spread effects by neutralising backwash"], pyqExampleId: "292e6345-21d6-4992-9d63-28d0098047cb" },
          { cells: ["Schumpeter: development discontinuous; growth gradual", "Both correct"], pyqExampleId: "9756c070-2ea9-4120-a62b-54804dae8800" },
          { cells: ["'A country is poor, because it is poor'", "Ragnar Nurkse"], pyqExampleId: "670fb439-40e5-423b-9258-ad2aacdd207d" },
        ],
      },
      pyqExampleId: "9756c070-2ea9-4120-a62b-54804dae8800",
      selfCheckExample: {
        prompt: "Whose idea is the 'vicious circle of poverty'?",
        steps: ["Low income means low saving and low investment.", "That keeps income low, closing the circle."],
        answer: "Ragnar Nurkse.",
      },
      practiceSet: [{ prompt: "What did Myrdal want the government to neutralise?", answer: "Backwash effects" }],
      traps: [
        {
          title: "Spread up, backwash down",
          body: "Myrdal wanted **spread** effects strengthened and **backwash** effects neutralised, never the other way.",
        },
        {
          title: "Growth is the narrow one",
          body: "**Growth** is more output; **development** adds structural and social change.",
        },
      ],
    },
  ],
};
