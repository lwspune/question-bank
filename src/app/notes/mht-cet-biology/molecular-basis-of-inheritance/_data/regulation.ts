import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_MB_REGULATION_NOTE: SubtopicNote = {
  subtopicName: "Regulation of Gene Expression",
  title: "Regulation of Gene Expression: the Four Levels",
  oneLineDefinition:
    "The points at which a eukaryotic cell can turn a gene's output up or down, from making the first transcript to translating the mRNA, and the two ways bacteria answer their surroundings: induction and repression.",
  whyItMatters:
    "One question, from 21 April 2026 Shift II: the level that is NOT one of the levels of gene regulation in eukaryotes. It is a list to learn once, and it leads straight into the lac operon on the next page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbmb-regulation-levels",
      name: "Levels of regulation, induction and repression",
      intuition:
        "Every cell has the same genes, yet a nerve cell and a muscle cell make different proteins. The cell decides how much of each protein to make by controlling each step from gene to protein: whether the gene is copied, how the copy is trimmed, whether it leaves the nucleus, and whether it is read.",
      definition:
        "**Gene expression** is the multistep process by which a gene's product, a polypeptide, is made. It is regulated at several levels.\n\n" +
        "**In eukaryotes**, four levels:\n" +
        "- **Transcriptional level:** forming the primary transcript.\n" +
        "- **Processing level:** regulation of **splicing**.\n" +
        "- **Transport** of mRNA from the nucleus to the cytoplasm.\n" +
        "- **Translational level.**\n\n" +
        "**DNA replication is not a level of gene regulation**: copying DNA makes more DNA, not more of a gene's product.\n\n" +
        "**In bacteria** such as *E. coli*, enzymes are made according to the substrate present:\n" +
        "- **Induction:** a set of genes is switched on when a new substrate must be used. The small molecule that does it is the **inducer**, and the enzymes are **inducible enzymes** (the lac operon).\n" +
        "- **Repression:** when the end product of a pathway, such as an amino acid, is supplied, the cell stops making it. This is **feedback repression**.",
      table: {
        columns: ["Level", "What is controlled", "Is it a level?"],
        rows: [
          { cells: ["Transcriptional", "Making the primary transcript", "Yes"] },
          { cells: ["Processing", "Splicing of hnRNA", "Yes"] },
          { cells: ["Transport", "mRNA moving from nucleus to cytoplasm", "Yes"] },
          { cells: ["Translational", "Reading mRNA into protein", "Yes"] },
          { cells: ["DNA replication", "Copying DNA before division", "No"] },
        ],
      },
      pyqExampleId: "c3d456b2-280b-459c-afd5-c692122692f1",
      selfCheckExample: {
        prompt: "A drug stops mature mRNA from leaving the nucleus, but the gene is still transcribed and spliced normally. At which level is gene expression blocked?",
        steps: [
          "Transcription works, so it is not the transcriptional level.",
          "Splicing works, so it is not the processing level.",
          "The mRNA cannot reach the cytoplasm, so the block is in transport.",
        ],
        answer: "At the level of transport of mRNA from the nucleus to the cytoplasm.",
      },
      practiceSet: [
        { prompt: "Name the four levels at which gene expression is regulated in eukaryotes.", answer: "Transcription, processing (splicing), transport of mRNA, translation" },
        { prompt: "What is the small molecule called that switches on a set of genes to use a new substrate?", answer: "An inducer" },
        { prompt: "What are enzymes called that are made only when their substrate is present?", answer: "Inducible enzymes" },
        { prompt: "What is it called when the end product of a pathway stops its own synthesis?", answer: "Feedback repression" },
      ],
      traps: [
        {
          title: "Splicing is a level, replication is not",
          body: "Splicing sounds like a technical step, so a hurried student marks it as the odd one out. It **is** a level of regulation. The odd one out is **DNA replication**.",
        },
      ],
    },
  ],
};
