import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_EV_THEORY_NOTE: SubtopicNote = {
  subtopicName: "Evolution of Life Forms: A Theory",
  title: "Evolution of Life Forms: Darwinism",
  oneLineDefinition:
    "Darwin's theory that living forms change slowly over generations because nature selects the variants best fitted to survive and reproduce, with Wallace reaching the same idea.",
  whyItMatters:
    "1 UP Board question, in 2024: what Darwinism means. Write its five steps in order (overproduction, struggle for existence, variation, survival of the fittest, origin of species) and name its gap: Darwin could not explain where variation comes from.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbev-darwinism",
      name: "Darwinism: the theory of natural selection",
      intuition:
        "Darwin noticed that every species makes far more young than can ever survive, and that no two individuals are exactly alike. Those that happen to suit their surroundings a little better live longer and leave more young, and their useful traits pile up over many generations until a new kind of organism appears.",
      definition:
        "- **Charles Darwin** sailed round the world on the **H.M.S. Beagle** and observed that existing living forms share similarities among themselves and with life forms that existed millions of years ago, many of which are now extinct.\n" +
        "- **Alfred Wallace**, working in the **Malay Archipelago**, came to similar conclusions. Darwin published his ideas in *The Origin of Species* (1859).\n" +
        "- **Darwinism** (the theory of **natural selection**) rests on these steps:\n" +
        "- **Overproduction**: organisms produce far more offspring than can survive.\n" +
        "- **Struggle for existence**: resources are limited, so individuals compete for food, space and mates.\n" +
        "- **Variation**: no two individuals are alike; some variations are heritable.\n" +
        "- **Survival of the fittest**: individuals with useful variations survive and leave more offspring. **Fitness** means **reproductive fitness**, not strength.\n" +
        "- **Origin of species**: useful variations accumulate over many generations and new species arise **gradually**.\n" +
        "- **Weakness**: Darwin could not explain the **source of variation** or how it is inherited; mutation and Mendel's genetics later filled the gap.",
      table: {
        columns: ["Step", "What it means"],
        rows: [
          { cells: ["Overproduction", "More offspring are born than can survive"] },
          { cells: ["Struggle for existence", "Competition for limited resources"] },
          { cells: ["Variation", "Individuals differ; some differences are inherited"] },
          { cells: ["Survival of the fittest", "The best fitted leave the most offspring"] },
          { cells: ["Origin of species", "Useful variations add up into new species over time"] },
        ],
      },
      selfCheckExample: {
        prompt: "A plant makes ten thousand seeds but only a few grow into adult plants. Which step of Darwinism does this show, and what follows from it?",
        steps: [
          "Far more offspring are produced than can survive: overproduction.",
          "Since resources are limited, the seedlings compete, which is the struggle for existence; those with useful variations survive.",
        ],
        answer: "Overproduction, which leads to the struggle for existence and survival of the fittest",
      },
      practiceSet: [
        { prompt: "Who reached the same conclusions as Darwin while working in the Malay Archipelago?", answer: "Alfred Wallace" },
        { prompt: "What does fitness mean in Darwinism?", answer: "Reproductive fitness: the ability to leave more offspring" },
        { prompt: "What could Darwin not explain?", answer: "The source of variation and how it is inherited" },
      ],
      pyqExampleId: "d321fdb3-d721-4920-b857-a0680c565d3e",
      traps: [
        {
          title: "Fittest means leaves more offspring",
          body: "Survival of the fittest is about reproductive fitness. A strong animal that leaves no young is not fit in Darwin's sense.",
        },
        {
          title: "Darwin is not Lamarck",
          body: "Use and disuse of organs and inheritance of acquired characters are Lamarck's ideas. Darwin's mechanism is natural selection of inherited variation.",
        },
      ],
    },
  ],
};
