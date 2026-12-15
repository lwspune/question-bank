import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_PI_MENDELIAN_NOTE: SubtopicNote = {
  subtopicName: "Mendelian Disorders",
  title: "Mendelian Disorders",
  oneLineDefinition:
    "Disorders caused by a change in a single gene: how a sex-linked recessive trait passes from carrier mothers to sons, the blood disorders sickle-cell anaemia and thalassaemia, and which disorders are dominant, recessive or sex-linked.",
  whyItMatters:
    "This page has 10 of the chapter's 21 questions, three of them MODERATE, mostly set on reading passages. One asks the chance of a haemophilic child, four are on sickle-cell anaemia and thalassaemia, and five sort disorders as autosomal dominant, autosomal recessive, sex-linked or not Mendelian at all.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbpi-sex-linked",
      name: "Sex-linked recessive disorders",
      intuition:
        "A recessive gene on the X chromosome behaves differently in men and women. A woman has two X chromosomes, so one normal copy hides the faulty one and she is a carrier. A man has only one X, so whatever is on it shows. That is why haemophilia and colour blindness are far more common in men, and why they pass from a carrier mother to her sons.",
      definition:
        "- **Haemophilia**: a protein of the blood-clotting cascade is affected, so a small cut bleeds without stopping. X-linked recessive.\n" +
        "- **Colour blindness**: a defect in the red or green cone cells of the eye. X-linked recessive; it is much more common in men.\n" +
        "- A **carrier woman** (XᴴXʰ) is not affected but passes Xʰ to some of her children.\n" +
        "- A son gets his only X from his mother, so an affected father never passes the disorder to his son.\n" +
        "- An affected father passes his X to every daughter, so all his daughters are at least carriers.\n" +
        "- A woman is affected only if her father is affected AND her mother is at least a carrier.\n" +
        "- Work any such question with a Punnett square of the mother's two X chromosomes against the father's X and Y.",
      table: {
        columns: ["Parents", "Sons", "Daughters"],
        rows: [
          { cells: ["Carrier mother × normal father", "Some normal, some affected", "Some normal, some carriers; none affected"] },
          { cells: ["Normal mother × affected father", "All normal", "All carriers"] },
          { cells: ["Carrier mother × affected father", "Some normal, some affected", "Some carriers, some affected"] },
        ],
      },
      selfCheckExample: {
        prompt: "A colour-blind man marries a woman who is neither colour-blind nor a carrier. What will their children be?",
        steps: [
          "Every daughter gets his Xᶜ and her normal X.",
          "Every son gets his Y and her normal X.",
        ],
        answer: "All sons normal; all daughters carriers, none colour-blind",
      },
      practiceSet: [
        { prompt: "Can an affected father pass haemophilia to his son?", answer: "No, a son gets his X from the mother" },
        { prompt: "What is a woman with one faulty X allele called?", answer: "A carrier" },
        { prompt: "Which cells are defective in colour blindness?", answer: "The red or green cone cells" },
      ],
      pyqExampleId: "183d79f8-99ae-47d0-b7f7-b1b77a2129c6",
      traps: [
        {
          title: "Count among all children or among sons?",
          body: "A carrier mother's sons are at risk but her daughters are not affected. Read whether the question asks about a child, a son or a daughter before giving a fraction.",
        },
        {
          title: "Father to son is impossible",
          body: "A father gives his son a Y chromosome, never his X, so X-linked disorders never pass from father to son.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbpi-blood-disorders",
      name: "Sickle-cell anaemia and thalassaemia",
      intuition:
        "Both are autosomal recessive blood disorders of haemoglobin, but they go wrong in opposite ways. In sickle-cell anaemia the globin is made in the right amount but with one wrong amino acid, which bends red cells into sickles. In thalassaemia the globin chains are right but too few are made: a quantitative problem, not a qualitative one.",
      definition:
        "- **Sickle-cell anaemia**: autosomal recessive. The disease shows only in the homozygote HbˢHbˢ; the heterozygote HbᴬHbˢ is an unaffected **carrier**; HbᴬHbᴬ is normal.\n" +
        "- Cause: **glutamic acid (Glu) is replaced by valine (Val)** at the **sixth position** of the **β-globin chain**, from a single base change, GAG to GUG.\n" +
        "- At low oxygen, the mutant haemoglobin polymerises and the red cells change from biconcave discs to elongated sickle shapes.\n" +
        "- **Thalassaemia**: autosomal recessive. A mutation or deletion lowers the rate of synthesis of one of the globin chains, giving abnormal haemoglobin and anaemia.\n" +
        "- It is classed by the chain affected: **α-thalassaemia** (production of the α chain is affected) and **β-thalassaemia** (production of the β chain is affected). The α chain is controlled by two closely linked genes on one chromosome, the β chain by a single gene on another.",
      table: {
        columns: ["", "Sickle-cell anaemia", "Thalassaemia"],
        rows: [
          { cells: ["Inheritance", "Autosomal recessive", "Autosomal recessive"] },
          { cells: ["Defect", "Wrong amino acid (qualitative)", "Too little globin made (quantitative)"] },
          { cells: ["Chain", "β-globin", "α or β"] },
          { cells: ["Carrier", "HbᴬHbˢ", "One faulty allele"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two carriers of sickle-cell anaemia have a child. Which genotypes can the child have?",
        steps: ["Each parent passes Hbᴬ or Hbˢ."],
        answer: "HbᴬHbᴬ (normal), HbᴬHbˢ (carrier) or HbˢHbˢ (affected)",
      },
      practiceSet: [
        { prompt: "Which amino acid replaces glutamic acid in sickle-cell haemoglobin?", answer: "Valine" },
        { prompt: "Is thalassaemia a qualitative or a quantitative defect?", answer: "Quantitative" },
        { prompt: "Which genotype shows sickle-cell disease?", answer: "HbˢHbˢ" },
      ],
      pyqExampleId: "eb214ff0-9281-4752-9e9f-e402f2700327",
      traps: [
        {
          title: "Glutamic acid out, valine in",
          body: "The order matters: the normal residue is glutamic acid and the sickle residue is valine. An option with the swap the other way round is wrong.",
        },
        {
          title: "Carriers are not ill",
          body: "HbᴬHbˢ people carry one sickle allele but show no disease in normal conditions. Only the homozygote is diseased.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbpi-disorder-types",
      name: "Sorting genetic disorders",
      intuition:
        "CUET's disorder questions almost all ask the same thing: which box does this disorder go in? First, is it a single-gene (Mendelian) disorder or a whole-chromosome one? If Mendelian, is the gene on an autosome or on the X, and is the faulty allele dominant or recessive?",
      definition:
        "- **Mendelian disorders** come from a change in a single gene and are inherited by Mendel's rules; a pedigree shows whether they are dominant or recessive, autosomal or sex-linked.\n" +
        "- **Autosomal dominant**: myotonic dystrophy.\n" +
        "- **Autosomal recessive**: sickle-cell anaemia, thalassaemia, phenylketonuria, cystic fibrosis.\n" +
        "- **Sex-linked recessive**: haemophilia, colour blindness.\n" +
        "- **Phenylketonuria** is an **inborn error of metabolism**: the enzyme that converts phenylalanine into tyrosine is missing, so phenylalanine and its products build up and harm the brain (mental retardation). They are also excreted in urine.\n" +
        "- **Chromosomal disorders** come from a missing, extra or rearranged chromosome: Down's, Turner's and Klinefelter's syndromes. They are not inherited by Mendel's rules.",
      table: {
        columns: ["Disorder", "Type"],
        rows: [
          { cells: ["Myotonic dystrophy", "Autosomal dominant"] },
          { cells: ["Sickle-cell anaemia", "Autosomal recessive"] },
          { cells: ["Thalassaemia", "Autosomal recessive"] },
          { cells: ["Phenylketonuria", "Autosomal recessive, error of metabolism"] },
          { cells: ["Cystic fibrosis", "Autosomal recessive"] },
          { cells: ["Haemophilia", "Sex-linked recessive"] },
          { cells: ["Colour blindness", "Sex-linked recessive"] },
          { cells: ["Down's, Turner's, Klinefelter's", "Chromosomal (aneuploidy)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is cystic fibrosis a Mendelian or a chromosomal disorder, and is it dominant or recessive?",
        steps: ["It comes from one faulty gene on an autosome, and shows only in the homozygote."],
        answer: "Mendelian, autosomal recessive",
      },
      practiceSet: [
        { prompt: "Which enzyme defect causes phenylketonuria?", answer: "The enzyme converting phenylalanine to tyrosine is missing" },
        { prompt: "Is colour blindness autosomal or sex-linked?", answer: "Sex-linked recessive" },
        { prompt: "Is Turner's syndrome a Mendelian disorder?", answer: "No, it is chromosomal" },
      ],
      pyqExampleId: "6f370997-91cb-40e2-98c6-c9449a8588b6",
      traps: [
        {
          title: "Syndromes are chromosomal",
          body: "Down's, Turner's and Klinefelter's syndromes come from whole extra or missing chromosomes, so they are never answers to a question about Mendelian disorders.",
        },
        {
          title: "Only one dominant example",
          body: "Of NCERT's Mendelian disorders only myotonic dystrophy is autosomal dominant; the blood and metabolic disorders are recessive.",
        },
      ],
    },
  ],
};
