import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_PI_ONEGENE_NOTE: SubtopicNote = {
  subtopicName: "Inheritance of One Gene",
  title: "Inheritance of One Gene",
  oneLineDefinition:
    "A monohybrid cross follows one character: the F1 shows only the dominant trait, the F2 brings back the recessive one in a quarter of the plants, a test cross reveals a hidden genotype, and incomplete dominance and co-dominance change the F1 picture.",
  whyItMatters:
    "8 questions, the most in this chapter, all written answers on MP Board papers, two in each year from 2023 to 2026. The board asks definitions (dominant and recessive gene, monohybrid and dihybrid cross, homozygous and heterozygous), the monohybrid cross as a line diagram (2024), the law of dominance with the F2 ratio (2026), the test cross with an example (2023, 2026) and co-dominance with an example (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbpi-dominance",
      name: "The monohybrid cross, dominance and segregation",
      intuition:
        "Each plant carries two copies of the gene for a trait and passes one at random to every gamete. When a dominant and a recessive copy sit together, only the dominant one shows, so the recessive trait hides in the F1 and reappears when two hidden copies meet in the F2.",
      definition:
        "- Mendel's **factors** are now called **genes**; the two contrasting forms of one gene, such as **T** (tall) and **t** (dwarf), are **alleles**. A capital letter marks the dominant allele, the small letter the recessive one.\n" +
        "- **Homozygous**: both alleles alike (**TT** or **tt**); it breeds true and forms one kind of gamete. **Heterozygous**: the alleles differ (**Tt**); it forms two kinds of gamete.\n" +
        "- **Genotype** is the genetic make-up (TT, Tt, tt); **phenotype** is the visible trait (tall, dwarf).\n" +
        "- **Dominant allele**: expresses itself even with its contrasting allele (T in Tt). **Recessive allele**: shows only when both copies are recessive (tt).\n" +
        "- **Monohybrid cross**: parents differ in **one pair** of contrasting characters. **Dihybrid cross**: they differ in **two pairs**.\n" +
        "**The monohybrid cross as a line diagram:**\n" +
        "- Parents: tall **TT** × dwarf **tt**; gametes **T** and **t**.\n" +
        "- F1: all **Tt**, all tall.\n" +
        "- F1 selfed, Tt × Tt; each parent gives **T** and **t** gametes in equal numbers. A **Punnett square** (devised by **Reginald C. Punnett**) shows the zygotes.\n" +
        "- F2: **1 TT : 2 Tt : 1 tt**, the **genotypic ratio 1 : 2 : 1**; since TT and Tt are both tall, the **phenotypic ratio is 3 tall : 1 dwarf**.\n" +
        "**Law of Dominance**: characters are controlled by discrete units called **factors**; factors occur in **pairs**; in a dissimilar pair one member **dominates** the other. It explains why only one parental trait shows in the F1, both show in the F2, and the **3 : 1** ratio.\n" +
        "**Law of Segregation**: alleles do not blend; the two alleles of a pair **separate at gamete formation**, so each gamete gets only one, and the recessive trait comes back unchanged in the F2.",
      table: {
        columns: ["Term", "Meaning", "Pea example"],
        rows: [
          {
            cells: ["Homozygous", "Both alleles of a gene the same; breeds true", "TT or tt"],
            pyqExampleId: "c7661a86-186f-4ba5-97c3-ecb2e37e83c9",
            noteAmber: "Board 2023 (the OR choice) asked the differences between homozygous and heterozygous.",
          },
          { cells: ["Heterozygous", "Two different alleles; forms two kinds of gamete", "Tt"] },
          {
            cells: ["Dominant allele", "Shows even in the presence of its contrasting allele", "T in Tt"],
            pyqExampleId: "e511aee0-884b-4cc8-b7e0-0372da9e1648",
            noteAmber: "Board 2025 (the OR choice) asked dominant and recessive gene.",
          },
          { cells: ["Recessive allele", "Shows only when both copies are recessive", "t in tt"] },
          {
            cells: ["Monohybrid cross", "Parents differ in one pair of contrasting characters", "TT × tt"],
            pyqExampleId: "aaa98475-8292-435b-9d3a-883bf4eafa8b",
            noteAmber: "Board 2024 asked the monohybrid cross with a line diagram; 2025 asked it with the dihybrid cross.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A heterozygous violet-flowered pea plant (Vv) is self-pollinated and gives 640 seeds that grow into plants. How many plants would you expect with violet flowers, how many with white, and how many of the violet ones would breed true?",
        steps: [
          "Vv × Vv gives one quarter VV, one half Vv and one quarter vv.",
          "Violet plants are VV and Vv together, three quarters of 640, which is 480; white plants are vv, one quarter of 640, which is 160.",
          "Only the VV plants breed true: one quarter of 640, which is 160.",
        ],
        answer: "480 violet and 160 white; 160 of the violet plants (VV) breed true",
      },
      practiceSet: [
        { prompt: "What are alleles?", answer: "Contrasting forms of the same gene, such as T and t" },
        { prompt: "Distinguish genotype from phenotype with an example.", answer: "Genotype is the genetic make-up (Tt); phenotype is the visible trait (tall)" },
        { prompt: "Who devised the square used to work out the offspring of a cross?", answer: "Reginald C. Punnett (the Punnett square)" },
        { prompt: "Why does the dwarf trait come back unchanged in the F2?", answer: "Alleles do not blend; they separate at gamete formation, so two t gametes can meet to give tt" },
        { prompt: "How many kinds of gamete does an RR seed plant form for seed shape?", answer: "One kind, R" },
      ],
      pyqExampleId: "ee2c77a0-fb71-4965-9b17-7208ca40c3ad",
      traps: [
        {
          title: "Two ratios from one cross",
          body: "The F2 of a monohybrid cross has a phenotypic ratio of three dominant to one recessive but a genotypic ratio of one to two to one. Write both, and say which is which.",
        },
        {
          title: "The line diagram needs gametes",
          body: "A line diagram that jumps from the parents to the F1 loses marks. Show the parents, their gametes, the F1, the F1 gametes and the F2, each on its own line.",
        },
        {
          title: "Three parts of the law of dominance",
          body: "Write all three points: factors are discrete units, they occur in pairs, and in a dissimilar pair one dominates. One point alone is not the full law.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbpi-testcross",
      name: "The test cross",
      intuition:
        "A tall pea plant looks the same whether it is TT or Tt. Cross it with a dwarf plant, which can give only t, and the offspring tell the secret: any dwarf among them means the tall parent was hiding a t.",
      definition:
        "- A **test cross** is a cross of an organism showing the **dominant phenotype** (genotype unknown) with the **homozygous recessive** parent, to find its genotype. Mendel used it on tall plants of the F2.\n" +
        "- If the unknown is **homozygous dominant**, every offspring shows the dominant trait.\n" +
        "- If it is **heterozygous**, half the offspring show the dominant trait and half the recessive trait.\n" +
        "**Diagram (in words) with violet (V) dominant over white (v):**\n" +
        "- Violet **VV** × white **vv**: all offspring **Vv**, violet. The violet parent was homozygous.\n" +
        "- Violet **Vv** × white **vv**: offspring **Vv** (violet) and **vv** (white) in equal numbers. The violet parent was heterozygous.",
      table: {
        columns: ["Unknown parent", "Crossed with", "Offspring", "Conclusion"],
        rows: [
          {
            cells: ["VV (violet)", "vv (white)", "All violet", "Homozygous dominant"],
            pyqExampleId: "2ef9a1e3-9f57-483d-9085-97d4ad5c6344",
            noteAmber: "Board 2023 asked the test cross with a diagram.",
          },
          { cells: ["Vv (violet)", "vv (white)", "Half violet, half white", "Heterozygous"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A gardener has a round-seeded pea plant and wants to know if it is RR or Rr. He crosses it with a wrinkled-seeded plant and gets 46 round and 44 wrinkled seeds. What is the genotype of his plant, and why?",
        steps: [
          "The wrinkled parent is rr and can give only r gametes.",
          "Wrinkled seeds (rr) appeared, so the round parent must also have given r gametes.",
          "Round and wrinkled seeds came in nearly equal numbers, as a heterozygote crossed with a recessive gives.",
        ],
        answer: "Rr (heterozygous), because wrinkled seeds appeared in about equal number with round ones",
      },
      practiceSet: [
        { prompt: "With what kind of parent is the unknown plant crossed in a test cross?", answer: "A homozygous recessive parent" },
        { prompt: "A yellow-seeded plant crossed with a green-seeded plant gives only yellow seeds. What is the yellow plant's genotype?", answer: "YY (homozygous dominant)" },
        { prompt: "Why is the recessive parent used in a test cross and not a dominant one?", answer: "It gives only recessive gametes, so the offspring's phenotypes show directly which alleles the unknown parent passed on" },
      ],
      pyqExampleId: "e40069cf-fe38-4b08-8391-3d8c3eb576ab",
      traps: [
        {
          title: "Recessive, not just any parent",
          body: "A test cross is always with the homozygous recessive. A cross of the unknown with another dominant-looking plant tells you nothing certain.",
        },
        {
          title: "State the conclusion for both results",
          body: "A full answer gives both outcomes: all dominant means homozygous, half and half means heterozygous. Giving one case loses a mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbpi-codominance",
      name: "Incomplete dominance, co-dominance and multiple alleles",
      intuition:
        "In incomplete dominance the two alleles mix their effect, like red and white paint giving pink. In co-dominance neither gives way and both show side by side, like a flag with two colours.",
      definition:
        "- **Incomplete dominance**: the F1 looks **in between** the two parents. In the **dog flower (snapdragon, Antirrhinum)**, red **RR** × white **rr** gives a **pink** F1 (**Rr**); the F2 is **1 red : 2 pink : 1 white**, so here the phenotypic ratio equals the genotypic ratio.\n" +
        "- **Co-dominance**: the F1 **resembles both parents**; both alleles express fully in the heterozygote.\n" +
        "- **Example, ABO blood groups**: the gene **I** has three alleles, **IA**, **IB** and **i**. IA and IB make slightly different sugars on the surface of red blood cells; **i makes no sugar**. IA and IB are each **completely dominant over i**, but **IA and IB together both express**: the person has both sugars and is blood group **AB**.\n" +
        "- Three alleles give **six genotypes** but **four blood groups** (A, B, AB, O). A gene with more than two alleles shows **multiple alleles**, seen only in population studies, since one person carries just two.\n" +
        "- In pea seeds, alleles **B** and **b** control starch: **BB** gives large starch grains and round seeds, **bb** small grains and wrinkled seeds. **Bb** seeds are round but their grains are of **intermediate size**: dominance depends on which phenotype you look at.",
      table: {
        columns: ["Genotype", "Sugars on red blood cells", "Blood group"],
        rows: [
          { cells: ["IA IA or IA i", "A only", "A"] },
          { cells: ["IB IB or IB i", "B only", "B"] },
          {
            cells: ["IA IB", "Both A and B (co-dominance)", "AB"],
            pyqExampleId: "1b9e6a3a-8910-46ca-86f6-c451a40fdd2f",
            noteAmber: "Board 2024 (the OR choice) asked co-dominance with an example.",
          },
          { cells: ["i i", "None", "O"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A mother is IA i and a father is IB i. Which blood groups can their children have, and what fraction of the children would you expect in each group?",
        steps: [
          "The mother gives IA or i; the father gives IB or i, each with equal chance.",
          "The four combinations are IA IB (group AB), IA i (group A), IB i (group B) and i i (group O).",
          "Each combination is equally likely, so each group is expected in one quarter of the children.",
        ],
        answer: "AB, A, B and O, each in one quarter of the children",
      },
      practiceSet: [
        { prompt: "What colour is the F1 when red and white snapdragons are crossed?", answer: "Pink (incomplete dominance)" },
        { prompt: "How many genotypes and how many phenotypes of the ABO blood group are possible?", answer: "Six genotypes and four phenotypes" },
        { prompt: "Which allele of the I gene produces no sugar?", answer: "i" },
        { prompt: "Why can multiple alleles be found only in population studies?", answer: "One individual carries only two alleles of a gene, so all three are seen only across many people" },
      ],
      pyqExampleId: "1b9e6a3a-8910-46ca-86f6-c451a40fdd2f",
      traps: [
        {
          title: "Pink is not co-dominance",
          body: "A blended, in-between F1 such as the pink snapdragon is incomplete dominance. In co-dominance both parental forms appear together, as in group AB.",
        },
        {
          title: "IA and IB are not dominant over each other",
          body: "IA and IB are each dominant over i, but co-dominant with each other. Writing that IA is dominant over IB is wrong.",
        },
        {
          title: "Name an example every time",
          body: "The question says explain with an example. Without the ABO blood groups (or another named case) the answer earns only the definition mark.",
        },
      ],
    },
  ],
};
