import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_PB_DIOXYGEN_NOTE: SubtopicNote = {
  subtopicName: "Dioxygen",
  title: "Dioxygen: Paramagnetism and Preparation",
  oneLineDefinition:
    "Dioxygen has two unpaired electrons in its π* orbitals (molecular orbital theory), so even liquid oxygen is paramagnetic; it is made in the lab by heating KClO₃ with MnO₂.",
  whyItMatters:
    "1 question, a 2025 MCQ: the number of unpaired electrons in a molecule of liquid oxygen.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcpb-o2",
      name: "Unpaired electrons and preparation",
      intuition:
        "A simple Lewis structure of O=O shows every electron paired, yet liquid oxygen sticks to a magnet. Molecular orbital theory explains it: the last two electrons go one each into two π* orbitals.",
      definition:
        "- O₂ has 16 electrons; the last two occupy the two **π*2p** orbitals singly: **2 unpaired electrons**.\n" +
        "- So O₂ is **paramagnetic**, gas or liquid. Bond order 2.\n" +
        "- Lab preparation: \\(2\\text{KClO}_3 \\xrightarrow{\\text{MnO}_2,\\ \\Delta} 2\\text{KCl} + 3\\text{O}_2\\).\n" +
        "- Also from heating oxides of less active metals (HgO, Ag₂O) or decomposing H₂O₂.",
      table: {
        columns: ["Species", "Unpaired electrons", "Magnetic"],
        rows: [
          { cells: ["O₂", "2", "Paramagnetic"] },
          { cells: ["N₂", "0", "Diamagnetic"] },
          { cells: ["O₂²⁻ (peroxide)", "0", "Diamagnetic"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the bond order of O₂?", answer: "2" },
        { prompt: "What is the catalyst when KClO₃ is heated to give oxygen?", answer: "MnO₂" },
        { prompt: "Is the peroxide ion O₂²⁻ paramagnetic?", answer: "No: all its electrons are paired" },
      ],
      pyqExampleId: "6e94995e-bd3e-472c-8d63-611bfbdcc8aa",
      traps: [
        {
          title: "Zero unpaired electrons in O₂",
          body: "The Lewis structure hides it, but O₂ has TWO unpaired electrons in its π* orbitals; that is why it is paramagnetic.",
        },
      ],
    },
  ],
};
