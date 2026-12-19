import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_SS_PACKED_NOTE: SubtopicNote = {
  subtopicName: "Close Packed Structures",
  title: "Close Packing, Coordination Number and Voids",
  oneLineDefinition:
    "In hcp and ccp each sphere touches 12 others; the gaps left are tetrahedral voids (4 spheres round each) and octahedral voids (6 round each), and N close-packed spheres leave N octahedral and 2N tetrahedral voids.",
  whyItMatters:
    "3 questions: one each from 2023, 2024 and 2026. The MCQs ask the coordination number in hcp (2023) and how many spheres surround an octahedral void (2024); a 2026 short answer asks the number of voids in a close packing of N spheres.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcss-voids",
      name: "Coordination number and voids",
      intuition:
        "Lay a second layer of spheres in the hollows of the first. Where a sphere sits over one hollow you get a small gap boxed in by four spheres; where hollows of both layers line up you get a larger gap boxed in by six.",
      definition:
        "- **hcp** (ABAB…) and **ccp = fcc** (ABCABC…) are both close packings; coordination number **12** (6 in the layer, 3 above, 3 below).\n" +
        "- **Tetrahedral void:** surrounded by **4** spheres; smaller.\n" +
        "- **Octahedral void:** surrounded by **6** spheres; larger.\n" +
        "- For **N** spheres: **N octahedral** voids and **2N tetrahedral** voids.\n" +
        "- Simple cubic has coordination number 6, bcc 8.",
      table: {
        columns: ["Arrangement", "Coordination number"],
        rows: [
          { cells: ["Simple cubic", "6"] },
          { cells: ["Body centred cubic", "8"] },
          { cells: ["hcp or ccp (fcc)", "12"] },
        ],
      },
      practiceSet: [
        { prompt: "How many spheres surround a tetrahedral void?", answer: "4" },
        { prompt: "A close packing has 0.5 mol of spheres. How many moles of tetrahedral voids does it have?", answer: "1 mol" },
        { prompt: "What is the coordination number in a bcc lattice?", answer: "8" },
      ],
      pyqExampleId: "ef917f37-6f92-4523-b561-0fefae73be64",
      traps: [
        {
          title: "Swapping the void counts",
          body: "There are TWICE as many tetrahedral voids (2N) as octahedral voids (N), even though octahedral voids are bigger.",
        },
        {
          title: "8 for hcp",
          body: "8 is the coordination number of bcc. Both close packings, hcp and ccp, have 12.",
        },
      ],
    },
  ],
};
