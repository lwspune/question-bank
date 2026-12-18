import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_PI_DISORDERS_NOTE: SubtopicNote = {
  subtopicName: "Genetic Disorders",
  title: "Genetic Disorders: Pedigree Analysis, Mendelian and Chromosomal Disorders",
  oneLineDefinition:
    "Reading pedigree charts, the sex-linked disorders haemophilia and colour blindness, the autosomal disorders sickle-cell anaemia, phenylketonuria and thalassemia, and the aneuploidies Down's, Klinefelter's and Turner's syndromes.",
  whyItMatters:
    "38 UP Board questions, the most in this chapter, in every year from 2023 to 2026. Chromosomal disorders lead with sixteen: Down, Turner and Klinefelter syndromes, their chromosome numbers and symptoms. Sex-linked disorders (haemophilia and colour blindness) and the Mendelian disorders (sickle-cell anaemia, phenylketonuria, thalassemia) have ten each, and pedigree analysis is asked twice.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbpi-pedigree",
      name: "Pedigree analysis",
      intuition:
        "We cannot set up crosses in humans, so we study families instead. A pedigree draws a family tree over several generations and marks who has the trait. The pattern of who is affected tells whether the trait is dominant or recessive, and whether it rides on an autosome or on the X.",
      definition:
        "- Control crosses are not possible in human beings, so the **family history** of a trait is studied instead. Analysing a trait over several generations of a family is **pedigree analysis**.\n" +
        "- It is a strong tool to **trace the inheritance** of a specific trait, abnormality or disease, and to tell whether a trait is **dominant or recessive**, and whether it is **autosomal or sex-linked**.\n" +
        "- Standard symbols: **square** for a male, **circle** for a female, a **shaded** symbol for an affected individual, a single line between partners for a **mating**, and a **double line** for a **mating between relatives (consanguineous mating)**.\n" +
        "- **Recessive**: two unaffected parents can have an affected child, since both may be carriers.\n" +
        "- **Dominant**: every affected child has at least one affected parent. NCERT's example of an **autosomal dominant** trait is **myotonic dystrophy**; of an **autosomal recessive** trait, **sickle-cell anaemia**.\n" +
        "- **X-linked recessive**: affects mostly males and passes from **carrier mothers to some of their sons**.",
      table: {
        columns: ["What you see in the chart", "What it suggests"],
        rows: [
          {
            cells: ["Two unaffected parents with an affected child", "Recessive trait; both parents are carriers"],
          },
          {
            cells: ["Affected individuals in every generation, each with an affected parent", "Dominant trait"],
          },
          {
            cells: ["Affected daughter of unaffected parents", "Autosomal recessive (an X-linked recessive daughter needs an affected father)"],
          },
          {
            cells: ["Mostly males affected, through carrier mothers", "X-linked recessive"],
          },
          {
            cells: ["Two partners joined by a double line", "Consanguineous mating"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "In a pedigree, an affected father and an unaffected mother have an unaffected son and an affected son, and no generation is skipped anywhere in the chart. Which kind of trait is most likely?",
        steps: [
          "Every affected person has an affected parent and the trait appears in each generation.",
          "That is the pattern of a dominant trait.",
        ],
        answer: "A dominant trait",
      },
      practiceSet: [
        { prompt: "Why is pedigree analysis used in humans instead of crosses?", answer: "Control crosses are not possible in human beings" },
        { prompt: "Give NCERT's example of an autosomal dominant trait.", answer: "Myotonic dystrophy" },
        { prompt: "Which symbol stands for a female in a pedigree?", answer: "A circle" },
      ],
      pyqExampleId: "b8f1ab77-c49a-428f-9aee-5bee5eaa56f0",
      traps: [
        {
          title: "Unaffected parents, affected daughter: autosomal",
          body: "An affected daughter of an unaffected father rules out an X-linked recessive trait, because she would need her father's affected X.",
        },
        {
          title: "Write genotypes for every person asked",
          body: "Write a genotype for every person the question asks about. A carrier of a recessive trait must be written as heterozygous, not as normal.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbpi-sexlinked",
      name: "Sex-linked disorders: haemophilia and colour blindness",
      intuition:
        "The genes for haemophilia and red-green colour blindness sit on the X chromosome and are recessive. A man has one X, so one faulty copy shows. A woman has two, so a faulty copy is usually covered by a normal one and she is only a carrier. That is why these disorders turn up in sons of carrier mothers.",
      definition:
        "- **Colour blindness**: a **sex-linked recessive** disorder due to a defect in either the **red or green cone** of the eye, so red and green cannot be told apart. It is due to mutation in certain genes on the **X chromosome**.\n" +
        "- It occurs in about **8 per cent of males** and only about **0.4 per cent of females**, because males have one X and females two.\n" +
        "- The **son of a carrier woman** has a **50 per cent chance** of being colour blind. A daughter is not normally colour blind unless her **mother is a carrier and her father is colour blind**.\n" +
        "- **Haemophilia**: a **sex-linked recessive** disease in which a **single protein** of the cascade of proteins for **blood clotting** is affected, so a simple cut causes non-stop bleeding.\n" +
        "- It passes from an **unaffected carrier female to some of the male progeny**. A haemophilic female is **extremely rare**: her mother must be at least a carrier and her father haemophilic (unviable in later life).\n" +
        "- **Queen Victoria** was a carrier, and her family pedigree shows a number of haemophilic descendants.",
      table: {
        columns: ["Parents", "Daughters", "Sons"],
        rows: [
          {
            cells: ["Carrier mother \\(\\times\\) normal father", "Half carriers, half normal", "Half affected, half normal"],
          },
          {
            cells: ["Normal mother \\(\\times\\) affected father", "All carriers", "All normal"],
          },
          {
            cells: ["Carrier mother \\(\\times\\) affected father", "Half affected, half carriers", "Half affected, half normal"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A colour-blind woman marries a man with normal vision. What vision will their sons and their daughters have?",
        steps: [
          "Both her X chromosomes carry the colour-blindness allele, and every son gets one of them with his father's Y, so every son is colour blind.",
          "Every daughter gets one such X from her mother and a normal X from her father, so she sees normally but is a carrier.",
        ],
        answer: "All sons colour blind; all daughters normal but carriers",
      },
      practiceSet: [
        { prompt: "What percentage of males and of females are colour blind, according to NCERT?", answer: "About 8 per cent of males and 0.4 per cent of females" },
        { prompt: "Which part of the eye is defective in colour blindness?", answer: "The red or green cone" },
        { prompt: "Name a famous carrier of haemophilia.", answer: "Queen Victoria" },
      ],
      pyqExampleId: "fd45ae52-3f1b-41db-9ec7-93fc90a0419e",
      traps: [
        {
          title: "A son's X comes from his mother",
          body: "A father passes his Y to his sons, so a father never passes an X-linked disorder to his son. Affected sons get the X from their mother.",
        },
        {
          title: "Carrier females look normal",
          body: "A carrier female is heterozygous: the normal allele masks the recessive one. Write her as a carrier, not as affected.",
        },
        {
          title: "Haemophilic females are rare, not impossible",
          body: "A haemophilic female needs a carrier (or affected) mother and a haemophilic father. NCERT calls it extremely rare.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbpi-autosomal",
      name: "Autosomal recessive disorders: sickle-cell anaemia, phenylketonuria, thalassemia",
      intuition:
        "These three faults sit on autosomes and are recessive, so a child is affected only when both parents pass on the faulty allele. In sickle-cell anaemia the globin is made wrongly; in thalassemia too little globin is made; in phenylketonuria an enzyme is missing.",
      definition:
        "- **Mendelian disorders** are mainly due to alteration or mutation in a **single gene**, and follow the principles of inheritance.\n" +
        "- **Sickle-cell anaemia**: autosome-linked recessive; alleles **\\(\\text{Hb}^{\\text{A}}\\) and \\(\\text{Hb}^{\\text{S}}\\)**. Only \\(\\text{Hb}^{\\text{S}}\\text{Hb}^{\\text{S}}\\) is diseased; \\(\\text{Hb}^{\\text{A}}\\text{Hb}^{\\text{S}}\\) are carriers with **sickle-cell trait**. **Glutamic acid (Glu) is replaced by valine (Val) at the sixth position of the beta globin chain**, from a single base change at the sixth codon, **GAG to GUG**. The mutant haemoglobin **polymerises under low oxygen tension**, and the RBC changes from a **biconcave disc to a sickle shape**.\n" +
        "- **Phenylketonuria**: an **inborn error of metabolism**, autosomal recessive. The affected person lacks the enzyme that converts **phenylalanine into tyrosine**, so phenylalanine builds up and becomes **phenylpyruvic acid**; its accumulation in the brain causes **mental retardation**, and it is excreted in urine.\n" +
        "- **Thalassemia**: autosome-linked recessive blood disease. Mutation or deletion **reduces the rate of synthesis** of one of the globin chains, causing **anaemia**.\n" +
        "- **α thalassemia**: two closely linked genes **HBA1 and HBA2 on chromosome 16**. **β thalassemia**: a single gene **HBB on chromosome 11**.\n" +
        "- Thalassemia is a **quantitative** problem (too few globin molecules); sickle-cell anaemia is a **qualitative** problem (an incorrectly functioning globin).",
      table: {
        columns: ["Disorder", "Defect", "Kind of problem"],
        rows: [
          {
            cells: ["Sickle-cell anaemia", "Glu to Val at position six of beta globin (GAG to GUG)", "Qualitative"],
          },
          {
            cells: ["Thalassemia", "Reduced synthesis of α or β globin chain", "Quantitative"],
          },
          {
            cells: ["Phenylketonuria", "No enzyme to convert phenylalanine to tyrosine", "Inborn error of metabolism"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Two carriers of sickle-cell anaemia have a child. What is the chance the child is a carrier, and the chance it is diseased?",
        steps: [
          "\\(\\text{Hb}^{\\text{A}}\\text{Hb}^{\\text{S}}\\) \\(\\times\\) \\(\\text{Hb}^{\\text{A}}\\text{Hb}^{\\text{S}}\\) gives 1 AA : 2 AS : 1 SS.",
          "Carriers (AS) are half; diseased (SS) is a quarter.",
        ],
        answer: "1/2 carrier; 1/4 diseased",
      },
      practiceSet: [
        { prompt: "On which chromosome are the genes for α thalassemia?", answer: "Chromosome 16 (HBA1 and HBA2)" },
        { prompt: "What does phenylalanine turn into when it builds up in phenylketonuria?", answer: "Phenylpyruvic acid and other derivatives" },
        { prompt: "Under what condition does sickle haemoglobin polymerise?", answer: "Under low oxygen tension" },
      ],
      pyqExampleId: "17580a5f-7717-4a1a-8c8b-0c8f07014b12",
      traps: [
        {
          title: "A carrier is not a patient",
          body: "Only people with two mutant alleles (HbS HbS) show sickle-cell anaemia. Heterozygous HbA HbS people look unaffected but are carriers, with a 50 per cent chance of passing the mutant gene to each child.",
        },
        {
          title: "Thalassemia is quantity, sickle-cell is quality",
          body: "Thalassemia makes too few globin molecules; sickle-cell anaemia makes a wrong one. Neither is a defect of myoglobin.",
        },
        {
          title: "Two genes for alpha, one for beta",
          body: "α thalassemia: HBA1 and HBA2 on chromosome 16. β thalassemia: HBB on chromosome 11.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbpi-aneuploidy",
      name: "Chromosomal disorders: aneuploidy and the three syndromes",
      intuition:
        "Sometimes chromosomes fail to separate properly during cell division, and a gamete ends up with one chromosome too many or too few. The child then has an extra copy (trisomy) or a missing one (monosomy). Down's, Klinefelter's and Turner's syndromes are the three to know, and each has its own karyotype and signs.",
      definition:
        "- **Chromosomal disorders** are caused by **absence, excess or abnormal arrangement** of one or more chromosomes.\n" +
        "- Failure of **segregation of chromatids** during cell division gives gain or loss of a chromosome: **aneuploidy**. Failure of **cytokinesis** after telophase gives a whole extra set: **polyploidy**, often seen in plants.\n" +
        "- A normal human cell has **46 chromosomes (23 pairs)**: 22 pairs of autosomes and one pair of sex chromosomes. An extra copy of a chromosome is **trisomy**; lacking one of a pair is **monosomy**.\n" +
        "- **Down's syndrome**: **trisomy of chromosome 21** (47 chromosomes), first described by **Langdon Down (1866)**. Short stature, small round head, **furrowed tongue**, partially open mouth, broad palm with a **characteristic palm crease**; retarded physical, psychomotor and mental development.\n" +
        "- **Klinefelter's syndrome**: an extra X, **47, XXY**. Overall masculine development, but also **gynaecomastia** (development of breasts); **sterile**.\n" +
        "- **Turner's syndrome**: absence of one X, **45 with X0**. **Sterile females** with **rudimentary ovaries** and lack of other secondary sexual characters.",
      table: {
        columns: ["Syndrome", "Karyotype", "Key features"],
        rows: [
          {
            cells: ["Down's", "47 (trisomy 21)", "Short, small round head, furrowed tongue, palm crease, retarded development"],
          },
          {
            cells: ["Klinefelter's", "47, XXY", "Tall, masculine with gynaecomastia; sterile"],
          },
          {
            cells: ["Turner's", "45, X0", "Short; sterile female; rudimentary ovaries; underdeveloped feminine characters"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A baby's karyotype shows 47 chromosomes with three copies of chromosome 21. Name the disorder and the kind of chromosomal change.",
        steps: [
          "An extra copy of a chromosome is trisomy, a form of aneuploidy.",
          "Trisomy of chromosome 21 causes Down's syndrome.",
        ],
        answer: "Down's syndrome; trisomy 21 (aneuploidy)",
      },
      practiceSet: [
        { prompt: "What is aneuploidy?", answer: "Gain or loss of a chromosome due to failure of segregation of chromatids during cell division" },
        { prompt: "What causes polyploidy?", answer: "Failure of cytokinesis after telophase, giving an extra whole set of chromosomes" },
        { prompt: "Which syndrome is a monosomy of a sex chromosome?", answer: "Turner's syndrome (45, X0)" },
      ],
      pyqExampleId: "afb8d150-ccae-47cc-9055-f8267258a235",
      traps: [
        {
          title: "Klinefelter's is male, Turner's is female",
          body: "XXY (Klinefelter's) gives a sterile male with gynaecomastia. X0 (Turner's) gives a sterile female.",
        },
        {
          title: "Aneuploidy is not polyploidy",
          body: "Aneuploidy gains or loses single chromosomes; polyploidy adds whole sets. Turner's, Down's and Klinefelter's are all aneuploidy.",
        },
        {
          title: "Count the chromosomes",
          body: "Trisomy gives 47 chromosomes (Down's, Klinefelter's); monosomy gives 45 (Turner's). Write the karyotype with the number.",
        },
      ],
    },
  ],
};
