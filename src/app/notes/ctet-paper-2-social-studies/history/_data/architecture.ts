import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_HI_ARCHITECTURE_NOTE: SubtopicNote = {
  subtopicName: "Architecture",
  title: "Architecture",
  oneLineDefinition:
    "From the twelfth century builders in India carried the weight above doors and windows on arches and used limestone cement, and under the Mughals, above all Shah Jahan, the different strands of building came together in one harmonious style.",
  whyItMatters:
    "3 questions, one each from the August 2023, January 2024 and July 2024 papers. Two ask what changed in building technology from the twelfth century (arches in place of beams, the keystone, limestone cement with stone chips), and one asks how Shah Jahan's reign brought Mughal architecture to a grand synthesis.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xhiar-arches",
      name: "Beams, arches, cement and Mughal buildings",
      intuition:
        "A flat stone beam can span only a short gap. An arch spreads the load sideways and down, so builders could make wider doorways, bigger halls and domes.",
      definition:
        "- In the **trabeate** (corbelled) style, roofs, doors and windows were made by placing a **horizontal beam** across two vertical columns. It was used in temples, mosques, tombs and stepped wells between the eighth and thirteenth centuries.\n" +
        "- From the **twelfth century** two changes came. The weight of the superstructure above doors and windows was now carried by **arches** (the **arcuate** style). The stone at the **centre of the arch**, the **keystone**, passed the weight of the superstructure to the base of the arch.\n" +
        "- **Limestone cement** came into wider use. Mixed with **stone chips**, this high-quality cement hardened into **concrete**, which made large structures easier and faster to build.\n" +
        "- The **Mughals** built **chahar bagh** gardens, divided into four parts, and great tombs. **Humayun's tomb** has a central towering dome and a tall gateway (**pishtaq**).\n" +
        "- **Shah Jahan's** reign saw a **huge amount of construction**, especially in **Agra and Delhi**: the **Taj Mahal** at Agra and the Red Fort and the Jama Masjid at Shahjahanabad (Delhi). In his reign the different elements of Mughal architecture were **fused together in a grand harmonious synthesis**.",
      table: {
        columns: ["Feature", "What it is", "When or where"],
        rows: [
          { cells: ["Trabeate style", "A horizontal beam across two columns", "Eighth to thirteenth centuries"] },
          { cells: ["Arcuate style", "Arches carry the weight above doors and windows", "From the twelfth century"] },
          {
            cells: ["Keystone", "The centre stone that locks an arch", "From the twelfth century"],
            pyqExampleId: "7e18c0b9-2592-4a69-ade3-aaee1f449cc7",
            noteAmber: "Paper II, August 2023: the centre of the arch is the keystone, not the 'base stone'.",
          },
          {
            cells: ["Limestone cement", "Mixed with stone chips to make concrete", "From the twelfth century"],
            pyqExampleId: "16275da5-96af-4fda-b0fa-0c5331616c74",
            noteAmber: "Paper II, July 2024: neither the shikhara nor sandstone is right, so both statements were incorrect.",
          },
          { cells: ["Chahar bagh", "A garden in four parts", "Mughal gardens"] },
          { cells: ["Grand synthesis", "Mughal styles fused into one", "Shah Jahan's reign, Agra and Delhi"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A guide at a twelfth-century mosque says: 'Look up at this doorway: its load rests on a long flat beam, and the walls are held with mud.' What two corrections would a history teacher make for buildings of this period?",
        steps: [
          "From the twelfth century the weight above doorways was carried by arches, locked by a keystone.",
          "Limestone cement mixed with stone chips, which set as concrete, came into wider use.",
        ],
        answer: "The doorway rests on an arch with a keystone, and the binding material is limestone cement",
      },
      practiceSet: [
        { prompt: "What is the style called in which arches carry the weight above doors and windows?", answer: "The arcuate style" },
        { prompt: "What did limestone cement form when mixed with stone chips?", answer: "Concrete" },
        { prompt: "What is a chahar bagh?", answer: "A garden divided into four parts" },
        { prompt: "Which Mughal tomb has a central towering dome and a tall pishtaq?", answer: "Humayun's tomb" },
      ],
      pyqExampleId: "b9730b04-fe8c-421d-a6dd-8f2aa2257e97",
      traps: [
        {
          title: "Arch, not shikhara",
          body: "The shikhara is the tower over a temple's main shrine. The weight above doors and windows was carried by arches.",
        },
        {
          title: "Limestone, not sandstone",
          body: "The new binding material was limestone cement. A statement that 'sandstone mixed with stone chips' was used is false.",
        },
        {
          title: "Keystone, not base stone",
          body: "The stone at the top centre of an arch is the keystone. 'Base stone' is a made-up name.",
        },
      ],
    },
  ],
};
