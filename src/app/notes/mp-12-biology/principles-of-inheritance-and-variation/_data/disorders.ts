import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_PI_DISORDERS_NOTE: SubtopicNote = {
  subtopicName: "Genetic Disorders",
  title: "Genetic Disorders",
  oneLineDefinition:
    "Genetic disorders are Mendelian (one altered gene, such as haemophilia or colour blindness, traced through a family by pedigree analysis) or chromosomal (a chromosome gained or lost, as in Down's, Turner's and Klinefelter's syndromes).",
  whyItMatters:
    "6 questions, all from MP Board papers: one in 2023, one in 2024, two in 2025 and two in 2026. Pedigree analysis came twice (its meaning in 2023, its symbols as a diagram in 2025); the board also asked why a man never passes haemophilia to his son (2024), any one Mendelian disorder (2025), a true or false on colour blindness (2026) and the syndromes caused by an extra chromosome 21 and a lost X (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbpi-pedigree",
      name: "Pedigree analysis and its symbols",
      intuition:
        "We cannot make test crosses in people, so we read their family tree instead. Marking who had a trait across three or four generations shows whether it is dominant or recessive, and whether it rides on an autosome or the X chromosome.",
      definition:
        "- Controlled crosses are not possible in human beings, so the **family history** of a trait is studied instead. The analysis of a trait over **several generations of a family**, drawn as a **family tree**, is **pedigree analysis**.\n" +
        "- It is a strong tool of human genetics to **trace the inheritance** of a trait, abnormality or disease, and shows whether a trait is **dominant or recessive**, and **autosomal or sex-linked**.\n" +
        "**Standard symbols (draw each and label it):**\n" +
        "- **Square**: male. **Circle**: female. **Diamond**: sex unspecified.\n" +
        "- **Shaded** square or circle: an **affected** individual.\n" +
        "- A **horizontal line** joining a square and a circle: **mating**; a **double line**: **mating between relatives** (consanguineous mating).\n" +
        "- A **vertical line** from the mating line down to a line carrying the children: **parents above, children below**, in order of birth from left to right.\n" +
        "- Examples in the book: **myotonic dystrophy** (autosomal dominant) and **sickle-cell anaemia** (autosomal recessive).",
      table: {
        columns: ["Symbol", "Meaning"],
        rows: [
          { cells: ["Square / circle / diamond", "Male / female / sex unspecified"] },
          { cells: ["Shaded symbol", "Affected individual"] },
          { cells: ["Single horizontal line", "Mating"] },
          { cells: ["Double horizontal line", "Consanguineous mating (between relatives)"] },
          {
            cells: ["Vertical line to a row of symbols", "Parents above, children below in order of birth"],
            pyqExampleId: "7960d12d-b001-4224-b5b5-14e256ac1df9",
            noteAmber: "Board 2023 asked what pedigree analysis is.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "In a family tree, two parents who do not have a disease have one son with the disease and two unaffected daughters. Is the disease controlled by a dominant or a recessive allele? Explain.",
        steps: [
          "A dominant allele shows in anyone who carries it, so an affected child would need at least one affected parent.",
          "Here both parents are unaffected, yet their son is affected.",
          "So both parents must carry a hidden allele that showed when the son received it in double dose (or on his single X): the allele is recessive.",
        ],
        answer: "Recessive, because unaffected parents had an affected child, so they must carry the allele without showing it",
      },
      practiceSet: [
        { prompt: "Which symbol stands for a female in a pedigree?", answer: "A circle" },
        { prompt: "What does a double line between a male and a female mean in a pedigree?", answer: "Consanguineous mating (mating between relatives)" },
        { prompt: "Why is pedigree analysis used in humans instead of controlled crosses?", answer: "Controlled crosses cannot be performed in human beings" },
        { prompt: "Name one autosomal dominant trait used as a pedigree example.", answer: "Myotonic dystrophy" },
      ],
      pyqExampleId: "39196a5d-82d6-4369-81b3-3bee175e8b60",
      traps: [
        {
          title: "Shaded means affected",
          body: "A shaded square or circle is an affected person; an unshaded one is unaffected. A pedigree drawn without a key to the shading earns little.",
        },
        {
          title: "Square for male, circle for female",
          body: "Swapping the two symbols turns a correct family tree into a wrong one. Draw a small key with every symbol named.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbpi-mendelian",
      name: "Mendelian disorders: haemophilia, colour blindness, sickle-cell anaemia and others",
      intuition:
        "A Mendelian disorder follows one faulty gene through the family exactly as Mendel's pea traits did. When that gene sits on the X chromosome, a son can get it only from his mother, which is why such disorders show up mostly in boys.",
      definition:
        "- **Mendelian disorders** are caused by an alteration or mutation in a **single gene** and pass on by Mendel's principles; they may be **dominant or recessive**. Common ones: **haemophilia, cystic fibrosis, sickle-cell anaemia, colour blindness, phenylketonuria and thalassemia**.\n" +
        "- **Haemophilia**: a **sex-linked recessive** disease. A protein in the chain of blood-clotting proteins is affected, so a simple cut bleeds non-stop. A **heterozygous carrier female** passes it to some of her sons. A haemophilic female is very rare: her mother must be at least a carrier and her father haemophilic. **Queen Victoria** was a carrier.\n" +
        "- A son gets his **Y** chromosome from his father and his **X** from his mother, so a father **never passes an X-linked gene to his son**, only to his daughters.\n" +
        "- **Colour blindness**: a **sex-linked recessive** defect in the **red or green cone** of the eye, so a person **cannot tell red from green**. It occurs in about **8 per cent of males** and only about **0.4 per cent of females**. A carrier mother's son has a **50 per cent chance** of being colour blind.\n" +
        "- **Sickle-cell anaemia**: **autosomal recessive**, alleles **HbA** and **HbS**; only **HbSHbS** people are ill, and **HbAHbS** carriers show the sickle-cell trait. Valine replaces glutamic acid in beta-globin; under low oxygen the red blood cell becomes **sickle-shaped**.\n" +
        "- **Phenylketonuria**: **autosomal recessive**; the enzyme that converts **phenylalanine into tyrosine** is missing, so phenylalanine and phenylpyruvic acid build up in the brain and cause **mental retardation**.\n" +
        "- **Thalassemia**: **autosomal recessive** blood disease; too **few globin chains** are made, giving **anaemia**. It is a **quantitative** problem, while sickle-cell anaemia is a **qualitative** one.",
      table: {
        columns: ["Disorder", "Inheritance", "Main defect"],
        rows: [
          {
            cells: ["Haemophilia", "Sex-linked recessive", "Blood does not clot; non-stop bleeding"],
            pyqExampleId: "9f8083ce-62d1-4dfd-8bf1-88b3649b42bc",
            noteAmber: "Board 2025 asked any one Mendelian disorder.",
          },
          {
            cells: ["Colour blindness", "Sex-linked recessive", "Cannot tell red from green"],
            pyqExampleId: "b98b941f-f6ea-4ffa-a25c-0210494363e7",
            noteAmber: "Board 2026 said a colour-blind person can tell red from green (false).",
          },
          { cells: ["Sickle-cell anaemia", "Autosomal recessive", "Valine for glutamic acid; sickle-shaped cells"] },
          { cells: ["Phenylketonuria", "Autosomal recessive", "Phenylalanine not converted to tyrosine"] },
          { cells: ["Thalassemia", "Autosomal recessive", "Too few globin chains; anaemia"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A woman with normal vision whose father was colour blind marries a man with normal vision. What is the chance that their son will be colour blind, and can their daughter be colour blind?",
        steps: [
          "Her colour-blind father gave her his X, which carries the recessive gene, so she is a carrier.",
          "A son gets his X from his mother; half her eggs carry the faulty X, so a son has a 50 per cent chance of being colour blind.",
          "A daughter also gets her father's normal X, which masks the recessive gene, so she will not be colour blind (at most a carrier).",
        ],
        answer: "A son has a 50 per cent chance; a daughter will not be colour blind, though she may be a carrier",
      },
      practiceSet: [
        { prompt: "Which cells of the eye are defective in colour blindness?", answer: "The red or green cones" },
        { prompt: "Which enzyme activity is missing in phenylketonuria?", answer: "The conversion of phenylalanine into tyrosine" },
        { prompt: "Which genotype shows sickle-cell anaemia?", answer: "HbSHbS (homozygous for HbS)" },
        { prompt: "Name the queen whose family pedigree shows many haemophilic descendants.", answer: "Queen Victoria" },
        { prompt: "Why is thalassemia called a quantitative problem?", answer: "Too few globin molecules are made, while in sickle-cell anaemia the globin made is faulty" },
      ],
      pyqExampleId: "a08a97d7-9dc7-4e5d-8a95-e6d00baf6e3e",
      traps: [
        {
          title: "Haemophilia is X-linked, sickle cell is not",
          body: "Haemophilia and colour blindness are sex-linked recessive. Sickle-cell anaemia, phenylketonuria and thalassemia are autosomal recessive. Mixing the two groups loses the mark.",
        },
        {
          title: "Father to son is Y, not X",
          body: "A father gives his son a Y chromosome. So an X-linked gene goes from father to daughter, and from a carrier mother to her son.",
        },
        {
          title: "A carrier is not ill",
          body: "A carrier woman of haemophilia or colour blindness has normal clotting or vision because her other X is normal. She is unaffected but can pass the gene on.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbpi-syndromes",
      name: "Chromosomal disorders: aneuploidy, Down's, Turner's and Klinefelter's",
      intuition:
        "A chromosomal disorder is not one wrong letter but a missing or extra volume of the book. When chromatids fail to part at cell division, a gamete gets one chromosome too many or too few, and the child carries that imbalance in every cell.",
      definition:
        "- **Chromosomal disorders** come from the **absence, excess or abnormal arrangement** of one or more chromosomes. A normal human cell has **46 chromosomes (23 pairs)**: 22 pairs of autosomes and one pair of sex chromosomes.\n" +
        "- **Aneuploidy**: failure of chromatids to segregate during cell division leads to the **gain or loss of a chromosome**. An extra copy of one chromosome is **trisomy**; the lack of one of a pair is **monosomy**.\n" +
        "- **Polyploidy**: failure of **cytokinesis after telophase** adds a **whole set** of chromosomes; it is often seen in **plants**.\n" +
        "- **Down's syndrome**: an **extra copy of chromosome 21** (trisomy 21). Features: a broad flat face, flat back of the head, a big wrinkled tongue, a characteristic **palm crease**, many loops on the finger tips and **congenital heart disease**.\n" +
        "- **Turner's syndrome**: **loss of an X chromosome** in a female (**45, XO**). Short stature and **underdeveloped feminine characters**; such females are **sterile**, with rudimentary ovaries.\n" +
        "- **Klinefelter's syndrome**: an **extra X chromosome** in a male (**47, XXY**). Tall stature with **feminised characters** such as breast development; such males are sterile.",
      table: {
        columns: ["Syndrome", "Cause", "Karyotype", "Key features"],
        rows: [
          { cells: ["Down's", "Extra chromosome 21 (trisomy)", "47, with three copies of 21", "Broad flat face, palm crease, heart disease"] },
          { cells: ["Turner's", "Loss of one X in a female", "45, XO", "Short, underdeveloped feminine characters, sterile"] },
          { cells: ["Klinefelter's", "Extra X in a male", "47, XXY", "Tall, feminised characters, sterile"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A tall young man is found to be sterile and shows some breast development. His cells have 47 chromosomes. Name the likely syndrome, his sex chromosomes, and whether this is aneuploidy or polyploidy.",
        steps: [
          "Tall stature with feminised characters and sterility in a male point to Klinefelter's syndrome.",
          "It is caused by an extra X chromosome, so his sex chromosomes are XXY, giving 47 in all.",
          "One extra chromosome, not a whole extra set, is aneuploidy.",
        ],
        answer: "Klinefelter's syndrome, XXY (47 chromosomes); aneuploidy",
      },
      practiceSet: [
        { prompt: "What is aneuploidy?", answer: "The gain or loss of a chromosome due to failure of chromatids to segregate during cell division" },
        { prompt: "Failure of which step of cell division leads to polyploidy?", answer: "Cytokinesis after telophase" },
        { prompt: "In which group of organisms is polyploidy often seen?", answer: "Plants" },
        { prompt: "What is the karyotype of a person with Klinefelter's syndrome?", answer: "47, XXY" },
      ],
      pyqExampleId: "1a6e75fa-dfef-4e46-8d43-281e139ff246",
      traps: [
        {
          title: "Turner's is female, Klinefelter's is male",
          body: "Turner's syndrome is a female with one X (XO). Klinefelter's is a male with an extra X (XXY). Swapping the sex swaps the answer.",
        },
        {
          title: "Aneuploidy is not polyploidy",
          body: "One chromosome gained or lost is aneuploidy; a whole extra set of chromosomes is polyploidy, which arises when cytokinesis fails.",
        },
        {
          title: "Name the cause and two features",
          body: "For each syndrome write its cause and at least two features. A name alone scores one part of the marks.",
        },
      ],
    },
  ],
};
