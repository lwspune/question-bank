import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_IV_SEX_LINKED_NOTE: SubtopicNote = {
  subtopicName: "Sex Linked Inheritance",
  title: "Sex-linked inheritance: colour blindness, haemophilia and Y-linked genes",
  oneLineDefinition:
    "X-linked recessive traits with carrier women and hemizygous men, the colour blindness crosses and criss-cross inheritance, haemophilia, Y-linked (holandric) genes, and complete against incomplete sex linkage with their examples.",
  whyItMatters:
    "14 questions, two from 9 April 2025 Shift II and twelve from the 2026 shifts, making this the second biggest page of the chapter. Five are on colour blindness: the chance of a colourblind son when the mother is not a carrier, three versions of a colourblind man's daughter marrying a man with normal vision (50% of the sons are colourblind), and one incorrect statement. Three are on haemophilia (its symptom, factor VIII or IX, who can suffer). The rest ask which traits are Y-linked, X-Y linked or completely sex-linked, where X and Y cross over, and which statements on sex linkage are true.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cetbiv-colour-blindness",
      name: "X-linked recessive crosses: colour blindness and criss-cross inheritance",
      intuition:
        "A man has one X, which he got from his mother and passes only to his daughters. So an X-linked recessive gene can never go from father to son. A woman needs two copies to show the trait, so one copy makes her a normal-looking carrier. Every colour blindness question is solved by writing the mother's two X chromosomes and the father's X and Y, then crossing them.",
      definition:
        "- **Colour blindness** (red-green): X-linked **recessive**. The recessive gene \\(X^c\\) prevents formation of the **cones**, the colour sensitive cells of the retina, so red and green both look grey. The dominant \\(X^C\\) is needed to form cones.\n" +
        "- Genotypes: normal man \\(X^CY\\), colourblind man \\(X^cY\\) (hemizygous); normal woman \\(X^CX^C\\), **carrier** \\(X^CX^c\\), colourblind woman \\(X^cX^c\\).\n" +
        "- Colourblind women are much rarer than colourblind men, because a woman needs the gene on **both** X chromosomes.\n" +
        "- **Criss-cross inheritance:** the gene passes from a colourblind father to his **grandson** through his carrier **daughter**. Haemophilia shows it too.\n" +
        "- **Y-linked** genes pass only from father to son; **X-linked** genes reach both sexes.",
      formula: {
        label: "Carrier woman × normal man",
        latex: "X^CX^c \\times X^CY \\rightarrow X^CX^C,\\ X^CX^c,\\ X^CY,\\ X^cY",
        symbols: [
          { symbol: "daughters", meaning: "all normal in sight; half of them carriers" },
          { symbol: "sons", meaning: "half normal, half colourblind" },
        ],
      },
      authoredExample: {
        prompt: "A colourblind woman marries a man with normal vision. What will their sons and daughters be?",
        steps: [
          "She is \\(X^cX^c\\), so every child gets \\(X^c\\) from her.",
          "Sons get Y from the father, so every son is \\(X^cY\\): colourblind.",
          "Daughters get \\(X^C\\) from the father, so every daughter is \\(X^CX^c\\): normal sight but a carrier.",
        ],
        answer: "All sons colourblind; all daughters carriers with normal vision.",
      },
      pyqExampleId: "0b77945a-e9d0-492d-b976-ec6efc0ebba4",
      selfCheckExample: {
        prompt: "A carrier woman marries a colourblind man. What share of their daughters will be colourblind?",
        steps: [
          "Mother \\(X^CX^c\\) gives \\(X^C\\) or \\(X^c\\), half each.",
          "Every daughter gets \\(X^c\\) from the father.",
          "Daughters are \\(X^CX^c\\) (carrier) or \\(X^cX^c\\) (colourblind), half each.",
        ],
        answer: "50% of the daughters.",
      },
      practiceSet: [
        { prompt: "Which cells of the retina fail to form in colour blindness?", answer: "The cones, the colour sensitive cells" },
        { prompt: "What is a woman with one recessive X-linked gene for colour blindness called?", answer: "A carrier" },
        { prompt: "Can a colourblind man and a non-carrier woman have a colourblind son?", answer: "No: sons get their X from the mother" },
        { prompt: "Through whom does criss-cross inheritance pass a gene from a man to his grandson?", answer: "Through his daughter" },
      ],
      traps: [
        {
          title: "Never from father to son",
          body: "A father gives his son a **Y**, not his X. 'Colour blindness is inherited from a colourblind father to his son' is the incorrect statement every time.",
        },
        {
          title: "The husband does not change the sons",
          body: "Sons get only a Y from the father, so the husband's vision does not affect them. A carrier woman's sons are 50% colourblind whether her husband is normal or his father was colourblind.",
        },
        {
          title: "50% of sons, not 25% of children",
          body: "Read whether the stem asks about **sons** or all **children**. A carrier woman and a normal man have 50% colourblind sons, which is 25% of all their children.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbiv-haemophilia",
      name: "Haemophilia, the bleeder's disease",
      intuition:
        "Blood clots through a chain of clotting factors. Lose one link, factor VIII or factor IX, and the chain stops, so a small cut keeps bleeding. The gene for the normal factor sits on the X chromosome and is dominant, which is why haemophilia, like colour blindness, is mostly a disease of men.",
      definition:
        "- **Haemophilia:** X-linked **recessive** disorder in which the blood lacks clotting **factor VIII or IX**, so even a minor injury causes **continuous bleeding**. Hence **bleeder's disease**.\n" +
        "- The gene for **normal clotting is dominant** (\\(X^H\\)); the haemophilia gene \\(X^h\\) is on the non-homologous region of X.\n" +
        "- Men \\(X^hY\\) suffer; women suffer only when **both** X chromosomes carry \\(X^h\\), which is rare but possible. \\(X^HX^h\\) women are carriers.\n" +
        "- It shows criss-cross inheritance, and is called the **royal disease**: Queen Victoria of England is believed to have been a carrier.",
      table: {
        columns: ["Person", "Genotype", "Clotting"],
        rows: [
          { cells: ["Normal man", "\\(X^HY\\)", "Normal"] },
          { cells: ["Haemophilic man", "\\(X^hY\\)", "Fails"] },
          { cells: ["Carrier woman", "\\(X^HX^h\\)", "Normal"] },
          {
            cells: ["Haemophilic woman", "\\(X^hX^h\\)", "Fails (rare)"],
            noteAmber: "24 April 2026 Shift I: 'only males can suffer from haemophilia' and 'the normal clotting gene is recessive' are both false.",
            pyqExampleId: "0610937f-9920-415e-a28b-a4f4536c356f",
          },
        ],
      },
      pyqExampleId: "654cd3b9-d5bd-4052-aa89-50eed288a82b",
      selfCheckExample: {
        prompt: "A haemophilic man marries a woman who is neither haemophilic nor a carrier. Can any of their children have haemophilia?",
        steps: [
          "The woman is \\(X^HX^H\\), so every child gets \\(X^H\\) from her.",
          "Sons are \\(X^HY\\): normal. Daughters are \\(X^HX^h\\): normal carriers.",
        ],
        answer: "No child is haemophilic, but every daughter is a carrier.",
      },
      practiceSet: [
        { prompt: "What is the main symptom of haemophilia?", answer: "Continuous bleeding even from a minor injury" },
        { prompt: "Why is haemophilia called the royal disease?", answer: "It ran in the royal families of Europe; Queen Victoria is believed to have been a carrier" },
        { prompt: "Is the gene for normal blood clotting dominant or recessive?", answer: "Dominant" },
        { prompt: "What is another name for haemophilia?", answer: "Bleeder's disease" },
      ],
      traps: [
        {
          title: "Women can be haemophilic",
          body: "Haemophilia is rare in women, not impossible: a woman with \\(X^hX^h\\) suffers. 'Only males' is the false statement.",
        },
        {
          title: "A change in RBC shape is not haemophilia",
          body: "Haemophilia is a **clotting** defect. Anaemia and a change in the size or shape of red cells belong to sickle cell anaemia and thalassemia.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbiv-sex-linkage",
      name: "X-linked, Y-linked and X-Y linked genes: complete and incomplete sex linkage",
      intuition:
        "X and Y share a short matching stretch where they pair and cross over, and each has a long stretch of its own. Genes in their own stretches can never be swapped across, so they stay strictly with X or with Y: complete sex linkage. Genes in the shared stretch can be swapped by crossing over: incomplete sex linkage, the X-Y linked traits.",
      definition:
        "- **Complete sex linkage:** genes on the **non-homologous** regions of X and Y. No crossing over there, so they are inherited together.\n" +
        "- X-linked examples: **haemophilia, red-green colour blindness, myopia, ichthyosis** (also night blindness, muscular dystrophy). Y-linked examples: **hypertrichosis**, the H-Y antigen gene.\n" +
        "- **Incomplete sex linkage:** genes on the **homologous** regions of X and Y, where crossing over occurs. These are the **X-Y linked** traits: **total colour blindness, nephritis, retinitis pigmentosa**.\n" +
        "- **Y-linked (holandric)** genes pass straight from **father to all sons**. Hypertrichosis is excess hair on the pinna of the ear.",
      table: {
        columns: ["Kind", "Region of the sex chromosomes", "Examples"],
        rows: [
          { cells: ["X-linked (complete)", "Non-homologous region of X", "Haemophilia, red-green colour blindness, myopia, ichthyosis"] },
          {
            cells: ["Y-linked, holandric (complete)", "Non-homologous region of Y", "Hypertrichosis, H-Y antigen gene"],
            noteAmber: "24 April 2026 Shift I: hypertrichosis is a Y-linked character.",
            pyqExampleId: "6f2d35c0-68bb-4e20-9c87-a2290404808d",
          },
          {
            cells: ["X-Y linked (incomplete)", "Homologous regions of X and Y", "Total colour blindness, nephritis, retinitis pigmentosa"],
            noteAmber: "24 April 2026 Shift II: myopia is the one that is NOT X-Y linked.",
            pyqExampleId: "ada885b6-1a2c-4cbd-9c0d-4e789f5c7801",
          },
        ],
      },
      pyqExampleId: "e763aa0a-72cc-4e3a-b745-fb2ae344a997",
      selfCheckExample: {
        prompt: "Retinitis pigmentosa and ichthyosis are both linked to the sex chromosomes. Which one can be separated from the other genes of its region by crossing over between X and Y, and why?",
        steps: [
          "Retinitis pigmentosa is X-Y linked: its gene is in the homologous region, where X and Y cross over.",
          "Ichthyosis is X-linked: its gene is in the non-homologous region of X, where no crossing over occurs.",
        ],
        answer: "Retinitis pigmentosa, because its gene lies in the homologous region of X and Y.",
      },
      practiceSet: [
        { prompt: "In which regions of X and Y does crossing over occur?", answer: "Only in their homologous regions" },
        { prompt: "What are Y-linked genes also called?", answer: "Holandric genes" },
        { prompt: "Is ichthyosis completely or incompletely sex-linked?", answer: "Completely (X-linked)" },
        { prompt: "To whom does a man with hypertrichosis pass the trait?", answer: "To all his sons, and to none of his daughters" },
      ],
      traps: [
        {
          title: "Two colour blindnesses",
          body: "**Red-green** colour blindness is X-linked (complete). **Total** colour blindness is X-Y linked (incomplete). The adjective decides the answer.",
        },
        {
          title: "Myopia is X-linked, nephritis is X-Y linked",
          body: "In 'which is NOT an example of complete sex linkage', the odd one out is the X-Y linked trait (nephritis). In 'which is NOT X-Y linked', it is the X-linked one (myopia). Learn the two short lists side by side.",
        },
      ],
    },
  ],
};
