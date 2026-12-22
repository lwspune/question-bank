import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_DV_PROMISES_NOTE: SubtopicNote = {
  subtopicName: "What Development Promises",
  title: "What Development Means to Different People",
  oneLineDefinition:
    "Development means different things to different people: each person wants what fills their own needs, and one person's goal can even clash with another's.",
  whyItMatters:
    "1 question: the 2023 paper asked for two development goals of a landless rural labourer, a 1-mark very short answer. Learn the goals of each kind of person in the book's table.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxdv-goals",
      name: "Different people, different goals, and goals that clash",
      intuition:
        "Ask a farm worker, a rich farmer and a college girl in the city what progress means for them. The worker talks of steady work, the farmer of good crop prices, the girl of freedom to choose her future. Same word, three meanings.",
      definition:
        "- **People have different developmental goals.** Each person seeks what matters most in their own life, what fulfils their hopes and desires.\n" +
        "- **Landless rural labourers** want more days of work and better wages, a local school that gives their children quality education, no social discrimination, and a chance to become leaders in the village.\n" +
        "- **Goals can conflict.** Industrialists may want more dams for more electricity, but a dam may flood land and uproot people such as tribals, who may prefer small check dams or tanks.\n" +
        "- So one person's development can be **no development at all for someone else**, and may even **harm** them.\n" +
        "- People also want things other than income: **equal treatment, freedom, security and respect**. Something hard to measure is not unimportant.",
      table: {
        columns: ["Person", "Developmental goals"],
        rows: [
          {
            cells: ["Landless rural labourers", "More days of work, better wages, a good local school, no social discrimination"],
            noteAmber: "Board 2023 asked for two of these goals (1 mark).",
          },
          { cells: ["Prosperous farmers from Punjab", "A high family income through higher support prices for crops and cheap labour; settling their children abroad"] },
          { cells: ["A girl from a rich urban family", "As much freedom as her brother, the right to decide her own life, studies abroad"] },
          { cells: ["Industrialists", "More dams, to get more electricity"] },
          { cells: ["Tribals displaced by a dam", "Small check dams or tanks to irrigate their land, not big dams"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give one example from the book of two groups whose development goals clash.",
        steps: [
          "Industrialists want big dams because dams give more electricity.",
          "Tribals whose land the dam would flood lose their homes, so they want small check dams or tanks instead.",
        ],
        answer: "Industrialists want big dams for power; tribals displaced by the dam want small check dams or tanks",
      },
      practiceSet: [
        { prompt: "What do prosperous farmers from Punjab want from development?", answer: "A high family income through higher support prices for their crops" },
        { prompt: "What does a girl from a rich urban family want?", answer: "As much freedom as her brother and the right to decide what she does in life" },
        { prompt: "Name two goals people have other than more income.", answer: "Freedom and security (also equal treatment, respect of others)" },
      ],
      pyqExampleId: "b2ed97b7-3885-4df6-b0dd-38d0cb6dc63b",
      traps: [
        {
          title: "Writing the farmer's goals for the labourer",
          body: "Higher support prices for crops is the goal of prosperous farmers, who own land. A landless labourer owns no land: his goals are more days of work and better wages.",
        },
        {
          title: "Only income goals",
          body: "Development is not only money. Freedom, security, equal treatment and respect are goals too, and a full answer names some of them.",
        },
      ],
    },
  ],
};
