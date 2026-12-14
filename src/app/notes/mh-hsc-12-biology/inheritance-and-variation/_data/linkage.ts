import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_IV_LINKAGE_NOTE: SubtopicNote = {
  subtopicName: "Linkage and Crossing Over",
  title: "Linkage, Crossing Over and Sex Linkage",
  oneLineDefinition:
    "Why genes on the same chromosome tend to be inherited together, complete and incomplete linkage, linkage groups, crossing over and Morgan's Drosophila crosses, and complete and incomplete sex linkage.",
  whyItMatters:
    "Five questions. One was set in the 2026 board paper: distinguish complete from incomplete sex linkage by the location of the gene and its inheritance. The textbook asks what crossing over is, what linkage is and how many linkage groups humans have, which genes on a chromosome are least likely to be inherited together, and an example of complete sex linkage.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbiv-linkage",
      name: "Linkage: complete, incomplete and linkage groups",
      intuition:
        "Genes on one chromosome travel together, like passengers in one carriage. The closer two genes sit, the less often crossing over falls between them, so the more firmly they stay together. Genes far apart are separated more often. That is why parental combinations are common and new combinations rarer.",
      definition:
        "- **Linkage:** the tendency of two or more genes present on the same chromosome to be inherited together. Such genes are **linked genes**.\n" +
        "- Linkage was discovered in plants by **Bateson and Punnett** and in animals by **T. H. Morgan**.\n" +
        "- **Linkage group:** all the linked genes of one chromosome. The number of linkage groups of a species equals its **haploid number** of chromosomes: *Drosophila melanogaster* 4, garden pea 7, human beings 23.\n" +
        "- Parental combinations occur more often because of linkage; new combinations occur less often, because of crossing over.",
      table: {
        columns: ["Point", "Complete linkage", "Incomplete linkage"],
        rows: [
          { cells: ["Position of genes", "Closely located on the chromosome", "Distantly located on the same chromosome"] },
          { cells: ["Crossing over", "Does not separate them", "Can separate them"] },
          { cells: ["Offspring", "Only parental combinations", "New combinations also appear"] },
          { cells: ["Strength", "Strongly linked genes", "Weakly linked genes"] },
          { cells: ["Example", "X chromosome of *Drosophila* males", "Colour and shape of grain in *Zea mays*"] },
        ],
      },
      pyqExampleId: "49d97142-42f6-46d7-9e9f-48f1460293cb",
      selfCheckExample: {
        prompt: "A plant species has 2n = 20 chromosomes. How many linkage groups does it have?",
        steps: ["The number of linkage groups equals the haploid number.", "The haploid number is \\(20 \\div 2 = 10\\)."],
        answer: "10 linkage groups.",
      },
      practiceSet: [
        { prompt: "How many linkage groups does Drosophila melanogaster have?", answer: "4" },
        { prompt: "Who discovered linkage in plants, and who in animals?", answer: "Bateson and Punnett in plants; T. H. Morgan in animals" },
        { prompt: "Give the textbook's example of incomplete linkage.", answer: "Colour and shape of grain in *Zea mays*" },
      ],
      traps: [
        {
          title: "Linkage groups equal the haploid number",
          body: "Count pairs, not single chromosomes. Human beings have 46 chromosomes but **23** linkage groups, one for each chromosome of the haploid set.",
        },
        {
          title: "Distance weakens linkage",
          body: "Genes far apart on a chromosome are loosely linked and recombine more often; neighbouring genes are strongly linked. The farther apart, the less likely they are inherited together.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbiv-crossing-over",
      name: "Crossing over and Morgan's experiments",
      intuition:
        "During meiosis, matching chromosomes lie side by side and their inner strands swap pieces. A gene that started next to one partner can end up next to another, which is how new combinations arise. Morgan measured how often this happened between pairs of genes in fruit flies and found close genes swap rarely, distant genes often.",
      definition:
        "- **Crossing over:** the process that produces new combinations (recombinations) of genes by exchange of corresponding segments between **non-sister chromatids of homologous chromosomes**.\n" +
        "- It occurs during **pachytene of prophase I of meiosis**. The term was coined by **Morgan**.\n" +
        "- It increases the chances of variation, which natural selection needs.\n" +
        "- Morgan used *Drosophila melanogaster* because it is easily cultured in the laboratory, has a short life span of about two weeks and a high rate of reproduction.\n" +
        "- In his dihybrid crosses the F2 deviated far from 9 : 3 : 3 : 1, because the genes lay on the same (X) chromosome. Yellow body and white eye: **1.3%** recombinants (strongly linked). White eye and miniature wing: **37.2%** recombinants (loosely linked).",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["1. Synapsis", "Homologous chromosomes pair"] },
          { cells: ["2. Tetrad formation", "Each paired homologue shows two chromatids, four in all"] },
          { cells: ["3. Crossing over", "Non-sister chromatids exchange corresponding segments"] },
          { cells: ["4. Terminalization", "The points of exchange move towards the ends"] },
        ],
      },
      pyqExampleId: "3efba211-00d2-4db8-8042-c6fa92566add",
      selfCheckExample: {
        prompt: "In Morgan's crosses, one pair of genes gave 1.3% recombinants and another gave 37.2%. Which pair is more strongly linked, and what does that say about their positions?",
        steps: ["Fewer recombinants mean crossing over rarely falls between the genes.", "So the pair with 1.3% recombinants lies close together on the chromosome."],
        answer: "The pair with 1.3% recombinants (yellow body and white eye) is strongly linked, so those genes lie close together.",
      },
      practiceSet: [
        { prompt: "Give three reasons why Morgan chose Drosophila for his experiments.", answer: "It is easily cultured in the laboratory, its life span is short (about two weeks) and it reproduces at a high rate" },
        { prompt: "Are parental or new combinations more frequent in the offspring of linked genes?", answer: "Parental combinations" },
        { prompt: "In which year did Morgan receive the Nobel Prize?", answer: "1933" },
      ],
      traps: [
        {
          title: "Non-sister, not sister, chromatids",
          body: "Crossing over is an exchange between **non-sister chromatids of homologous chromosomes**. An exchange between sister chromatids makes no new combination, and writing 'sister' loses the mark.",
        },
        {
          title: "Pachytene, not just meiosis",
          body: "For the stage, write 'pachytene of prophase I of meiosis'. 'During meiosis' alone is too vague for the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbiv-sex-linkage",
      name: "Complete and incomplete sex linkage",
      intuition:
        "The X and Y share a small matching stretch and each has a long stretch of its own. Genes in the stretches of their own never cross over between X and Y, so they are always inherited together: complete sex linkage. Genes in the shared stretch can cross over, so they are not always inherited together: incomplete sex linkage.",
      definition:
        "- **Sex-linked inheritance:** the transmission of X-linked and Y-linked genes from parents to offspring. It is of three types: X-linked, Y-linked and XY-linked.\n" +
        "- **Complete sex linkage:** genes on the **non-homologous** regions of X and Y; no crossing over there, so they are inherited together.\n" +
        "- **Incomplete sex linkage:** genes on the **homologous** regions of X and Y; crossing over occurs there, so they are not inherited together.",
      table: {
        columns: ["Point", "Complete sex linkage", "Incomplete sex linkage"],
        rows: [
          { cells: ["Location of genes", "Non-homologous regions of X and Y", "Homologous regions of X and Y"] },
          { cells: ["Crossing over", "Does not occur", "Occurs"] },
          { cells: ["Inheritance", "Genes inherited together", "Genes not inherited together"] },
          {
            cells: ["Examples", "X-linked: haemophilia, red-green colour blindness, myopia, ichthyosis. Y-linked: hypertrichosis, H-Y antigen gene", "X-Y linked: total colour blindness, nephritis, retinitis pigmentosa"],
            noteAmber: "Board 2026 asked this distinction with reference to the location of the gene and inheritance.",
          },
        ],
      },
      pyqExampleId: "8ddc7cb4-0e78-466b-868f-fa8d2056f409",
      selfCheckExample: {
        prompt: "The gene for retinitis pigmentosa lies on the part shared by the X and Y chromosomes. Which kind of sex linkage does it show, and why?",
        steps: ["The shared part is the homologous region of X and Y.", "Crossing over occurs in that region, so the gene is not always inherited with its neighbours."],
        answer: "Incomplete sex linkage, because the gene lies in the homologous region, where crossing over occurs.",
      },
      practiceSet: [
        { prompt: "Name the three types of sex-linked inheritance.", answer: "X-linked, Y-linked and XY-linked" },
        { prompt: "Name two Y-linked examples of complete sex linkage.", answer: "Hypertrichosis and the H-Y antigen gene" },
        { prompt: "Does crossing over occur in the non-homologous region of the X chromosome?", answer: "No" },
      ],
      traps: [
        {
          title: "Swapping the two regions",
          body: "**Complete** sex linkage belongs to the **non-homologous** regions (no crossing over). **Incomplete** belongs to the **homologous** regions (crossing over). Reversing them inverts the whole answer.",
        },
      ],
    },
  ],
};
