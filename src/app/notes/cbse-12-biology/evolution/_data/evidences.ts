import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_EV_EVIDENCES_NOTE: SubtopicNote = {
  subtopicName: "Evidences for Evolution",
  title: "Evidences for Evolution",
  oneLineDefinition:
    "Fossils, embryology, comparative anatomy (homologous and analogous organs), biochemical similarity and natural selection seen in industrial melanism all show that evolution has taken place.",
  whyItMatters:
    "30 questions, all from board papers: two in 2023, eight in 2024, thirteen in 2025 and seven in 2026. This is the heaviest page of the chapter. The board asks you to sort organs into homologous and analogous, to name divergent and convergent evolution, to read a table of protein or DNA differences and say which animals are closer to humans, and to explain industrial melanism in England.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbev-fossils",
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
            pyqExampleId: "b8803d55-f5cd-4720-9ff2-ef58e31114ee",
            noteAmber: "Board 2026 assertion-reason on fossils as evidence.",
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
      pyqExampleId: "7fab3aba-cd26-4e66-b9be-7f3c7380b79e",
      traps: [
        {
          title: "Haeckel proposed, von Baer disproved",
          body: "Haeckel put forward the embryological evidence; Karl Ernst von Baer disapproved it. Do not credit the gill-slit idea to Darwin.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbev-homology",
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
            pyqExampleId: "76f9078a-6ef1-457a-84ec-58c8d884252e",
            noteAmber: "Board 2026: the odd one out in a list of convergent examples.",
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
      pyqExampleId: "db130c08-9884-4113-9c0b-cb0d57023351",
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
    {
      kind: "reference" as const,
      slug: "cbbev-biochemical",
      name: "Biochemical similarities",
      intuition:
        "Proteins and genes that do the same job in different organisms change slowly by small substitutions. The fewer differences between two organisms, the more recently they shared an ancestor.",
      definition:
        "- Similarities in **proteins and genes** performing a given function among diverse organisms give clues to **common ancestry**.\n" +
        "- These biochemical similarities point to the **same shared ancestry** as structural similarities do.\n" +
        "- Reading a table of differences (amino acids in a protein, or nucleotides in a gene) between humans and other animals: **fewer differences, closer relationship**; more differences, a more distant common ancestor.\n" +
        "- Organisms that shared an ancestor longer ago have had more time to accumulate differences.",
      table: {
        columns: ["Differences from humans", "Relationship", "Common ancestor"],
        rows: [
          { cells: ["Few", "Close", "Recent"] },
          {
            cells: ["Many", "Distant", "Long ago"],
            pyqExampleId: "77fdccd6-44c3-4899-bbd4-70fe6561f319",
            noteAmber: "Board 2025: which of lamprey or macaque is closer to humans.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Two species split from a common ancestor 10 million years ago; another pair split 100 million years ago. Which pair would you expect to differ more in a shared protein, and why?",
        steps: [
          "Differences in a shared protein build up with time after two lines separate.",
          "The pair that split earlier has had more time to build them up.",
        ],
        answer: "The pair that split 100 million years ago, as it has had more time to build up differences",
      },
      practiceSet: [
        { prompt: "What do similar proteins in diverse organisms suggest?", answer: "Common ancestry" },
        { prompt: "Do biochemical similarities support or contradict structural similarities?", answer: "They point to the same shared ancestry" },
      ],
      pyqExampleId: "b56e67c7-f0a5-42f0-8cc3-29455d48fc92",
      traps: [
        {
          title: "Fewer differences, closer kin",
          body: "A smaller number of differences means a closer relationship. Reading the table the other way round reverses every answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbev-melanism",
      name: "Industrial melanism and anthropogenic evolution",
      intuition:
        "A moth survives if birds cannot see it. When soot darkened the trees, the dark moths blended in and the white ones stood out, so the proportion of the two flipped within a few decades.",
      definition:
        "- In moths collected in England in the **1850s**, before industrialisation, there were **more white-winged moths** than dark-winged (melanised) ones. In **1920**, after industrialisation, **more dark-winged moths** were found in the same area.\n" +
        "- Explanation: predators spot a moth against a **contrasting background**. Before industrialisation, trees were covered by almost **white lichen**; white moths survived and dark ones were picked off. After it, **industrial smoke and soot** darkened the trunks; dark moths survived.\n" +
        "- **Lichens** are industrial pollution indicators: they do not grow in polluted areas.\n" +
        "- In **rural areas**, where industrialisation did not occur, the count of melanic moths stayed **low**. **No variant is completely wiped out.**\n" +
        "- Excess use of **herbicides, pesticides, antibiotics** and drugs selects **resistant** varieties in months or years: **evolution by anthropogenic action**.\n" +
        "- Evolution is **not a directed process**; it is a **stochastic** process based on chance events and chance mutation.",
      table: {
        columns: ["Period", "Tree bark", "Moth that survived better"],
        rows: [
          { cells: ["1850s, before industrialisation", "Covered with white lichen", "White-winged"] },
          { cells: ["1920, after industrialisation", "Darkened by smoke and soot", "Dark-winged (melanised)"] },
          { cells: ["Rural areas, any time", "Not polluted", "Melanic moths stayed few"] },
          {
            cells: ["Resistant microbes", "Antibiotics in use", "Resistant forms, in months or years"],
            pyqExampleId: "5fd6f11d-c9de-4047-9b19-be4d9dbcf96c",
            noteAmber: "Board 2026 MCQ asked what the appearance of antibiotic-resistant bacteria is an example of.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "In a clean-air village beside a polluted town, which moth would you expect to be commoner, and why?",
        steps: [
          "Unpolluted trees keep their pale lichen.",
          "Against pale bark, white moths are camouflaged and dark ones are eaten.",
        ],
        answer: "White-winged moths, because lichen-covered trees hide them from predators",
      },
      practiceSet: [
        { prompt: "What do lichens indicate?", answer: "Absence of industrial pollution; they do not grow in polluted areas" },
        { prompt: "Name the kind of evolution seen in pesticide-resistant insects.", answer: "Evolution by anthropogenic action" },
        { prompt: "Is evolution a directed process?", answer: "No, it is stochastic, based on chance events and chance mutation" },
      ],
      pyqExampleId: "0719c8f6-4249-4d2b-b1f6-8e15c81fa324",
      traps: [
        {
          title: "Industrial effect was not rural",
          body: "Melanic moths stayed few in rural areas, where industrialisation did not occur. A reason claiming the effect was stronger in rural areas is false.",
        },
        {
          title: "Nobody is wiped out",
          body: "The proportions change; neither variant disappears completely.",
        },
      ],
    },
  ],
};
