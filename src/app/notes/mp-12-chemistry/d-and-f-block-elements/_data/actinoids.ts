import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_DF_ACTINOIDS_NOTE: SubtopicNote = {
  subtopicName: "The Actinoids",
  title: "Actinoids Compared with Lanthanoids",
  oneLineDefinition:
    "The actinoids, Th (90) to Lr (103), fill the 5f subshell; unlike the lanthanoids they are all radioactive, show many oxidation states up to +7, contract more from element to element and are more reactive.",
  whyItMatters:
    "2 questions: a 2023 written question (an OR choice) asks three differences between lanthanoids and actinoids, and a 2024 true or false part compares the reactivity of the two series.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcdf-ln-an-compare",
      name: "Lanthanoids versus actinoids",
      intuition:
        "The 5f electrons are shielded from the nucleus more than the 4f electrons are. So an actinoid holds its outer electrons less firmly: more of them are free for bonding, and the metal reacts more readily.",
      definition:
        "- **Subshell:** the lanthanoids fill 4f, the actinoids 5f.\n" +
        "- **Oxidation states:** the lanthanoids show mainly +3. The actinoids show +3 in general, but the first half of the series goes much higher: Th +4, Pa +5, U +6 and Np +7.\n" +
        "- **Radioactivity:** every actinoid is radioactive; among the lanthanoids only promethium is.\n" +
        "- **Contraction:** the actinoid contraction is greater from element to element, because 5f electrons shield the nuclear charge more poorly than 4f electrons.\n" +
        "- **Reactivity:** the actinoids are highly reactive metals, especially when finely divided; boiling water gives a mixture of oxide and hydride.\n" +
        "- For \"write three differences\", give each point as a pair, the lanthanoid side and then the actinoid side.",
      table: {
        columns: ["Point", "Lanthanoids", "Actinoids"],
        rows: [
          {
            cells: ["Subshell filled", "4f", "5f"],
            noteAmber: "Board 2023 asked any three differences between lanthanoids and actinoids.",
          },
          { cells: ["Oxidation states", "Mainly +3 (a few show +2 or +4)", "+3, and many higher states up to +7 (Np)"] },
          { cells: ["Radioactivity", "Only promethium", "All of them"] },
          { cells: ["Contraction", "Smaller from element to element", "Greater from element to element"] },
          {
            cells: ["Reactivity", "Reactive metals", "More reactive, especially when finely divided"],
            noteAmber: "Board 2024 asked true or false: lanthanoids are more reactive than actinoids. The statement is false.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Why is the actinoid contraction greater from element to element than the lanthanoid contraction?", answer: "5f electrons shield the nuclear charge more poorly than 4f electrons" },
        { prompt: "Which actinoid reaches the +7 oxidation state?", answer: "Neptunium (Np)" },
        { prompt: "Name the one radioactive lanthanoid.", answer: "Promethium (Pm)" },
      ],
      pyqExampleId: "f17b8bcc-5d46-4d0b-b709-4e5a2f5415e4",
      traps: [
        {
          title: "Calling every f-block element radioactive",
          body: "All the actinoids are radioactive, but among the lanthanoids only promethium is.",
        },
        {
          title: "Giving the actinoids only +3",
          body: "Uranium reaches +6 and neptunium +7. The actinoids' wide range of oxidation states is one of the standard difference points.",
        },
      ],
    },
  ],
};
