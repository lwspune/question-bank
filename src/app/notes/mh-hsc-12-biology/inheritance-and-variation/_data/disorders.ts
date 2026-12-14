import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_IV_DISORDERS_NOTE: SubtopicNote = {
  subtopicName: "Genetic Disorders",
  title: "Genetic Disorders: Down's, Turner's and Klinefelter's Syndromes and Thalassemia",
  oneLineDefinition:
    "Mendelian disorders caused by a changed gene, such as thalassemia, and chromosomal disorders caused by a missing or extra chromosome: Down's syndrome (trisomy 21), Turner's syndrome (44 + XO) and Klinefelter's syndrome (44 + XXY).",
  whyItMatters:
    "Five questions. Three were set in board papers: the disorder caused by non-disjunction of chromosome 21 with its characteristics (2024), chromosomal disorders with Turner's and Klinefelter's syndromes (2024), and six symptoms of trisomy 21 (2025). The textbook asks for an autosomal non-disjunction disorder and a match of trisomy, monosomy, holandric traits and the feminized male.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbiv-down-syndrome",
      name: "Down's syndrome (trisomy 21)",
      intuition:
        "One extra copy of a small autosome, chromosome 21, changes development throughout the body. It arises when the two chromosomes 21 fail to separate while an egg or sperm is forming, so one gamete carries both. The board asks for the cause and a list of symptoms, so learn at least six symptoms in a fixed order: mind, skeleton, face, eyes, hands.",
      definition:
        "- **Down's syndrome** is an **autosomal chromosomal disorder**, named after the physician **John Langdon Down**, who first described it in **1866**.\n" +
        "- Cause: an **extra copy of chromosome 21**, so there are three copies instead of a pair (**21st trisomy**) and **47** chromosomes instead of 46.\n" +
        "- The trisomy arises by **non-disjunction** (failure of separation) of chromosomes during gamete formation. Its incidence is distinctly higher in **mothers over 45 years old**.",
      table: {
        columns: ["Feature", "What is seen"],
        rows: [
          { cells: ["Mind", "Mild or moderate mental retardation"] },
          { cells: ["Skeleton", "Poor skeletal development"] },
          { cells: ["Head and face", "Small head, ears and mouth; face flat and rounded with a flat nose"] },
          { cells: ["Mouth", "Open mouth with protruding tongue"] },
          { cells: ["Eyes", "Slant up and out, with internal epicanthal folds"] },
          {
            cells: ["Hands", "Flat hands, stubby fingers, broad palm with a single palmar crease"],
            noteAmber: "Board 2025 asked any six symptoms of trisomy 21; 2024 asked the disorder and its characteristics.",
          },
        ],
      },
      pyqExampleId: "64cb9ebe-3f6c-43e2-a854-7e1c27832fbc",
      selfCheckExample: {
        prompt: "Write the chromosome make-up of a boy with Down's syndrome as autosomes plus sex chromosomes, and give his total chromosome number.",
        steps: ["A normal boy has 44 autosomes + XY.", "Down's syndrome adds one chromosome 21, an autosome: 45 autosomes + XY."],
        answer: "45 autosomes + XY, 47 chromosomes in all.",
      },
      practiceSet: [
        { prompt: "Who first described Down's syndrome, and in which year?", answer: "John Langdon Down, in 1866" },
        { prompt: "In mothers of which age is non-disjunction of chromosome 21 distinctly more frequent?", answer: "Mothers over 45 years old" },
        { prompt: "Is Down's syndrome an autosomal or a sex chromosomal disorder?", answer: "Autosomal" },
      ],
      traps: [
        {
          title: "Name the cause with the symptoms",
          body: "'Identify and enlist characteristics' gives marks for the name (Down's syndrome, 21st trisomy), the cause (non-disjunction, three copies of chromosome 21, 47 chromosomes) and the symptoms. A symptom list with no cause loses the first marks.",
        },
        {
          title: "Down's syndrome is not 44 + XY",
          body: "44 + XY is a normal male. The extra chromosome in Down's syndrome is an **autosome**, so a male with it has 45 autosomes + XY.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbiv-turner-klinefelter",
      name: "Turner's and Klinefelter's syndromes",
      intuition:
        "Both syndromes come from a mistake in the number of sex chromosomes. Turner's syndrome has one X too few (XO), giving a female with underdeveloped ovaries. Klinefelter's has one X too many in a male (XXY), giving a tall, sterile male with some female features. Learn them side by side, point against point.",
      definition:
        "- **Chromosomal disorders** are caused by the **absence or excess** of one or more chromosomes, or by their **abnormal arrangement**: Down's, Turner's and Klinefelter's syndromes.\n" +
        "- **Turner's syndrome (X monosomy, XO female):** a sex chromosomal disorder from non-disjunction during formation of the egg. 44 autosomes + XO; phenotypically female.\n" +
        "- **Klinefelter's syndrome (XXY male):** an extra X chromosome in a male, from non-disjunction of X during meiosis in the formation of the ovum. 44 + XXY; described as **feminized males**.",
      table: {
        columns: ["Point", "Turner's syndrome", "Klinefelter's syndrome"],
        rows: [
          { cells: ["Chromosomes", "44 + XO (45)", "44 + XXY (47)"] },
          { cells: ["Change", "One X missing (monosomy)", "One extra X"] },
          { cells: ["Sex", "Phenotypically female", "Male, overall masculine development (feminized male)"] },
          { cells: ["Height and build", "Short stature, webbed neck, broad shield-shaped chest", "Tall, with long arms"] },
          { cells: ["Gonads", "Poorly developed ovaries and breasts", "Underdeveloped testes; no spermatogenesis, so sterile"] },
          { cells: ["Other features", "Low posterior hairline, low intelligence", "Breast development (gynaecomastia), harsh voice pitch"] },
        ],
      },
      pyqExampleId: "6d046b5b-b483-47e6-a389-651214ec108b",
      selfCheckExample: {
        prompt: "A person has 47 chromosomes, including the sex chromosomes XXY. Name the syndrome, the sex of the person and whether the person can produce sperms.",
        steps: ["An extra X in a male (44 + XXY) is Klinefelter's syndrome.", "The person is male, with underdeveloped testes and no spermatogenesis."],
        answer: "Klinefelter's syndrome; male; no sperms are produced, so he is sterile.",
      },
      practiceSet: [
        { prompt: "How many chromosomes does a person with Turner's syndrome have?", answer: "45 (44 + XO)" },
        { prompt: "Why are people with Klinefelter's syndrome called feminized males?", answer: "They are male but show feminine development such as breast development (gynaecomastia)" },
        { prompt: "During the formation of which gamete does the non-disjunction behind Turner's syndrome occur?", answer: "The egg (ovum)" },
      ],
      traps: [
        {
          title: "Turner's is female, Klinefelter's is male",
          body: "XO (Turner's) gives a **female**; XXY (Klinefelter's) gives a **male**. The extra X does not stop a person with XXY from being male.",
        },
        {
          title: "Describe both on the same points",
          body: "Two syndromes in one question are best written as a table on the same points: chromosomes, sex, stature, gonads, other features. Two paragraphs on different points cost marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbiv-disorder-types",
      name: "Mendelian and chromosomal disorders, and thalassemia",
      intuition:
        "Genetic disorders come in two families. In a Mendelian disorder one gene is altered and the disorder follows Mendel's rules of inheritance. In a chromosomal disorder a whole chromosome is missing or extra. Sorting a disorder into its family is the first step of most match-the-column questions.",
      definition:
        "- **Mendelian disorders** are caused mainly by alteration or mutation of a gene: thalassemia, sickle-cell anaemia, colour blindness, haemophilia, phenylketonuria.\n" +
        "- **Chromosomal disorders** are caused by the absence or excess of one or more chromosomes, or their abnormal arrangement: Down's, Turner's and Klinefelter's syndromes.\n" +
        "- **Thalassemia** is an autosomal inherited recessive disease. Haemoglobin has four chains, 2 alpha and 2 beta. Alpha chains are controlled by two closely linked genes (HBA1, HBA2) on **chromosome 16**; the beta chain by one gene (HBB) on **chromosome 11**.\n" +
        "- Deletion or mutation of these genes gives abnormal haemoglobin synthesis: **alpha-thalassemia** or **beta-thalassemia**. Symptoms: anaemia, pale yellow skin, change in size and shape of RBCs, slow growth and development, dark urine. Patients need massive blood transfusion.",
      table: {
        columns: ["Disorder", "Family", "Cause"],
        rows: [
          { cells: ["Thalassemia", "Mendelian", "Autosomal recessive; alpha or beta globin genes"] },
          { cells: ["Sickle-cell anaemia", "Mendelian", "Autosomal recessive gene \\(\\text{Hb}^{S}\\)"] },
          { cells: ["Haemophilia, colour blindness", "Mendelian", "X-linked recessive genes"] },
          { cells: ["Down's syndrome", "Chromosomal (autosomal)", "Trisomy of chromosome 21"] },
          { cells: ["Turner's syndrome", "Chromosomal (sex chromosome)", "X monosomy, 44 + XO"] },
          { cells: ["Klinefelter's syndrome", "Chromosomal (sex chromosome)", "Extra X in a male, 44 + XXY"] },
        ],
      },
      pyqExampleId: "cf58a194-463e-4843-a889-2c95bc21dde8",
      selfCheckExample: {
        prompt: "Sort these into Mendelian and chromosomal disorders: haemophilia, Turner's syndrome, thalassemia, Down's syndrome.",
        steps: ["Haemophilia and thalassemia come from an altered gene.", "Turner's and Down's syndromes come from a missing or extra chromosome."],
        answer: "Mendelian: haemophilia, thalassemia. Chromosomal: Turner's syndrome, Down's syndrome.",
      },
      practiceSet: [
        { prompt: "On which chromosome is the gene for the beta globin chain of haemoglobin?", answer: "Chromosome 11 (the HBB gene)" },
        { prompt: "Give any three symptoms of thalassemia.", answer: "Any three of anaemia, pale yellow skin, change in size and shape of RBCs, slow growth and development, and dark urine" },
        { prompt: "What treatment do thalassemia patients need?", answer: "Massive blood transfusion" },
      ],
      traps: [
        {
          title: "Thalassemia is autosomal, not sex-linked",
          body: "Thalassemia, like sickle-cell anaemia, is an **autosomal recessive** Mendelian disorder. Haemophilia and colour blindness are the X-linked ones.",
        },
      ],
    },
  ],
};
