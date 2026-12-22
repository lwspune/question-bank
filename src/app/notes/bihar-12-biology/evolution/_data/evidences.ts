import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_EV_EVIDENCES_NOTE: SubtopicNote = {
  subtopicName: "Evidences for Evolution",
  title: "Evidences for Evolution",
  oneLineDefinition:
    "Proof that evolution happened comes from fossils in rock layers, from embryos, and from comparing organs: homologous organs show divergent evolution, analogous organs convergent evolution.",
  whyItMatters:
    "9 questions, all from Bihar Board papers, three in each of 2024, 2025 and 2026. Six are MCQs on fossils, atavism, and homologous or analogous pairs. Three are 2-mark answers: thorns of Bougainvillea against tendrils of Cucurbita (2024), ontogeny against phylogeny (2025) and examples of divergent evolution (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbev-rocks",
      name: "Fossils and paleontological evidence",
      intuition:
        "Mud and sand settle year after year, so the bottom layer of a cliff is the oldest. A plant or animal buried in a layer belongs to that age. Reading the layers from bottom to top is like turning the pages of the earth's diary.",
      definition:
        "- **Fossils** are the remains of **hard parts** of living things preserved in rocks.\n" +
        "- They lie in **sedimentary rocks**, which build up as one layer over another. Each layer holds fossils of the organisms that died while it was forming.\n" +
        "- Some fossils look like living organisms; others belong to groups now **extinct**, such as the **dinosaurs**.\n" +
        "- Comparing layers shows that life forms **changed over time** and that some forms belong only to certain periods of earth's history. This is **paleontological evidence**, and **paleontology** is the study of fossils.\n" +
        "- The age of a fossil is worked out by **radioactive dating**.",
      table: {
        columns: ["Question the board asks", "Answer"],
        rows: [
          { cells: ["Paleontology is the study of", "Fossils"] },
          { cells: ["Rocks that carry fossils", "Sedimentary rocks"] },
          { cells: ["Method to find a fossil's age", "Radioactive dating"] },
          { cells: ["What the layers show", "New life forms arose at different times"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a cliff face, layer P lies under layer Q. Fossils of which layer are older, and why?",
        steps: [
          "Sediment settles from the bottom up, so the lower layer formed first.",
          "Organisms buried in it died earlier than those in the layer above.",
        ],
        answer: "Layer P: it was laid down before layer Q",
      },
      practiceSet: [
        { prompt: "How is the age of a fossil found?", answer: "By radioactive dating" },
        { prompt: "Name a group of animals known only from fossils.", answer: "Dinosaurs" },
        { prompt: "What does a study of different rock layers tell us about life forms?", answer: "Life forms changed over time, and some lived only in certain periods" },
      ],
      pyqExampleId: "8a8a7fde-479e-4840-ba77-f4c63a7be641",
      traps: [
        {
          title: "Fossils, not embryos",
          body: "Paleontological evidence comes from fossils. Embryos are embryological evidence and organ comparison is anatomical evidence; MCQs list all three as options.",
        },
        {
          title: "Layered rock only",
          body: "Igneous rock forms from molten material and metamorphic rock from heat and pressure, both of which destroy remains. Fossils belong to sedimentary rock.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbev-embryo",
      name: "Embryology, ontogeny and phylogeny, and atavism",
      intuition:
        "Young embryos of a fish, a hen and a human look surprisingly alike, which made Haeckel think each embryo replays its ancestors' history. That idea was later rejected, but the board still asks the words it left behind: ontogeny, phylogeny and atavism.",
      definition:
        "- **Ernst Haeckel** offered **embryological evidence**: all vertebrate embryos, the human one too, form a row of **vestigial gill slits** behind the head, though gill slits work only in **adult fish**.\n" +
        "- **Karl Ernst von Baer** studied embryos closely and **rejected** this: an embryo **never passes through the adult stages** of other animals.\n" +
        "- The terms below come from the older syllabus (asked in 2025); the present NCERT book gives only Haeckel's gill-slit idea and von Baer's objection, so learn them as short definitions.\n" +
        "- **Ontogeny**: the development of **one individual**, from zygote to adult, within its own life span.\n" +
        "- **Phylogeny**: the **evolutionary history** of a species or group, over millions of years and many generations.\n" +
        "- **Biogenetic law** (Haeckel): **ontogeny repeats phylogeny**.\n" +
        "- **Atavism** (reversion): an ancestral feature that had been lost **suddenly reappears** in a few individuals, such as a baby born with a short tail or with thick hair over the body.\n" +
        "- **Vestigial organs** are reduced, useless organs present in everyone, such as the **vermiform appendix**, **wisdom teeth** and the **coccyx** in humans.",
      table: {
        columns: ["Term", "Meaning", "Example"],
        rows: [
          { cells: ["Ontogeny", "Development of one individual", "Zygote to adult frog"] },
          { cells: ["Phylogeny", "Evolutionary history of a group", "Fish to amphibians to reptiles"] },
          { cells: ["Atavism", "A lost ancestral trait reappears in a few", "Baby born with a short tail"] },
          { cells: ["Vestigial organ", "A reduced, useless organ found in all", "Vermiform appendix in humans"] },
        ],
      },
      selfCheckExample: {
        prompt: "A human embryo shows a row of gill slits that never appear in an adult human. What kind of evidence is this, and who first put it forward?",
        steps: [
          "The feature is seen in an embryo, not in a fossil or an adult organ.",
          "The gill-slit argument for evolution came from Ernst Haeckel.",
        ],
        answer: "Embryological evidence, proposed by Ernst Haeckel",
      },
      practiceSet: [
        { prompt: "Who rejected Haeckel's embryological evidence?", answer: "Karl Ernst von Baer" },
        { prompt: "Name two vestigial organs of humans.", answer: "Any two of the vermiform appendix, wisdom teeth and the coccyx" },
        { prompt: "State the biogenetic law.", answer: "Ontogeny repeats phylogeny" },
      ],
      pyqExampleId: "3467a38e-038f-48be-8520-3dbbfbd3299e",
      traps: [
        {
          title: "One life against many generations",
          body: "Ontogeny happens inside one organism's life; phylogeny takes millions of years. A 2-mark distinguish answer needs both sides of each point.",
        },
        {
          title: "Atavism is not a vestigial organ",
          body: "A vestigial organ such as the appendix is in every person. An atavistic trait such as a tail shows up only in a rare individual.",
        },
        {
          title: "Proposed and rejected by two people",
          body: "Haeckel proposed the embryo argument and von Baer rejected it. Do not give the gill-slit idea to Darwin or Lamarck.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbev-divergent",
      name: "Homologous organs and divergent evolution",
      intuition:
        "Open up the front limb of a seal, a horse and a human and you find the same set of bones, arranged the same way. One ancestor's limb has been reshaped for swimming, running and holding. Shared plan, different uses: the groups have branched apart.",
      definition:
        "- **Homologous organs** have the **same basic structure and origin** but do **different jobs**.\n" +
        "- The forelimbs of **whales, bats, cheetahs and humans** all have the **humerus, radius and ulna, carpals, metacarpals and phalanges**.\n" +
        "- One structure has developed in **different directions** to meet different needs: **divergent evolution**. Homology points to **common ancestry**.\n" +
        "- Other examples: the **hearts** and the **brains** of vertebrates; in plants, the **thorn of Bougainvillea** and the **tendril of Cucurbita**, both modified axillary buds (stem), one for protection and one for climbing.",
      table: {
        columns: ["Homologous pair", "Same origin", "Different job"],
        rows: [
          { cells: ["Forelimbs of whale, bat, cheetah, human", "Same bones of the forelimb", "Swimming, flying, running, holding"] },
          { cells: ["Thorn of Bougainvillea, tendril of Cucurbita", "Modified axillary bud (stem)", "Protection in one, climbing in the other"] },
          { cells: ["Heart of a reptile and of a mammal", "Vertebrate heart", "Three-chambered pump in most reptiles, four-chambered in mammals"] },
        ],
      },
      selfCheckExample: {
        prompt: "The flipper of a seal and the foreleg of a horse do very different jobs. Are they homologous or analogous? Give the reason.",
        steps: [
          "Both contain the same set of forelimb bones in the same order.",
          "Same structure with different functions is homology, from divergent evolution.",
        ],
        answer: "Homologous: same bone plan from a common ancestor, now used for swimming and for running",
      },
      practiceSet: [
        { prompt: "What does homology tell us about two groups of animals?", answer: "They share a common ancestor" },
        { prompt: "Name the bones of a vertebrate forelimb, from shoulder to fingers.", answer: "Humerus, radius and ulna, carpals, metacarpals, phalanges" },
        { prompt: "Are the brains of a frog and a pigeon homologous or analogous?", answer: "Homologous" },
      ],
      pyqExampleId: "cca750d7-e7b6-41c2-94e6-96968f2ad9a5",
      traps: [
        {
          title: "Thorn and tendril are homologous",
          body: "Both come from axillary buds of the stem, so they are homologous even though one protects and one climbs. The analogous plant pair is sweet potato and potato.",
        },
        {
          title: "Homology goes with divergence",
          body: "Homologous organs are the result of divergent evolution; analogous organs of convergent evolution. Statement MCQs swap the two words.",
        },
        {
          title: "Give named examples",
          body: "A 2-mark answer on divergent evolution needs a definition and at least one named pair with the shared bones. A definition alone gets half the marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbev-convergent",
      name: "Analogous organs and convergent evolution",
      intuition:
        "A housefly and a bat both fly, but one wing is a thin sheet of the body wall and the other is skin stretched over finger bones. Flying pushed two unrelated groups to the same answer from different starting points.",
      definition:
        "- **Analogous organs** are **not alike in structure or origin** but do the **same job**.\n" +
        "- They arise because a **similar habitat** selects **similar adaptive features** in unrelated groups: **convergent evolution**, where different structures come to serve one function.\n" +
        "- Examples: **wings of a butterfly and of a bird**; **eyes of an octopus and of a mammal**; **flippers of a penguin and of a dolphin**; in plants, **sweet potato** (a modified root) and **potato** (a modified stem).",
      table: {
        columns: ["Point", "Homologous organs", "Analogous organs"],
        rows: [
          { cells: ["Structure and origin", "Same", "Different"] },
          { cells: ["Function", "Different", "Same"] },
          { cells: ["Kind of evolution", "Divergent", "Convergent"] },
          { cells: ["Example", "Wing of a bat and hand of a man", "Wing of a bird and of a butterfly"] },
        ],
      },
      selfCheckExample: {
        prompt: "The wing of a housefly and the wing of a bat both serve for flight. Are they homologous or analogous, and which kind of evolution do they show?",
        steps: [
          "The insect wing is an outgrowth of the body wall; the bat wing is skin over forelimb bones. Their structure differs.",
          "Different structure with the same function means analogous organs.",
        ],
        answer: "Analogous organs, a result of convergent evolution",
      },
      practiceSet: [
        { prompt: "Sweet potato is a modified root. What is potato a modified form of?", answer: "A stem" },
        { prompt: "Why do unrelated animals of the same habitat come to have similar organs?", answer: "The same habitat selects similar adaptive features in each group" },
        { prompt: "Are the eyes of an octopus and of a human homologous or analogous?", answer: "Analogous" },
      ],
      pyqExampleId: "ff6e78b1-72ae-4d05-aee1-b22c79696d2f",
      traps: [
        {
          title: "Bat wing and human hand",
          body: "They share one plan of bones, so they are homologous, even though one flies. Do not pick them for an analogous-organs MCQ.",
        },
        {
          title: "Convergent, not parallel",
          body: "Analogous structures show convergent evolution. Parallel evolution and saltation are distractors in these MCQs.",
        },
      ],
    },
  ],
};
