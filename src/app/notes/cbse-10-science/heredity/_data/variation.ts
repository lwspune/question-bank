import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_HE_VARIATION_NOTE: SubtopicNote = {
  subtopicName: "Accumulation of Variation",
  title: "Accumulation of Variation",
  oneLineDefinition:
    "Each generation adds small variations to those it inherits; sexual reproduction makes much more of them than asexual, and the variants that suit a changed environment are the ones that survive.",
  whyItMatters:
    "8 questions, six of them from the board papers, mostly as assertion-reason: why a child is like but not identical to its parents, why all variations do not survive equally, and why variation helps a species in a changing environment.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctshe-variation",
      name: "How variation builds up and why it matters",
      intuition:
        "Every generation inherits the old differences and adds a few new ones, so differences pile up over time. Most make little difference, but when the world changes, the few that happen to fit can mean survival.",
      definition:
        "- **Variation** is the difference in traits between individuals of a species.\n" +
        "- Its two main sources are **small inaccuracies in DNA copying** and **sexual reproduction**, which combines DNA from **two parents**.\n" +
        "- In **asexual** reproduction, variation is very small; in **sexual** reproduction it is great, so a child bears all the basic human features but is **not an exact copy** of either parent.\n" +
        "- Each new generation inherits the earlier variations and adds new ones, so variation **accumulates**.\n" +
        "- **Not all variations have an equal chance of surviving**: the environment selects the ones that suit it. For example, in a heat wave, bacteria that can withstand heat survive.\n" +
        "- In an asexually reproducing species, a trait found in a **larger share** of the population (say 60% against 10%) has probably **arisen earlier**.",
      table: {
        columns: ["Statement", "True or false"],
        rows: [
          { cells: ["Human populations show a great deal of variation", "True"] },
          {
            cells: ["All variations have equal chances of surviving", "False: the environment selects"],
            pyqExampleId: "27330d26-99d4-4437-b90e-a3cef1556197",
          },
          {
            cells: ["A child looks exactly like its parents", "False: it shows variation"],
            noteAmber: "Board 2025: a child has all the basic human features, but not because it is an exact copy.",
          },
          { cells: ["Variation helps a species survive a changing environment", "True"] },
        ],
      },
      practiceSet: [
        { prompt: "List two reasons for variation in a population.", answer: "Small inaccuracies in DNA copying; sexual reproduction" },
        { prompt: "How does variation promote survival?", answer: "When the environment changes, a few variants that suit the new conditions survive and multiply" },
        { prompt: "In an asexual species, trait A is in 10% and trait B in 60% of the population. Which arose earlier?", answer: "Trait B" },
      ],
      pyqExampleId: "7705d4b4-3d2f-4b56-a63a-bed9d44c3357",
      traps: [
        {
          title: "Equal chances of survival",
          body: "Variations do not all survive equally; that Reason is false (board 2023).",
        },
        {
          title: "Variation helps every individual",
          body: "Variation helps the species over time; a given variation may not help a given individual.",
        },
      ],
    },
  ],
};
