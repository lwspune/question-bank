import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_BI_PROTEINS_NOTE: SubtopicNote = {
  subtopicName: "Amino Acids, Hormones, Vitamins and Nucleic Acids",
  title: "Amino Acids, Hormones, Vitamins and Nucleic Acids",
  oneLineDefinition:
    "Short facts about the other molecules of life.",
  whyItMatters:
    "8 questions: 6 EASY and 2 MODERATE. Two are tables of vitamins and deficiency diseases.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccbi-amino",
      name: "Amino acids and peptides",
      intuition:
        "Amino acids have an acid group and a basic group in one molecule. They join by losing water.",
      definition:
        "- In water: **zwitterion** \\(\\mathrm{H_3N^+-CHR-COO^-}\\). It reacts with acids and with bases (**amphoteric**).\n" +
        "- **Glycine**: no chiral carbon. All others in proteins are chiral, L form.\n" +
        "- **Essential** (from food): valine, leucine, isoleucine, lysine, methionine, threonine, phenylalanine, tryptophan, arginine, histidine.\n" +
        "- **\\(n\\) amino acids, \\(n-1\\) peptide bonds** (CO-NH).\n" +
        "- **Aspartic** and **glutamic** acid are acidic; lysine, arginine, histidine basic.\n" +
        "- Names that end in **-ine** can be amino acids, vitamins (thiamine) or hormones (thyroxine).",
      formula: {
        label: "Peptide bonds in a chain",
        latex: "\\text{bonds}=n-1",
      },
      authoredExample: {
        prompt: "How many molecules of water are lost when 5 amino acids form one chain?",
        steps: [
          "One for each peptide bond.",
        ],
        answer: "4",
      },
      selfCheckExample: {
        prompt: "Towards which electrode does glycine move in strongly acidic solution?",
        steps: [
          "Its COO⁻ group takes a proton and the charge is positive.",
        ],
        answer: "Cathode",
      },
      practiceSet: [
        { prompt: "Amino acid that is not chiral?", answer: "glycine" },
        { prompt: "Peptide bonds in a tetrapeptide?", answer: "3" },
        { prompt: "Is ascorbic acid an amino acid?", answer: "no, vitamin C" },
        { prompt: "Kind of molecule: rhamnose?", answer: "sugar" },
      ],
      pyqExampleId: "32f57b6d-6e9c-4acc-a916-9b7ff240b063",
      traps: [
        {
          title: "Three names, three links",
          body: "Glycylalanylglycine has three amino acids and two links.",
        },
        {
          title: "Acid in the name",
          body: "Aspartic and glutamic acid are amino acids, ascorbic acid is a vitamin. The third place in the list rules out two options of the 2025 question.",
        },
        {
          title: "Thiamine",
          body: "It sounds like an amino acid, but it is vitamin \\(\\mathrm{B_1}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccbi-hormones",
      name: "Hormones",
      intuition:
        "Hormones are messengers made in glands. They can be steroids, peptides or made from an amino acid.",
      definition:
        "- **Steroids**: testosterone (male), **estradiol** (main female), progesterone (prepares the uterus), cortisol.\n" +
        "- **Peptides**: insulin, glucagon, oxytocin.\n" +
        "- **From amino acids**: thyroxine and adrenaline, both from **tyrosine**.\n" +
        "- **Insulin** lowers blood glucose, **glucagon** raises it.\n" +
        "- **Thyroxine** holds iodine. Too little: hypothyroidism; low iodine in food: goitre.",
      formula: {
        label: "Thyroxine",
        latex: "\\text{tyrosine}+\\text{iodine}\\to\\text{thyroxine}",
      },
      authoredExample: {
        prompt: "Sort insulin, testosterone and thyroxine by chemical type.",
        steps: [
          "Insulin has 51 amino acids.",
          "Testosterone has four fused rings.",
          "Thyroxine comes from tyrosine.",
        ],
        answer: "Peptide, steroid, amino acid derivative",
      },
      selfCheckExample: {
        prompt: "Which hormone acts against insulin?",
        steps: [
          "It raises blood glucose.",
        ],
        answer: "Glucagon",
      },
      practiceSet: [
        { prompt: "Gland that makes insulin?", answer: "pancreas" },
        { prompt: "Element in thyroxine but in few other compounds of the body?", answer: "iodine" },
        { prompt: "Male sex hormone?", answer: "testosterone" },
        { prompt: "Amino acid behind adrenaline?", answer: "tyrosine" },
      ],
      pyqExampleId: "a458721e-10da-4783-aa52-a6a58c623296",
      traps: [
        {
          title: "Four names that begin with t",
          body: "Threonine, tryptophan, tyrosine and thyroxine look alike. Thyroxine and tyrosine go together.",
        },
        {
          title: "Progesterone",
          body: "It is a female hormone too, but its work is to prepare the uterus for the egg. Estradiol gives the secondary characters.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccbi-vitamins",
      name: "Vitamins and deficiency diseases",
      intuition:
        "The body cannot make most vitamins. Without one of them a certain disease appears, and this pair is what is asked.",
      definition:
        "- **A**: night blindness, xerophthalmia. **C**: scurvy.\n" +
        "- **\\(\\mathrm{B_1}\\)** thiamine: beri beri, retarded growth. **\\(\\mathrm{B_2}\\)** riboflavin: cheilosis, burning sensation of the skin.\n" +
        "- **\\(\\mathrm{B_6}\\)** pyridoxine: **convulsions**. **\\(\\mathrm{B_{12}}\\)**: pernicious anaemia, RBC short of haemoglobin.\n" +
        "- **D**: rickets in children, **osteomalacia** in adults. **E**: fragile RBC, **muscular weakness**. **K**: longer **clotting time**.\n" +
        "- **Fat soluble**: A, D, E, K. **Water soluble**: B group and C; needed daily, except \\(\\mathrm{B_{12}}\\), which is stored.",
      formula: {
        label: "Solubility",
        latex: "\\text{fat: }A,D,E,K\\qquad\\text{water: }B,C",
      },
      authoredExample: {
        prompt: "A patient bleeds for a long time after a small cut. Which vitamin may be low, and is it soluble in fat or water?",
        steps: [
          "The clotting time is long.",
        ],
        answer: "Vitamin K, fat soluble",
      },
      selfCheckExample: {
        prompt: "Which vitamin contains a metal, and which one?",
        steps: [
          "It is a cobalt complex.",
        ],
        answer: "\\(\\mathrm{B_{12}}\\), cobalt",
      },
      practiceSet: [
        { prompt: "Vitamin for scurvy?", answer: "C" },
        { prompt: "Deficiency of vitamin D in adults?", answer: "osteomalacia" },
        { prompt: "Chemical name of vitamin C?", answer: "ascorbic acid" },
        { prompt: "Vitamin for convulsions?", answer: "\\(\\mathrm{B_6}\\)" },
      ],
      pyqExampleId: "fcaf1a20-df76-478a-a3d7-878779e3f317",
      traps: [
        {
          title: "Start with the sure pair",
          body: "In 2026 \\(\\mathrm{B_{12}}\\) and anaemia leaves one option. In 2023 A and night blindness leaves two, and D or K settles it.",
        },
        {
          title: "Muscles and bones",
          body: "Weak muscles go with E, soft bones with D. The wrong options exchange them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccbi-nucleic",
      name: "Nucleic acids",
      intuition:
        "A nucleic acid is a long chain of nucleotides. Each nucleotide has three parts.",
      definition:
        "- **Nucleoside** = base + sugar. **Nucleotide** = base + sugar + **phosphate**.\n" +
        "- Nucleotides are joined by **phosphodiester** links between C-5' and C-3' of the sugars.\n" +
        "- **Purines**: adenine, guanine. **Pyrimidines**: cytosine, thymine (DNA), uracil (RNA).\n" +
        "- **DNA**: deoxyribose, two strands, A = T (2 hydrogen bonds), G ≡ C (3).\n" +
        "- **RNA**: ribose, one strand. m-RNA, t-RNA, r-RNA.",
      visualizationSlug: "cet-dna-base-pairing",
      formula: {
        label: "Base pairs in DNA",
        latex: "[A]=[T],\\qquad[G]=[C]",
      },
      authoredExample: {
        prompt: "A piece of DNA has 30% adenine. Find the share of guanine.",
        steps: [
          "T is 30%, so A and T make 60%.",
          "\\(\\dfrac{100-60}2\\).",
        ],
        answer: "20%",
      },
      selfCheckExample: {
        prompt: "Write the strand that pairs with ATGC.",
        steps: [
          "A with T, G with C.",
        ],
        answer: "TACG",
      },
      practiceSet: [
        { prompt: "Base in RNA but not in DNA?", answer: "uracil" },
        { prompt: "Hydrogen bonds between G and C?", answer: "3" },
        { prompt: "Sugar in DNA?", answer: "deoxyribose" },
        { prompt: "Link between base and sugar?", answer: "glycosidic" },
      ],
      pyqExampleId: "99e0b3c2-dfad-405f-9b75-5255b5520bfb",
      traps: [
        {
          title: "Base and sugar only",
          body: "That is a nucleoside. The letter t in nucleo**t**ide can remind you of the third part, phosphate.",
        },
        {
          title: "One ester or two",
          body: "One phosphate joins two sugars, so it forms two ester links: phospho**di**ester.",
        },
      ],
    },
  ],
};
