import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_IV_LINKAGE_NOTE: SubtopicNote = {
  subtopicName: "Linkage and Crossing Over",
  title: "Linkage, linkage groups, crossing over and Morgan's flies",
  oneLineDefinition:
    "Linked genes and who discovered linkage, complete and incomplete linkage with their examples, linkage groups and the haploid number, crossing over between non-sister chromatids, and Morgan's Drosophila crosses.",
  whyItMatters:
    "8 questions, one from 9 April 2025 Shift I and seven from the 2026 shifts, and linkage was asked in half of the twelve 2026 shifts. Two shifts set the same blank: linkage in plants was discovered by Bateson and Punnett. The others ask how many linkage groups a species has, which pair of genes on a map is least likely to stay together, which statements on complete and incomplete linkage are true, why Morgan chose Drosophila, and which of his crosses showed sex linkage.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbiv-linkage-kinds",
      name: "Linkage: complete, incomplete and linkage groups",
      intuition:
        "Genes on the same chromosome travel together because they ride on one piece of DNA. Genes very close together almost never get separated, so only the parents' combinations come out: complete linkage. Genes farther apart are sometimes split by crossing over, so a few new combinations appear too: incomplete linkage. One chromosome is one linkage group, so the number of groups is the haploid number.",
      definition:
        "- **Linkage:** the tendency of genes on the same chromosome to be inherited together. Discovered in **plants by Bateson and Punnett** (sweet pea) and in **animals by T. H. Morgan** (Drosophila).\n" +
        "- **Complete linkage:** closely placed genes that do not separate; only **parental** traits appear in the offspring. Example: the **X chromosome of Drosophila males**.\n" +
        "- **Incomplete linkage:** distantly placed genes on the same chromosome, sometimes separated by crossing over, so **new** traits occur in the offspring. Example: **colour and shape of grain in Zea mays**.\n" +
        "- A **linkage group** is all the linked genes of one chromosome. The number of linkage groups equals the **haploid** number of chromosomes.",
      table: {
        columns: ["Organism", "Chromosome pairs", "Linkage groups"],
        rows: [
          { cells: ["Drosophila melanogaster", "4", "4"] },
          {
            cells: ["Garden pea", "7", "7"],
            noteAmber: "25 April 2026 Shift II: the number of linkage groups corresponds to the haploid number of chromosomes.",
            pyqExampleId: "7a3c35a8-0d66-45b6-af9d-2a19fc4c940f",
          },
          { cells: ["Maize (Zea mays)", "10", "10"] },
          { cells: ["Human being", "23", "23"] },
        ],
      },
      pyqExampleId: "e9542a8b-f7f4-4468-b4bb-cee7693e0ccf",
      selfCheckExample: {
        prompt: "A plant has 2n = 24 chromosomes. How many linkage groups does it have, and why?",
        steps: [
          "Each pair of homologous chromosomes carries the same set of genes, so a pair counts as one linkage group.",
          "The number of pairs is the haploid number: 24 ÷ 2 = 12.",
        ],
        answer: "12 linkage groups, equal to the haploid number.",
      },
      practiceSet: [
        { prompt: "Who discovered linkage in animals?", answer: "T. H. Morgan, in Drosophila" },
        { prompt: "In which kind of linkage do new combinations appear in the offspring?", answer: "Incomplete linkage" },
        { prompt: "What does one linkage group consist of?", answer: "All the linked genes of one chromosome" },
        { prompt: "How many linkage groups does a human being have?", answer: "23" },
      ],
      traps: [
        {
          title: "Bateson and Punnett for plants, Morgan for animals",
          body: "The blank 'linkage of genes in plants was discovered by' wants **Bateson and Punnett**. Morgan is the most famous linkage name, which is exactly why he is the distractor.",
        },
        {
          title: "Complete gives parental, incomplete gives new",
          body: "**Complete** linkage: only parental traits. **Incomplete** linkage: new traits too. A statement saying incomplete linkage makes parental traits inherited, or that maize grain colour and shape show complete linkage, is false.",
        },
        {
          title: "Haploid, not diploid",
          body: "Linkage groups equal the **haploid** number. Humans have 46 chromosomes but 23 linkage groups.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbiv-crossing-over",
      name: "Crossing over, gene distance and Morgan's experiments",
      intuition:
        "Crossing over swaps matching pieces between the non-sister chromatids of a homologous pair. A crossover can fall anywhere along the pair, so the farther apart two genes are, the more often a break falls between them and splits them. That is why tightly linked genes recombine rarely and distant ones often.",
      definition:
        "- **Crossing over:** exchange of corresponding segments between **non-sister chromatids** of **homologous** chromosomes, giving new combinations (recombinants). It happens at **pachytene of prophase I** of meiosis. The term was coined by Morgan.\n" +
        "- Its steps in order: **synapsis**, **tetrad formation**, **crossing over**, **terminalization**.\n" +
        "- Linkage keeps the parental combinations together, so they are usually more frequent; crossing over makes the new ones.\n" +
        "- The farther apart two genes lie, the higher the chance of crossing over between them, and the lower the chance they are inherited together.\n" +
        "- **Why Morgan chose Drosophila:** easy to culture in the laboratory, a short life span (about two weeks), a high rate of reproduction.\n" +
        "- Morgan crossed **yellow-bodied, white-eyed females** with **wild type brown-bodied, red-eyed males**: the genes, on the X chromosome, gave only **1.3%** recombinants (strongly linked). White eye and miniature wing gave **37.2%** (loosely linked).",
      table: {
        columns: ["Morgan's cross", "Genes", "Recombinants", "Linkage"],
        rows: [
          {
            cells: ["Yellow white female × brown red male", "Body colour and eye colour", "1.3%", "Strong"],
            noteAmber: "22 April 2026 Shift I: this is the cross that showed the genes were sex linked.",
            pyqExampleId: "ff74a195-0acd-490f-bc6c-25ebdb195aa6",
          },
          { cells: ["White miniature × wild type", "Eye colour and wing size", "37.2%", "Loose"] },
        ],
      },
      pyqExampleId: "16c1c74e-5afd-41d5-a291-540e802e65a3",
      selfCheckExample: {
        prompt: "Genes P and Q show 2% recombinants in a cross, and genes P and R show 30%. Which pair lies closer together on the chromosome, and which is more strongly linked?",
        steps: [
          "Recombinants come from crossing over between the two genes.",
          "Few recombinants mean a crossover rarely falls between them, so they are close.",
          "P and Q (2%) are closer and more strongly linked than P and R (30%).",
        ],
        answer: "P and Q lie closer and are more strongly linked.",
      },
      practiceSet: [
        { prompt: "Between which chromatids does crossing over take place?", answer: "Non-sister chromatids of homologous chromosomes" },
        { prompt: "In which stage of meiosis does crossing over occur?", answer: "Pachytene of prophase I" },
        { prompt: "What is the last of the four steps of crossing over?", answer: "Terminalization" },
        { prompt: "Name one reason Morgan chose the fruit fly.", answer: "Any one: easy to culture, short life span, high rate of reproduction" },
      ],
      traps: [
        {
          title: "Drosophila HAS linked characters",
          body: "Morgan chose the fruit fly for easy culture, a short life span and fast breeding. 'It lacks linked characters' is the false reason; linkage is what he found in it.",
        },
        {
          title: "Non-sister, not sister chromatids",
          body: "Sister chromatids are copies of each other, so swapping between them changes nothing. Crossing over is between **non-sister** chromatids of a homologous pair.",
        },
      ],
    },
  ],
};
