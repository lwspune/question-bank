import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_PI_MENDEL_NOTE: SubtopicNote = {
  subtopicName: "Mendel, Multiple Alleles and the Chromosomal Theory",
  title: "Mendel, Multiple Alleles and the Chromosomal Theory",
  oneLineDefinition:
    "Mendel's seven pairs of pea characters and which form is dominant, the patterns that go beyond simple dominance (multiple alleles, polygenic traits), and who tied genes to chromosomes and sex to the sperm.",
  whyItMatters:
    "This page has 6 of the chapter's 21 questions. Two are on Mendel's pea characters (which pair he did not study, the recessive form of each), two on ABO blood groups and polygenic skin colour, and two on the chromosomal theory's scientists and how sex is decided.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbpi-mendel-traits",
      name: "Mendel's seven pea characters",
      intuition:
        "Mendel chose seven characters of the garden pea, each with two clearly different forms, one of which always hid the other in the first generation. That hiding form is the dominant one. CUET asks you to recognise the seven pairs and to say which form is dominant.",
      definition:
        "- Mendel worked with the garden pea, *Pisum sativum*, for seven years (1856-1863).\n" +
        "- He used **true-breeding lines** and studied **seven pairs of contrasting traits**.\n" +
        "- **Law of dominance**: in a heterozygote one factor (dominant) masks the other (recessive). **Law of segregation**: the two factors separate when gametes form, so each gamete gets one.\n" +
        "- **Law of independent assortment**: in a dihybrid cross the two pairs of traits separate independently (9:3:3:1 in the F₂).\n" +
        "- Monohybrid F₂ ratios: phenotypic 3:1, genotypic 1:2:1.\n" +
        "- Pink flowers belong to the snapdragon (*Antirrhinum*), an example of incomplete dominance, not to Mendel's peas.",
      table: {
        columns: ["Character", "Dominant", "Recessive"],
        rows: [
          { cells: ["Stem height", "Tall", "Dwarf"] },
          { cells: ["Flower colour", "Violet", "White"] },
          { cells: ["Flower position", "Axial", "Terminal"] },
          { cells: ["Pod shape", "Inflated (full)", "Constricted"] },
          { cells: ["Pod colour", "Green", "Yellow"] },
          { cells: ["Seed shape", "Round", "Wrinkled"] },
          { cells: ["Seed colour", "Yellow", "Green"] },
        ],
      },
      selfCheckExample: {
        prompt: "A pea plant with round, yellow seeds is crossed with one with wrinkled, green seeds; all F₁ seeds are round and yellow. What F₂ phenotype ratio is expected?",
        steps: ["Two independently assorting characters, each 3:1 in the F₂."],
        answer: "9 round yellow : 3 round green : 3 wrinkled yellow : 1 wrinkled green",
      },
      practiceSet: [
        { prompt: "Which is dominant in pea: axial or terminal flowers?", answer: "Axial" },
        { prompt: "What is the monohybrid F₂ genotypic ratio?", answer: "1:2:1" },
        { prompt: "Which law says the two factors separate into different gametes?", answer: "The law of segregation" },
      ],
      pyqExampleId: "4cbd86a8-b25f-4a91-8eba-9fc9f0aff01f",
      traps: [
        {
          title: "Seed colour and pod colour run opposite",
          body: "In seeds, yellow is dominant over green; in pods, green is dominant over yellow. Read whether the question asks about the seed or the pod.",
        },
        {
          title: "Violet, not pink or red",
          body: "Mendel's flower colours were violet and white. Pink and red flowers appear in snapdragon and four o'clock plants, the examples of incomplete dominance.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbpi-beyond-mendel",
      name: "Beyond simple dominance: multiple alleles and polygenic traits",
      intuition:
        "Mendel's traits had one gene with two alleles, one dominant. Many real traits do not: some genes have more than two alleles in the population, some alleles are both expressed, and some traits are built by several genes adding up their effects.",
      definition:
        "- **Incomplete dominance**: the heterozygote is in between (snapdragon: red × white gives pink; F₂ ratio 1:2:1 for both phenotype and genotype).\n" +
        "- **Co-dominance**: both alleles are fully expressed in the heterozygote.\n" +
        "- **Multiple alleles**: more than two alleles of one gene exist in the population (each person still carries only two). The ABO blood group gene I has three: Iᴬ, Iᴮ and i. Iᴬ and Iᴮ are co-dominant; both are dominant over i. Six genotypes give four blood groups.\n" +
        "- **Polygenic inheritance**: several genes control one trait and each dominant allele adds a little to the effect, so the phenotypes form a smooth range. Human skin colour is the standard example, with three genes A, B and C.\n" +
        "- **Pleiotropy**: one gene affects several traits (phenylketonuria).",
      table: {
        columns: ["Pattern", "Example"],
        rows: [
          { cells: ["Incomplete dominance", "Flower colour in snapdragon"] },
          { cells: ["Co-dominance", "Iᴬ and Iᴮ of the ABO blood groups"] },
          { cells: ["Multiple alleles", "ABO blood groups (three alleles)"] },
          { cells: ["Polygenic", "Human skin colour, height"] },
          { cells: ["Pleiotropy", "Phenylketonuria"] },
        ],
      },
      selfCheckExample: {
        prompt: "A trait is controlled by three genes, each dominant allele adding equally. How many different shades are possible?",
        steps: [
          "Count the dominant alleles a person can carry: from none to six.",
          "Each count is a different shade.",
        ],
        answer: "Seven",
      },
      practiceSet: [
        { prompt: "How many alleles does the ABO blood group gene have?", answer: "Three" },
        { prompt: "What blood group has the genotype IᴬIᴮ?", answer: "AB" },
        { prompt: "What is the F₂ phenotypic ratio for incomplete dominance?", answer: "1:2:1" },
      ],
      pyqExampleId: "5a9a45e2-8d8d-4174-b0bc-dc90f30d8116",
      traps: [
        {
          title: "Multiple alleles, but only two in each person",
          body: "The population carries three ABO alleles, but each person has just two of them, one from each parent.",
        },
        {
          title: "AB blood is co-dominance, not incomplete dominance",
          body: "Both A and B sugars appear fully on the red cells of an AB person; nothing is blended halfway.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbpi-chromosome-theory",
      name: "The chromosomal theory and sex determination",
      intuition:
        "Mendel's factors were abstract. The chromosomal theory said they sit on chromosomes, which pair and separate at meiosis exactly as his factors did. Work on fruit flies then showed that genes on one chromosome are linked, and that how often they separate can be used to map them.",
      definition:
        "- **Sutton and Boveri** proposed the **chromosomal theory of inheritance**: genes are on chromosomes, and chromosomes segregate and assort independently.\n" +
        "- **Morgan** worked on *Drosophila* and coined **linkage** and **recombination**.\n" +
        "- **Sturtevant**, Morgan's student, used recombination frequency to draw the first **genetic maps**.\n" +
        "- **Henking** saw a nuclear structure in insects, which he called the **X-body**: the X chromosome.\n" +
        "- **Griffith** discovered **transformation** in bacteria (Streptococcus pneumoniae), a step towards DNA as the genetic material.\n" +
        "- **Sex in humans** is XX-XY type: every egg carries X; a sperm carries either X or Y. So the sperm decides the sex of the child. Birds use ZW-ZZ (the female is ZW); grasshoppers XO.",
      table: {
        columns: ["Scientist", "Contribution"],
        rows: [
          { cells: ["Sutton and Boveri", "Chromosomal theory of inheritance"] },
          { cells: ["T. H. Morgan", "Linkage and recombination (Drosophila)"] },
          { cells: ["Sturtevant", "First genetic maps"] },
          { cells: ["Henking", "X-body"] },
          { cells: ["Griffith", "Transformation in bacteria"] },
          { cells: ["de Vries", "Mutation; rediscovered Mendel"] },
        ],
      },
      selfCheckExample: {
        prompt: "In birds, which parent decides the sex of the offspring?",
        steps: ["The female is ZW and makes two kinds of egg; the male is ZZ and makes one kind of sperm."],
        answer: "The female",
      },
      practiceSet: [
        { prompt: "Who coined the terms linkage and recombination?", answer: "T. H. Morgan" },
        { prompt: "On which organism did Morgan work?", answer: "Drosophila melanogaster (fruit fly)" },
        { prompt: "What did Henking call the X chromosome?", answer: "The X-body" },
      ],
      pyqExampleId: "984757f5-7785-4711-b9fb-9ac32dea56f3",
      traps: [
        {
          title: "Morgan named linkage, Sturtevant drew maps",
          body: "Linkage and recombination are Morgan's terms; turning recombination frequencies into a genetic map was his student Sturtevant's work.",
        },
        {
          title: "In birds it is the mother who decides",
          body: "Human sex depends on the father's sperm, but birds are ZW-ZZ, so their sex depends on the mother's egg.",
        },
      ],
    },
  ],
};
