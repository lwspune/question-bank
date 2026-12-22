import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_PI_SEXES_NOTE: SubtopicNote = {
  subtopicName: "Sex Determination",
  title: "How Sex Is Decided: XO, XY, ZW and the Honey Bee",
  oneLineDefinition:
    "Sex chromosomes and autosomes, the XO, XY and ZW systems with Henking's X body, sex determination in humans, the haplodiploid honey bee, and the gynandromorph.",
  whyItMatters:
    "4 questions, two each in 2025 and 2026. Honey bees are asked twice: a 5-mark long answer on their sex determination (2025) and an MCQ on which animal decides sex by chromosome sets (2026). The rest are a 2-mark answer on sex chromosomes and autosomes (2026) and an MCQ on the gynandromorph (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbpi-xochrom",
      name: "Sex chromosomes, autosomes and the XO, XY and ZW systems",
      intuition:
        "Most chromosomes are the same in males and females. One pair, or one odd chromosome, differs between the sexes, and that difference decides the sex. Which parent can make two kinds of gametes for this chromosome decides who settles the sex of the young.",
      definition:
        "- **Henking (1891)** saw a nuclear structure in the spermatogenesis of some insects that went into only **50 per cent** of the sperm. He named it the **X body**; it was later shown to be a chromosome, the **X chromosome**.\n" +
        "- **Sex chromosomes** are the chromosomes involved in deciding sex (X and Y, or Z and W). **Autosomes** are all the other chromosomes.\n" +
        "- **XO type** (grasshopper): females XX, males have a single X and no partner, so males have one chromosome fewer.\n" +
        "- **XY type** (humans, Drosophila): females XX, males XY; both sexes have the same number of chromosomes. In XO and XY the male makes two kinds of gametes: **male heterogamety**.\n" +
        "- **ZW type** (birds): females ZW, males ZZ. The female makes two kinds of gametes: **female heterogamety**.\n" +
        "- **Humans**: 23 pairs, of which **22 pairs are autosomes** and one pair the sex chromosomes. Half the sperm carry X and half carry Y; every ovum carries X. An X sperm gives a girl (XX), a Y sperm a boy (XY). So the **sperm decides the sex**, and every pregnancy has a 50 per cent chance of either sex. Blaming the mother for a daughter is wrong.",
      table: {
        columns: ["System", "Female", "Male", "Example"],
        rows: [
          { cells: ["XO", "XX", "XO", "Grasshopper"] },
          { cells: ["XY", "XX", "XY", "Humans, Drosophila"] },
          { cells: ["ZW", "ZW", "ZZ", "Birds"] },
        ],
      },
      selfCheckExample: {
        prompt: "In grasshoppers, which sex has fewer chromosomes, and which parent decides the sex of the young?",
        steps: [
          "Grasshoppers follow the XO type: females XX, males XO.",
          "Males make two kinds of sperm, with and without X, so the sperm decides.",
        ],
        answer: "The male has one chromosome fewer; the male parent (its sperm) decides the sex",
      },
      practiceSet: [
        { prompt: "Who first described the X body, and in which year?", answer: "Henking, in 1891" },
        { prompt: "In birds, which sex makes two kinds of gametes for the sex chromosomes?", answer: "The female (ZW)" },
        { prompt: "How many pairs of autosomes does a human cell have?", answer: "22 pairs" },
      ],
      pyqExampleId: "6264934b-cb37-49d5-8d36-a7e60cdfc54d",
      traps: [
        {
          title: "22 pairs are autosomes, not 23",
          body: "Humans have 23 pairs in all; one pair is the sex chromosomes. Writing 23 pairs of autosomes loses the mark.",
        },
        {
          title: "Heterogamety flips in birds",
          body: "In humans the male is heterogametic (XY); in birds the female is (ZW). Do not write that males always decide sex.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbpi-haplodiploid",
      name: "Haplodiploid sex determination in the honey bee",
      intuition:
        "A honey bee does not check for an X or a Y. It simply counts chromosome sets: two sets make a female, one set makes a male. Whether an egg is fertilised therefore decides everything.",
      definition:
        "- In the honey bee, sex depends on the **number of sets of chromosomes** an individual gets.\n" +
        "- An egg **fertilised** by a sperm develops into a **female** (a queen or a worker), which is **diploid, 32 chromosomes**.\n" +
        "- An **unfertilised** egg develops into a **male (drone)** by **parthenogenesis**, which is **haploid, 16 chromosomes**.\n" +
        "- This is the **haplodiploid** system of sex determination.\n" +
        "- Drones make **sperm by mitosis**, since they are already haploid.\n" +
        "- A drone has **no father**, so it **cannot have sons**; but it has a **grandfather** and **can have grandsons**.\n" +
        "- For the 5-mark answer, draw the scheme: queen (2n = 32) and drone (n = 16); egg (n = 16) and sperm (n = 16); fertilised egg to female (2n = 32), unfertilised egg to drone (n = 16).",
      table: {
        columns: ["Bee", "Develops from", "Chromosomes"],
        rows: [
          { cells: ["Queen (female)", "Fertilised egg", "32 (diploid)"] },
          { cells: ["Worker (female)", "Fertilised egg", "32 (diploid)"] },
          { cells: ["Drone (male)", "Unfertilised egg, by parthenogenesis", "16 (haploid)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Explain why a drone bee can have a grandson but never a son.",
        steps: [
          "A drone's sperm can only fertilise eggs, and fertilised eggs become females: so its offspring are daughters.",
          "A daughter that becomes a queen lays unfertilised eggs that develop into drones: the drone's grandsons.",
        ],
        answer: "Its sperm give only daughters (fertilised eggs); a daughter's unfertilised eggs give drones, its grandsons",
      },
      practiceSet: [
        { prompt: "How many chromosomes does a worker bee have?", answer: "32" },
        { prompt: "By which division does a drone produce sperm?", answer: "Mitosis" },
        { prompt: "What is the name of the honey bee's system of sex determination?", answer: "Haplodiploid" },
      ],
      pyqExampleId: "c473d704-1008-4edb-a193-7336b6f83891",
      traps: [
        {
          title: "Drone sperm by mitosis",
          body: "A drone is haploid, so it cannot halve its chromosomes again. Writing that it makes sperm by meiosis is the usual slip.",
        },
        {
          title: "The diagram carries marks",
          body: "A long answer on honey bees expects the labelled scheme with chromosome numbers on every bee and gamete. Prose alone loses marks.",
        },
        {
          title: "No X or Y in bees",
          body: "Honey bees count chromosome sets; they have no sex chromosomes deciding sex. Do not write XX or XY for a queen or a drone.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbpi-mosaic",
      name: "The gynandromorph (beyond the present NCERT book)",
      intuition:
        "Usually every cell of a body has the same sex chromosomes. Sometimes, early in development, one cell loses a chromosome, and all the cells that come from it are different. The animal ends up with male parts in one region and female parts in another.",
      definition:
        "- A **gynandromorph** is an individual with **male characters in some parts of its body and female characters in other parts**.\n" +
        "- It is best known in insects such as **Drosophila**, where an XX embryo can lose one X from a cell at an early division. Cells from that cell are XO and develop male features; the rest stay XX and female.\n" +
        "- Do not confuse it with **Klinefelter's syndrome**, where every cell is 47, XXY: a male with some feminine development.\n" +
        "- Bihar Board asked the term in a 2025 MCQ. The present NCERT book does not use it, so learn the meaning only.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Gynandromorph", "Body is a mosaic: some parts male, some parts female"] },
          { cells: ["Klinefelter's syndrome", "Every cell 47, XXY; a sterile male with breast development"] },
          { cells: ["Turner's syndrome", "Every cell 45, XO; a sterile female"] },
        ],
      },
      selfCheckExample: {
        prompt: "A fruit fly has male features on its left side and female features on its right side. Name the condition, and say whether all its cells have the same sex chromosomes.",
        steps: [
          "Male and female characters in different parts of one body is a gynandromorph.",
          "Its male parts come from cells that lost an X (XO); its female parts are XX.",
        ],
        answer: "A gynandromorph; no, its cells are a mix of XX and XO",
      },
      practiceSet: [
        { prompt: "What is a gynandromorph?", answer: "An individual with male characters in some parts of the body and female characters in other parts" },
        { prompt: "Is a Klinefelter male a gynandromorph?", answer: "No. Every cell of a Klinefelter male is XXY; a gynandromorph is a mix of cells" },
      ],
      pyqExampleId: "39620afe-6337-4744-acad-bcf3df63de2f",
      traps: [
        {
          title: "Look for the real term",
          body: "MCQs on this term surround it with made-up words built from the same roots. Gynandromorph (gyn = female, andro = male) is the one used in genetics.",
        },
        {
          title: "A mosaic, not one karyotype",
          body: "A gynandromorph's cells differ from region to region. A syndrome such as Klinefelter's has the same karyotype in every cell.",
        },
      ],
    },
  ],
};
