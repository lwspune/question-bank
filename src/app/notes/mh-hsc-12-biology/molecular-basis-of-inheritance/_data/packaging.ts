import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_MB_PACKAGING_NOTE: SubtopicNote = {
  subtopicName: "DNA Packaging",
  title: "DNA Packaging: Nucleosome, Solenoid and Chromatin",
  oneLineDefinition:
    "How 2.2 metres of DNA fits in a nucleus: packaging in prokaryotes, the histone octamer and nucleosome, the solenoid, and heterochromatin against euchromatin.",
  whyItMatters:
    "Four questions. The 2025 board paper asked the base pairs wound on a histone octamer, and 2026 asked a labelled nucleosome with H1, DNA and the octamer. Learn the numbers 146, 200, 10 nm and 30 nm.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbmb-nucleosome",
      name: "Histone octamer and the nucleosome",
      intuition:
        "DNA is wound like thread on a spool. The spool is eight histone proteins, and because the DNA is negative and the histones positive, the thread stays wound.",
      definition:
        "In eukaryotes, DNA is associated with **histone** and **non-histone** proteins (R. Kornberg, 1974).\n\n" +
        "- **Histones** are rich in the basic amino acids **lysine** and **arginine**, so they are **positively charged**; DNA is negatively charged.\n" +
        "- Eight histones, **two each of H2A, H2B, H3 and H4**, form the **histone octamer** (the nucleosome core).\n" +
        "- DNA wraps the octamer in about **1¾ turns**, forming a **nucleosome**.\n" +
        "- One nucleosome holds about **200 bp** of DNA: **146 bp** wound on the octamer and the rest as **linker DNA**.\n" +
        "- Histone **H1** binds the DNA where it enters and leaves the nucleosome.\n" +
        "- Nucleosomes are the repeating units of chromatin and look like **beads on a string** under the electron microscope.",
      table: {
        columns: ["Part", "Fact"],
        rows: [
          { cells: ["Core histones", "H2A, H2B, H3, H4 (two of each)"], pyqExampleId: "3da68a70-a76c-48cf-bd27-c6bfe090701e" },
          { cells: ["DNA on the octamer", "146 bp, about 1¾ turns"] },
          { cells: ["DNA per nucleosome", "About 200 bp"] },
          { cells: ["H1 histone", "Seals DNA entry and exit"], pyqExampleId: "08d62768-5a92-45d8-9a38-ed7c293ec503" },
        ],
      },
      pyqExampleId: "b78153de-2dfe-4761-a416-16df1ca1ad61",
      selfCheckExample: {
        prompt: "Why do histones bind DNA so tightly?",
        steps: ["Histones are rich in lysine and arginine, so they are positive.", "DNA's phosphate backbone is negative."],
        answer: "Opposite charges attract: positive histones hold negative DNA.",
      },
      practiceSet: [
        { prompt: "Which are the nucleosomal core histones?", answer: "H2A, H2B, H3 and H4" },
        { prompt: "How many base pairs wrap around a histone octamer?", answer: "About 146" },
        { prompt: "Which histone is not part of the octamer?", answer: "H1" },
      ],
      traps: [
        {
          title: "146 on the core, 200 in the whole nucleosome",
          body: "**146 bp** is wound on the octamer; **200 bp** is the whole nucleosome including linker DNA. Read which one the question asks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbmb-packaging-levels",
      name: "Levels of packaging and chromatin types",
      intuition:
        "Packaging is coiling on coiling: beads on a string, the string coiled into a thicker fibre, that fibre looped and folded until it becomes a chromosome.",
      definition:
        "Mammalian DNA is about **2.2 metres** long, but the nucleus is about 10⁻⁶ m, so DNA must be coiled and supercoiled.\n\n" +
        "**Prokaryotes** (*E. coli*): a naked circular nucleoid, about 1100 µm long with 4.6 million bp, folded into **40 to 50 loops (domains)** helped by RNA connectors, and supercoiled by positively charged **HU proteins**, DNA gyrase and topoisomerase I.\n\n" +
        "**Eukaryotes:**\n" +
        "- Nucleosomes form a **10 nm** chromatin fibre (beads on a string).\n" +
        "- Six nucleosomes coil into a **solenoid**, a **30 nm** fibre like a coiled telephone wire.\n" +
        "- The solenoid loops and supercoils, condensing most at **metaphase** into chromosomes, helped by **non-histone chromosomal (NHC) proteins**.\n\n" +
        "**Heterochromatin** stays condensed, stains dark, lies near centromeres and telomeres, and is genetically **inactive**. **Euchromatin** is loose, stains light, and is **active** (transcribed).",
      table: {
        columns: ["Basis", "Heterochromatin", "Euchromatin"],
        rows: [
          { cells: ["State", "Condensed", "Non-condensed"] },
          { cells: ["Staining", "Dark", "Light"] },
          { cells: ["Activity", "Mostly inactive", "Transcriptionally active"] },
        ],
      },
      pyqExampleId: "2168878f-8bae-43ca-a59e-6d1cfd03888b",
      selfCheckExample: {
        prompt: "A gene that is being transcribed actively lies in which kind of chromatin?",
        steps: ["Transcription needs the DNA to be accessible.", "Euchromatin is the loose, active form."],
        answer: "Euchromatin.",
      },
      practiceSet: [
        { prompt: "What is the diameter of a solenoid fibre?", answer: "30 nm" },
        { prompt: "How many nucleosomes coil to form a solenoid turn?", answer: "Six" },
        { prompt: "Which proteins help supercoil DNA in prokaryotes?", answer: "HU (histone-like) proteins" },
      ],
      traps: [
        {
          title: "10 nm, then 30 nm",
          body: "The beads-on-string fibre is **10 nm**; the solenoid is **30 nm**. Do not give 30 nm for the nucleosome chain.",
        },
      ],
    },
  ],
};
