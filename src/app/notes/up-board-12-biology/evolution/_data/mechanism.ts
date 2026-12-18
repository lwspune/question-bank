import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_EV_MECHANISM_NOTE: SubtopicNote = {
  subtopicName: "Mechanism of Evolution",
  title: "Mechanism of Evolution",
  oneLineDefinition:
    "Hugo de Vries, working on evening primrose, proposed that large sudden mutations cause evolution (saltation), unlike Darwin's small, directional variations.",
  whyItMatters:
    "2 UP Board questions, in 2024 and 2026: a note on natural selection, and the two processes that cause variation in DNA.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbev-mutation",
      name: "De Vries's mutation theory and saltation",
      intuition:
        "Darwin saw evolution as many tiny steps. De Vries saw new forms jump into being in a single generation, and thought those big jumps, not the small differences, made new species.",
      definition:
        "- Darwin either ignored Mendel's inheritable factors or kept silent on the origin of variation.\n" +
        "- **Hugo de Vries**, in the first decade of the twentieth century, working on **evening primrose**, brought forth the idea of **mutations**: **large differences arising suddenly** in a population.\n" +
        "- He believed **mutation causes evolution**, not the minor heritable variations Darwin spoke of.\n" +
        "- Mutations are **random and directionless**; Darwinian variations are **small and directional**.\n" +
        "- Evolution for Darwin was **gradual**; de Vries believed mutation caused speciation, and called it **saltation** (**single step large mutation**).\n" +
        "- Studies in **population genetics** later brought some clarity.",
      table: {
        columns: ["Feature", "Darwin's variations", "De Vries's mutations"],
        rows: [
          { cells: ["Size", "Small", "Large"] },
          { cells: ["Direction", "Directional", "Random, directionless"] },
          { cells: ["Pace of evolution", "Gradual", "Sudden: saltation"] },
          {
            cells: ["Organism studied", "Many, on the Beagle voyage", "Evening primrose"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A new plant form, very different from its parents, appears suddenly in one generation and breeds true. Which scientist's view does this fit, and is the change small and directional or large and directionless?",
        steps: [
          "A large difference arising suddenly is a mutation in de Vries's sense.",
          "Such a change is large and random, unlike Darwin's small directional variations.",
        ],
        answer: "Hugo de Vries; a large, directionless change",
      },
      practiceSet: [
        { prompt: "Who proposed the mutation theory of evolution?", answer: "Hugo de Vries" },
        { prompt: "Are Darwinian variations directional or directionless?", answer: "Small and directional" },
      ],
      pyqExampleId: "69c6686c-f25d-4a5c-98e9-9b9a2efe47ac",
      traps: [
        {
          title: "Saltation is de Vries's word",
          body: "Saltation means single step large mutation. Founder effect, branching descent and natural selection are different ideas.",
        },
        {
          title: "Mutations are not Darwinian",
          body: "Appearance of new traits by sudden large mutation is de Vries's idea; it does not support Darwin's gradual natural selection.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbev-selection",
      name: "Variation and natural selection: how evolution works",
      intuition:
        "Evolution needs two things: differences among individuals, and a reason some leave more young than others. Mutation and recombination keep making new differences in DNA; natural selection keeps the ones that help, generation after generation.",
      definition:
        "- **Variation** in DNA arises in two main ways: **mutation**, a change in the DNA sequence, and **recombination** during gametogenesis, from **crossing over** and the **independent assortment** of chromosomes. **Gene flow** between populations adds more.\n" +
        "- **Natural selection** is the process by which individuals with **heritable variations** better suited to their environment **survive and reproduce more**, so those variations become more common in later generations.\n" +
        "- The work of natural selection is measured as **reproductive fitness**: the number of offspring left.\n" +
        "- Example: in industrial England, dark moths survived better on soot-covered tree trunks than white moths, which birds picked off; the dark form became common.\n" +
        "- Together, the **origin of variation** and the **selection** of some variants are the mechanism of evolution.",
      table: {
        columns: ["Process", "What it does"],
        rows: [
          { cells: ["Mutation", "Changes the DNA sequence; a new allele"] },
          { cells: ["Recombination", "Crossing over and independent assortment make new combinations"] },
          { cells: ["Gene flow", "Brings alleles in from another population"] },
          { cells: ["Natural selection", "Favours the variants that leave more offspring"] },
        ],
      },
      selfCheckExample: {
        prompt: "Bacteria are grown on a medium with an antibiotic and a few resistant cells survive and multiply. Which process created the resistance and which made it common?",
        steps: [
          "Resistance first arose as a heritable variation, from a mutation in some cells.",
          "The antibiotic killed the others, so natural selection made the resistant form common.",
        ],
        answer: "Mutation created the resistant variant; natural selection made it common",
      },
      practiceSet: [
        { prompt: "Name two processes that produce variation in DNA.", answer: "Mutation and recombination" },
        { prompt: "What is reproductive fitness?", answer: "The number of offspring an individual leaves" },
        { prompt: "Which events of meiosis cause recombination?", answer: "Crossing over and independent assortment of chromosomes" },
      ],
      pyqExampleId: "85f5623c-7c49-4b19-8d32-0a022328229b",
      traps: [
        {
          title: "Selection does not create variation",
          body: "Natural selection only picks among variants that already exist. New variation comes from mutation, recombination and gene flow.",
        },
        {
          title: "Only heritable variation counts",
          body: "A change acquired during life, such as a muscle built by exercise, is not passed on, so selection cannot act on it.",
        },
      ],
    },
  ],
};
