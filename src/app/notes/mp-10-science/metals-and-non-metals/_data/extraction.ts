import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_MN_EXTRACTION_NOTE: SubtopicNote = {
  subtopicName: "Occurrence and Extraction of Metals",
  title: "Occurrence of Metals: Ores, Calcination and Roasting",
  oneLineDefinition:
    "Where metals are found (free or in compounds), the words mineral, ore and gangue, and how carbonate and sulphide ores are first changed to oxides by calcination and roasting.",
  whyItMatters:
    "4 questions, all short written answers. The 2025 paper asked for calcination and, as its OR, roasting. The 2024 paper asked the meanings of mineral, ore and gangue, and the 2023 paper two metals found free in nature.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtsmn-ore-words",
      name: "Minerals, ores, gangue and the free state",
      intuition:
        "The earth's crust holds metals in many rocks, but only a rock rich enough to be worth digging is an ore. What comes out of the mine is the ore mixed with plain soil and sand, and that waste has its own name.",
      definition:
        "- **Mineral:** an element or compound that occurs naturally in the earth's crust.\n" +
        "- **Ore:** a mineral from which a metal can be extracted profitably, because it holds a high percentage of that metal.\n" +
        "- **Gangue:** the impurities such as soil and sand that come mixed with an ore from the mine. They are removed before the metal is extracted.\n" +
        "- Metals at the bottom of the activity series (gold, silver, platinum, copper) are the least reactive, so they are often found **free** (as the metal itself).\n" +
        "- Metals at the top (K, Na, Ca, Mg, Al) are so reactive that they are never found free; metals in the middle (iron, zinc, lead, copper) occur as oxides, sulphides or carbonates.",
      table: {
        columns: ["Word", "Meaning", "Example"],
        rows: [
          { cells: ["Mineral", "A natural element or compound in the earth's crust", "Copper(I) sulphide, Cu₂S, in rocks"] },
          { cells: ["Ore", "A mineral that gives the metal profitably", "Cinnabar, HgS, an ore of mercury"] },
          { cells: ["Gangue", "Soil, sand and other waste mixed with the ore", "Removed before extraction"] },
          { cells: ["Free state", "Found in nature as the metal itself", "Gold, silver, platinum"] },
          { cells: ["Combined state", "Found only as a compound", "Sodium, potassium, calcium, magnesium, aluminium"] },
        ],
      },
      practiceSet: [
        { prompt: "Is every mineral an ore? Give a reason.", answer: "No. A mineral is an ore only if the metal can be got from it profitably" },
        { prompt: "Why is sodium never found free in nature?", answer: "It is so reactive that it is always found combined in compounds" },
        { prompt: "What is removed from an ore before the metal is extracted?", answer: "The gangue (soil, sand and other impurities)" },
      ],
      pyqExampleId: "d2a254d6-fa48-4523-8326-3343d8a6325d",
      traps: [
        {
          title: "Ore and mineral used as the same word",
          body: "Every ore is a mineral, but not every mineral is an ore. The word that makes the difference is \"profitably\": keep it in your definition.",
        },
        {
          title: "A reactive metal named as free",
          body: "For \"two metals found free in nature\", write gold and silver (or platinum). Sodium, magnesium or aluminium are never found free.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtsmn-heat-to-oxide",
      name: "Calcination and roasting",
      intuition:
        "It is easier to get a metal from its oxide than from its sulphide or carbonate. So a middle metal's ore is first heated to turn it into the oxide. How it is heated depends on the ore: plenty of air for a sulphide, little air for a carbonate.",
      definition:
        "- **Calcination:** a **carbonate** ore is strongly heated with **limited air** (or no air). It turns into the metal oxide and carbon dioxide escapes.\n" +
        "- **Roasting:** a **sulphide** ore is strongly heated with **excess air**. It turns into the metal oxide and sulphur dioxide escapes.\n" +
        "- The oxide is then **reduced** to the metal, usually by heating it with carbon (coke): \\(\\text{ZnO} + \\text{C} \\rightarrow \\text{Zn} + \\text{CO}\\).",
      formula: {
        label: "The two processes in words",
        latex: "\\text{carbonate} \\xrightarrow{\\text{heat, limited air}} \\text{oxide} + \\text{CO}_2;\\quad \\text{sulphide} + \\text{O}_2 \\xrightarrow{\\text{heat, excess air}} \\text{oxide} + \\text{SO}_2",
      },
      authoredExample: {
        prompt: "Copper(I) sulphide, Cu₂S, is heated strongly in plenty of air. Name the process and write the balanced equation.",
        steps: [
          "A sulphide ore heated in excess air: this is roasting.",
          "Products: copper(I) oxide and sulphur dioxide: \\(\\text{Cu}_2\\text{S} + \\text{O}_2 \\rightarrow \\text{Cu}_2\\text{O} + \\text{SO}_2\\).",
          "Balance: \\(2\\text{Cu}_2\\text{S} + 3\\text{O}_2 \\xrightarrow{\\text{heat}} 2\\text{Cu}_2\\text{O} + 2\\text{SO}_2\\).",
          "Check: Cu 4 = 4; S 2 = 2; O 6 on the left, 2 + 4 on the right.",
        ],
        answer: "Roasting: 2Cu₂S + 3O₂ → 2Cu₂O + 2SO₂",
      },
      selfCheckExample: {
        prompt: "Zinc oxide from the furnace is heated with coke. Name the change and write the equation.",
        steps: [
          "Carbon takes the oxygen away from zinc oxide, so zinc oxide is reduced.",
          "\\(\\text{ZnO}(s) + \\text{C}(s) \\rightarrow \\text{Zn}(s) + \\text{CO}(g)\\). Each side has one Zn, one O and one C.",
        ],
        answer: "Reduction: ZnO + C → Zn + CO",
      },
      practiceSet: [
        { prompt: "Which gas is given off in calcination?", answer: "Carbon dioxide" },
        { prompt: "Which kind of ore is roasted?", answer: "A sulphide ore" },
        { prompt: "Is the air supply excess or limited in calcination?", answer: "Limited (or no air)" },
      ],
      pyqExampleId: "4518d18e-0909-4626-87ff-3bfa77b827cc",
      traps: [
        {
          title: "The two names swapped",
          body: "Calcination: CARBONATE ore, LIMITED air, CO₂ given off. Roasting: SULPHIDE ore, EXCESS air, SO₂ given off. Tie each name to its ore.",
        },
        {
          title: "A definition with no equation",
          body: "\"Define calcination\" earns full marks with one example equation after the definition, written with the word heat over the arrow.",
        },
        {
          title: "The roasting equation left unbalanced",
          body: "A sulphide needs 3O₂ for every 2 sulphide units. Count the oxygen on both sides before you move on.",
        },
      ],
    },
  ],
};
