import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_IV_SEX_DETERMINATION_NOTE: SubtopicNote = {
  subtopicName: "Sex Determination",
  title: "Sex determination: XX-XY, XX-XO, ZW-ZZ and haplo-diploid",
  oneLineDefinition:
    "How sex is fixed in humans (XX-XY), many insects (XX-XO), birds (ZW-ZZ) and honey bees (haplo-diploid), which sex is heterogametic in each, and the environmental case of Bonellia.",
  whyItMatters:
    "3 questions, one from 9 April 2025 Shift I and two from 24 April 2026 (both shifts). One gives five statements on insects, honey bees, human males and females and birds; one asks the honey bee's type by name; one asks what decides a bird's sex. All three turn on one question: which sex makes two kinds of gamete?",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbiv-sex-systems",
      name: "Chromosomal systems and the heterogametic sex",
      intuition:
        "In every chromosomal system one sex makes a single kind of gamete (homogametic) and the other makes two kinds (heterogametic). The heterogametic parent decides the sex of the child. In humans that is the father, through X or Y sperm. In birds it flips: the mother lays Z or W eggs, so the egg decides.",
      definition:
        "- **Humans (XX-XY):** 22 pairs of autosomes and one pair of sex chromosomes. The female is **XX**, homomorphic and **homogametic** (all eggs 22 + X). The male is **XY**, heteromorphic and **heterogametic** (half the sperms 22 + X, half 22 + Y). The **sperm** decides the sex, so the father, not the mother, determines it.\n" +
        "- **Many insects (XX-XO):** the female is XX; the male has a single X and no Y, so males make sperm with and without an X.\n" +
        "- **Birds (ZW-ZZ):** the **female is ZW** (heterogametic, half the eggs Z, half W); the **male is ZZ** (homogametic). The sex depends on **which egg** the sperm fertilizes.\n" +
        "- **Environment:** in the marine worm *Bonellia viridis*, a larva that settles on the sea floor becomes a female; one that lands on a female's proboscis becomes a male.\n" +
        "- Henking (1891) first saw the X chromosome, as the 'x-body', in the squash bug.",
      table: {
        columns: ["Organism", "Female", "Male", "Heterogametic sex"],
        rows: [
          { cells: ["Human being", "XX", "XY", "Male"] },
          { cells: ["Many insects", "XX", "XO", "Male"] },
          {
            cells: ["Birds", "ZW", "ZZ", "Female"],
            noteAmber: "9 April 2025 Shift I: insects XX-XO, honey bees haplo-diploid and birds ZW-ZZ were the true statements; human males are heteromorphic, not homomorphic.",
            pyqExampleId: "452c3300-d794-4fbb-b2cf-0a4d63ce398e",
          },
          { cells: ["Honey bee", "Diploid, 2n = 32", "Haploid, n = 16", "Decided by ploidy, not a sex chromosome"] },
        ],
      },
      pyqExampleId: "d4426795-9c1b-419e-a156-6417df13be38",
      selfCheckExample: {
        prompt: "In an insect with XX-XO sex determination, the male has 22 autosomes and one X. What kinds of sperm does he make, and how many chromosomes does a female of this species have?",
        steps: [
          "Meiosis halves the autosomes: every sperm gets 11.",
          "The single X goes to only half the sperms, so half carry 11 + X (12) and half carry 11 alone.",
          "The female is XX with 22 autosomes: 24 chromosomes.",
        ],
        answer: "Sperms with 11 + X and sperms with 11 only, half each; the female has 24.",
      },
      practiceSet: [
        { prompt: "Which sex is heterogametic in human beings?", answer: "The male (XY)" },
        { prompt: "What is the sex chromosome pair of a male bird?", answer: "ZZ" },
        { prompt: "What decides the sex of a Bonellia viridis larva?", answer: "Where it settles: on the sea floor it becomes female, on a female's proboscis it becomes male" },
        { prompt: "What are the sex chromosomes of a human female described as: homomorphic or heteromorphic?", answer: "Homomorphic (XX)" },
      ],
      traps: [
        {
          title: "Birds reverse the human pattern",
          body: "In birds the **female** is heterogametic (ZW). So 'females are homogametic' and 'males are heterogametic' are both false, and the sex depends on the **egg**, not the sperm.",
        },
        {
          title: "Human males are heteromorphic",
          body: "X and Y look different, so the male pair is **heteromorphic**; the female XX pair is **homomorphic**. Statements that swap these two words are the usual false ones.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbiv-honey-bee",
      name: "Haplo-diploid sex determination in honey bees",
      intuition:
        "A honey bee's sex depends on whether its egg was fertilized. A fertilized egg has two sets of chromosomes and becomes a female; an unfertilized egg has one set and becomes a male by parthenogenesis. Whether a female becomes a queen or a worker is then a matter of food, not genes.",
      definition:
        "- **Haplo-diploid** type: sex is set by the **number of chromosome sets**.\n" +
        "- **Females** (queen and workers) are **diploid, 2n = 32**, from fertilized eggs. **Males** (drones) are **haploid, n = 16**, from **unfertilized** eggs by **parthenogenesis**.\n" +
        "- The queen makes eggs (n = 16) by **meiosis**; the drone, already haploid, makes sperms (n = 16) by **mitosis**.\n" +
        "- A diploid larva fed **royal jelly** becomes a **queen** (fertile female); the others become **workers** (sterile females).",
      table: {
        columns: ["Feature", "Female (queen or worker)", "Male (drone)"],
        rows: [
          { cells: ["Develops from", "Fertilized egg", "Unfertilized egg"] },
          { cells: ["Chromosomes", "2n = 32", "n = 16"] },
          { cells: ["Gametes made by", "Meiosis", "Mitosis"] },
          { cells: ["What decides the caste", "Royal jelly makes a queen; others become workers", "Every drone is male"] },
        ],
      },
      pyqExampleId: "b85c1493-c2b5-4608-b1d6-96b17313c3ff",
      selfCheckExample: {
        prompt: "How many chromosomes are there in a sperm of a drone, and by which kind of division is it made?",
        steps: [
          "A drone is haploid, with n = 16 chromosomes in every cell.",
          "A haploid cell cannot halve its number again, so the sperms are made by mitosis.",
          "Each sperm therefore has 16 chromosomes.",
        ],
        answer: "16 chromosomes, made by mitosis.",
      },
      practiceSet: [
        { prompt: "From which kind of egg does a drone develop?", answer: "An unfertilized egg, by parthenogenesis" },
        { prompt: "What decides whether a diploid female bee becomes a queen or a worker?", answer: "Its food: larvae fed royal jelly become queens" },
        { prompt: "What is the chromosome number of a worker bee?", answer: "2n = 32" },
        { prompt: "Are worker bees fertile or sterile?", answer: "Sterile females" },
      ],
      traps: [
        {
          title: "No sex chromosomes in the honey bee",
          body: "The honey bee uses chromosome **sets**, not an X, Y, Z or W. Every option naming ZZ-ZW or XX-XY for the bee is wrong; the answer is **haplo-diploid**.",
        },
        {
          title: "Workers are female",
          body: "Queens and workers are **both** diploid females; only the drones are male. Food makes the difference between queen and worker, not chromosomes.",
        },
      ],
    },
  ],
};
