import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_PI_DISORDERS_NOTE: SubtopicNote = {
  subtopicName: "Genetic Disorders",
  title: "Genetic Disorders: Pedigree Symbols, Blood Disorders and Chromosomal Syndromes",
  oneLineDefinition:
    "The standard symbols of a human pedigree chart, the Mendelian blood disorders haemophilia, sickle-cell anaemia and thalassaemia, and the chromosomal disorders Down's, Klinefelter's and Turner's syndromes.",
  whyItMatters:
    "6 questions, all from Karnataka II PUC board papers, the most in this chapter. Pedigree symbols came three times: picture MCQs in 2025 and the 2026 Exam 2, and a 2-mark sketch in the 2026 Exam 1. Haemophilia was a 5-mark answer in 2024 and again in the 2026 Exam 1, paired there with α-thalassaemia; the karyotype and symptoms of Klinefelter's syndrome were a 2-mark question in 2024.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabpi-pedigree-symbols",
      name: "Pedigree analysis and its symbols",
      intuition:
        "Nobody can arrange crosses between people, so geneticists draw the family tree instead and mark who has the trait. A handful of fixed symbols (shapes for the sexes, shading for the affected, lines for matings and children) lets anyone read the chart the same way.",
      definition:
        "- Control crosses as in pea are **not possible in humans**, so the **family history** of a trait is studied. Analysing a trait over several generations of a family is **pedigree analysis**.\n" +
        "- It is a strong tool to **trace the inheritance** of a trait, abnormality or disease, and to tell whether it is **dominant or recessive** and whether it is linked to an **autosome or a sex chromosome**.\n" +
        "- **Square**: male. **Circle**: female. **Diamond**: sex unspecified.\n" +
        "- **Shaded** square or circle: an **affected** individual.\n" +
        "- **Single horizontal line** joining a male and a female: **mating**. **Double line**: **mating between relatives (consanguineous mating)**.\n" +
        "- A **vertical line** from the mating line leads down to the children; parents are drawn above and children below, **in order of birth from left to right**.\n" +
        "- NCERT's pedigree examples: **myotonic dystrophy** for an autosomal dominant trait and **sickle-cell anaemia** for an autosomal recessive trait.",
      table: {
        columns: ["Symbol", "Meaning"],
        rows: [
          { cells: ["Square", "Male"] },
          { cells: ["Circle", "Female"] },
          { cells: ["Diamond", "Sex unspecified"] },
          { cells: ["Shaded square or circle", "Affected individual"] },
          { cells: ["Single line between a square and a circle", "Mating"] },
          {
            cells: ["Double line between a square and a circle", "Consanguineous mating (between relatives)"],
            pyqExampleId: "9fcc0042-aa1d-448d-aef3-56f774858259",
            noteAmber: "Board 2025 asked this symbol as a picture MCQ.",
          },
          {
            cells: ["Mating line with a vertical line down to a shaded square", "Parents with a male child affected"],
            pyqExampleId: "de8bf089-ab6b-4dde-a3f5-4d776d1f9ba4",
            noteAmber: "Board 2026 (Exam 2) asked this symbol as a picture MCQ.",
          },
          { cells: ["Mating line with a vertical line down to a shaded circle", "Parents with a female child affected"] },
        ],
      },
      selfCheckExample: {
        prompt: "Describe how you would draw 'parents with a female child affected' in a pedigree chart.",
        steps: [
          "Draw a square (father) and a circle (mother) joined by a single horizontal line for the mating.",
          "From the middle of that line drop a vertical line to the child.",
          "Draw the child as a circle (female) and shade it (affected).",
        ],
        answer: "A square and a circle joined by a horizontal line, with a vertical line down to a shaded circle",
      },
      practiceSet: [
        { prompt: "What does a shaded square mean in a pedigree?", answer: "An affected male" },
        { prompt: "How is the birth order of children shown in a pedigree?", answer: "From left to right, below the parents" },
        { prompt: "Why is pedigree analysis used in humans?", answer: "Control crosses are not possible in human beings" },
      ],
      pyqExampleId: "00eed3f2-0ebc-4669-b780-7ec51e6c76a9",
      traps: [
        {
          title: "Single line or double line",
          body: "A single line is an ordinary mating; a double line is a mating between relatives. In a picture MCQ, count the lines before you choose.",
        },
        {
          title: "The child's shape gives its sex",
          body: "Parents with an affected son end in a shaded square; with an affected daughter, a shaded circle. Check the child's shape, not the parents'.",
        },
        {
          title: "A sketch question wants the drawing and its label",
          body: "When asked to sketch a symbol, draw it neatly and write its name beside it. A word answer with no drawing loses the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabpi-blood-disorders",
      name: "Blood disorders: haemophilia, sickle-cell anaemia and thalassaemia",
      intuition:
        "Three Mendelian disorders all spoil the blood, each in its own way. In haemophilia a clotting protein is missing, so bleeding does not stop. In sickle-cell anaemia the globin is built wrongly; in thalassaemia too little globin is built. Haemophilia rides on the X chromosome; the other two on autosomes.",
      definition:
        "- **Mendelian disorders** come mainly from alteration or mutation in a **single gene** and follow the laws of inheritance.\n" +
        "- **Haemophilia**: a **sex-linked recessive** disease. A **single protein** in the cascade of proteins for **blood clotting** is affected, so a simple cut causes **non-stop bleeding**.\n" +
        "- It passes from an **unaffected carrier (heterozygous) female to some of her sons**. A haemophilic female is **extremely rare**: her mother must be at least a carrier and her father haemophilic. **Queen Victoria** was a carrier, and her family pedigree shows many haemophilic descendants.\n" +
        "- **Sickle-cell anaemia**: **autosome-linked recessive**, alleles \\(\\text{Hb}^{\\text{A}}\\) and \\(\\text{Hb}^{\\text{S}}\\). Only \\(\\text{Hb}^{\\text{S}}\\text{Hb}^{\\text{S}}\\) is diseased. **Glutamic acid is replaced by valine at the sixth position of the beta globin chain** (codon GAG to GUG). Under **low oxygen tension** the haemoglobin polymerises and the RBC turns from a biconcave disc to a sickle shape.\n" +
        "- **Thalassaemia**: **autosome-linked recessive**, passed on when both parents are unaffected carriers. A mutation or deletion **reduces the synthesis** of one globin chain, giving abnormal haemoglobin and **anaemia**.\n" +
        "- **α-thalassaemia**: two closely linked genes **HBA1 and HBA2 on chromosome 16** of each parent; one or more of the four genes is mutated or deleted, and the more genes affected, the less α globin is made. **β-thalassaemia**: one gene **HBB on chromosome 11**.\n" +
        "- Thalassaemia is a **quantitative** problem (too few globin molecules); sickle-cell anaemia is a **qualitative** one (a wrongly working globin).",
      table: {
        columns: ["Disorder", "Linked to", "Inheritance", "What goes wrong"],
        rows: [
          { cells: ["Haemophilia", "X chromosome", "Sex-linked recessive", "A clotting protein is affected; non-stop bleeding"] },
          { cells: ["Sickle-cell anaemia", "An autosome", "Autosomal recessive", "Glu replaced by Val at position six of beta globin"] },
          { cells: ["α-thalassaemia", "Chromosome 16 (HBA1, HBA2)", "Autosomal recessive", "Less α globin made"] },
          { cells: ["β-thalassaemia", "Chromosome 11 (HBB)", "Autosomal recessive", "Less β globin made"] },
        ],
      },
      selfCheckExample: {
        prompt: "A woman with normal blood clotting, whose father was haemophilic, marries a man with normal clotting. What is the chance that a son of theirs is haemophilic, and the chance that a daughter is haemophilic?",
        steps: [
          "Her father gave her his only X, which carries the haemophilia allele, so she is a carrier.",
          "A son gets one of her two X chromosomes: half the time the affected one.",
          "A daughter also gets her father's normal X, so she can be at most a carrier.",
        ],
        answer: "One in two for a son; no daughter is haemophilic (half are carriers)",
      },
      practiceSet: [
        { prompt: "Which gene controls β-thalassaemia, and on which chromosome?", answer: "HBB, on chromosome 11" },
        { prompt: "Is thalassaemia a quantitative or a qualitative problem?", answer: "Quantitative: too few globin molecules are made" },
        { prompt: "Name the famous carrier of haemophilia in NCERT.", answer: "Queen Victoria" },
      ],
      pyqExampleId: "ed24ec74-d6e2-4f10-b9c8-28b0350dae4d",
      traps: [
        {
          title: "Fathers do not pass X-linked disorders to sons",
          body: "A father gives his Y to every son. A haemophilic son got the faulty X from his mother.",
        },
        {
          title: "A carrier is not a patient",
          body: "A heterozygous woman for haemophilia clots normally, and \\(\\text{Hb}^{\\text{A}}\\text{Hb}^{\\text{S}}\\) people look unaffected. Write them as carriers, not as affected.",
        },
        {
          title: "Two alpha genes, one beta gene",
          body: "α-thalassaemia has two closely linked genes (HBA1, HBA2); β-thalassaemia has one (HBB) on chromosome 11. Name the genes with the chromosome they sit on.",
        },
        {
          title: "Describe means more than naming",
          body: "A 5-mark answer on a disorder names it, says which chromosome and type of inheritance, what protein goes wrong and the symptom. A name and one line earns little.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabpi-karyotype",
      name: "Chromosomal disorders: Down's, Klinefelter's and Turner's syndromes",
      intuition:
        "Sometimes a chromosome pair fails to separate when gametes form, so a gamete carries one chromosome too many or one too few. The child then has an extra copy or a missing one, and the karyotype, the count written with the sex chromosomes, names the syndrome.",
      definition:
        "- **Chromosomal disorders** are caused by the **absence, excess or abnormal arrangement** of one or more chromosomes.\n" +
        "- **Aneuploidy**: gain or loss of a chromosome from **failure of segregation of chromatids** during cell division. **Polyploidy**: a whole extra set, from **failure of cytokinesis** after telophase; it is often seen in plants.\n" +
        "- A normal human cell has **46 chromosomes (23 pairs)**: 22 pairs of autosomes and one pair of sex chromosomes. An extra copy of a chromosome is **trisomy**; lacking one of a pair is **monosomy**.\n" +
        "- **Down's syndrome**: **trisomy of chromosome 21**, first described by **Langdon Down (1866)**. Short stature, small round head, furrowed tongue, partially open mouth, broad palm with a characteristic palm crease; physical, psychomotor and mental development is retarded.\n" +
        "- **Klinefelter's syndrome**: an extra X, karyotype **47, XXY**. Overall masculine development, but feminine development is also expressed (breasts develop: **gynaecomastia**). Such individuals are **sterile**.\n" +
        "- **Turner's syndrome**: one X missing, **45 with X0**. **Sterile females** with **rudimentary ovaries** and no other secondary sexual characters.",
      table: {
        columns: ["Syndrome", "Karyotype", "Sex", "Main features"],
        rows: [
          { cells: ["Down's", "47, trisomy 21", "Either", "Short, small round head, furrowed tongue, palm crease, retarded development"] },
          { cells: ["Klinefelter's", "47, XXY", "Male", "Masculine body with gynaecomastia; sterile"] },
          { cells: ["Turner's", "45, X0", "Female", "Rudimentary ovaries, no other secondary sexual characters; sterile"] },
        ],
      },
      selfCheckExample: {
        prompt: "A karyotype shows 44 autosomes and a single X chromosome. Name the syndrome, the sex of the person and two of its features.",
        steps: [
          "44 autosomes plus one X gives 45 chromosomes with X0.",
          "That is Turner's syndrome, a monosomy of a sex chromosome, in a female.",
          "She is sterile, with rudimentary ovaries, and lacks other secondary sexual characters.",
        ],
        answer: "Turner's syndrome (45, X0), a female; sterile with rudimentary ovaries and no other secondary sexual characters",
      },
      practiceSet: [
        { prompt: "Which chromosome is present in three copies in Down's syndrome?", answer: "Chromosome 21" },
        { prompt: "Who first described Down's syndrome, and when?", answer: "Langdon Down, in 1866" },
        { prompt: "What causes polyploidy?", answer: "Failure of cytokinesis after telophase, adding a whole set of chromosomes" },
      ],
      pyqExampleId: "81cacb86-542e-4980-84fc-7372a006a8d6",
      traps: [
        {
          title: "XXY is male, X0 is female",
          body: "Klinefelter's syndrome (XXY) gives a sterile male with gynaecomastia. Turner's syndrome (X0) gives a sterile female.",
        },
        {
          title: "Write the number with the karyotype",
          body: "Write 47, XXY or 45, X0, not just XXY or X0. A karyotype has the total count and the sex chromosomes.",
        },
        {
          title: "Aneuploidy is not polyploidy",
          body: "Down's, Klinefelter's and Turner's syndromes gain or lose single chromosomes: aneuploidy. Polyploidy adds a whole set.",
        },
      ],
    },
  ],
};
