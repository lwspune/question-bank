import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_MB_FINGERPRINTING_NOTE: SubtopicNote = {
  subtopicName: "DNA Fingerprinting",
  title: "DNA Fingerprinting: VNTRs, the Seven Steps and Uses",
  oneLineDefinition:
    "Identifying a person from DNA: VNTRs as the key, the steps from isolation to autoradiography, and uses in crime, parentage and pedigrees.",
  whyItMatters:
    "Seven questions. The board asked the order of the steps in 2024 and 2026, and the key factor in profiling in 2026. The exercise adds a matching of steps, crime-scene DNA sources and the applications.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbmb-fp-steps",
      name: "VNTRs and the steps of fingerprinting",
      intuition:
        "Everyone's DNA is 99.9% the same. The difference sits in short repeated stretches whose number of repeats varies from person to person, and the technique cuts, sorts and lights up exactly those stretches.",
      definition:
        "**DNA fingerprinting (profiling)** identifies a person by **DNA restriction analysis**; developed by **Alec Jeffreys (1984)**. About **99.9%** of the sequence is the same in everyone; the difference lies in **Variable Number of Tandem Repeats (VNTRs)**, sequences of 20 to 100 bp repeated many times. The **length of VNTR regions** differs in each person: it is the **key factor**.\n\n" +
        "**Steps:**\n" +
        "- **Isolation of DNA** from blood, hair roots, skin.\n" +
        "- **Restriction digestion:** restriction enzymes (**endonucleases**, the molecular knives) cut DNA into fragments of different lengths (**RFLP**).\n" +
        "- **Gel electrophoresis** on agarose: negative DNA moves to the positive pole by size, forming bands. **Alkali treatment** splits it into single strands.\n" +
        "- **Southern blotting** (E. Southern): fragments transferred to a **nitrocellulose** or nylon membrane.\n" +
        "- **Selection of DNA probe:** a known single-stranded DNA labelled with a radioactive isotope.\n" +
        "- **Hybridization:** the probe pairs with complementary host DNA; extra probe is washed off.\n" +
        "- **Photography (autoradiography)** on X-ray film.\n\n" +
        "**Dr Lalji Singh**, father of DNA fingerprinting in India, built a probe from the banded krait's **BKM DNA**.",
      table: {
        columns: ["Step", "Purpose"],
        rows: [
          { cells: ["Isolation of DNA", "Recover DNA from tissue"] },
          { cells: ["Restriction digestion", "Cut DNA into fragments"], pyqExampleId: "b5384054-0cb7-4279-a9c8-f6d237ac92d1" },
          { cells: ["Gel electrophoresis", "Separate fragments by size"], pyqExampleId: "51bf1b58-0ac0-4a79-a67c-9af505f4faf7" },
          { cells: ["Southern blotting", "Transfer to nitrocellulose"], pyqExampleId: "0cdc2f26-38d2-4835-ac49-d04a99718642" },
          { cells: ["Hybridization with probe", "Mark the VNTR fragments"] },
          { cells: ["Autoradiography", "Photograph the bands on X-ray film"] },
          { cells: ["Key factor", "VNTRs"], pyqExampleId: "fcd9b668-325c-4f3c-bd84-21c3a888345f" },
        ],
      },
      pyqExampleId: "ab3e3f6d-0d1e-4c65-8e5a-bdd6a36a300d",
      selfCheckExample: {
        prompt: "Put in order: Southern blotting, isolation of DNA, gel electrophoresis, restriction digestion.",
        steps: ["DNA must be isolated first.", "It is cut before it can be separated.", "It is separated before it is blotted."],
        answer: "Isolation, restriction digestion, gel electrophoresis, Southern blotting.",
      },
      practiceSet: [
        { prompt: "Name the key factor in DNA profiling.", answer: "VNTRs (variable number of tandem repeats)" },
        { prompt: "The molecular knives of DNA are ...", answer: "Restriction endonucleases" },
        { prompt: "Who first developed DNA fingerprinting?", answer: "Alec Jeffreys (1984)" },
        { prompt: "Towards which pole does DNA move in electrophoresis?", answer: "The positive pole" },
      ],
      traps: [
        {
          title: "Cut before you run, run before you blot",
          body: "The order is **isolation, digestion, electrophoresis, blotting, probe, hybridization, autoradiography**. Blotting can only transfer bands that electrophoresis has already separated.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbmb-fp-uses",
      name: "Applications of DNA fingerprinting",
      intuition:
        "Any trace of cells carries a person's DNA pattern, so a hair or a drop of sweat can name its owner or link a child to a parent.",
      definition:
        "**Applications:**\n" +
        "- **Forensic science:** solving rape and murder cases from traces at a crime scene.\n" +
        "- **Disputed parentage:** finding the biological father or mother of a child.\n" +
        "- **Pedigree analysis** in cats, dogs, horses and humans.\n\n" +
        "Only a little tissue is needed: blood, hair roots, skin, saliva or sweat left on objects.",
      table: {
        columns: ["Evidence", "Where the DNA is", "Source"],
        rows: [
          { cells: ["Eyeglasses", "Ear pieces", "Sweat, skin"], pyqExampleId: "5e6f8a8d-9f79-48c2-80cf-fb90dc6282f9" },
          { cells: ["Bottle or glass", "Rim, mouthpiece", "Saliva"] },
          { cells: ["Used cigarette", "Butt", "Saliva"] },
          { cells: ["Hair", "Root", "Hair follicle cells"] },
        ],
      },
      pyqExampleId: "830920c1-18ef-4435-b0de-0a7907e5998f",
      selfCheckExample: {
        prompt: "A child's DNA bands are compared with two men's. How is the father identified?",
        steps: ["A child inherits half its VNTR bands from each parent.", "The father's profile must share the bands not from the mother."],
        answer: "The man whose bands match the child's non-maternal bands is the biological father.",
      },
      practiceSet: [
        { prompt: "Give two applications of DNA fingerprinting.", answer: "Any two: forensic cases, disputed parentage, pedigree analysis" },
        { prompt: "Name one source of DNA on a used drinking glass.", answer: "Saliva" },
      ],
      traps: [
        {
          title: "The 0.1% is what matters",
          body: "Fingerprinting works on the **0.1%** that differs (VNTRs), not on the 99.9% everyone shares.",
        },
      ],
    },
  ],
};
