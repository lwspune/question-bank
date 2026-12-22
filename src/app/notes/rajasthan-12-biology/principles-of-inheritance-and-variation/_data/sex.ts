import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_PI_SEX_NOTE: SubtopicNote = {
  subtopicName: "Sex Determination",
  title: "Sex Determination: XO, XY and ZW Types, Humans and the Honey Bee",
  oneLineDefinition:
    "How sex chromosomes were found, the XO, XY and ZW mechanisms, why the father's sperm decides a child's sex, and the haplodiploid system of the honey bee.",
  whyItMatters:
    "This page has 2 questions, both on the honey bee: a 2023 Rajasthan Board fill in the blank on the ploidy and chromosome number of the male bee, and a written 2026 question asking to explain sex determination in the honey bee. Learn 16 and 32, and who comes from a fertilised egg.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjbpi-sexchrom",
      name: "Sex chromosomes: XO, XY and ZW types",
      intuition:
        "In most animals one sex makes two kinds of gametes and the other makes one kind. Whichever gamete arrives from the two-kind parent decides the sex. In humans that parent is the father, so it is his sperm that settles boy or girl.",
      definition:
        "- **Henking (1891)** traced a nuclear structure through spermatogenesis in some insects and saw that half the sperm received it. He called it the **X body**; it was later shown to be a chromosome, the **X chromosome**.\n" +
        "- The chromosomes that decide sex are **sex chromosomes**; the rest are **autosomes**.\n" +
        "- **XO type** (grasshopper): females XX, males have only one X. Males have one chromosome fewer than females.\n" +
        "- **XY type** (humans, Drosophila): females XX (homogametic), males XY (heterogametic). This is **male heterogamety**.\n" +
        "- **ZW type** (many birds): females ZW, males ZZ. This is **female heterogamety**.\n" +
        "- **Humans:** of 23 pairs, 22 pairs are autosomes, the same in both sexes. Half the sperm carry X and half carry Y; every egg carries X. An X sperm gives a girl (XX), a Y sperm a boy (XY).",
      formula: {
        label: "Chance of a son in each human birth",
        latex: "\\(P(\\text{son}) = P(\\text{Y sperm}) = \\dfrac{50}{100} = \\dfrac{1}{2}\\)",
        symbols: [
          { symbol: "\\(P(\\text{son})\\)", meaning: "the probability that a child is male" },
          { symbol: "\\(P(\\text{Y sperm})\\)", meaning: "the share of sperm carrying the Y chromosome" },
        ],
      },
      authoredExample: {
        prompt: "A couple has three daughters. What is the chance that their fourth child is a son, and which parent's gamete decides it?",
        steps: [
          "Every egg carries an X chromosome, so the mother cannot decide the sex.",
          "Half the father's sperm carry Y and half carry X.",
          "Each fertilisation is a fresh event; earlier births do not change the chance.",
          "Chance of a Y sperm reaching the egg = 1/2.",
        ],
        answer: "1/2 (50 per cent); the father's sperm decides the sex",
      },
      selfCheckExample: {
        prompt: "In birds, which parent decides the sex of the chick, and why?",
        steps: [
          "Female birds are ZW and form two kinds of eggs, Z and W.",
          "Males are ZZ and form only Z sperm.",
        ],
        answer: "The mother, because she is the heterogametic sex (ZW)",
      },
      practiceSet: [
        { prompt: "What name did Henking give to the structure he traced in insect sperm?", answer: "The X body" },
        { prompt: "Name an animal with the XO type of sex determination.", answer: "Grasshopper" },
        { prompt: "What is meant by male heterogamety?", answer: "The male forms two kinds of gametes (X and Y, or X and no X) and so decides the sex of the offspring" },
      ],
      traps: [
        {
          title: "Mother does not decide a child's sex",
          body: "Every human egg carries X. Only the sperm differ, X or Y, so blaming the mother for the sex of a child has no biological basis.",
        },
        {
          title: "ZW is female heterogamety",
          body: "In birds the female is ZW and the male ZZ. Do not write it the other way round by copying the XY pattern.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbpi-honeybee",
      name: "Haplodiploid sex determination in the honey bee",
      intuition:
        "In a bee colony, sex is a matter of counting chromosome sets. An egg that meets a sperm has two sets and grows into a female. An egg the queen lays without fertilising has one set and grows into a male. So a male bee simply has no father.",
      definition:
        "- Sex in the honey bee depends on the **number of chromosome sets** an individual receives.\n" +
        "- A **fertilised egg** (sperm + egg) develops into a **female**, a queen or a worker. Females are **diploid, 32 chromosomes**.\n" +
        "- An **unfertilised egg** develops into a **male (drone)** by **parthenogenesis**. Males are **haploid, 16 chromosomes**, half the female number.\n" +
        "- This is the **haplodiploid** sex-determination system.\n" +
        "- Its special features: males make **sperm by mitosis**; males **have no father and cannot have sons**, but **have a grandfather and can have grandsons**.",
      table: {
        columns: ["Bee", "Develops from", "Ploidy", "Chromosomes"],
        rows: [
          { cells: ["Queen (female)", "Fertilised egg", "Diploid", "32"] },
          { cells: ["Worker (female)", "Fertilised egg", "Diploid", "32"] },
          {
            cells: ["Drone (male)", "Unfertilised egg, by parthenogenesis", "Haploid", "16"],
            noteAmber: "The 2023 paper asked this row as a fill in the blank.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A queen bee lays a batch of eggs and fertilises only some of them. How many chromosomes will the bees from the unfertilised eggs carry, and how will those bees later make sperm?",
        steps: [
          "Unfertilised eggs develop into drones by parthenogenesis, with one set: 16 chromosomes.",
          "A haploid cell cannot halve its number again, so the drone forms sperm by mitosis.",
        ],
        answer: "16 chromosomes (haploid drones); they form sperm by mitosis",
      },
      practiceSet: [
        { prompt: "What is the name of the sex-determination system of the honey bee?", answer: "Haplodiploid" },
        { prompt: "Why can a drone have no sons?", answer: "A son would have to come from an unfertilised egg, which receives nothing from the father; the drone's sperm only form fertilised eggs, which become females" },
        { prompt: "How many chromosomes does a worker bee have?", answer: "32 (diploid)" },
      ],
      pyqExampleId: "9e3c4e6b-3eef-4260-9e27-0c3c4a2e2e0d",
      traps: [
        {
          title: "The drone makes sperm by mitosis",
          body: "Writing meiosis for drone sperm is a classic slip. The drone is already haploid, so its sperm form by mitosis.",
        },
        {
          title: "Workers are female too",
          body: "Both the queen and the workers come from fertilised eggs and are diploid females. Only the drone is male and haploid.",
        },
      ],
    },
  ],
};
