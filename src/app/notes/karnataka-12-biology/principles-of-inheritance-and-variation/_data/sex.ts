import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_PI_SEX_NOTE: SubtopicNote = {
  subtopicName: "Sex Determination",
  title: "Sex Determination: Heterogamety and the Honey Bee",
  oneLineDefinition:
    "Henking's X body, the XO type of grasshopper, the XY type of humans and Drosophila, the ZW type of birds, and the haplodiploid system of the honey bee.",
  whyItMatters:
    "4 questions, all from Karnataka II PUC board papers. Three are Part A one-mark items: an MCQ on the heterogametic human male (2024), a fill in the blank on the haplodiploid honey bee (2024) and a match of XO, XY and ZW with their animals (2026 Exam 1). The fourth, in 2025, asked for the honey bee scheme for 3 marks beside a 2-mark part on pleiotropy.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabpi-heterogamety",
      name: "XO, XY and ZW: which sex makes two kinds of gametes",
      intuition:
        "In each system one sex makes gametes that all look alike and the other makes two kinds. The parent that makes two kinds decides the sex of every offspring. In grasshoppers, flies and humans that is the male; in birds it is the female.",
      definition:
        "- **Henking (1891)** followed a nuclear structure through spermatogenesis in some insects: **50 per cent of sperms** got it and 50 per cent did not. He named it the **X body**; it was later found to be a chromosome, the **X chromosome**.\n" +
        "- The chromosomes that decide sex are **sex chromosomes**; the rest are **autosomes**.\n" +
        "- **XO type (grasshopper)**: the female has a pair of X chromosomes; the male has **only one X** and no partner. An egg fertilised by a sperm with an X becomes a female, by a sperm without one a male.\n" +
        "- **XY type (humans, Drosophila)**: the male is XY and the female XX. The Y is distinctly smaller than the X. Both sexes have the **same number** of chromosomes.\n" +
        "- In XO and XY the male makes two kinds of gametes: **male heterogamety**. The female makes one kind and is **homogametic**.\n" +
        "- **ZW type (birds)**: the female is **ZW** and the male **ZZ**, so the female makes two kinds of gametes: **female heterogamety**. Both sexes have the same total number of chromosomes.\n" +
        "- **Humans**: 23 pairs, of which **22 pairs are autosomes**. Half the sperms carry X and half Y; every ovum carries X. So the **sperm decides the sex** of the child, with a **50 per cent** chance of a boy or a girl in each pregnancy. Blaming women for daughters is a false notion.",
      table: {
        columns: ["System", "Example", "Female", "Male", "Heterogametic sex"],
        rows: [
          { cells: ["XO", "Grasshopper", "XX", "XO", "Male"] },
          { cells: ["XY", "Humans, Drosophila", "XX", "XY", "Male"] },
          { cells: ["ZW", "Birds", "ZW", "ZZ", "Female"] },
        ],
      },
      selfCheckExample: {
        prompt: "In birds, is it the sperm or the egg that decides whether a chick is male or female? Explain.",
        steps: [
          "The hen is ZW and makes two kinds of eggs, some with Z and some with W.",
          "The cock is ZZ and makes only Z sperms.",
          "So the egg's Z or W decides the sex: ZZ gives a male, ZW a female.",
        ],
        answer: "The egg: the female bird is heterogametic (ZW)",
      },
      practiceSet: [
        { prompt: "Who named the X body, and in which year?", answer: "Henking, in 1891" },
        { prompt: "How many pairs of autosomes does a human have?", answer: "22" },
        { prompt: "Do a human male and female have the same number of chromosomes?", answer: "Yes, 46 each; only the sex chromosomes differ (XY and XX)" },
      ],
      pyqExampleId: "bf480773-70bb-4f2b-b490-97dc928db378",
      traps: [
        {
          title: "Heterogametic means two kinds of gametes",
          body: "The heterogametic sex is the one that makes two kinds of gametes. A human male (XY) is heterogametic; a human female (XX) is homogametic.",
        },
        {
          title: "Birds are the other way round",
          body: "In birds the female is ZW and the male ZZ. The option that makes the female ZZ or the male ZW is the one a hurried student picks.",
        },
        {
          title: "An XO male has one chromosome fewer",
          body: "In the XO type the male lacks one chromosome compared with the female. In the XY and ZW types both sexes have the same number.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabpi-drone",
      name: "Haplodiploid sex determination in the honey bee",
      intuition:
        "In the honey bee no sex chromosome decides sex; the number of chromosome sets does. An egg that is fertilised has two sets and becomes a female. An egg that is never fertilised still develops, with one set, and becomes a male.",
      definition:
        "- Sex in the honey bee depends on the **number of sets of chromosomes** an individual receives.\n" +
        "- A **fertilised egg** (sperm plus egg) develops into a **female**: a **queen or a worker**.\n" +
        "- An **unfertilised egg** develops into a **male (drone)** by **parthenogenesis**.\n" +
        "- Females are **diploid with 32 chromosomes**; males are **haploid with 16 chromosomes**. This is the **haplodiploid** sex-determination system.\n" +
        "- The queen makes **eggs by meiosis** (16 chromosomes). The drone, already haploid, makes **sperms by mitosis** (16 chromosomes).\n" +
        "- A drone **has no father and so cannot have sons**, but he **has a grandfather and can have grandsons**.\n" +
        "- The schematic answer: queen (32) and drone (16); their gametes (16 each, by meiosis and by mitosis); fertilised egg (32) becomes a female; unfertilised egg (16) becomes a drone.",
      table: {
        columns: ["Point", "Female (queen or worker)", "Male (drone)"],
        rows: [
          { cells: ["Develops from", "A fertilised egg", "An unfertilised egg, by parthenogenesis"] },
          { cells: ["Chromosome sets", "Two (diploid)", "One (haploid)"] },
          { cells: ["Chromosome number", "32", "16"] },
          { cells: ["Gametes made by", "Meiosis (eggs with 16)", "Mitosis (sperms with 16)"] },
          { cells: ["Has a father?", "Yes", "No; but has a grandfather"] },
        ],
      },
      selfCheckExample: {
        prompt: "A queen honey bee lays 1,000 eggs, of which 700 are fertilised. How many drones and how many females are expected, and how many chromosomes does each kind have?",
        steps: [
          "Fertilised eggs become females: 700, each diploid with 32 chromosomes.",
          "Unfertilised eggs become drones: \\(1000 - 700 = 300\\), each haploid with 16 chromosomes.",
        ],
        answer: "700 females with 32 chromosomes and 300 drones with 16",
      },
      practiceSet: [
        { prompt: "By which kind of cell division does a drone make sperms?", answer: "Mitosis" },
        { prompt: "By what process does an unfertilised honey bee egg develop?", answer: "Parthenogenesis" },
        { prompt: "Can a drone have a son?", answer: "No: he has no father and cannot have sons, but he can have grandsons" },
      ],
      pyqExampleId: "bc1d3fc0-c849-4563-9bdc-e0aa842b35cc",
      traps: [
        {
          title: "Drone sperms come from mitosis",
          body: "A drone is already haploid, so it cannot halve its chromosomes again. It makes sperms by mitosis; only the queen uses meiosis.",
        },
        {
          title: "Workers are female",
          body: "Both the queen and the workers come from fertilised eggs and are diploid females. Only drones are male.",
        },
        {
          title: "Draw the scheme with numbers",
          body: "In a schematic answer write the chromosome number at every step: parents 32 and 16, gametes 16 and 16, female 32, drone 16. A scheme with no numbers loses marks.",
        },
      ],
    },
  ],
};
