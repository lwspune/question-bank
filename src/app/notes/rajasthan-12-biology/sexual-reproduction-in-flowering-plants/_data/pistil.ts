import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_SR_PISTIL_NOTE: SubtopicNote = {
  subtopicName: "Pistil, Megasporangium and Embryo Sac",
  title: "Megasporogenesis and the Mature Embryo Sac",
  oneLineDefinition:
    "How the megaspore mother cell in the ovule makes one working megaspore, how three free-nuclear divisions build the 7-celled, 8-nucleate embryo sac, and where each of its cells sits.",
  whyItMatters:
    "2 questions. The 2025 paper asked a long answer: define megasporogenesis and explain the mature embryo sac (the OR to the pollen grain question). The 2026 paper printed an embryo sac diagram and asked to name two labelled parts.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjbsr-megaspores",
      name: "Megasporogenesis and the three free-nuclear divisions",
      intuition:
        "The female side starts like the male side and then takes a different road. One mother cell goes through meiosis and gives four megaspores, but three of them die and only one is kept. That single survivor's nucleus then doubles three times, 2, 4, 8, before any walls are built, and the walls come last.",
      definition:
        "- The **ovule** (megasporangium) hangs from the placenta by its stalk, the **funicle**. It has one or two protective **integuments** with an opening, the **micropyle**, at the tip; the opposite end is the **chalaza**. Inside the integuments is the **nucellus**.\n" +
        "- A single **megaspore mother cell (MMC)** forms in the micropylar region of the nucellus. It is large, with dense cytoplasm and a prominent nucleus.\n" +
        "- **Megasporogenesis** is the formation of megaspores from the MMC by **meiosis**. It gives **four megaspores**.\n" +
        "- In most flowering plants **one megaspore is functional** and the other three degenerate. Forming the embryo sac from one megaspore is **monosporic development**.\n" +
        "- The functional megaspore's nucleus divides by **mitosis three times**: 2-nucleate, then 4-nucleate, then 8-nucleate. These divisions are **strictly free nuclear** (no wall after each one).\n" +
        "- Only after the 8-nucleate stage are cell walls laid down, giving the mature **embryo sac** (female gametophyte).",
      formula: {
        label: "Nuclei after the free-nuclear divisions",
        latex: "N = 2^{k}, \\qquad k = 3 \\Rightarrow N = 8",
        symbols: [
          { symbol: "\\(k\\)", meaning: "number of mitotic divisions of the functional megaspore nucleus" },
          { symbol: "\\(N\\)", meaning: "number of nuclei in the developing embryo sac" },
        ],
      },
      authoredExample: {
        prompt: "An ovary has 12 ovules, each with one megaspore mother cell. How many megaspores form, how many of them degenerate, and how many nuclei are there in all the mature embryo sacs together?",
        steps: [
          "Each MMC gives four megaspores by meiosis: \\(12 \\times 4 = 48\\) megaspores.",
          "One per ovule is functional, so \\(12\\) survive and \\(48 - 12 = 36\\) degenerate.",
          "Each functional megaspore gives an 8-nucleate embryo sac: \\(12 \\times 8 = 96\\) nuclei.",
        ],
        answer: "48 megaspores, 36 degenerate, 96 nuclei in the 12 embryo sacs",
      },
      selfCheckExample: {
        prompt: "How many nuclei does a developing embryo sac have after the second mitotic division of the functional megaspore nucleus?",
        steps: [
          "Use \\(N = 2^{k}\\) with \\(k = 2\\).",
          "\\(2^{2} = 4\\).",
        ],
        answer: "4 nuclei (the 4-nucleate stage)",
      },
      practiceSet: [
        { prompt: "How many meiotic divisions are needed to form 15 embryo sacs?", answer: "15, one meiosis of one MMC for each embryo sac" },
        { prompt: "What is meant by monosporic development?", answer: "The embryo sac forms from a single functional megaspore" },
        { prompt: "Give the ploidy of the nucellus, the MMC and the functional megaspore.", answer: "Nucellus 2n, MMC 2n, functional megaspore n" },
      ],
      pyqExampleId: "688ade18-4a3e-44d6-b936-c5de5b6c05d9",
      traps: [
        {
          title: "Four embryo sacs from one mother cell",
          body: "A pollen mother cell gives four pollen grains, but an MMC gives only one embryo sac, because three of its four megaspores degenerate.",
        },
        {
          title: "Walls after every division",
          body: "The three mitoses of the functional megaspore are free nuclear. Walls form only after the 8-nucleate stage. Writing that each division forms cells is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbsr-sac-cells",
      name: "Where each cell of the embryo sac sits",
      intuition:
        "Hold the embryo sac with the micropyle at the bottom, the door the pollen tube will use. Near the door wait three cells, the egg and its two helpers. At the far end sit three cells that take no part. In the big room in the middle float two nuclei that have no wall between them. Six cells plus one big cell is seven cells, with eight nuclei.",
      definition:
        "- Of the eight nuclei, six get their own walls and become cells; the other two, the **polar nuclei**, stay together in the large **central cell**, below the egg apparatus.\n" +
        "- At the **micropylar end** three cells form the **egg apparatus**: one **egg cell** and two **synergids**.\n" +
        "- The synergids carry thickenings at their micropylar tip called the **filiform apparatus**, which guides the pollen tube into a synergid.\n" +
        "- At the **chalazal end** are three **antipodal cells**.\n" +
        "- So the typical mature embryo sac is **8-nucleate but 7-celled**.",
      table: {
        columns: ["Cell", "Number", "Position", "What it does"],
        rows: [
          { cells: ["Egg cell", "1", "Micropylar end, in the egg apparatus", "Fuses with one male gamete to form the zygote"] },
          { cells: ["Synergid", "2", "Micropylar end, beside the egg", "Filiform apparatus guides the pollen tube; the tube releases its male gametes into one synergid"] },
          {
            cells: ["Central cell", "1 cell with 2 polar nuclei", "Centre of the sac", "Its polar nuclei fuse with the second male gamete to give the primary endosperm nucleus"],
            noteAmber: "Board 2026 printed an embryo sac diagram and asked to name two labelled parts: the polar nuclei and the egg.",
          },
          { cells: ["Antipodal cell", "3", "Chalazal end", "Lie at the end away from the micropyle; they take no part in fertilisation"] },
        ],
      },
      selfCheckExample: {
        prompt: "An embryo sac has eight nuclei. Explain why it is still counted as seven cells, not eight.",
        steps: [
          "Six nuclei get walls and become six cells: the egg, two synergids and three antipodals.",
          "The two polar nuclei share one wall, the large central cell.",
          "Six cells plus the central cell gives seven cells.",
        ],
        answer: "The two polar nuclei lie in one central cell, so 8 nuclei make only 7 cells",
      },
      practiceSet: [
        { prompt: "Name the three cells of the egg apparatus.", answer: "One egg cell and two synergids" },
        { prompt: "At which end of the embryo sac are the antipodals found?", answer: "The chalazal end" },
        { prompt: "What is the filiform apparatus and what does it do?", answer: "Thickenings at the micropylar tip of the synergids; they guide the pollen tube into a synergid" },
      ],
      pyqExampleId: "08904e82-0b74-4d1f-81e0-724a95c89263",
      traps: [
        {
          title: "Putting the egg apparatus at the chalazal end",
          body: "Egg and synergids wait near the micropyle, the door the pollen tube uses. The three antipodals sit at the opposite, chalazal, end.",
        },
        {
          title: "Calling the polar nuclei two cells",
          body: "The two polar nuclei sit in one central cell. Counting them as two cells gives 8 cells, which is wrong.",
        },
        {
          title: "Labels that point at nothing",
          body: "In a diagram, draw each label line to the exact structure: the egg sits just beyond the two synergids, on the side facing the centre, and the polar nuclei float in the middle of the sac.",
        },
      ],
    },
  ],
};
