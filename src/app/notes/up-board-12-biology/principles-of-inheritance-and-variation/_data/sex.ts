import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_PI_SEX_NOTE: SubtopicNote = {
  subtopicName: "Sex Determination",
  title: "Sex Determination: XO, XY, ZW and Haplodiploid",
  oneLineDefinition:
    "Henking's X body, the XO type in grasshopper, the XY type in humans and Drosophila (male heterogamety), the ZW type in birds (female heterogamety), and haplodiploid sex determination in the honey bee.",
  whyItMatters:
    "10 UP Board questions, in every year from 2023 to 2026. Sex determination in the honey bee is asked the most: the drone's chromosome number, the haplodiploid system and what an unfertilised egg becomes. Human sex chromosomes, heterogamety and the human chromosome number fill the rest.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbpi-xo",
      name: "Male heterogamety: XO and XY types",
      intuition:
        "In many insects and in mammals, the male makes two kinds of sperm, with and without an X, or with an X and with a Y. The egg is always the same. So the sperm that wins decides the sex, and the chance is always half and half.",
      definition:
        "- **Henking (1891)** traced a nuclear structure through spermatogenesis in a few insects: **50 per cent of sperms** received it and 50 per cent did not. He called it the **X body**; it was later shown to be a chromosome, the **X-chromosome**.\n" +
        "- The chromosome involved in sex was called the **sex chromosome**; the rest are **autosomes**.\n" +
        "- **XO type**: in many insects, e.g. **grasshopper**, males have **only one X** besides the autosomes; females have a pair of X. Eggs fertilised by a sperm with an X become females; those fertilised by a sperm without one become males.\n" +
        "- **XY type**: in humans and **Drosophila**, males are **XY** and females **XX**; both sexes have the same number of chromosomes.\n" +
        "- In both XO and XY, males produce two kinds of gametes: **male heterogamety**.\n" +
        "- **Humans**: 23 pairs, of which **22 pairs are autosomes**. Half the sperms carry X, half Y; all ova carry X. **The genetic makeup of the sperm determines the sex**, and each pregnancy has a **50 per cent** chance of either sex.",
      table: {
        columns: ["Type", "Example", "Male", "Female"],
        rows: [
          {
            cells: ["XO", "Grasshopper", "XO", "XX"],
          },
          {
            cells: ["XY", "Humans, Drosophila", "XY (heterogametic)", "XX (homogametic)"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "In grasshoppers, do males and females have the same number of chromosomes? Explain.",
        steps: [
          "In the XO type, females have a pair of X chromosomes besides the autosomes.",
          "Males have only one X, so they have one chromosome fewer.",
        ],
        answer: "No: the male has one chromosome fewer, since it carries a single X",
      },
      practiceSet: [
        { prompt: "In which year did Henking observe the X body?", answer: "1891" },
        { prompt: "Which parent decides the sex of a human child?", answer: "The father: the sperm carries either X or Y" },
        { prompt: "How many pairs of autosomes does a human have?", answer: "22" },
      ],
      pyqExampleId: "708da846-5625-4cd9-a59d-4e28970396e4",
      traps: [
        {
          title: "The mother does not decide the sex",
          body: "In humans the sperm's X or Y decides the sex. NCERT calls blaming women for daughters a false notion.",
        },
        {
          title: "XO males have fewer chromosomes",
          body: "In the XO type the male lacks one chromosome. In the XY type both sexes have the same number.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbpi-zw",
      name: "Female heterogamety: the ZW type in birds",
      intuition:
        "Birds flip the human system. Here it is the female that carries two different sex chromosomes and makes two kinds of eggs, so in birds it is the egg that decides the sex of the chick.",
      definition:
        "- In **birds**, the **female** produces two kinds of gametes in terms of sex chromosomes: **female heterogamety**.\n" +
        "- The two different sex chromosomes of the female are called **Z and W**: females are **ZW**, males are **ZZ**.\n" +
        "- The total number of chromosomes is the same in both sexes.\n" +
        "- So in birds, the **ovum** decides the sex of the offspring.",
      table: {
        columns: ["Feature", "Birds (e.g. chicken)", "Humans"],
        rows: [
          { cells: ["Female", "ZW (heterogametic)", "XX (homogametic)"] },
          {
            cells: ["Male", "ZZ (homogametic)", "XY (heterogametic)"],
          },
          { cells: ["Gamete that decides sex", "Ovum", "Sperm"] },
        ],
      },
      selfCheckExample: {
        prompt: "A bird has 18 pairs of autosomes. How many chromosomes are in its ovum and in its sperm?",
        steps: [
          "Each gamete gets one set of autosomes, 18, and one sex chromosome.",
          "The ovum carries Z or W and the sperm carries Z, so each has 18 + 1 = 19.",
        ],
        answer: "19 in each (18 autosomes + Z or W in the ovum; 18 + Z in the sperm)",
      },
      practiceSet: [
        { prompt: "What are the sex chromosomes of a male bird?", answer: "ZZ" },
        { prompt: "Do male and female birds have the same total number of chromosomes?", answer: "Yes, the total is the same in both sexes" },
      ],
      pyqExampleId: "3b6b4256-2e48-4a3f-884f-85df050d8522",
      traps: [
        {
          title: "In birds the female decides",
          body: "Birds show female heterogamety, so the female's gamete decides the sex. The human rule does not carry over.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbpi-honeybee",
      name: "Haplodiploid sex determination in the honey bee",
      intuition:
        "In honey bees sex depends on how many sets of chromosomes an individual has. A fertilised egg has two sets and becomes a female; an unfertilised egg has one set and becomes a male. That one rule explains every odd fact about drones.",
      definition:
        "- Sex depends on the **number of sets of chromosomes** an individual receives.\n" +
        "- A **fertilised egg** (sperm + egg) develops into a **female** (queen or worker); an **unfertilised egg** develops into a **male (drone)** by **parthenogenesis**.\n" +
        "- Females are **diploid with 32 chromosomes**; males are **haploid with 16**. This is the **haplodiploid** sex-determination system.\n" +
        "- Males **produce sperms by mitosis**. They **have no father and so cannot have sons**, but they **have a grandfather and can have grandsons**.",
      table: {
        columns: ["Feature", "Female (queen, worker)", "Male (drone)"],
        rows: [
          { cells: ["Develops from", "Fertilised egg", "Unfertilised egg (parthenogenesis)"] },
          {
            cells: ["Chromosome sets", "Diploid, 32", "Haploid, 16"],
          },
          {
            cells: ["Gametes made by", "Meiosis", "Mitosis"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why can a drone have a grandson but never a son?",
        steps: [
          "A drone's sperm can fertilise an egg, but a fertilised egg becomes a female, its daughter.",
          "Its daughter's unfertilised eggs become males, so the drone's male descendants are its grandsons.",
        ],
        answer: "Its sperm only ever forms females (daughters); males come from its daughters' unfertilised eggs",
      },
      practiceSet: [
        { prompt: "By what process does an unfertilised honey bee egg develop?", answer: "Parthenogenesis" },
        { prompt: "Why do drones make sperms by mitosis?", answer: "They are haploid, so their cells already have one set of chromosomes" },
      ],
      pyqExampleId: "b8f59145-86a4-4d15-bc0e-12c19560836d",
      traps: [
        {
          title: "Drones make sperms by mitosis",
          body: "A haploid drone cannot halve its chromosome number again, so its sperms form by mitosis, not meiosis.",
        },
        {
          title: "No father, but a grandfather",
          body: "A drone comes from an unfertilised egg, so it has a mother and a grandfather but no father.",
        },
      ],
    },
  ],
};
