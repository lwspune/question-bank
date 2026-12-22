import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_PI_DISORDERS_NOTE: SubtopicNote = {
  subtopicName: "Genetic Disorders",
  title: "Pedigrees, Mendelian Disorders and Chromosomal Syndromes",
  oneLineDefinition:
    "The symbols of a pedigree chart, the sex-linked disorders colour blindness and haemophilia, sickle-cell anaemia, phenylketonuria and thalassemia, and the Down's, Klinefelter's and Turner's syndromes.",
  whyItMatters:
    "6 questions, the most of any page here, from 2024 to 2026. Four are 2-mark answers: draw the pedigree symbols (2024), two symptoms of sickle-cell anaemia and what Klinefelter's syndrome is (2025), and what Turner's syndrome is (2026). The two MCQs ask for a sex-linked character (2025) and the one disorder in a list that is not chromosomal (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbpi-pedsymbols",
      name: "Pedigree analysis and its symbols",
      intuition:
        "Geneticists cannot arrange marriages to test a human trait the way Mendel crossed peas. Instead they read the family's own history, drawn as a family tree with a fixed set of shapes, and work out how the trait has passed down.",
      definition:
        "- Controlled crosses are not possible in humans, so the **family history** of a trait is studied instead. Analysing a trait over **several generations of a family** is **pedigree analysis**.\n" +
        "- It traces a trait, an abnormality or a disease, and shows whether it is **dominant or recessive** and whether it is **autosomal or sex-linked**.\n" +
        "- The chart uses standard symbols (table). A 2-mark question may ask you to **draw** them: draw each shape neatly and write its meaning beside it.",
      table: {
        columns: ["Symbol (drawn)", "Meaning"],
        rows: [
          { cells: ["Square", "Male"] },
          { cells: ["Circle", "Female"] },
          { cells: ["Diamond", "Sex unspecified"] },
          { cells: ["Shaded (filled) square or circle", "Affected individual"] },
          { cells: ["Single horizontal line joining a square and a circle", "Mating"] },
          { cells: ["Double horizontal line joining them", "Consanguineous mating (between relatives)"] },
          { cells: ["Vertical line down from the mating line to a row of symbols", "Parents above, their children below in order of birth"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a pedigree, a shaded circle is joined by a double horizontal line to an unshaded square. What does this part of the chart show?",
        steps: [
          "A shaded circle is an affected female; an unshaded square is an unaffected male.",
          "A double line is a mating between relatives.",
        ],
        answer: "An affected woman in a consanguineous mating with an unaffected man who is her relative",
      },
      practiceSet: [
        { prompt: "Why is pedigree analysis used in humans instead of controlled crosses?", answer: "Controlled crosses cannot be made in humans, so the family history of the trait is studied" },
        { prompt: "What does a shaded symbol mean in a pedigree?", answer: "An affected individual" },
      ],
      pyqExampleId: "73e1cbd9-29f0-432c-954d-bd690d942744",
      traps: [
        {
          title: "One line or two",
          body: "A single line is an ordinary mating; a double line is a mating between relatives. Draw the two lines clearly apart.",
        },
        {
          title: "Drawing questions want drawings",
          body: "When the question says draw, the marks are for the shapes. A written list of \"square for male\" without the shapes may lose marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbpi-xlinked",
      name: "Sex-linked recessive disorders: colour blindness and haemophilia",
      intuition:
        "A boy has only one X chromosome, so one faulty recessive gene on it is enough to show. A girl has two X chromosomes, and a normal gene on the second hides the faulty one. That is why these disorders are far more common in boys, and why a mother can pass them on without having them.",
      definition:
        "- **Colour blindness** is a **sex-linked recessive** disorder: a defect in the **red or green cone** of the eye, so red and green cannot be told apart. The genes are on the **X chromosome**.\n" +
        "- It occurs in about **8 per cent of males** and only about **0.4 per cent of females**. The son of a woman who carries the gene has a **50 per cent** chance of being colour blind. A daughter is colour blind only if her mother is a carrier **and** her father is colour blind.\n" +
        "- **Haemophilia** is a **sex-linked recessive** disease in which one protein of the **blood-clotting cascade** is affected, so a simple cut bleeds without stopping.\n" +
        "- It passes from an **unaffected carrier female** to some of her **sons**. A haemophilic female is extremely rare: her mother must be at least a carrier and her father haemophilic.\n" +
        "- **Queen Victoria** was a carrier; her family pedigree shows many haemophilic descendants.\n" +
        "- Sickle-cell anaemia, by contrast, is **autosomal**, not sex-linked.",
      table: {
        columns: ["Point", "Colour blindness", "Haemophilia"],
        rows: [
          { cells: ["Inheritance", "X-linked recessive", "X-linked recessive"] },
          { cells: ["What goes wrong", "Defect in the red or green cone", "One clotting protein is affected"] },
          { cells: ["Effect", "Red and green cannot be told apart", "A small cut keeps bleeding"] },
          { cells: ["Who shows it most", "Males (about 8 per cent, females about 0.4 per cent)", "Males; affected females extremely rare"] },
        ],
      },
      selfCheckExample: {
        prompt: "A woman who carries the colour blindness gene marries a man with normal vision. What chance does each son have of being colour blind, and each daughter?",
        steps: [
          "Each son gets his X from the mother: half her X chromosomes carry the gene, so a son has a 50 per cent chance.",
          "Each daughter gets the father's normal X, which hides the gene: no daughter is colour blind, though half are carriers.",
        ],
        answer: "Sons: 50 per cent; daughters: 0 per cent (half of them carriers)",
      },
      practiceSet: [
        { prompt: "Why is haemophilia so rare in females?", answer: "A haemophilic female needs a carrier (or affected) mother and a haemophilic father" },
        { prompt: "Which part of the eye is defective in colour blindness?", answer: "The red or green cone" },
        { prompt: "Name the queen whose pedigree shows many haemophilic descendants.", answer: "Queen Victoria (a carrier)" },
      ],
      pyqExampleId: "fe57089e-78a9-49e2-945c-042d37a09bd5",
      traps: [
        {
          title: "Sex-linked means on the X",
          body: "A character is sex-linked when its gene sits on the X chromosome, as in colour blindness and haemophilia. Sickle-cell anaemia is on an autosome.",
        },
        {
          title: "The carrier mother is unaffected",
          body: "A carrier woman has one normal X that hides the gene. Do not mark her as affected in a pedigree; her sons may be.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbpi-autorecessive",
      name: "Sickle-cell anaemia, phenylketonuria and thalassemia",
      intuition:
        "These three are faults in single genes on autosomes, so boys and girls get them equally. Each needs two faulty copies to show. Parents who each carry one faulty copy look healthy but can have an affected child.",
      definition:
        "- **Mendelian disorders** come from an alteration in a **single gene**; they may be dominant or recessive. Examples: haemophilia, cystic fibrosis, sickle-cell anaemia, colour blindness, phenylketonuria, thalassemia.\n" +
        "- **Sickle-cell anaemia** is **autosomal recessive**, controlled by the alleles \\(Hb^A\\) and \\(Hb^S\\). Only \\(Hb^SHb^S\\) is diseased; \\(Hb^AHb^S\\) looks unaffected but is a carrier (**sickle-cell trait**). **Glutamic acid is replaced by valine** at the **sixth position of the beta globin chain**, from one base change in the sixth codon, GAG to GUG.\n" +
        "- Under **low oxygen tension** the faulty haemoglobin polymerises and the red blood cell changes from a **biconcave disc** to an **elongated sickle** shape. For a symptoms answer: the sickled cells break easily, so the patient is **anaemic, weak and tired**; they can also **block small blood vessels**, causing **pain**.\n" +
        "- **Phenylketonuria**, autosomal recessive: the enzyme that converts **phenylalanine into tyrosine** is missing, so phenylalanine builds up and turns into **phenylpyruvic acid**; in the brain this causes **mental retardation**, and it is passed out in the urine.\n" +
        "- **Thalassemia**, autosomal recessive: too little of one globin chain is made. Alpha thalassemia involves genes HBA1 and HBA2 on chromosome 16; beta thalassemia the gene HBB on chromosome 11. It is a **quantitative** problem (too few globin molecules); sickle-cell anaemia is a **qualitative** one (a faulty globin).",
      table: {
        columns: ["Disorder", "Inheritance", "What goes wrong"],
        rows: [
          { cells: ["Sickle-cell anaemia", "Autosomal recessive", "Valine replaces glutamic acid at position 6 of the beta globin chain"] },
          { cells: ["Phenylketonuria", "Autosomal recessive", "No enzyme to convert phenylalanine to tyrosine"] },
          { cells: ["Thalassemia", "Autosomal recessive", "Too little alpha or beta globin is made"] },
          { cells: ["Myotonic dystrophy", "Autosomal dominant", "One faulty allele is enough for the trait to show"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two people who are both carriers of sickle-cell anaemia (\\(Hb^AHb^S\\)) have a child. What is the chance the child has the disease, and the chance it is a carrier?",
        steps: [
          "Each parent passes \\(Hb^A\\) or \\(Hb^S\\) with equal chance.",
          "Children: \\(\\frac{1}{4}\\) \\(Hb^AHb^A\\), \\(\\frac{1}{2}\\) \\(Hb^AHb^S\\), \\(\\frac{1}{4}\\) \\(Hb^SHb^S\\).",
        ],
        answer: "One in four has the disease; one in two is a carrier",
      },
      practiceSet: [
        { prompt: "Which amino acid takes the place of glutamic acid in sickle-cell haemoglobin?", answer: "Valine" },
        { prompt: "Which substance builds up in the blood of a person with phenylketonuria?", answer: "Phenylalanine (turned into phenylpyruvic acid)" },
        { prompt: "How does thalassemia differ from sickle-cell anaemia?", answer: "Thalassemia makes too few globin molecules (quantitative); sickle-cell anaemia makes a faulty globin (qualitative)" },
      ],
      pyqExampleId: "92c1669b-ca15-4c53-bcb8-c18fb507d834",
      traps: [
        {
          title: "Beta chain, sixth position",
          body: "The change is in the BETA globin chain, at the sixth amino acid. Writing alpha chain, or a different position, loses the mark.",
        },
        {
          title: "Carriers are not patients",
          body: "\\(Hb^AHb^S\\) people look healthy; only \\(Hb^SHb^S\\) people have the disease. Do not call the carrier diseased.",
        },
        {
          title: "Give symptoms when asked for symptoms",
          body: "A question asking for symptoms wants effects on the patient (anaemia, tiredness, pain). The amino acid change is the cause; add it only as a lead-in.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbpi-syndromes",
      name: "Chromosomal disorders: Down's, Klinefelter's and Turner's syndromes",
      intuition:
        "In a Mendelian disorder one gene is faulty. In a chromosomal disorder a whole chromosome is missing or extra, so hundreds of genes are present in the wrong dose. The effects are therefore broad and often serious.",
      definition:
        "- **Chromosomal disorders** come from the **absence, excess or abnormal arrangement** of one or more chromosomes. A normal human cell has **46** chromosomes (22 pairs of autosomes and one pair of sex chromosomes).\n" +
        "- **Down's syndrome**: an extra copy of **chromosome 21** (trisomy 21), first described by **Langdon Down (1866)**. Short stature, small round head, furrowed tongue, partly open mouth, broad palm with a characteristic crease; physical, psychomotor and mental development is retarded.\n" +
        "- **Klinefelter's syndrome**: an extra **X** in a male, karyotype **47, XXY**. Overall masculine development, but breasts develop (**gynaecomastia**); the individual is **sterile**.\n" +
        "- **Turner's syndrome**: one X is **absent**, karyotype **45 with XO**. The female is **sterile** because the **ovaries are rudimentary**, and other secondary sexual characters are lacking.\n" +
        "- **Haemophilia, colour blindness, sickle-cell anaemia, phenylketonuria and thalassemia are Mendelian**, not chromosomal: a single gene is changed, while the chromosome number is normal.",
      table: {
        columns: ["Syndrome", "Karyotype", "Sex", "Key features"],
        rows: [
          { cells: ["Down's", "47, trisomy of 21", "Male or female", "Short stature, furrowed tongue, palm crease, retarded mental development"] },
          { cells: ["Klinefelter's", "47, XXY", "Male", "Breast development (gynaecomastia), sterile"] },
          { cells: ["Turner's", "45, XO", "Female", "Rudimentary ovaries, sterile, lacks secondary sexual characters"] },
        ],
      },
      selfCheckExample: {
        prompt: "A child's karyotype shows 47 chromosomes with three copies of chromosome 21. Name the disorder and give two of its features.",
        steps: [
          "Three copies of chromosome 21 is trisomy 21.",
          "That is Down's syndrome: short stature and a furrowed tongue (also: palm crease, retarded mental development).",
        ],
        answer: "Down's syndrome; for example short stature and a furrowed tongue",
      },
      practiceSet: [
        { prompt: "Write the karyotype of Klinefelter's syndrome.", answer: "47, XXY" },
        { prompt: "Is thalassemia a chromosomal disorder?", answer: "No. It is a Mendelian (single-gene) disorder" },
        { prompt: "Who first described Down's syndrome?", answer: "Langdon Down, in 1866" },
      ],
      pyqExampleId: "0bc7fc84-a8b7-4a80-8755-391c80cfc01b",
      traps: [
        {
          title: "Klinefelter male, Turner female",
          body: "XXY is a male with some feminine development; XO is a female. Swapping the two names is the most common slip in this chapter.",
        },
        {
          title: "Haemophilia is not chromosomal",
          body: "Haemophilia is a single-gene, sex-linked disorder. In a list of syndromes, it is the odd one out.",
        },
        {
          title: "Write the karyotype with its number",
          body: "A definition of a syndrome earns full marks with the cause, the karyotype (47, XXY or 45, XO) and two features. Leaving out the karyotype costs a mark.",
        },
      ],
    },
  ],
};
