import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_EV_MECHANISM_NOTE: SubtopicNote = {
  subtopicName: "Mechanism of Evolution",
  title: "Mechanism of Evolution",
  oneLineDefinition:
    "Hugo de Vries, working on evening primrose, proposed that large sudden mutations cause evolution (saltation), unlike Darwin's small, directional variations.",
  whyItMatters:
    "7 questions, 6 of them from board papers: one in 2023, three in 2024, one in 2025 and one in 2026. The board asks who proposed the mutation theory and on which plant, what saltation means, and how de Vries's mutations differ from Darwin's variations.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbev-mutation",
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
            pyqExampleId: "7259ec41-7684-4261-84b3-e6e6a49a531d",
            noteAmber: "Board 2024: the plant de Vries worked on.",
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
      pyqExampleId: "34f85b1b-e342-47c6-9bd5-9a81e1a40d18",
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
  ],
};
