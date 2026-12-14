import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_EM_FARM_NOTE: SubtopicNote = {
  subtopicName: "Maharashtra Agriculture and Cooperation",
  title: "Maharashtra Agriculture and Cooperation",
  oneLineDefinition:
    "Maharashtra's farm policies and missions, its rank in livestock and organic output, the social roots of its farm problems, and the audit of cooperative societies under the 1960 Act.",
  whyItMatters:
    "Eight questions in the bank: six on the state's agriculture and farm bodies, two on its agriculture department and cooperative audit.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgemfa-agriculture",
      name: "Farming, livestock and cooperatives",
      intuition: "Maharashtra is strong in organic farming (सेंद्रिय शेती) but only mid-table in livestock (पशुधन).",
      definition:
        "- Maharashtra declared its **organic farming policy** in **January 2013** and launched **Krishi Sanjeevani Yojana** in **2011**. It ranks **second** in India in organic output, with a **27 per cent** share (Economic Survey 2023-24).\n" +
        "- The state's **Blue Revolution Mission** was declared in **2017**.\n" +
        "- In the **2019 livestock census** Maharashtra ranked **seventh**.\n" +
        "- **Fragmentation of farmland** is the most **social** of its farm problems, since it comes from inheritance.\n" +
        "- Audit of cooperative societies (सहकारी संस्था) under the **Maharashtra Co-operative Act 1960** checks the books and the working; fixing liability and penalising directors is not its purpose.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Organic policy Jan 2013; Krishi Sanjeevani 2011; World Bank programme", "First two correct"], pyqExampleId: "fc68742b-970c-4225-a358-0aca3b7e76de" },
          { cells: ["Year Maharashtra declared the Blue Revolution Mission", "2017"], pyqExampleId: "0a6bce34-91de-4ee9-804d-c7b5e738cd9b" },
          { cells: ["Maharashtra's rank in livestock, 2019 census", "Seventh"], pyqExampleId: "4fa68b2f-572e-4d55-8d83-ecc78161132d" },
          { cells: ["The most social farm problem", "Fragmentation of farmland"], pyqExampleId: "a3eb3a44-7a0f-4f29-85fd-7216d2867c2d" },
          { cells: ["Rank in organic production with a 27% share", "Second"], pyqExampleId: "998b2f53-0d2e-4013-8b22-532b0ef66ef6" },
          { cells: ["Department 1881; office at Mukundnagar; Krushi Bhushan in a former CM's name", "Only the third"], pyqExampleId: "f09134a8-c554-413b-bf7b-7586b4090b15" },
          { cells: ["Not a purpose of cooperative audit", "Making directors liable and penalising them"], pyqExampleId: "c2afd8e3-4df4-4c74-8484-ca2d5f120816" },
        ],
      },
      pyqExampleId: "998b2f53-0d2e-4013-8b22-532b0ef66ef6",
      selfCheckExample: {
        prompt: "Why is fragmentation of farmland called a social problem?",
        steps: ["It is not caused by weather or money.", "Land is split among heirs in every generation."],
        answer: "Because it comes from the custom and law of inheritance.",
      },
      practiceSet: [{ prompt: "Where does Maharashtra rank in organic farm production?", answer: "Second, with a 27 per cent share" }],
      traps: [
        {
          title: "Second, not first",
          body: "Maharashtra is **second** in organic output; 'first' is the decoy.",
        },
        {
          title: "Audit does not punish",
          body: "A cooperative **audit** finds errors and checks compliance; penalising directors is a separate legal step.",
        },
      ],
    },
  ],
};
