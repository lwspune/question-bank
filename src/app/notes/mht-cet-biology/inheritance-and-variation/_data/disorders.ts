import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_IV_DISORDERS_NOTE: SubtopicNote = {
  subtopicName: "Genetic Disorders",
  title: "Genetic disorders: syndromes, haemoglobin disorders and phenylketonuria",
  oneLineDefinition:
    "Mendelian and chromosomal disorders, the chromosome complements of Down's, Turner's and Klinefelter's syndromes with their symptoms, sickle cell anaemia and thalassemia with the haemoglobin genes, and phenylketonuria.",
  whyItMatters:
    "20 questions, three from the 9 April 2025 shifts and seventeen from 2026, the biggest page of the chapter: nine of the twelve 2026 shifts asked at least one. The shifts ask you to match a disorder with its cause, type or symptom, to pick the odd symptom out (gynaecomastia among Turner's signs, a change in RBC shape among Down's), to give a syndrome's chromosome complement, to say which enzyme PKU lacks and what it makes, and to work a sickle cell carrier cross.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbiv-disorder-classes",
      name: "Mendelian and chromosomal disorders, and their chromosome complements",
      intuition:
        "Sort every disorder with one question: is a gene faulty, or is a whole chromosome missing or extra? A faulty gene is a Mendelian disorder and is inherited by Mendel's rules. A wrong number of chromosomes is a chromosomal disorder, usually from non-disjunction, when a pair fails to separate during gamete formation. Then add the count: 47 for one extra, 45 for one missing.",
      definition:
        "- **Mendelian disorders:** caused by alteration or **mutation in a gene**. Examples: thalassemia, sickle cell anaemia, colour blindness, haemophilia, phenylketonuria.\n" +
        "- **Chromosomal disorders:** caused by **absence or excess** of one or more chromosomes, or their abnormal arrangement. Examples: Down's, Turner's and Klinefelter's syndromes.\n" +
        "- **Non-disjunction:** failure of a chromosome pair to separate during gamete formation, giving a gamete with one extra or one missing chromosome.\n" +
        "- **Down's syndrome:** an extra chromosome 21 (**trisomy 21**), 47 chromosomes, an **autosomal** aneuploid. More frequent when the mother is over 45. Named after John Langdon Down (1866).\n" +
        "- **Turner's syndrome:** **44 + XO** (45), X monosomy, a female. **Klinefelter's syndrome:** **44 + XXY** (47), an extra X in a male, from non-disjunction of X.",
      table: {
        columns: ["Disorder", "Kind", "Chromosomes or cause"],
        rows: [
          { cells: ["Thalassemia", "Mendelian (autosomal recessive)", "Faulty alpha or beta globin gene"] },
          { cells: ["Sickle cell anaemia", "Mendelian (autosomal recessive)", "Point mutation in the beta globin gene"] },
          {
            cells: ["Down's syndrome", "Chromosomal (autosomal)", "44 + XX or 44 + XY plus an extra 21: 47"],
            noteAmber: "25 April 2026 Shift II: an extra copy of chromosome 21 causes Down's syndrome.",
            pyqExampleId: "9d5f8389-2b8b-48fe-a8fa-c4e70043b186",
          },
          {
            cells: ["Turner's syndrome", "Chromosomal (sex chromosome)", "44 + XO: 45"],
            noteAmber: "10 May 2026 Shift I: the Turner's genotype is 44 autosomes + XO, not 45 autosomes + XO.",
            pyqExampleId: "81d28aef-d3f5-4508-9c5e-569aaaa5307f",
          },
          {
            cells: ["Klinefelter's syndrome", "Chromosomal (sex chromosome)", "44 + XXY: 47"],
            noteAmber: "21 April 2026 Shift II: pairing Klinefelter's with an XO complement is the mismatch.",
            pyqExampleId: "a3cdc19f-9a62-458e-843e-384fca45dcdf",
          },
        ],
      },
      pyqExampleId: "3885b180-0d43-4a0e-bb5e-a6f268211c62",
      selfCheckExample: {
        prompt: "An egg with no X chromosome is fertilized by a sperm carrying X. Give the chromosome complement of the child, its sex and the syndrome.",
        steps: [
          "The egg gives 22 autosomes and no sex chromosome; the sperm gives 22 autosomes and an X.",
          "The child has 44 autosomes + X, written 44 + XO, 45 in all.",
          "A single X with no Y gives a female: Turner's syndrome.",
        ],
        answer: "44 + XO (45), a female with Turner's syndrome.",
      },
      practiceSet: [
        { prompt: "Is haemophilia a Mendelian or a chromosomal disorder?", answer: "Mendelian" },
        { prompt: "What is the failure of chromosomes to separate during gamete formation called?", answer: "Non-disjunction" },
        { prompt: "How many chromosomes does a person with Klinefelter's syndrome have?", answer: "47 (44 + XXY)" },
        { prompt: "How many autosomes does a person with Down's syndrome have?", answer: "45 (44 plus the extra chromosome 21)" },
      ],
      traps: [
        {
          title: "Syndromes are chromosomal, not Mendelian",
          body: "Down's, Turner's and Klinefelter's are **chromosomal** disorders. A statement calling Turner's or Down's a Mendelian disorder is false; thalassemia is the Mendelian one in such lists.",
        },
        {
          title: "XO is Turner's, XXY is Klinefelter's",
          body: "**Turner's**: one X too few, female, 45. **Klinefelter's**: one X too many, male, 47. Swapping the two complements is the mismatch the CET sets.",
        },
        {
          title: "Count the autosomes right",
          body: "Turner's is **44** autosomes + XO, not 45 + XO. The total is 45, but the autosome count stays 44.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbiv-syndrome-signs",
      name: "Symptoms of Down's, Turner's and Klinefelter's syndromes",
      intuition:
        "Tie each symptom to its cause. Down's syndrome has an extra autosome, so it shows in the face, the hands and the mind. Turner's syndrome is a female missing an X, so it shows as short stature and underdeveloped female organs. Klinefelter's syndrome is a male with an extra X, so it shows feminine features in a tall, sterile man.",
      definition:
        "- **Down's syndrome:** mild to moderate mental retardation, poor skeletal development, small head, ears and mouth, a **flat, rounded face with a flat nose**, open mouth with **protruding tongue**, eyes slanting up and out with epicanthal folds, broad palm with a single palmar crease.\n" +
        "- **Turner's syndrome:** short stature, **webbed neck**, **lower posterior hairline**, **broad shield-shaped chest**, poorly developed **ovaries and breasts**, low intelligence.\n" +
        "- **Klinefelter's syndrome:** a male with overall masculine build but **gynaecomastia** (breast development), underdeveloped testes, **no spermatogenesis** (sterile), tall with long arms, harsh voice. Called **feminized males**.",
      table: {
        columns: ["Symptom", "Syndrome"],
        rows: [
          { cells: ["Flat, rounded face, flat nose, protruding tongue", "Down's"] },
          { cells: ["Single palmar crease, stubby fingers", "Down's"] },
          { cells: ["Webbed neck, low posterior hairline", "Turner's"] },
          {
            cells: ["Broad shield-shaped chest, poorly developed ovaries and breasts", "Turner's"],
            noteAmber: "10 May 2026 Shift I matched poorly developed ovaries and breasts with Turner's syndrome, and half moon RBCs with sickle cell anaemia.",
            pyqExampleId: "f5876d55-0fa9-4e12-be7c-9cd6a6d927ba",
          },
          {
            cells: ["Gynaecomastia, no spermatogenesis", "Klinefelter's"],
            noteAmber: "25 April 2026 Shift II: feminine characters with no spermatogenesis point to Klinefelter's syndrome.",
            pyqExampleId: "7acd2972-08bd-4d71-bf2c-e5eb897fc26d",
          },
        ],
      },
      pyqExampleId: "d7139445-9bc2-4ab3-b738-81fbe5c470b0",
      selfCheckExample: {
        prompt: "A tall man with long arms is found to be sterile and to have breast development. Name the syndrome and give his chromosome complement.",
        steps: [
          "Breast development (gynaecomastia) and sterility in a tall male are the signs of Klinefelter's syndrome.",
          "It comes from an extra X in a male.",
        ],
        answer: "Klinefelter's syndrome, 44 + XXY.",
      },
      practiceSet: [
        { prompt: "What is breast development in a male called?", answer: "Gynaecomastia" },
        { prompt: "Which syndrome shows eyes slanting up and out with epicanthal folds?", answer: "Down's syndrome" },
        { prompt: "Which syndrome shows a broad palm with a single palmar crease?", answer: "Down's syndrome" },
        { prompt: "Why are men with Klinefelter's syndrome sterile?", answer: "There is no spermatogenesis" },
      ],
      traps: [
        {
          title: "Gynaecomastia belongs only to Klinefelter's",
          body: "Gynaecomastia is breast development in a **male**, so it cannot be a Turner's sign. Webbed neck, a shield chest and a low hairline are Turner's; when one option is gynaecomastia, it is the odd one out.",
        },
        {
          title: "Blood cell changes are not Down's",
          body: "A change in the size and shape of red blood cells belongs to sickle cell anaemia and thalassemia. Down's syndrome shows in the face, the skeleton and the mind.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbiv-haemoglobin",
      name: "Sickle cell anaemia, thalassemia and the haemoglobin genes",
      intuition:
        "Haemoglobin is built from two alpha and two beta chains. Sickle cell anaemia makes a beta chain that is the wrong shape: a quality problem. Thalassemia makes too few chains: a quantity problem. Both are autosomal recessive, so carriers are healthy enough and two carriers can have an affected child.",
      definition:
        "- Haemoglobin has **four** polypeptide chains: **2 alpha and 2 beta**. Alpha chains are made under **HBA1 and HBA2 on chromosome 16**; the beta chain under a single gene **HBB on chromosome 11**.\n" +
        "- **Sickle cell anaemia:** a **point mutation** (one base changed) in the beta chain gene, so glutamic acid is replaced by valine at the sixth position. The globin is made but works wrongly. The gene \\(\\text{Hb}^S\\) is autosomal recessive, \\(\\text{Hb}^A\\) normal.\n" +
        "- Carriers \\(\\text{Hb}^A\\text{Hb}^S\\) have mild anaemia; their red cells turn **sickle (half moon) shaped** at low oxygen, so carriers are found by **examining blood under a microscope**. \\(\\text{Hb}^S\\text{Hb}^S\\) is lethal.\n" +
        "- **Thalassemia:** autosomal recessive; deletion or mutation of an alpha or beta globin gene, so **too few** globin chains are made (alpha or beta thalassemia). Symptoms: anaemia, **pale yellow skin**, **dark urine**, changed RBC size and shape, slow growth. Treated by repeated blood transfusion.",
      formula: {
        label: "Carrier × carrier for sickle cell",
        latex: "\\text{Hb}^A\\text{Hb}^S \\times \\text{Hb}^A\\text{Hb}^S \\rightarrow 1\\,\\text{Hb}^A\\text{Hb}^A : 2\\,\\text{Hb}^A\\text{Hb}^S : 1\\,\\text{Hb}^S\\text{Hb}^S",
        symbols: [
          { symbol: "Carrier", meaning: "the heterozygote, half of all children" },
          { symbol: "Homozygous sickle", meaning: "sickle cell anaemic, dies; survivors are 1 normal : 2 carriers" },
        ],
      },
      authoredExample: {
        prompt: "A sickle cell carrier woman marries a man with normal haemoglobin. What share of their children will be carriers, and can any be anaemic?",
        steps: [
          "Mother \\(\\text{Hb}^A\\text{Hb}^S\\) gives \\(\\text{Hb}^A\\) or \\(\\text{Hb}^S\\), half each.",
          "Father \\(\\text{Hb}^A\\text{Hb}^A\\) gives only \\(\\text{Hb}^A\\).",
          "Children: \\(\\text{Hb}^A\\text{Hb}^A\\) and \\(\\text{Hb}^A\\text{Hb}^S\\), half each; none can be \\(\\text{Hb}^S\\text{Hb}^S\\).",
        ],
        answer: "50% carriers; no anaemic child.",
      },
      pyqExampleId: "bcd3ab30-f218-475d-a030-4c5fc0716be1",
      selfCheckExample: {
        prompt: "Two sickle cell carriers have children. Among the children who survive, what fraction are carriers?",
        steps: [
          "The children are born 1 normal : 2 carrier : 1 anaemic.",
          "The anaemic ones (\\(\\text{Hb}^S\\text{Hb}^S\\)) die, leaving 1 normal : 2 carrier.",
          "So 2 of every 3 survivors are carriers.",
        ],
        answer: "Two thirds.",
      },
      practiceSet: [
        { prompt: "How are sickle cell carriers identified?", answer: "By examining their blood under a microscope" },
        { prompt: "Is thalassemia a problem of too few globin chains or of faulty ones?", answer: "Too few globin chains" },
        { prompt: "Which disorder gives pale yellow skin and dark urine?", answer: "Thalassemia" },
        { prompt: "What shape do a carrier's red cells take at low oxygen?", answer: "Sickle (half moon) shaped" },
      ],
      traps: [
        {
          title: "Alpha on 16, beta on 11",
          body: "The two alpha genes HBA1 and HBA2 are on **chromosome 16**; the beta gene HBB is on **chromosome 11**. Statements that put them the other way round are false.",
        },
        {
          title: "Point mutation, not frame shift",
          body: "Sickle cell anaemia changes **one base**: a point (substitution) mutation. Inversion, duplication and frame shift are the distractors.",
        },
        {
          title: "Few chains against faulty chains",
          body: "**Thalassemia**: too **few** globin chains. **Sickle cell**: a **faulty** globin chain. Match columns pair each disorder with the other's description.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbiv-pku",
      name: "Phenylketonuria and the other inborn and autosomal disorders",
      intuition:
        "Phenylalanine from food is normally turned into tyrosine by one enzyme. In phenylketonuria that enzyme is missing, so phenylalanine piles up in the blood and brain and spills into the urine. The name tells the story: phenyl compounds in the urine.",
      definition:
        "- **Phenylketonuria (PKU):** an inborn metabolic disorder caused by an **autosomal recessive** gene in the homozygous condition.\n" +
        "- The enzyme **phenylalanine hydroxylase** is not produced, so **phenylalanine is not converted into tyrosine**.\n" +
        "- Phenylalanine and its derivatives collect in the **blood and cerebrospinal fluid**, harming brain development and causing mental retardation. The excess is passed in the **urine**, hence the name.\n" +
        "- **Huntington's disease** is **autosomal dominant**, not sex-linked.",
      table: {
        columns: ["Disorder", "Inheritance", "Key fact"],
        rows: [
          { cells: ["Phenylketonuria", "Autosomal recessive", "No phenylalanine hydroxylase; phenylalanine not made into tyrosine"] },
          {
            cells: ["Huntington's disease", "Autosomal dominant", "Not a sex-linked disorder"],
            noteAmber: "9 April 2025 Shift II: of hypertrichosis, bleeder's disease, Huntington's disease and colourblindness, only Huntington's is not sex linked.",
            pyqExampleId: "93354f53-bb0a-43a1-bb88-4f3cc05b15ab",
          },
          { cells: ["Cystic fibrosis", "Autosomal recessive", "Shows equally in both sexes"] },
        ],
      },
      pyqExampleId: "841803a1-b22d-4c70-9d65-d0479cd7b4b0",
      selfCheckExample: {
        prompt: "Two parents with normal metabolism have a child with phenylketonuria. What are the genotypes of the parents?",
        steps: [
          "PKU is autosomal recessive, so the child is pp.",
          "Each parent gave a p but is normal, so each also has a dominant P.",
        ],
        answer: "Both parents are heterozygous carriers (Pp).",
      },
      practiceSet: [
        { prompt: "Why is the disorder called phenylketonuria?", answer: "Excess phenylalanine is passed out in the urine" },
        { prompt: "How does PKU affect a child's brain?", answer: "It affects brain development and causes mental retardation" },
        { prompt: "In which body fluids does phenylalanine collect in PKU?", answer: "Blood and cerebrospinal fluid" },
        { prompt: "Which of these is autosomal dominant: phenylketonuria or Huntington's disease?", answer: "Huntington's disease" },
      ],
      traps: [
        {
          title: "Phenylalanine to tyrosine, not the reverse",
          body: "The enzyme converts **phenylalanine into tyrosine**. A statement saying it converts tyrosine into phenylalanine is false, and so is one calling PKU a dominant disorder.",
        },
        {
          title: "Phenylalanine in the urine is PKU",
          body: "Excess phenylalanine in urine points to **phenylketonuria**, not albuminuria, gout or a urinary infection. The name itself says phenyl compounds in the urine.",
        },
      ],
    },
  ],
};
