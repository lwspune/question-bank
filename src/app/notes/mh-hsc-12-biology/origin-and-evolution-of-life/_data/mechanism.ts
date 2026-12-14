import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_OE_MECHANISM_NOTE: SubtopicNote = {
  subtopicName: "Mechanism of Organic Evolution",
  title: "Mechanism of Evolution: Genetic Drift and the Three Kinds of Selection",
  oneLineDefinition:
    "The processes that change gene frequency, genetic drift and the bottleneck effect, and stabilizing, directional and disruptive selection.",
  whyItMatters:
    "Five exercise questions: genetic drift twice, the factors that change gene frequency, and disruptive selection with its graph.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscboe-drift",
      name: "Factors changing gene frequency and genetic drift",
      intuition:
        "Selection keeps the useful genes, but chance alone can also change a small population. If a flood kills most of a herd, the survivors' genes are whatever luck left behind.",
      definition:
        "It is the **population** that evolves, not the individual. The processes that change gene frequency are **mutation, gene recombination, gene flow (migration), genetic drift, natural selection, isolation** and speciation.\n\n" +
        "**Genetic drift** (the **Sewall Wright effect**) is any random change in allele frequency in a natural population by **pure chance**, not by natural selection.\n" +
        "- It matters most in **small** populations.\n" +
        "- **Bottleneck effect:** a disaster (tsunami, flood, epidemic) kills most of a population, and the few survivors start a new one with a changed gene pool.\n" +
        "- It can remove alleles altogether.",
      table: {
        columns: ["Factor", "How it changes gene frequency"],
        rows: [
          { cells: ["Mutation", "Creates new alleles"] },
          { cells: ["Recombination", "New combinations of alleles"] },
          { cells: ["Gene flow", "Alleles enter or leave by migration"], pyqExampleId: "73d1a54a-ca57-4934-92fc-582ff4edaea9" },
          { cells: ["Genetic drift", "Random change by chance"], pyqExampleId: "25ae9e51-92cb-496e-99f9-fe03f4b39aab" },
          { cells: ["Natural selection", "Favours useful alleles"] },
        ],
      },
      pyqExampleId: "5f4ff12e-1583-445c-8253-684e70cc2665",
      selfCheckExample: {
        prompt: "A rare allele disappears from an island population of 20 lizards after a storm, though it was not harmful. What caused the change?",
        steps: ["The allele was not selected against.", "Its loss came by chance in a small population."],
        answer: "Genetic drift (a bottleneck effect).",
      },
      practiceSet: [
        { prompt: "What is genetic drift also called?", answer: "The Sewall Wright effect" },
        { prompt: "Change in allele frequency by chance alone is called ...", answer: "Genetic drift" },
        { prompt: "In what kind of population is drift strongest?", answer: "A small population" },
      ],
      traps: [
        {
          title: "Drift is chance, selection is fitness",
          body: "If the change happened **by chance**, it is **drift**. If it happened because some individuals were **better adapted**, it is **natural selection**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscboe-selection-types",
      name: "Stabilizing, directional and disruptive selection",
      intuition:
        "Draw a bell curve of a trait. Selection can squeeze it to the middle, push it to one side, or split it into two humps.",
      definition:
        "- **Stabilizing (balancing) selection:** favours the **mean** and removes both extremes; reduces variation; no evolutionary change. Example: babies of intermediate birth weight survive best.\n" +
        "- **Directional selection:** favours **one extreme**, shifting the peak in one direction over generations. Examples: industrial melanism, DDT-resistant mosquitoes.\n" +
        "- **Disruptive selection:** favours **both extremes** and removes the intermediates, giving **two peaks**. It is rare. Example: African seed-cracker finches, where large-beaked birds eat large seeds and small-beaked birds eat small seeds, and medium beaks do poorly.",
      table: {
        columns: ["Type", "Favours", "Curve after selection"],
        rows: [
          { cells: ["Stabilizing", "The mean", "Narrower single peak"] },
          { cells: ["Directional", "One extreme", "Peak shifts to one side"] },
          { cells: ["Disruptive", "Both extremes", "Two peaks"], pyqExampleId: "5788737c-da47-4b45-ad25-a41e9a37c6c6" },
        ],
      },
      pyqExampleId: "c2b24b85-58fe-4314-b1e8-789b56ef5abf",
      selfCheckExample: {
        prompt: "In a mosquito population sprayed with DDT for years, the resistant form becomes common. Which type of selection is this?",
        steps: ["One extreme (resistance) is favoured.", "The peak shifts towards it over generations."],
        answer: "Directional selection.",
      },
      practiceSet: [
        { prompt: "Which selection produces two peaks?", answer: "Disruptive selection" },
        { prompt: "Give an example of stabilizing selection.", answer: "Babies of intermediate birth weight survive better" },
        { prompt: "Which type of selection is rare?", answer: "Disruptive selection" },
      ],
      traps: [
        {
          title: "Stabilizing makes no evolutionary change",
          body: "**Stabilizing** selection keeps the population as it is. **Directional** and **disruptive** selection change it.",
        },
      ],
    },
  ],
};
