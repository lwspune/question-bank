import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_PI_DISORDERS_NOTE: SubtopicNote = {
  subtopicName: "Genetic Disorders",
  title: "Genetic Disorders: Colour Blindness, Aneuploidy and the Three Syndromes",
  oneLineDefinition:
    "Colour blindness as a single-gene disorder, how aneuploidy and polyploidy arise, Down's syndrome as trisomy 21, Klinefelter's (XXY) and Turner's (XO) syndromes with their features, and how amniocentesis and the karyotype reveal a chromosomal disorder.",
  whyItMatters:
    "This page has 8 questions, the most in the chapter: one from 2023, three from 2025 and four from 2026. The 2025 paper asked the cause of aneuploidy with Down's symptoms, and as its OR the cause of polyploidy with Turner's symptoms; 2023 asked Turner's syndrome with symptoms; MCQs in 2025 and 2026 asked which syndrome has an extra or a missing X; 2026 also asked which colours a colour-blind person cannot tell apart, the cause of Klinefelter's syndrome and the meaning of amniocentesis.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbpi-colourblind",
      name: "Colour blindness, a Mendelian disorder",
      intuition:
        "Some disorders come from one faulty gene, not from a missing or extra chromosome. They pass down a family the way Mendel's traits do, which is why a family tree can trace them.",
      definition:
        "- **Mendelian disorders** are caused by an alteration or mutation in a **single gene** and are inherited by Mendel's rules. Haemophilia, cystic fibrosis, sickle-cell anaemia, colour blindness, phenylketonuria and thalassemia are examples.\n" +
        "- **Colour blindness** is a **sex-linked recessive** disorder. A mutation in certain genes on the **X chromosome** gives a defect in the red or the green cone of the eye, so the person **fails to tell red from green**.\n" +
        "- It occurs in about **8 per cent of males** but only about **0.4 per cent of females**: a male has one X, so a single faulty allele shows, while a female shows it only when both her X chromosomes carry it.\n" +
        "- A woman with one faulty allele is a **carrier** and sees colours normally; each of her sons has a 50 per cent chance of being colour blind.",
      table: {
        columns: ["Point", "Colour blindness"],
        rows: [
          { cells: ["Kind of disorder", "Mendelian (one gene), sex-linked recessive"] },
          { cells: ["Where the gene is", "On the X chromosome"] },
          { cells: ["Colours not told apart", "Red and green"] },
          { cells: ["How common", "About 8 per cent of males, about 0.4 per cent of females"] },
          { cells: ["Son of a carrier mother", "A 50 per cent chance of being colour blind"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two Mendelian disorders other than colour blindness.", answer: "Any two of haemophilia, sickle-cell anaemia, phenylketonuria, thalassemia and cystic fibrosis" },
        { prompt: "Why can a colour-blind boy have a mother with normal vision?", answer: "His only X comes from his mother, who can carry the faulty allele on one X and still see normally" },
      ],
      pyqExampleId: "065e8899-dbc8-4e2f-bb25-a7331e0f2a5b",
      traps: [
        {
          title: "Not a chromosomal disorder",
          body: "Colour blindness comes from a faulty gene; no chromosome is missing or extra. Keep it apart from Down's, Turner's and Klinefelter's syndromes, which follow on this page.",
        },
        {
          title: "Red and green, not every colour",
          body: "A colour-blind person still sees most colours. The usual form is a failure to tell red from green.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbpi-ploidy",
      name: "Aneuploidy and polyploidy",
      intuition:
        "A dividing cell can go wrong in two ways. If one pair of chromatids fails to separate, a daughter cell ends up one chromosome short or one too many. If the cell copies everything but never splits in two, it keeps a whole extra set.",
      definition:
        "- **Chromosomal disorders** are caused by the absence, excess or abnormal arrangement of one or more chromosomes.\n" +
        "- A normal human cell has **46 chromosomes (23 pairs)**: 22 pairs of autosomes and one pair of sex chromosomes.\n" +
        "- **Aneuploidy:** failure of segregation of chromatids during the cell division cycle gives the **gain or loss of a chromosome(s)**. An extra copy of one chromosome is **trisomy**; a missing one is **monosomy**.\n" +
        "- Examples of aneuploidy: Down's syndrome (an extra chromosome 21), Turner's syndrome (one X missing) and Klinefelter's syndrome (an extra X).\n" +
        "- **Polyploidy:** **failure of cytokinesis after the telophase stage** of cell division increases a **whole set of chromosomes**. It is often seen in **plants**.",
      table: {
        columns: ["Point", "Aneuploidy", "Polyploidy"],
        rows: [
          { cells: ["Cause", "Failure of segregation of chromatids", "Failure of cytokinesis after telophase"] },
          { cells: ["Change in number", "Gain or loss of one or a few chromosomes", "Increase by a whole set of chromosomes"] },
          { cells: ["Where seen", "Human syndromes such as Down's and Turner's", "Often in plants"] },
        ],
      },
      selfCheckExample: {
        prompt: "One human cell shows 47 chromosomes and another shows 45. Name the condition in each and the general term for both.",
        steps: [
          "47 = 46 + 1: one chromosome extra, a trisomy.",
          "45 = 46 − 1: one chromosome missing, a monosomy.",
          "Both are a gain or loss of single chromosomes, not of whole sets.",
        ],
        answer: "47 is trisomy and 45 is monosomy; both are aneuploidy",
      },
      practiceSet: [
        { prompt: "What is the normal chromosome number in a human cell?", answer: "46 (23 pairs: 22 pairs of autosomes and 1 pair of sex chromosomes)" },
        { prompt: "In which group of organisms is polyploidy often seen?", answer: "Plants" },
        { prompt: "Define monosomy.", answer: "The lack of one chromosome of a pair in an individual" },
      ],
      pyqExampleId: "d4765b93-1dc4-4c49-80d6-11ef287ba27a",
      traps: [
        {
          title: "Do not swap the two causes",
          body: "Aneuploidy comes from chromatids that fail to segregate; polyploidy comes from cytokinesis that fails after telophase. The 2025 paper asked both, one in the main question and one in its OR.",
        },
        {
          title: "A whole set versus a single chromosome",
          body: "Polyploidy adds complete sets. A change of one chromosome, as in Down's syndrome, is aneuploidy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbpi-down",
      name: "Down's syndrome",
      intuition:
        "One extra copy of a single small chromosome, number 21, is enough to change how the whole body and brain develop. That is why Down's syndrome shows in the face, the hands, the heart and in learning.",
      definition:
        "- **Cause:** an **additional copy of chromosome 21 (trisomy of 21)**, so the total becomes **47**. It is an autosomal aneuploidy.\n" +
        "- First described by **Langdon Down (1866)**.\n" +
        "- **Symptoms:**\n" +
        "- short stature with a small, round head;\n" +
        "- furrowed tongue and a partially open mouth;\n" +
        "- broad palm with a characteristic palm crease;\n" +
        "- retarded physical, psychomotor and mental development.\n" +
        "- Other features: broad flat face, flat back of the head, many loops on the finger tips, and congenital heart disease.",
      table: {
        columns: ["Point", "Down's syndrome"],
        rows: [
          { cells: ["Chromosome involved", "Chromosome 21 (an autosome), three copies"] },
          { cells: ["Total chromosomes", "47"] },
          { cells: ["Described by", "Langdon Down, 1866"] },
          { cells: ["Head and face", "Small round head, broad flat face, partially open mouth, furrowed tongue"] },
          { cells: ["Hands", "Broad palm with a characteristic crease"] },
          { cells: ["Development", "Physical, psychomotor and mental development retarded"] },
        ],
      },
      selfCheckExample: {
        prompt: "A girl's karyotype shows two X chromosomes, every autosome in a normal pair except chromosome 21, and three copies of chromosome 21. Count her chromosomes and name the disorder.",
        steps: [
          "21 autosome pairs other than 21 give 42 chromosomes.",
          "Three copies of chromosome 21 add 3, and the two X chromosomes add 2.",
          "Total = 42 + 3 + 2 = 47, one more than the normal 46.",
        ],
        answer: "47 chromosomes; Down's syndrome (trisomy 21)",
      },
      practiceSet: [
        { prompt: "Who first described Down's syndrome, and when?", answer: "Langdon Down, in 1866" },
        { prompt: "Is Down's syndrome caused by an autosome or a sex chromosome?", answer: "An autosome, chromosome 21" },
        { prompt: "Name two features of the hands or face in Down's syndrome.", answer: "Broad palm with a characteristic crease; small round head, furrowed tongue or partially open mouth" },
      ],
      pyqExampleId: "fde66df8-20ef-403b-97db-67934648112e",
      traps: [
        {
          title: "Trisomy of 21, not monosomy",
          body: "Down's syndrome has one copy of chromosome 21 too many. Writing a missing chromosome loses the mark.",
        },
        {
          title: "Not a sex-chromosome disorder",
          body: "Down's syndrome occurs in boys and girls alike, because chromosome 21 is an autosome. Turner's and Klinefelter's are the sex-chromosome syndromes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbpi-sexsyndromes",
      name: "Klinefelter's and Turner's syndromes",
      intuition:
        "These two are mirror images on the sex chromosomes. Klinefelter's is a male with one X too many; Turner's is a female with one X too few. Both are sterile, but for different reasons.",
      definition:
        "- Both arise from **non-disjunction of the sex chromosomes**, a failure of segregation during gamete formation.\n" +
        "- **Klinefelter's syndrome:** an **additional copy of the X chromosome** in a male, karyotype **47, XXY**. Overall masculine development, but some feminine development too, such as breast development (**gynaecomastia**). Such individuals are **sterile**. They are tall in stature.\n" +
        "- **Turner's syndrome:** **absence of one X chromosome**, karyotype **45 with XO**, in a female. Such females are **sterile** because the **ovaries are rudimentary**; they **lack other secondary sexual characters** and are **short in stature**.\n" +
        "- Haemophilia, often an option beside them, is a sex-linked recessive **gene** disorder, not a chromosomal one.",
      table: {
        columns: ["Point", "Klinefelter's syndrome", "Turner's syndrome"],
        rows: [
          { cells: ["Sex of the person", "Male", "Female"] },
          { cells: ["Karyotype", "47, XXY", "45, XO"] },
          { cells: ["Cause", "One extra X chromosome", "One X chromosome missing"] },
          { cells: ["Stature", "Tall", "Short"] },
          { cells: ["Body features", "Masculine, with gynaecomastia", "Secondary sexual characters not developed"] },
          { cells: ["Fertility", "Sterile", "Sterile, ovaries rudimentary"] },
        ],
      },
      selfCheckExample: {
        prompt: "A karyotype shows 44 autosomes and a single X chromosome. Name the disorder, the sex of the person and why the person cannot have children.",
        steps: [
          "44 + 1 = 45 chromosomes with sex chromosomes XO: one X is missing.",
          "This is Turner's syndrome, in a female.",
          "Her ovaries are rudimentary, so she is sterile.",
        ],
        answer: "Turner's syndrome, a female, sterile because the ovaries are rudimentary",
      },
      practiceSet: [
        { prompt: "What is gynaecomastia?", answer: "Development of breasts in a male, seen in Klinefelter's syndrome" },
        { prompt: "Write the karyotype of Turner's syndrome.", answer: "45 with XO (44 autosomes + X)" },
        { prompt: "Is haemophilia a chromosomal disorder?", answer: "No, it is a sex-linked recessive gene (Mendelian) disorder" },
      ],
      pyqExampleId: "64e6fff4-12f2-4c3d-a7f1-d13823d0b27d",
      traps: [
        {
          title: "Extra X is Klinefelter's, missing X is Turner's",
          body: "The board sets these two side by side in MCQs, in 2025 for an extra X and in 2026 for a missing X. Tie K to the extra letter in XXY.",
        },
        {
          title: "Turner's total is 45, not 46",
          body: "XO means only one sex chromosome, so the count is 44 + 1 = 45. Klinefelter's is 44 + 3 = 47.",
        },
        {
          title: "Symptoms need two or three points",
          body: "For 'symptoms of Turner's syndrome', write sterile with rudimentary ovaries, secondary sexual characters not developed, and short stature. One point alone is too thin.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbpi-amnio",
      name: "Detecting chromosomal disorders: karyotype and amniocentesis",
      intuition:
        "A chromosomal disorder is a counting problem, so it is found by counting. Photograph a cell's chromosomes, line them up in pairs and the extra or missing one stands out. Amniocentesis gets such cells from the fluid around an unborn baby.",
      definition:
        "- Chromosomal disorders such as Down's, Turner's and Klinefelter's syndromes can be studied by **analysis of karyotypes**: the chromosomes of a cell arranged in pairs and counted.\n" +
        "- **Amniocentesis:** some of the **amniotic fluid** around the developing foetus is drawn out, and the **foetal cells and dissolved substances** in it are analysed.\n" +
        "- It tests for genetic disorders such as **Down's syndrome, haemophilia and sickle-cell anaemia**, and for the survivability of the foetus.\n" +
        "- Using amniocentesis to find the **sex of the foetus** is banned by law in India, to check female foeticide.\n" +
        "- Spell it **amniocentesis**, from the amnion and its fluid; some prints write \"aminocentesis\".",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Karyotype", "The chromosomes of a cell arranged in pairs, used to spot a missing or extra chromosome"] },
          {
            cells: ["Amniocentesis", "Drawing a little amniotic fluid to study foetal cells and chemicals for genetic disorders"],
            noteAmber: "The 2026 paper asked this definition.",
          },
          { cells: ["Statutory ban", "Amniocentesis may not be used to find the sex of the foetus"] },
        ],
      },
      selfCheckExample: {
        prompt: "A doctor suspects that a foetus has an extra chromosome 21. How can the doctor check this before birth?",
        steps: [
          "Draw a small sample of amniotic fluid (amniocentesis); it contains foetal cells.",
          "Prepare the karyotype of those cells and count chromosome 21.",
          "Three copies of 21 confirm Down's syndrome.",
        ],
        answer: "By amniocentesis followed by karyotype analysis of the foetal cells",
      },
      practiceSet: [
        { prompt: "Which fluid is taken in amniocentesis?", answer: "Amniotic fluid surrounding the developing foetus" },
        { prompt: "Name two disorders that amniocentesis can detect.", answer: "Any two of Down's syndrome, haemophilia and sickle-cell anaemia" },
        { prompt: "Why is amniocentesis for sex determination banned in India?", answer: "To check female foeticide" },
      ],
      pyqExampleId: "4e5bef2e-26ac-46b1-a249-a8bc8bf3a263",
      traps: [
        {
          title: "A test for disorders, misused for sex",
          body: "Define amniocentesis as a test of foetal cells for genetic disorders. Mention sex determination only as its banned misuse.",
        },
        {
          title: "Amnio, not amino",
          body: "The word comes from the amnion, the membrane around the foetus. \"Aminocentesis\" is a misspelling; write amniocentesis.",
        },
      ],
    },
  ],
};
