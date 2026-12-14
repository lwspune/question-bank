import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_IV_SEX_LINKED_NOTE: SubtopicNote = {
  subtopicName: "Sex Linked Inheritance",
  title: "Sex Linked Inheritance: Colour Blindness, Haemophilia and Holandric Genes",
  oneLineDefinition:
    "X-linked genes and why males show X-linked recessive traits more often, carrier females, criss-cross inheritance of colour blindness and haemophilia, and Y-linked (holandric) genes passed from father to son.",
  whyItMatters:
    "Nine questions, the most of any page in this chapter. Three were set in the 2026 board paper: criss-cross inheritance of bleeder's disease with charts, the gene inherited directly from father to son, and a note on holandric genes. The textbook adds X-linked genes, why a carrier male is impossible, a colour blindness probability, criss-cross inheritance with an example, holandric traits and a pedigree chart.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbiv-x-linked",
      name: "X-linked genes, carriers and hemizygous males",
      intuition:
        "A woman has two X chromosomes, so a faulty recessive gene on one X is covered by the normal gene on the other: she is a carrier and looks normal. A man has only one X and his Y carries no matching gene, so whatever his single X carries shows. That is why X-linked recessive disorders are far commoner in men, and why there is no such thing as a carrier man.",
      definition:
        "- **Sex-linked genes** lie on the non-homologous region of the sex chromosomes; **X-linked genes** lie on the non-homologous region of X and have **no corresponding alleles on Y**.\n" +
        "- A female needs **two** recessive X-linked genes to show the trait. With one, she is a **carrier**: physically normal, but she can pass the gene on.\n" +
        "- A male has one X; a recessive X-linked gene is expressed because there is no dominant gene on Y to suppress it. So X-linked traits appear **more often in males**.\n" +
        "- Examples of X-linked traits: haemophilia, colour blindness, night blindness, myopia, muscular dystrophy.\n" +
        "- **Colour blindness:** an X-linked recessive disorder in which red and green both appear grey; the recessive gene prevents the formation of cones in the retina.\n" +
        "- **Haemophilia (bleeder's disease):** an X-linked recessive disorder in which blood fails to clot or clots very slowly, from a deficiency of clotting factor VIII or IX. It is called the royal disease because it affected the royal families of England, Germany, Russia and Spain; Queen Victoria was believed to be a carrier.",
      table: {
        columns: ["Person", "Colour blindness", "Haemophilia"],
        rows: [
          { cells: ["Normal male", "\\(X^{C}Y\\)", "\\(X^{H}Y\\)"] },
          { cells: ["Affected male", "\\(X^{c}Y\\)", "\\(X^{h}Y\\)"] },
          { cells: ["Normal female", "\\(X^{C}X^{C}\\)", "\\(X^{H}X^{H}\\)"] },
          { cells: ["Carrier female", "\\(X^{C}X^{c}\\)", "\\(X^{H}X^{h}\\)"] },
          { cells: ["Affected female", "\\(X^{c}X^{c}\\)", "\\(X^{h}X^{h}\\)"] },
        ],
      },
      pyqExampleId: "46ee9a58-2d33-47c5-bc4f-463eb202af37",
      selfCheckExample: {
        prompt: "Why are colour-blind women much rarer than colour-blind men?",
        steps: [
          "A man is colour blind with a single recessive gene on his one X chromosome.",
          "A woman is colour blind only if both her X chromosomes carry the recessive gene; with one she is a carrier with normal vision.",
        ],
        answer: "A woman needs two recessive genes, a man only one, so the trait shows far more often in men.",
      },
      practiceSet: [
        { prompt: "Which clotting factors are deficient in haemophilia?", answer: "Factor VIII or factor IX" },
        { prompt: "Why is haemophilia called the royal disease?", answer: "It affected the royal families of England, Germany, Russia and Spain in the 19th and 20th centuries" },
        { prompt: "Which cells of the retina fail to form in colour blindness?", answer: "The colour sensitive cells, the cones" },
      ],
      traps: [
        {
          title: "There is no carrier male",
          body: "A carrier must have one recessive and one dominant allele. A male has only one X, so he is either normal or affected. Drawing a 'carrier male' in a chart is marked wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "hscbiv-criss-cross",
      name: "Criss-cross inheritance",
      intuition:
        "A father gives his X only to his daughters and his Y only to his sons. So an affected man never passes an X-linked trait to his son. His daughters get it as carriers, and they pass it to half of their sons. The trait jumps from grandfather to grandson through the daughter: criss-cross inheritance.",
      definition:
        "- **Criss-cross inheritance:** an X-linked recessive gene passes from a father to his grandson through his daughter. Colour blindness and haemophilia both show it.\n" +
        "- Affected male × normal female: all daughters carriers, all sons normal.\n" +
        "- Carrier female × normal male: daughters half normal and half carriers; sons half normal and half affected (25% each of the four kinds of children).\n" +
        "- A board answer shows each marriage as a chart: parents with genotypes, gametes, offspring with genotypes and phenotypes, and percentages.",
      formula: {
        label: "The two marriages of criss-cross inheritance",
        latex: "X^{c}Y \\times X^{C}X^{C} \\rightarrow X^{C}X^{c},\\ X^{C}Y; \\qquad X^{C}X^{c} \\times X^{C}Y \\rightarrow X^{C}X^{C},\\ X^{C}X^{c},\\ X^{C}Y,\\ X^{c}Y",
        symbols: [
          { symbol: "\\(X^{C}\\)", meaning: "X carrying the dominant gene for normal vision" },
          { symbol: "\\(X^{c}\\)", meaning: "X carrying the recessive gene for colour blindness" },
        ],
      },
      authoredExample: {
        prompt: "A colour-blind woman marries a man with normal vision. Show the cross and give the phenotypes of their sons and daughters.",
        steps: [
          "Parents: colour-blind woman \\(X^{c}X^{c}\\) × normal man \\(X^{C}Y\\).",
          "Gametes: \\(X^{c}\\) only from the woman; \\(X^{C}\\) and \\(Y\\) from the man.",
          "Daughters: \\(X^{C}X^{c}\\), carriers with normal vision.",
          "Sons: \\(X^{c}Y\\), colour blind.",
        ],
        answer: "All daughters are carriers with normal vision; all sons are colour blind.",
      },
      selfCheckExample: {
        prompt: "A carrier woman marries a colour-blind man. What fraction of their daughters and of their sons is colour blind?",
        steps: [
          "Parents: \\(X^{C}X^{c}\\) × \\(X^{c}Y\\). Gametes: \\(X^{C}\\), \\(X^{c}\\) and \\(X^{c}\\), \\(Y\\).",
          "Daughters: \\(X^{C}X^{c}\\) (carrier) and \\(X^{c}X^{c}\\) (colour blind), half each.",
          "Sons: \\(X^{C}Y\\) (normal) and \\(X^{c}Y\\) (colour blind), half each.",
        ],
        answer: "Half the daughters and half the sons are colour blind.",
      },
      practiceSet: [
        { prompt: "In criss-cross inheritance, through whom does an X-linked gene pass from a grandfather to his grandson?", answer: "Through his daughter" },
        { prompt: "A haemophilic woman marries a normal man. What fraction of their sons is haemophilic?", answer: "All of them (100%)" },
        { prompt: "A colour-blind woman marries a colour-blind man. What fraction of their children is colour blind?", answer: "All of them" },
      ],
      pyqExampleId: "8f78b8ad-b593-4345-9da8-a6acca2f9882",
      traps: [
        {
          title: "A father never passes his X to a son",
          body: "Sons receive the **Y** from their father and the X from their mother. So an affected father cannot have an affected son by passing on his gene; the son's X-linked traits come from the mother.",
        },
        {
          title: "Charts without genotypes",
          body: "'Explain with suitable charts' wants each marriage written out: parents with genotypes, gametes, offspring with genotypes, phenotypes and percentages. A sentence such as 'the disease skips to the grandson' earns one mark of five.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbiv-holandric",
      name: "Y-linked (holandric) genes",
      intuition:
        "A gene on the part of the Y that X does not share can go only one way: from a father to every son. Daughters never get a Y, so they never show or carry such a trait. The textbook's example is hypertrichosis, extra hair growth on the rim of the ear.",
      definition:
        "- **Y-linked (holandric) genes** lie on the **non-homologous region of the Y chromosome**.\n" +
        "- They are inherited **directly from male to male**, that is, from father to son.\n" +
        "- Example: in man, the Y-linked gene for **hypertrichosis** causes excessive development of hair on the pinna of the ear; it passes directly from father to son. The H-Y antigen gene is another Y-linked gene.",
      table: {
        columns: ["Point", "X-linked genes", "Y-linked (holandric) genes"],
        rows: [
          { cells: ["Location", "Non-homologous region of X", "Non-homologous region of Y"] },
          { cells: ["Passed from", "Mother to sons and daughters; father to daughters only", "Father to all sons only"] },
          { cells: ["Shown by", "Males with one recessive gene; females with two", "Males only"] },
          {
            cells: ["Example", "Haemophilia, colour blindness", "Hypertrichosis (hair on the pinna of the ear)"],
            noteAmber: "Board 2026 asked a note on holandric genes and, separately, the gene inherited directly from father to son.",
          },
        ],
      },
      pyqExampleId: "cb542bfa-9efb-450d-8189-8a58144bdb4d",
      selfCheckExample: {
        prompt: "A man has hypertrichosis of the ear. Which of his children will show it, and why?",
        steps: ["The gene lies on the non-homologous region of his Y chromosome.", "Every son receives his Y; no daughter does."],
        answer: "All his sons and none of his daughters.",
      },
      practiceSet: [
        { prompt: "What is hypertrichosis?", answer: "Excessive development of hair on the pinna of the ear" },
        { prompt: "Can a woman be a carrier of a holandric trait?", answer: "No. Women have no Y chromosome" },
        { prompt: "Name a Y-linked gene other than the gene for hypertrichosis.", answer: "The H-Y antigen gene" },
      ],
      traps: [
        {
          title: "Holandric means Y-linked, not X-linked",
          body: "Holandric traits pass **father to son** only. Haemophilia and colour blindness are X-linked and pass through carrier mothers; do not give them as holandric examples.",
        },
      ],
    },
  ],
};
