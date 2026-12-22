import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_EV_EVIDENCES_NOTE: SubtopicNote = {
  subtopicName: "Evidences for Evolution",
  title: "Evidences for Evolution",
  oneLineDefinition:
    "Fossils, comparative anatomy, shared proteins and genes, breeding by man and industrial melanism all point to evolution; homologous organs show divergent evolution and analogous organs show convergent evolution.",
  whyItMatters:
    "1 question, from the 2025 paper: a match the columns that pairs Darwin's finches, bird and butterfly wings and the forelimbs of whales, bats and humans with adaptive radiation, analogy and homology.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbev-homology",
      name: "Homology and analogy",
      intuition:
        "Ask two questions of any pair of organs: is the plan of the parts the same, and is the job the same? Same plan with different jobs means shared ancestry. Same job with a different plan means two groups solved one problem separately.",
      definition:
        "- **Fossils** in rock layers of different ages show that life forms changed over time; some became extinct and new ones arose.\n" +
        "- **Homologous organs** have the **same basic structure** and origin but do **different jobs**. The forelimbs of mammals all carry the humerus, radius, ulna, carpals, metacarpals and phalanges. The same plan was adapted along separate lines to suit separate needs: **divergent evolution**.\n" +
        "- More homologous examples: **vertebrate hearts** and **brains**; in plants, the **thorn of Bougainvillea** and the **tendril of Cucurbita**.\n" +
        "- **Analogous organs** do the **same job** but are **not anatomically similar**. A similar habitat selected similar features in unrelated groups: **convergent evolution**.\n" +
        "- Analogous examples: wings of a **butterfly** and a **bird**; the **eye** of an **octopus** and of a mammal; the **flippers** of **penguins** and **dolphins**; **sweet potato** (a root) and **potato** (a stem).\n" +
        "- Similar **proteins and genes** doing one job in different organisms also point to a shared ancestor.\n" +
        "- In England, dark moths outnumbered white moths on soot-covered tree trunks after industrialisation, because predators spot a moth against a contrasting background: **industrial melanism**, natural selection seen in action.",
      table: {
        columns: ["Point", "Homologous organs", "Analogous organs"],
        rows: [
          { cells: ["Structure and origin", "Same", "Different"] },
          { cells: ["Function", "Different", "Same"] },
          { cells: ["Kind of evolution", "Divergent", "Convergent"] },
          { cells: ["Animal example", "Forelimbs of a cheetah, a bat and a human", "Eye of an octopus and of a mammal"] },
          { cells: ["Plant example", "Thorn of Bougainvillea and tendril of Cucurbita", "Sweet potato and potato"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "The flipper of a dolphin and the flipper of a penguin both push the animal through water. Are they homologous or analogous organs, and which kind of evolution produced them?",
        steps: [
          "Both organs do the same job: swimming.",
          "A dolphin is a mammal and a penguin is a bird, so the two flippers are built differently.",
          "Same job with a different structure means analogy, and analogy comes from convergent evolution.",
        ],
        answer: "Analogous organs, produced by convergent evolution",
      },
      practiceSet: [
        { prompt: "Sweet potato is a modified root and potato a modified stem. Are they homologous or analogous?", answer: "Analogous" },
        { prompt: "Name the plant pair NCERT gives as homologous organs.", answer: "The thorn of Bougainvillea and the tendril of Cucurbita" },
        { prompt: "Which kind of evolution do homologous organs show?", answer: "Divergent evolution" },
      ],
      pyqExampleId: "9545d9a6-1095-471c-aed8-3991ff93e3d6",
      traps: [
        {
          title: "Look at structure, not use",
          body: "Two organs doing the same job are not homologous on that ground alone. Homology needs the same basic structure and origin; the jobs may differ.",
        },
        {
          title: "Divergent goes with homology",
          body: "Homology is the result of divergent evolution and analogy of convergent evolution. Students swap the two words in match the columns items.",
        },
        {
          title: "Thorn and tendril are homologous",
          body: "The thorn of Bougainvillea and the tendril of Cucurbita look and work differently, yet they are homologous. Sweet potato and potato look alike and are analogous.",
        },
      ],
    },
  ],
};
