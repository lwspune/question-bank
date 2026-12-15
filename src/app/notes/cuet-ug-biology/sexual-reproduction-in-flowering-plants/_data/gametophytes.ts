import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_SR_GAMETOPHYTES_NOTE: SubtopicNote = {
  subtopicName: "Pollen Grain, Ovule and Embryo Sac",
  title: "Pollen Grain, Ovule and Embryo Sac",
  oneLineDefinition:
    "The anther wall and the pollen grain with its two walls and two cells, the pistil and the parts of the ovule, and how one megaspore becomes the seven-celled embryo sac.",
  whyItMatters:
    "This page has 7 of the chapter's 17 questions, three of them from 2026. Three are on the pollen grain (its cells, its inner wall, a match of structures with functions), two on the pistil and ovule, and two on the embryo sac.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbsr-pollen",
      name: "The anther and the pollen grain",
      intuition:
        "The anther is a factory for pollen. Its innermost wall layer feeds the young pollen, and each finished grain is sealed in a tough coat that can survive heat, acid and even fossilisation, with soft gaps left where the pollen tube will later push out.",
      definition:
        "- The anther wall has four layers: epidermis, endothecium, middle layers and, innermost, the **tapetum**, which **nourishes the developing pollen grains**.\n" +
        "- Each microspore mother cell divides by **meiosis** to form a tetrad of haploid microspores, which become pollen grains (microsporogenesis).\n" +
        "- The pollen grain has two walls. The outer **exine** is made of **sporopollenin**, one of the most resistant organic materials known; it has gaps called **germ pores**. The inner wall is the **intine**: thin and continuous.\n" +
        "- A mature pollen grain has two cells: a large **vegetative cell** (with food reserve and an irregular nucleus) and a small **generative cell**, which divides to give the two male gametes.\n" +
        "- In over 60% of angiosperms pollen is shed at the 2-celled stage; in the rest the generative cell has already divided and it is shed 3-celled.",
      table: {
        columns: ["Structure", "What it is or does"],
        rows: [
          { cells: ["Tapetum", "Nourishes the developing pollen"] },
          { cells: ["Exine", "Outer wall, made of sporopollenin"] },
          { cells: ["Germ pore", "Gap in the exine where the pollen tube emerges"] },
          { cells: ["Vegetative cell", "Large; food reserve; forms the pollen tube"] },
          { cells: ["Generative cell", "Small; gives the two male gametes"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why do pollen grains survive as fossils?",
        steps: ["Their outer wall is made of sporopollenin, which no known enzyme degrades and which resists high heat and strong acids and alkalis."],
        answer: "Because of the sporopollenin in the exine",
      },
      practiceSet: [
        { prompt: "Which anther wall layer nourishes the developing pollen?", answer: "The tapetum" },
        { prompt: "Which cell of the pollen grain gives the male gametes?", answer: "The generative cell" },
        { prompt: "By which division does a microspore mother cell form microspores?", answer: "Meiosis" },
      ],
      pyqExampleId: "1b44700d-55d8-4696-b4c6-eda7d4d79300",
      traps: [
        {
          title: "Exine is outside",
          body: "Exine is the outer, hard wall of sporopollenin; intine is the inner wall. Remember: Ex for exterior.",
        },
        {
          title: "Pollen cells are not embryo sac cells",
          body: "Vegetative and generative cells belong to the pollen grain. Synergids, antipodals and the central cell belong to the embryo sac; an option that mixes them is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbsr-pistil",
      name: "The pistil and the ovule",
      intuition:
        "The pistil has a landing pad (stigma), a stalk (style) and a swollen base (ovary) holding the ovules. Each ovule hangs from a stalk, is wrapped in coats that leave a small opening, and carries its food tissue and the embryo sac inside.",
      definition:
        "- The gynoecium may have one pistil (**monocarpellary**) or more than one (**multicarpellary**). When there are several, they may be fused together, as in *Papaver*, or free, as in *Michelia*.\n" +
        "- Each pistil has a **stigma**, a **style** and an **ovary**; inside the ovary, ovules (megasporangia) arise from the **placenta**.\n" +
        "- The **funicle** is the stalk that attaches the ovule to the placenta; the **hilum** is the point where the funicle joins the body of the ovule.\n" +
        "- The **integuments** (one or two) wrap the ovule but leave a small opening, the **micropyle**. The **chalaza** is the basal part of the ovule, directly opposite the micropylar end.\n" +
        "- Inside the integuments is the **nucellus**, a mass of diploid cells with food reserves; the embryo sac lies within it.",
      table: {
        columns: ["Part of the ovule", "What it is"],
        rows: [
          { cells: ["Funicle", "Stalk joining the ovule to the placenta"] },
          { cells: ["Hilum", "Junction of the funicle and the ovule"] },
          { cells: ["Integuments", "Protective coats"] },
          { cells: ["Micropyle", "Opening at the tip of the integuments"] },
          { cells: ["Chalaza", "Basal end, opposite the micropyle"] },
          { cells: ["Nucellus", "Diploid food tissue around the embryo sac"] },
        ],
      },
      selfCheckExample: {
        prompt: "A pollen tube usually enters the ovule through which opening?",
        steps: ["The integuments leave one opening at the tip of the ovule."],
        answer: "The micropyle",
      },
      practiceSet: [
        { prompt: "What attaches the ovule to the placenta?", answer: "The funicle" },
        { prompt: "Which ovule part has the food reserve around the embryo sac?", answer: "The nucellus" },
        { prompt: "What is a gynoecium with a single pistil called?", answer: "Monocarpellary" },
      ],
      pyqExampleId: "44a78b7a-5793-486c-b6d6-ad90d72d7b85",
      traps: [
        {
          title: "Hilum is not the funicle",
          body: "The funicle is the whole stalk; the hilum is only the point where it meets the ovule body.",
        },
        {
          title: "Counting pistils is not the same as fusing them",
          body: "Monocarpellary and multicarpellary only count the pistils. Whether several pistils are fused or free is a separate question with its own pair of terms.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbsr-embryo-sac",
      name: "The embryo sac",
      intuition:
        "One cell of the nucellus divides by meiosis into four megaspores, and only one survives. Its nucleus then divides three times without cell walls forming, and only at the end are walls laid down. Count the result carefully: eight nuclei, but two of them share one cell.",
      definition:
        "- **Megasporogenesis**: a megaspore mother cell in the nucellus divides by **meiosis** to give four megaspores; usually three degenerate and one is the **functional megaspore**.\n" +
        "- The functional megaspore's nucleus divides by **mitosis** three times (free nuclear divisions): 2, then 4, then 8 nuclei. This is **monosporic** development.\n" +
        "- Walls then form. At the **micropylar end**: the **egg apparatus**, two **synergids** and one **egg cell**. At the **chalazal end**: three **antipodals**. In the middle: one large **central cell** with two **polar nuclei**.\n" +
        "- So the mature embryo sac is **8-nucleate and 7-celled**.\n" +
        "- The synergids carry a thickening at their micropylar tip, the **filiform apparatus**.",
      table: {
        columns: ["Position", "Cells", "Nuclei"],
        rows: [
          { cells: ["Micropylar end", "2 synergids + 1 egg", "3"] },
          { cells: ["Middle", "1 central cell", "2 (polar nuclei)"] },
          { cells: ["Chalazal end", "3 antipodals", "3"] },
          { cells: ["Total", "7", "8"] },
        ],
      },
      selfCheckExample: {
        prompt: "How many mitotic divisions turn the functional megaspore nucleus into the nuclei of the embryo sac?",
        steps: ["1 nucleus becomes 2, then 4, then 8."],
        answer: "Three",
      },
      practiceSet: [
        { prompt: "Which cells form the egg apparatus?", answer: "Two synergids and the egg cell" },
        { prompt: "How many megaspores usually degenerate?", answer: "Three" },
        { prompt: "Where in the embryo sac are the antipodals?", answer: "At the chalazal end" },
      ],
      pyqExampleId: "a3409c91-759f-43f4-af09-83186342f422",
      traps: [
        {
          title: "Seven cells, eight nuclei",
          body: "The two polar nuclei sit in one central cell, so the count of cells is one less than the count of nuclei.",
        },
        {
          title: "The egg apparatus has no antipodals",
          body: "The egg apparatus is at the micropylar end: two synergids and the egg. The antipodals are at the opposite, chalazal end.",
        },
      ],
    },
  ],
};
