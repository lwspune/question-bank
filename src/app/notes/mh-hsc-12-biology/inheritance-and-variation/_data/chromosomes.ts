import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_IV_CHROMOSOMES_NOTE: SubtopicNote = {
  subtopicName: "Chromosomes",
  title: "Chromosomes: Structure, Types, Sex Chromosomes and Ploidy",
  oneLineDefinition:
    "The structure of a metaphase chromosome with the labels its diagram needs, the four types by position of the centromere, autosomes and the X and Y chromosomes, and euploidy and aneuploidy.",
  whyItMatters:
    "Seven questions. Two were set in board papers: the other name for the centromere (2024) and the types of chromosomes by position of the centromere (2025). The textbook adds the labelled diagram of a chromosome, a comparison of the X and Y chromosomes, allosomes, and the types of chromosomes by function.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbiv-chromosome-structure",
      name: "Structure of a chromosome",
      intuition:
        "A chromosome is easiest to see at metaphase, when it is most tightly coiled. It looks like two arms held together at a waist. The two arms are sister chromatids, the waist is the centromere, and the spindle fibres pull on a plate at the centromere called the kinetochore. Learn the parts as the labels of the diagram.",
      definition:
        "- **Chromosomes** are filamentous bodies in the eukaryotic nucleus. The term was coined by **W. Waldeyer (1888)** (chromo = colour, soma = body).\n" +
        "- A metaphase chromosome is **0.1 to 33 µm** long and **0.2 to 2 µm** thick. Chemically it is made of **DNA, histone and non-histone proteins**.\n" +
        "- They are best seen at **metaphase**, when they are highly condensed. They self replicate and act mainly as **carriers of heredity**.\n" +
        "- The chromosome number is constant for a species, so it helps in the study of phylogeny and taxonomy.\n" +
        "- A full-marks diagram (Fig. 3.6) is titled 'Structure of chromosome' and labels: chromatids, centromere (primary constriction), chromonemata, chromomeres, matrix, telomere, secondary constriction I (nucleolar organizer), nucleolus, secondary constriction II and satellite.",
      table: {
        columns: ["Part", "What it is", "Function or note"],
        rows: [
          { cells: ["Chromatids", "Two arms of the chromosome, joined at the centromere", "Each is one double-stranded DNA molecule from end to end"] },
          { cells: ["Centromere (primary constriction)", "The point where the two chromatids are joined", "Its position decides the type of chromosome"] },
          { cells: ["Kinetochore", "Disc-shaped plate at the primary constriction", "Spindle fibres attach here during cell division"] },
          { cells: ["Secondary constriction I", "An extra constriction in a few chromosomes", "Nucleolar organizer: the nucleolus forms here during interphase"] },
          { cells: ["Satellite (SAT body)", "A small body at secondary constriction II", "Present in very few chromosomes"] },
          { cells: ["Chromonema", "Long, unbranched, slender, highly coiled DNA thread", "Runs through the length of each chromatid"] },
          { cells: ["Telomeres", "The ends of the chromosome", "Mark the two ends of the chromatids"] },
        ],
      },
      pyqExampleId: "8d51910f-8d0c-492f-83c2-ff782aa59a5c",
      selfCheckExample: {
        prompt: "Why are chromosomes studied at the metaphase stage of cell division?",
        steps: ["At metaphase the chromosomes are highly condensed.", "So their shape and parts are seen most clearly under the microscope."],
        answer: "Because they are most condensed at metaphase, so they are best visible then.",
      },
      practiceSet: [
        { prompt: "Who coined the term chromosome, and in which year?", answer: "W. Waldeyer, in 1888" },
        { prompt: "To which part of a chromosome do spindle fibres attach during cell division?", answer: "The kinetochore, a disc-shaped plate at the primary constriction" },
        { prompt: "Of what is a eukaryotic chromosome chemically made?", answer: "DNA, histone proteins and non-histone proteins" },
        { prompt: "At which constriction does the nucleolus become organized?", answer: "Secondary constriction I (the nucleolar organizer)" },
      ],
      traps: [
        {
          title: "Primary versus secondary constriction",
          body: "The **centromere** is the **primary** constriction. Secondary constrictions are extra ones found in a few chromosomes; secondary constriction I organizes the nucleolus and the satellite sits at secondary constriction II.",
        },
        {
          title: "A diagram without labels or title",
          body: "'Draw a neat labelled diagram' carries marks for the labels and the title. A sketch with three labels and no title loses most of them; aim for the centromere, chromatids, chromonemata, chromomeres, matrix, telomere, secondary constrictions and satellite.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbiv-centromere-types",
      name: "Types of chromosomes by position of the centromere",
      intuition:
        "Slide the centromere from the middle of a chromosome towards one end and you get four shapes in turn. In the middle the two arms are equal and the chromosome bends into a V. A little off centre gives an L, near the end a J, and right at the end a single straight I.",
      definition:
        "- Depending on the position of the centromere there are four types (shapes): **metacentric (V shaped)**, **submetacentric (L shaped)**, **acrocentric (J shaped)** and **telocentric (I shaped)**.\n" +
        "- By function, chromosomes are **autosomes**, which control traits other than sex (22 pairs in a human somatic cell), and **sex chromosomes (allosomes)**, which determine sex.",
      table: {
        columns: ["Type", "Shape", "Position of centromere"],
        rows: [
          { cells: ["Metacentric", "V shaped", "In the middle; two equal arms"] },
          { cells: ["Submetacentric", "L shaped", "Slightly away from the middle; two unequal arms"] },
          { cells: ["Acrocentric", "J shaped", "Near one end; one very short arm"] },
          { cells: ["Telocentric", "I shaped", "At one end; only one arm"] },
        ],
      },
      pyqExampleId: "5fcaa441-55ce-49db-99c4-8ceb994b1294",
      selfCheckExample: {
        prompt: "A chromosome has a single arm, with its centromere at the very tip. Name its type and its shape.",
        steps: ["A centromere at one end leaves only one arm.", "That is a telocentric chromosome, which looks like the letter I."],
        answer: "Telocentric, I shaped.",
      },
      practiceSet: [
        { prompt: "What is the shape of a submetacentric chromosome?", answer: "L shaped" },
        { prompt: "Which type of chromosome is J shaped?", answer: "Acrocentric" },
        { prompt: "How many pairs of autosomes are there in a human somatic cell?", answer: "22 pairs" },
      ],
      traps: [
        {
          title: "Acrocentric is near the end, telocentric at the end",
          body: "An **acrocentric** chromosome has its centromere **near** one end, so it still has a very short second arm (J shape). A **telocentric** one has it exactly **at** the end, so it has one arm (I shape).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbiv-sex-chromosomes",
      name: "Sex chromosomes: comparing X and Y",
      intuition:
        "In human beings one pair of chromosomes decides sex: XX in females and XY in males. The X is the bigger, busier one, full of active genes. The Y is short and mostly tightly packed, so it carries few working genes. They share a small matching region, and only there can they cross over.",
      definition:
        "- **Sex chromosomes (allosomes)** determine sex. In human beings and other mammals they are the **X and Y chromosomes**.\n" +
        "- **Euchromatin** holds DNA in the extended state and is metabolically more active; **heterochromatin** is the highly condensed region.\n" +
        "- X and Y both have **homologous regions** (similar genes) and **non-homologous regions** (dissimilar genes). Crossing over occurs only between the homologous regions.\n" +
        "- X-linked genes lie on the non-homologous region of X; Y-linked genes lie on the non-homologous region of Y.",
      table: {
        columns: ["Point", "X chromosome", "Y chromosome"],
        rows: [
          { cells: ["Shape and size", "Straight, rod like and longer", "Shorter than X"] },
          { cells: ["Chromatin", "More euchromatin, less heterochromatin", "Less euchromatin, more heterochromatin"] },
          { cells: ["Genetic activity", "More active", "Genetically less active (inert)"] },
          { cells: ["Non-homologous region", "Longer; carries more genes (X-linked genes)", "Shorter; carries Y-linked (holandric) genes"] },
        ],
      },
      pyqExampleId: "82c9d810-9ae4-44a4-8344-a4dab55ff3a6",
      selfCheckExample: {
        prompt: "Why is the Y chromosome described as genetically less active?",
        steps: ["The Y chromosome has a small amount of euchromatin and a large amount of heterochromatin.", "Heterochromatin is highly condensed and less active than euchromatin."],
        answer: "Because it is mostly heterochromatin, with little active euchromatin.",
      },
      practiceSet: [
        { prompt: "In which region of the X and Y chromosomes does crossing over take place?", answer: "Only in the homologous regions" },
        { prompt: "Which is longer, the X chromosome or the Y chromosome?", answer: "The X chromosome" },
        { prompt: "Which region of chromatin holds DNA in the extended, more active state?", answer: "Euchromatin" },
      ],
      traps: [
        {
          title: "A comparison on one side only",
          body: "A 'compare X and Y' answer needs the same point for both: size, chromatin, activity and non-homologous region. Listing features of X alone, then features of Y on unrelated points, earns little.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "hscbiv-ploidy",
      name: "Ploidy: euploidy and aneuploidy",
      intuition:
        "Count chromosome sets, not single chromosomes. If a cell has whole extra sets, it is euploid (3n, 4n). If it has one chromosome too many or too few, it is aneuploid: lose one and it is monosomic, gain one and it is trisomic. Aneuploidy is behind syndromes like Down's (trisomy) and Turner's (monosomy).",
      definition:
        "- **Ploidy:** the degree of repetition of the basic chromosome number (x) in a cell.\n" +
        "- **Euploidy:** the chromosome number is an exact multiple of the basic number: monoploid or haploid (n), diploid (2n), polyploid (3n, 4n, 5n).\n" +
        "- **Aneuploidy:** the number is not an exact multiple of the haploid set; one or more chromosomes are added or lost.\n" +
        "- **Hypoploidy** (loss): monosomy \\(2n-1\\), nullisomy \\(2n-2\\). **Hyperploidy** (gain): trisomy \\(2n+1\\), tetrasomy \\(2n+2\\).",
      formula: {
        label: "Aneuploidy (Chart 3.5)",
        latex: "\\text{monosomy } 2n-1,\\quad \\text{nullisomy } 2n-2,\\quad \\text{trisomy } 2n+1,\\quad \\text{tetrasomy } 2n+2",
        symbols: [{ symbol: "\\(2n\\)", meaning: "the normal diploid number of chromosomes" }],
      },
      authoredExample: {
        prompt: "A normal human somatic cell has 46 chromosomes. How many chromosomes would a monosomic, a nullisomic, a trisomic and a tetrasomic cell have?",
        steps: [
          "Here \\(2n = 46\\).",
          "Monosomy: \\(2n-1 = 45\\). Nullisomy: \\(2n-2 = 44\\).",
          "Trisomy: \\(2n+1 = 47\\). Tetrasomy: \\(2n+2 = 48\\).",
        ],
        answer: "45, 44, 47 and 48 chromosomes.",
      },
      selfCheckExample: {
        prompt: "The garden pea has 7 pairs of chromosomes. How many chromosomes would a trisomic pea plant have, and is it euploid or aneuploid?",
        steps: ["\\(2n = 14\\), so trisomy gives \\(2n+1 = 15\\).", "15 is not an exact multiple of the haploid number 7, so it is aneuploid."],
        answer: "15 chromosomes; aneuploid.",
      },
      practiceSet: [
        { prompt: "A plant has three complete sets of chromosomes. Is it euploid or aneuploid, and what is it called?", answer: "Euploid; triploid (3n)" },
        { prompt: "Down's syndrome is caused by an extra chromosome 21. Which kind of aneuploidy is it?", answer: "Trisomy, \\(2n+1\\)" },
        { prompt: "Turner's syndrome (44 + XO) lacks one sex chromosome. Which kind of aneuploidy is it?", answer: "Monosomy, \\(2n-1\\)" },
      ],
      traps: [
        {
          title: "Triploid is not trisomic",
          body: "**Triploid** (3n) means three whole sets, which is euploidy. **Trisomic** (\\(2n+1\\)) means one extra chromosome, which is aneuploidy.",
        },
        {
          title: "Nullisomy loses a pair, not one",
          body: "Nullisomy is \\(2n-2\\): both members of one pair are missing. Monosomy is \\(2n-1\\): one member is missing.",
        },
      ],
    },
  ],
};
