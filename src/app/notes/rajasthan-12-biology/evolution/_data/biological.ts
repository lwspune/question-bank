import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_EV_BIOLOGICAL_NOTE: SubtopicNote = {
  subtopicName: "Biological Evolution",
  title: "Biological Evolution",
  oneLineDefinition:
    "The essence of Darwin's theory is natural selection: inherited variations that suit the surroundings let some individuals leave more offspring; branching descent is its second key idea, and Lamarck's use and disuse is no longer believed.",
  whyItMatters:
    "1 question, an MCQ in the 2025 paper that asks for the essence of Darwinian theory, with mutation and spontaneous generation among the wrong options.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbev-selection",
      name: "Natural selection and fitness",
      intuition:
        "Change the food in a dish of bacteria and most cells starve, but a few that could already use the new food keep dividing. Within days the dish belongs to them. Nature did not make them; it picked them from variety that was already there.",
      definition:
        "- Evolution by natural selection began when the first cells that **differed in metabolic capability** arose.\n" +
        "- The **essence of Darwinian theory is natural selection**. How fast new forms appear depends on the **life span**: bacteria can show it within days, while fish or fowl would need millions of years.\n" +
        "- A bacterial colony (A) has **built-in variation** in using a food. When the medium changes, only the part (B) that can survive spreads, and in time it appears as a new kind. We say B is **fitter** under the new conditions.\n" +
        "- **Fitness rests on inherited characters**, so selection needs a **genetic basis**. Fitness is the end result of the ability to adapt and be selected by nature.\n" +
        "- Darwin's theory stands on **two key concepts**: **branching descent** and **natural selection**.\n" +
        "- Before Darwin, **Lamarck**, a French naturalist, said evolution ran on the **use and disuse of organs**: giraffes stretching for leaves grew longer necks and passed on this **acquired character**. Nobody believes this now.",
      table: {
        columns: ["Point", "Darwin", "Lamarck"],
        rows: [
          { cells: ["What drives evolution", "Natural selection", "Use and disuse of organs"] },
          { cells: ["What is passed on", "Inherited variations", "Acquired characters"] },
          { cells: ["NCERT's example", "Bacteria on a changed medium", "Long neck of the giraffe"] },
          { cells: ["Accepted today", "Yes", "No"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A farmer sprays the same herbicide on a field for years, and the weeds that come up now are hardly harmed by it. Explain this in Darwin's terms.",
        steps: [
          "The weed population already held a few plants able to survive the herbicide.",
          "Spraying killed the others, so the resistant plants left more offspring.",
          "Their inherited resistance spread through the population: natural selection.",
        ],
        answer: "Natural selection of resistant variants that were already present in the population",
      },
      practiceSet: [
        { prompt: "Name the two key concepts of Darwin's theory of evolution.", answer: "Branching descent and natural selection" },
        { prompt: "Who explained evolution by use and disuse of organs?", answer: "Lamarck" },
        { prompt: "Selection acts on characters that are acquired or inherited?", answer: "Inherited" },
      ],
      pyqExampleId: "1ee1b5a4-4b40-433e-a09f-02a8f2a03aaa",
      traps: [
        {
          title: "Mutation is de Vries, not Darwin",
          body: "Hugo de Vries said large sudden mutations cause evolution. Darwin's answer is natural selection acting on small inherited variations.",
        },
        {
          title: "Acquired characters are not inherited",
          body: "A giraffe stretching its neck is Lamarck's idea and is rejected. Darwin's selection works only on variation that is inherited.",
        },
      ],
    },
  ],
};
