import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_PB_NOXIDES_NOTE: SubtopicNote = {
  subtopicName: "Oxides of Nitrogen",
  title: "Oxides of Nitrogen: Laughing Gas and the Others",
  oneLineDefinition:
    "Nitrogen forms N₂O (nitrous oxide, laughing gas), NO (nitric oxide), N₂O₃, NO₂ (brown) and N₂O₅, in oxidation states +1 to +5.",
  whyItMatters:
    "1 question, a 2024 MCQ: which oxide of nitrogen is called laughing gas. The names in the table are its distractors.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcpb-n-oxides",
      name: "Names and oxidation states",
      intuition:
        "The names follow the number of atoms: di-nitrogen tri-oxide is N₂O₃. The two old names to learn by heart are nitrous oxide (N₂O) and nitric oxide (NO).",
      definition:
        "- **N₂O:** nitrous oxide, dinitrogen oxide, **laughing gas**; N is +1; neutral; used as a mild anaesthetic.\n" +
        "- **NO:** nitric oxide; +2; neutral; colourless.\n" +
        "- **N₂O₃:** dinitrogen trioxide; +3; acidic; blue solid.\n" +
        "- **NO₂:** nitrogen dioxide; +4; brown gas; dimerises to N₂O₄.\n" +
        "- **N₂O₅:** dinitrogen pentoxide; +5; acidic; the anhydride of HNO₃.",
      table: {
        columns: ["Formula", "Name", "Oxidation state of N", "Nature"],
        rows: [
          { cells: ["N₂O", "Nitrous oxide (laughing gas)", "+1", "Neutral"] },
          { cells: ["NO", "Nitric oxide", "+2", "Neutral"] },
          { cells: ["N₂O₃", "Dinitrogen trioxide", "+3", "Acidic"] },
          { cells: ["NO₂", "Nitrogen dioxide", "+4", "Acidic"] },
          { cells: ["N₂O₅", "Dinitrogen pentoxide", "+5", "Acidic"] },
        ],
      },
      practiceSet: [
        { prompt: "Which oxide of nitrogen is a brown gas?", answer: "NO₂" },
        { prompt: "What is the oxidation state of nitrogen in N₂O₃?", answer: "+3" },
        { prompt: "Which oxide of nitrogen is the anhydride of nitric acid?", answer: "N₂O₅" },
      ],
      pyqExampleId: "913a0930-1400-4f33-8b37-910c4f5c4662",
      traps: [
        {
          title: "Nitric oxide as laughing gas",
          body: "Laughing gas is NITROUS oxide, N₂O. Nitric oxide is NO.",
        },
      ],
    },
  ],
};
