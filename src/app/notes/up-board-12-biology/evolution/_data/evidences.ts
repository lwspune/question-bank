import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_EV_EVIDENCES_NOTE: SubtopicNote = {
  subtopicName: "Evidences for Evolution",
  title: "Evidences for Evolution",
  oneLineDefinition:
    "Fossils, embryology and comparative anatomy (homologous and analogous organs, divergent and convergent evolution) show that evolution has taken place.",
  whyItMatters:
    "8 UP Board questions, in 2024, 2025 and 2026. Homology and the difference between convergent and divergent evolution are asked five times. The board also asks an essay on the evidence for evolution and the palaeontological evidence with examples.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbev-fossils",
      name: "Fossils and embryological evidence",
      intuition:
        "Rock layers are pages of earth's history, deepest oldest. Each layer holds the life of its own time, so reading them in order shows life changing.",
      definition:
        "- **Fossils** are remains of hard parts of life forms found in rocks. Rock sediments of different ages contain fossils of different life forms; some resemble modern organisms, some are extinct (e.g., **dinosaurs**).\n" +
        "- Fossils show that life forms varied over time and some are restricted to certain geological time spans: **paleontological evidence**. The age of fossils is found by **radioactive dating**.\n" +
        "- **Ernst Haeckel** proposed **embryological support**: embryos of all vertebrates including humans develop a row of **vestigial gill slits** just behind the head, functional only in fish.\n" +
        "- This proposal was **disapproved** by **Karl Ernst von Baer**, who noted that embryos **never pass through the adult stages** of other animals.",
      table: {
        columns: ["Evidence", "Who or what", "Point made"],
        rows: [
          {
            cells: ["Paleontological", "Fossils in rock layers", "Life forms varied over geological time"],
          },
          { cells: ["Embryological", "Ernst Haeckel", "Gill slits in all vertebrate embryos"] },
          { cells: ["Objection", "Karl Ernst von Baer", "Embryos never pass through adult stages of other animals"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why did von Baer reject Haeckel's embryological argument?",
        steps: [
          "Haeckel relied on features shared by vertebrate embryos.",
          "Von Baer studied embryos carefully and found they never show the adult stages of other animals.",
        ],
        answer: "Embryos never pass through the adult stages of other animals",
      },
      practiceSet: [
        { prompt: "Name a group of extinct organisms known from fossils.", answer: "Dinosaurs" },
        { prompt: "In which adult vertebrates are gill slits functional?", answer: "Only in fish" },
      ],
      pyqExampleId: "1b25f048-bd1b-4f44-a62f-f01b77997e83",
      traps: [
        {
          title: "Haeckel proposed, von Baer disproved",
          body: "Haeckel put forward the embryological evidence; Karl Ernst von Baer disapproved it. Do not credit the gill-slit idea to Darwin.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbev-homology",
      name: "Homologous and analogous organs",
      intuition:
        "Same bones, different jobs: the limbs came from one ancestor and spread out to new uses. Different build, same job: unrelated animals in similar habitats arrived at the same solution.",
      definition:
        "- **Homologous** organs have **similar anatomical structure** but perform **different functions**. The forelimbs of **whales, bats, cheetah and human** all have humerus, radius, ulna, carpals, metacarpals and phalanges.\n" +
        "- The same structure developed along different directions due to different needs: **divergent evolution**. **Homology indicates common ancestry.** Other examples: **vertebrate hearts or brains**; in plants, **thorns of Bougainvillea and tendrils of Cucurbita**.\n" +
        "- **Analogous** organs are **not anatomically similar** but perform **similar functions**: **convergent evolution**, different structures evolving for the same function.\n" +
        "- Examples of analogy: **wings of butterfly and of birds**; **eye of the octopus and of mammals**; **flippers of penguins and dolphins**; **sweet potato (root modification) and potato (stem modification)**.\n" +
        "- Similar habitat selects similar adaptive features in different groups, toward the same function.",
      table: {
        columns: ["Feature", "Homologous organs", "Analogous organs"],
        rows: [
          { cells: ["Structure", "Similar anatomy", "Different anatomy"] },
          { cells: ["Function", "Different", "Similar"] },
          { cells: ["Type of evolution", "Divergent", "Convergent"] },
          { cells: ["Animal example", "Forelimbs of whale, bat, cheetah, human", "Wings of butterfly and bird"] },
          {
            cells: ["Another example", "Thorns of Bougainvillea, tendrils of Cucurbita", "Eyes of octopus and mammals; flippers of penguin and dolphin"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Sweet potato and potato both store food underground. Are they homologous or analogous, and which kind of evolution do they show?",
        steps: [
          "Sweet potato is a modified root; potato is a modified stem, so their structure differs.",
          "Different structures with the same function are analogous.",
        ],
        answer: "Analogous organs, a result of convergent evolution",
      },
      practiceSet: [
        { prompt: "Give one animal example of homologous organs.", answer: "Forelimbs of whales, bats, cheetah and humans" },
        { prompt: "What does homology indicate?", answer: "Common ancestry" },
        { prompt: "Are the eyes of octopus and mammals homologous or analogous?", answer: "Analogous" },
      ],
      pyqExampleId: "b5fe46c8-bb78-4219-98bf-fb47586d8329",
      traps: [
        {
          title: "Homology is divergent",
          body: "Homologous organs come from divergent evolution; analogous organs from convergent evolution. Statement questions swap the words.",
        },
        {
          title: "Look at structure, not use",
          body: "Flippers of penguins and dolphins do the same job but are built differently: analogous. Similar use alone never makes organs homologous.",
        },
        {
          title: "Plant homology",
          body: "Thorns of Bougainvillea and tendrils of Cucurbita are homologous. It is the sweet potato and potato pair that is analogous.",
        },
      ],
    },
  ],
};
