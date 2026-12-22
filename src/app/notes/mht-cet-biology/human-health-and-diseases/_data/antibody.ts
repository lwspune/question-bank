import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_HH_ANTIBODY_NOTE: SubtopicNote = {
  subtopicName: "Structure of Antibody",
  title: "Structure of an antibody: chains, regions, paratope and epitope",
  oneLineDefinition:
    "The Y shaped antibody of two heavy and two light chains, its variable and constant regions, the paratope that binds an antigen and the epitope it binds to.",
  whyItMatters:
    "2 questions, both from the 2026 papers. 25 April Shift II asked what a paratope is, and 22 April Shift I asked which regions build the antigen binding site. Both turn on one picture of the Y and its tips.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbhhan-structure",
      name: "Chains, regions and binding sites of an antibody",
      intuition:
        "Picture a capital Y made of four strings. Two long strings (heavy chains) run the whole length; two short ones (light chains) lie along the arms. The very tips of the arms differ from one antibody to the next, and that is where the antigen fits, like a key in a lock.",
      definition:
        "- Antibodies (immunoglobulins) are **glycoproteins** made by plasma cells.\n" +
        "- Each is a **Y shaped** molecule of **four polypeptide chains**: **two heavy (H)** and **two light (L)** chains, held together by **disulphide (S S) bonds**. The bend where the arms meet the stem is the **hinge**.\n" +
        "- Every chain has a **variable region** at the tip of the arm and a **constant region** along the rest.\n" +
        "- The **antigen binding site** at each arm tip is formed by the **variable regions of one light and one heavy chain together**. This site is the **paratope**.\n" +
        "- The part of the antigen that the paratope binds is the **antigenic determinant**, the **epitope**. The bound pair is the **antigen antibody complex**; its study is **serology**.\n" +
        "- Most antibodies carry **two binding sites**, so they are **bivalent**. Small changes in the variable regions make each antibody specific to one antigen.\n" +
        "- The five classes are IgG, IgA, IgM, IgD and IgE.",
      table: {
        columns: ["Term", "Meaning", "Belongs to"],
        rows: [
          { cells: ["Heavy chain", "Long chain, two per antibody", "Antibody"] },
          { cells: ["Light chain", "Short chain, two per antibody", "Antibody"] },
          { cells: ["Variable region", "Tip of each arm; differs between antibodies", "Both light and heavy chains"] },
          {
            cells: ["Paratope", "Antigen binding site", "Antibody"],
            pyqExampleId: "310e2681-995c-492a-8b62-2466416143d2",
          },
          { cells: ["Epitope", "Antigenic determinant, the part that is bound", "Antigen"] },
        ],
      },
      pyqExampleId: "75acf8cf-5e07-4980-a45d-02480e1c0a9c",
      selfCheckExample: {
        prompt: "An antibody molecule is treated so that all its disulphide bonds break. How many separate polypeptide chains are set free, and of what kinds?",
        steps: [
          "The four chains of an antibody are held together by disulphide bonds.",
          "Breaking them releases every chain.",
          "There are two heavy and two light chains.",
        ],
        answer: "Four chains: two heavy and two light.",
      },
      practiceSet: [
        { prompt: "What is the epitope?", answer: "The antigenic determinant: the part of the antigen that the antibody binds" },
        { prompt: "Which bonds hold the four chains of an antibody together?", answer: "Disulphide (S S) bonds" },
        { prompt: "Why is a typical antibody called bivalent?", answer: "It has two antigen binding sites" },
        { prompt: "What is the study of antigen antibody reactions called?", answer: "Serology" },
      ],
      traps: [
        {
          title: "Paratope is on the antibody, epitope is on the antigen",
          body: "**Para**tope = the antibody's binding site. **Epi**tope = the antigenic determinant it grips. The options offer both, plus \"antigen antibody complex\", so fix which molecule each one sits on.",
        },
        {
          title: "Variable regions of both chains, not one",
          body: "The binding site needs the **variable region of a light chain and of a heavy chain together**. Options naming the variable and constant regions of only one chain, or the constant regions, are wrong: constant regions do not touch the antigen.",
        },
      ],
    },
  ],
};
