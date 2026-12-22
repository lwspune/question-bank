import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_PI_LINKAGE_NOTE: SubtopicNote = {
  subtopicName: "Chromosomal Theory, Linkage and Recombination",
  title: "Chromosomal Theory, Linkage, Recombination and Crossing Over",
  oneLineDefinition:
    "How Sutton and Boveri matched genes to chromosomes, how Morgan tested the idea in Drosophila, linkage and recombination, and crossing over between non-sister chromatids as the cause of recombinants.",
  whyItMatters:
    "This page has 2 questions: a 2025 Rajasthan Board MCQ on who gave the chromosomal theory of inheritance, and a long 2020 question asking to define crossing over and explain it with a diagram. The 2020 paper was set on the old syllabus; the steps of crossing over are now taught in the Class 11 chapter on cell division.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbpi-chromtheory",
      name: "The chromosomal theory of inheritance",
      intuition:
        "Once microscopes improved, people watched chromosomes pair up and split apart in meiosis. Sutton and Boveri saw that chromosomes do exactly what Mendel's factors were supposed to do. So the factors must ride on the chromosomes.",
      definition:
        "- By **1902** the movement of chromosomes during meiosis had been worked out.\n" +
        "- **Walter Sutton and Theodore Boveri** noted that chromosomes behave in parallel with genes, and used chromosome movement to explain Mendel's laws. The pairing and separation of a chromosome pair leads to the segregation of the pair of factors it carries.\n" +
        "- **Sutton** united chromosomal segregation with Mendel's principles and called it the **chromosomal theory of inheritance**.\n" +
        "- Chromosomes and genes both occur in pairs; the two alleles of a gene sit at **homologous sites on homologous chromosomes**.\n" +
        "- **Thomas Hunt Morgan** and his colleagues verified the theory experimentally, using the fruit fly **Drosophila melanogaster**.\n" +
        "- Drosophila suited the work: it grows on a simple synthetic medium, completes its life cycle in about **two weeks**, gives many progeny from one mating, has easily told apart males and females, and shows many hereditary variations visible under a low power microscope.",
      table: {
        columns: ["Behaviour", "Genes (Mendel's factors)", "Chromosomes"],
        rows: [
          { cells: ["In a body cell", "Occur in pairs", "Occur in pairs"] },
          { cells: ["At gamete formation", "The two alleles segregate; only one goes to a gamete", "The two homologues separate; only one goes to a gamete"] },
          { cells: ["Two different pairs", "One pair segregates independently of another", "One pair separates independently of another"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give three reasons why Morgan found Drosophila melanogaster suitable for testing the chromosomal theory.",
        steps: [
          "It completes its life cycle in about two weeks, so many generations can be studied quickly.",
          "One mating gives a large number of progeny, so ratios are reliable.",
          "Males and females are easy to tell apart, and it grows on a simple synthetic medium.",
        ],
        answer: "Short life cycle of about two weeks, many offspring from one mating, clearly different sexes (also: simple culture medium, many visible variations)",
      },
      practiceSet: [
        { prompt: "Who verified the chromosomal theory of inheritance experimentally?", answer: "Thomas Hunt Morgan and his colleagues" },
        { prompt: "Where are the two alleles of a gene located?", answer: "At homologous sites on homologous chromosomes" },
        { prompt: "By which year had chromosome movement during meiosis been worked out?", answer: "1902" },
      ],
      pyqExampleId: "1102b24c-6d78-40d2-b2d5-3dcaacdb9b41",
      traps: [
        {
          title: "Proposed by Sutton and Boveri, proved by Morgan",
          body: "The theory came from Sutton and Boveri; Morgan tested it in fruit flies. de Vries and Correns rediscovered Mendel's work, which is a different event.",
        },
        {
          title: "Genes are on chromosomes, not chromosomes in genes",
          body: "Write that a gene occupies a site on a chromosome. The chromosome carries many genes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbpi-crossingover",
      name: "Linkage, recombination and crossing over",
      intuition:
        "Two genes on the same chromosome tend to travel together into a gamete, like two passengers in one car. Crossing over is a swap of matching pieces between the paired chromosomes, so now and then the passengers end up in different cars. The farther apart two genes sit, the more often a swap falls between them.",
      definition:
        "- **Linkage** (Morgan's term) is the physical association of genes on one chromosome. Linked genes do not assort independently, so a dihybrid \\(\\text{F}_2\\) moves far from 9 : 3 : 3 : 1 and parental combinations are much more frequent.\n" +
        "- **Recombination** (also Morgan's term) is the making of non-parental gene combinations.\n" +
        "- Tightly linked genes show little recombination; loosely linked genes show more. In Drosophila, white and yellow showed only **1.3 per cent** recombination, while white and miniature wing showed **37.2 per cent**.\n" +
        "- **Alfred Sturtevant** used the recombination frequency between gene pairs as a measure of the distance between them and mapped their positions on the chromosome.\n" +
        "- **Crossing over** is the exchange of corresponding segments between **non-sister chromatids of homologous chromosomes** during meiosis. It is the physical cause of recombination.\n" +
        "- Steps (Class 11, meiosis I): homologues pair in **zygotene** (synapsis) to form bivalents, each a **tetrad** of four chromatids; crossing over happens in **pachytene**, helped by the enzyme **recombinase**; the points of exchange show as X-shaped **chiasmata** in **diplotene**.\n" +
        "- **Diagram** (draw it): one homologue with genes A and B, the other with a and b; after one exchange between them, the four chromatids read AB, Ab, aB and ab. AB and ab are parental; Ab and aB are recombinants.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Linkage", "Physical association of genes on the same chromosome"] },
          { cells: ["Recombination", "Formation of non-parental combinations of genes"] },
          {
            cells: ["Crossing over", "Exchange of segments between non-sister chromatids of homologous chromosomes, in pachytene"],
            noteAmber: "The 2020 paper (old syllabus) asked this definition with a diagram.",
          },
          { cells: ["Chiasma", "The X-shaped point where crossing over took place, seen in diplotene"] },
          { cells: ["Recombination frequency", "Used by Sturtevant as a measure of distance between two genes"] },
        ],
      },
      selfCheckExample: {
        prompt: "Genes P and Q show 4 per cent recombination, while genes P and S show 30 per cent. Which pair is more tightly linked, and which pair lies farther apart on the chromosome?",
        steps: [
          "Low recombination means the genes are close and rarely separated by crossing over.",
          "4 per cent is far below 30 per cent.",
        ],
        answer: "P and Q are more tightly linked; P and S lie farther apart",
      },
      practiceSet: [
        { prompt: "In which stage of prophase I does crossing over take place?", answer: "Pachytene" },
        { prompt: "Name the enzyme that helps crossing over.", answer: "Recombinase" },
        { prompt: "Who first used recombination frequency to map genes on a chromosome?", answer: "Alfred Sturtevant" },
      ],
      pyqExampleId: "0d52e95b-aef0-4227-9533-80515445740f",
      traps: [
        {
          title: "Non-sister chromatids, not sister chromatids",
          body: "Crossing over is between chromatids of the two different homologues. An exchange between sister chromatids would change no gene combination.",
        },
        {
          title: "Pachytene for the exchange, diplotene for the chiasmata",
          body: "The swap happens in pachytene; the chiasmata become visible only in diplotene. Do not put both in one stage.",
        },
        {
          title: "The diagram carries marks",
          body: "In a 'with diagram' answer, draw the paired homologues as four chromatids, mark the genes A, B and a, b, show the cross-shaped exchange and label the recombinant chromatids.",
        },
      ],
    },
  ],
};
