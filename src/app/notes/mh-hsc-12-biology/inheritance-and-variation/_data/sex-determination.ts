import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_IV_SEX_DETERMINATION_NOTE: SubtopicNote = {
  subtopicName: "Sex Determination",
  title: "Sex Determination in Human Beings, Birds and Honey Bees",
  oneLineDefinition:
    "How sex is fixed by chromosomes: the XX-XY type in human beings, the ZW-ZZ type in birds, the haplo-diploid type with parthenogenesis in honey bees, and the terms the board asks around them.",
  whyItMatters:
    "Four questions. Two were set in board papers: specific terms for a hermaphrodite, a Y-linked gene and the drone's development (2024), and sex determination in honey bees with a graphical representation (2026). The textbook asks why the father decides the sex of a child, and parthenogenesis with the haplo-diploid method.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "hscbiv-xx-xy",
      name: "Chromosomal sex determination: XX-XY in humans, ZW-ZZ in birds",
      intuition:
        "One parent makes only one kind of gamete for sex; the other makes two kinds in equal numbers. The parent with two kinds decides the sex of the child. In human beings that is the father, whose sperms carry X or Y. In birds it is the mother, whose eggs carry Z or W.",
      definition:
        "- **Sex determination:** the mechanism by which sex is established.\n" +
        "- **Human beings (XX-XY type):** 46 chromosomes, 22 pairs of autosomes and one pair of sex chromosomes. Female = 44 autosomes + XX (homomorphic); male = 44 autosomes + XY (heteromorphic).\n" +
        "- The male is **heterogametic**: 50% of sperms carry 22 + X and 50% carry 22 + Y. The female is **homogametic**: every egg carries 22 + X.\n" +
        "- An X-bearing sperm gives a girl; a Y-bearing sperm gives a boy, so the sex ratio is 1 : 1 and the **father** decides the sex of the child.\n" +
        "- **Birds (ZW-ZZ type):** females (2n + ZW) are heterogametic, with 50% eggs carrying Z and 50% carrying W; males (2n + ZZ) are homogametic. The kind of egg decides the sex.\n" +
        "- Henking (1891) saw an 'x-body' in the sperms of the squash bug *Anasa tristis*; it was later found to be a chromosome and named the X chromosome.\n" +
        "- In the worm *Bonellia viridis* sex depends on the environment: a larva settling on the sea floor becomes a female, one landing on a female's proboscis becomes a male.",
      formula: {
        label: "Human sex determination",
        latex: "(44 + \\text{XX}) \\times (44 + \\text{XY}) \\rightarrow 1\\,(44 + \\text{XX}) : 1\\,(44 + \\text{XY})",
      },
      authoredExample: {
        prompt: "Show by a cross how sex is determined in birds, and say which parent decides the sex of the chick.",
        steps: [
          "Parents: male bird 2n + ZZ × female bird 2n + ZW.",
          "Gametes: every sperm carries n + Z; eggs carry n + Z or n + W, half each.",
          "Z egg + Z sperm gives 2n + ZZ, a male. W egg + Z sperm gives 2n + ZW, a female.",
          "Males and females hatch in 1 : 1.",
        ],
        answer: "Sex ratio 1 : 1; the female bird decides the sex, because she is heterogametic.",
      },
      selfCheckExample: {
        prompt: "In human beings, how many autosomes and which sex chromosome does a sperm carry if it is to produce a girl?",
        steps: ["A human gamete carries 22 autosomes and one sex chromosome.", "A girl is XX, and the egg already gives X, so the sperm must carry X."],
        answer: "22 autosomes + X.",
      },
      practiceSet: [
        { prompt: "Which sex is heterogametic in birds?", answer: "The female (ZW)" },
        { prompt: "Write the chromosome make-up of a normal human male.", answer: "44 autosomes + XY" },
        { prompt: "What decides the sex of Bonellia viridis?", answer: "The environment: where the larva settles" },
      ],
      pyqExampleId: "a3714186-657b-41f6-bd98-80633b37c0d1",
      traps: [
        {
          title: "The heterogametic parent decides",
          body: "In human beings the **father** decides sex (XY makes two kinds of sperm). In birds the **mother** decides (ZW makes two kinds of egg). Do not carry the human answer over to birds.",
        },
        {
          title: "Write the gametes with autosomes",
          body: "A human egg is 22 + X, not just 'X'. Writing the autosome number with each gamete shows the examiner the chart is complete.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbiv-honey-bee",
      name: "Haplo-diploid sex determination in honey bees",
      intuition:
        "In a beehive the number of chromosome sets decides sex. A fertilized egg has two sets and becomes a female; an egg that is never fertilized has one set and still develops, by parthenogenesis, into a male drone. Whether a female becomes a queen or a worker then depends on what she eats as a larva.",
      definition:
        "- **Haplo-diploid type:** the sex of an individual is decided by the number of sets of chromosomes it receives.\n" +
        "- Females are **diploid (2n = 32)**; males are **haploid (n = 16)**.\n" +
        "- The female makes haploid eggs (n = 16) by **meiosis**; the male makes haploid sperms (n = 16) by **mitosis**.\n" +
        "- A fertilized egg becomes a diploid female (queen or worker). An unfertilized egg develops into a haploid male (drone) by **parthenogenesis**, the development of an egg without fertilization.\n" +
        "- Diploid larvae fed on **royal jelly** become the **queen** (fertile female); the others become **workers** (sterile females).",
      table: {
        columns: ["Point", "Female (queen or worker)", "Male (drone)"],
        rows: [
          { cells: ["Chromosome number", "Diploid, 2n = 32", "Haploid, n = 16"] },
          { cells: ["Gametes formed by", "Meiosis (eggs, n = 16)", "Mitosis (sperms, n = 16)"] },
          { cells: ["Develops from", "Fertilized egg", "Unfertilized egg, by parthenogenesis"] },
          { cells: ["Role of food", "Royal jelly makes a queen; others become workers", "Every unfertilized egg becomes a drone"] },
        ],
      },
      pyqExampleId: "931ba7c3-500a-4e36-a045-20b73390699f",
      selfCheckExample: {
        prompt: "How many chromosomes does a sperm of a drone carry, and by which division is it formed? Why that division?",
        steps: ["The drone is haploid, n = 16.", "A haploid cell cannot halve its chromosomes again, so the sperms are made by mitosis and keep n = 16."],
        answer: "16 chromosomes, formed by mitosis.",
      },
      practiceSet: [
        { prompt: "What decides whether a diploid honey bee larva becomes a queen or a worker?", answer: "Its food: larvae fed on royal jelly become queens" },
        { prompt: "What is parthenogenesis?", answer: "Development of an egg into an individual without fertilization" },
        { prompt: "Are worker bees fertile or sterile, and what is their sex?", answer: "Sterile females" },
      ],
      traps: [
        {
          title: "Drone sperms by mitosis",
          body: "The queen makes eggs by **meiosis**, but the drone, already haploid, makes sperms by **mitosis**. Writing meiosis for both loses the mark.",
        },
        {
          title: "Workers are female",
          body: "Workers and the queen are both **diploid females**; only food separates them. The **drone** is the male.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbiv-sex-terms",
      name: "Terms the board asks in sex determination",
      intuition:
        "Many one-mark questions here simply describe a condition and ask for its name. Learn each term with its meaning and one example, and the answer is a single word.",
      definition:
        "- **Bisexual, hermaphrodite or monoecious:** both male and female reproductive organs in the same organism.\n" +
        "- **Dioecious or unisexual:** an organism has either male or female reproductive organs; humans are dioecious.\n" +
        "- **Heterogametic:** the sex that makes two kinds of gametes for sex chromosomes. **Homogametic:** the sex that makes one kind.\n" +
        "- **Parthenogenesis:** development of an egg without fertilization.\n" +
        "- **Holandric gene:** a Y-linked gene, passed directly from father to son.",
      table: {
        columns: ["Term", "Meaning", "Example"],
        rows: [
          { cells: ["Hermaphrodite (monoecious)", "Male and female reproductive organs in one organism", "Earthworm"] },
          { cells: ["Dioecious (unisexual)", "Separate male and female individuals", "Human beings"] },
          { cells: ["Heterogametic", "Makes two kinds of gametes for sex", "Human male (X or Y sperm); female bird (Z or W egg)"] },
          { cells: ["Homogametic", "Makes one kind of gamete for sex", "Human female (X eggs); male bird (Z sperms)"] },
          { cells: ["Parthenogenesis", "Egg develops without fertilization", "Drone (haploid male) of the honey bee"] },
          { cells: ["Holandric gene", "Gene on the non-homologous region of Y", "Gene for hypertrichosis"] },
        ],
      },
      pyqExampleId: "f9d5c39b-2d5a-4437-a0ca-4a8d23d587d7",
      selfCheckExample: {
        prompt: "Is the human male heterogametic or homogametic? Give the reason.",
        steps: ["The male is 44 + XY.", "His sperms carry either 22 + X or 22 + Y, two kinds."],
        answer: "Heterogametic, because he makes two kinds of sperm.",
      },
      practiceSet: [
        { prompt: "Are human beings monoecious or dioecious?", answer: "Dioecious" },
        { prompt: "Who first saw the 'x-body', and in which insect?", answer: "Henking (1891), in the squash bug *Anasa tristis*" },
      ],
      traps: [
        {
          title: "Homomorphic is not homogametic",
          body: "XX is **homomorphic** (alike in form) and the female who carries it is **homogametic** (one kind of egg). Use each word for its own idea.",
        },
      ],
    },
  ],
};
