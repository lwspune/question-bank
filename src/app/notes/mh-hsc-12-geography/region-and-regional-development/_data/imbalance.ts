import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_RR_IMBALANCE_NOTE: SubtopicNote = {
  subtopicName: "Regional Imbalance and Its Causes",
  title: "Regional Imbalance and Its Causes in India",
  oneLineDefinition:
    "Why some parts of India develop faster than others: the physical and human causes of regional imbalance, and why the Himalayan states lag behind.",
  whyItMatters:
    "Five questions, four from board papers: a note on the causes of regional imbalance every year (2024, 2025, 2026) and regional development against regional imbalance (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgrr-imbalance-causes",
      name: "Causes of regional imbalance",
      intuition:
        "Regions with minerals, ports and flat land pull ahead; regions of hills, forests and floods fall behind, and investment follows the leaders.",
      definition:
        "**Balanced regional development** is a policy to redress inequalities between regions and raise living standards at a **uniform rate**. In India levels of development differ between sub-regions: this is **regional imbalance**.\n\n" +
        "**Physical causes**: location, relief, altitude, availability of resources, accessibility.\n" +
        "- States in **difficult terrain** of hills and dense forests, such as **Himachal Pradesh, Uttarakhand** and the **north-eastern states**, lag behind.\n" +
        "- Regions with **ports and airports** have an advantage.\n" +
        "- **Adverse climate** and disasters like **floods and cyclones** lower farm productivity and hold back industry.\n\n" +
        "**Human causes**: skilled labour, technology, transport, access to markets, communication, power, banking and insurance.\n\n" +
        "**Private investment** concentrates where basic infrastructure already exists, which widens the gap.",
      table: {
        columns: ["Basis", "Regional development", "Regional imbalance"],
        rows: [
          { cells: ["Meaning", "All regions developed simultaneously", "Unequal development between regions"], pyqExampleId: "d40a844a-49ad-422a-b8c1-e1fd75ece47b" },
          { cells: ["Resources", "Natural and human resources used fully", "Some regions lack resources or access"] },
          { cells: ["Result", "Uniform rise in living standards", "Some regions lag behind"] },
        ],
      },
      pyqExampleId: "3c142207-357e-469b-8451-3ee767ee539c",
      selfCheckExample: {
        prompt: "Why is development not seen in the Himalayan region?",
        steps: ["Think of its terrain, forests and access."],
        answer: "Its difficult terrain of hills and dense forests makes transport, industry and farming hard, so investment stays away.",
      },
      practiceSet: [
        { prompt: "Name two Indian states that lag behind because of difficult terrain.", answer: "Any two of Himachal Pradesh, Uttarakhand and the north-eastern states" },
        { prompt: "Which disasters lower development by hitting farming and industry?", answer: "Floods and cyclones" },
        { prompt: "Where does private investment usually go?", answer: "To regions that already have basic infrastructure" },
      ],
      traps: [
        {
          title: "Give both kinds of cause",
          body: "A note on causes needs **physical** causes (terrain, resources, climate) **and human** causes (skills, transport, markets, banking, investment). One kind alone is half the note.",
        },
      ],
    },
  ],
};
