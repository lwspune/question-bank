import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_AM_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Physical Properties of Amines",
  title: "How Amines Smell, Dissolve and Boil",
  oneLineDefinition:
    "Lower aliphatic amines are gases with a fishy smell and dissolve in water by hydrogen bonding; solubility falls as the alkyl part grows, and boiling points follow the number of hydrogens on nitrogen.",
  whyItMatters:
    "2 questions, both one-mark objective items: a blank on the fishy odour of lower aliphatic amines (2025) and a true or false statement on how lower and higher amines dissolve in water (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcam-state-odour",
      name: "State, smell and colour",
      intuition:
        "Small amine molecules are light, so the first members are gases at room temperature, and they smell of fish. As the chain grows the amine becomes a liquid and then a solid.",
      definition:
        "- **Lower aliphatic amines** are **gases with a fishy odour**.\n" +
        "- Primary amines with **three or more carbon atoms are liquids**; still higher ones are solids.\n" +
        "- **Aniline** and other arylamines are usually colourless but become coloured on storage, because air slowly oxidises them.",
      table: {
        columns: ["Amine", "State at room temperature", "Note"],
        rows: [
          { cells: ["Methanamine, CH₃NH₂", "Gas", "Fishy odour"] },
          { cells: ["Ethanamine, C₂H₅NH₂", "Gas", "Fishy odour"] },
          { cells: ["Propan-1-amine, C₃H₇NH₂", "Liquid", "Three carbons: a liquid"] },
          { cells: ["Aniline, C₆H₅NH₂", "Liquid", "Colourless, darkens on storage"] },
        ],
      },
      practiceSet: [
        { prompt: "True or false: primary amines with three or more carbon atoms are gases.", answer: "False: they are liquids; only the lower members are gases" },
        { prompt: "Why does a stored sample of aniline turn coloured?", answer: "Atmospheric oxidation" },
      ],
      pyqExampleId: "b37695e5-4f83-4ffd-805f-04ce132b3d93",
      traps: [
        {
          title: "Calling the smell pungent or sweet",
          body: "The word the blank wants is fishy. Ammonia's smell is called pungent; the lower amines smell of fish.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcam-solubility",
      name: "Solubility in water and boiling points",
      intuition:
        "The NH₂ end of a small amine forms hydrogen bonds with water and pulls the molecule into solution. The alkyl end hates water, so a long alkyl part drags the amine out again.",
      definition:
        "- **Lower aliphatic amines are soluble in water** because they form **hydrogen bonds** with water molecules.\n" +
        "- Solubility **falls as molar mass rises**, because the hydrophobic alkyl part gets bigger; **higher amines are essentially insoluble**.\n" +
        "- Amines dissolve in organic solvents such as alcohol, ether and benzene.\n" +
        "- Alcohols are more polar than amines (oxygen is more electronegative than nitrogen) and form stronger hydrogen bonds.\n" +
        "- **Boiling points of isomers:** primary > secondary > tertiary. A primary amine has two H on N for hydrogen bonding, a secondary one has one, a tertiary one has none.",
      table: {
        columns: ["Compound (molar mass about 73)", "Boiling point / K"],
        rows: [
          { cells: ["Butan-1-amine, n-C₄H₉NH₂ (primary)", "350.8"] },
          { cells: ["N-Ethylethanamine, (C₂H₅)₂NH (secondary)", "329.3"] },
          { cells: ["N,N-Dimethylethanamine, C₂H₅N(CH₃)₂ (tertiary)", "310.5"] },
          { cells: ["Butan-1-ol, n-C₄H₉OH (alcohol, 74)", "390.3"] },
        ],
      },
      practiceSet: [
        { prompt: "True or false: tertiary amines have the highest boiling point among isomeric amines.", answer: "False: they have the lowest, as they have no H on nitrogen for hydrogen bonding" },
        { prompt: "Which is more soluble in water, butan-1-ol or butan-1-amine?", answer: "Butan-1-ol: the O-H group forms stronger hydrogen bonds with water" },
        { prompt: "Which boils higher, butan-1-amine or its isomer N,N-dimethylethanamine?", answer: "Butan-1-amine: its two N-H hydrogens hydrogen bond between molecules; the tertiary amine has none" },
      ],
      pyqExampleId: "5bc87095-5791-4829-9b37-7ac5b56f66a9",
      traps: [
        {
          title: "All amines dissolve in water",
          body: "Only the lower aliphatic amines do. As the alkyl part grows, solubility falls, and higher amines are essentially insoluble.",
        },
        {
          title: "Tertiary amines with hydrogen bonds between molecules",
          body: "A tertiary amine has no hydrogen on nitrogen, so its molecules cannot hydrogen bond to one another. That is why it boils lowest of the isomers.",
        },
      ],
    },
  ],
};
