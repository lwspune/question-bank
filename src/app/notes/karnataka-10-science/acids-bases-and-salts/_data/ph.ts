import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_AB_PH_NOTE: SubtopicNote = {
  subtopicName: "pH Scale and its Importance",
  title: "The pH Scale and pH in Everyday Life",
  oneLineDefinition:
    "The pH scale runs from 0 to 14: below 7 is acidic, 7 is neutral and above 7 is basic; the more hydrogen ions a solution has, the lower its pH, and our body, teeth, soil and rivers all work only within a narrow pH range.",
  whyItMatters:
    "2 questions. In 2023 the paper gave the pH of four solutions to sort into acidic and basic, and asked the antacid used for excess stomach acid. In 2024 a table of four pH values asked which solution suits an antacid and which two give a neutral salt.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsab-ph-scale",
      name: "Reading the pH scale",
      intuition:
        "pH is a ruler for acidity with 7 in the middle. Walk down from 7 and the solution gets more acidic; walk up and it gets more basic. Each end is the strong end.",
      definition:
        "- **pH** (p for 'potenz', power in German) measures the hydrogen ion concentration. **Higher H⁺ concentration means lower pH.**\n" +
        "- The scale runs from **0** (very acidic) to **14** (very alkaline).\n" +
        "- **pH below 7:** acidic. **pH 7:** neutral (pure water). **pH above 7:** basic.\n" +
        "- A **universal indicator** shows different colours at different pH values, so it tells how strong an acid or a base is.\n" +
        "- **Strong acids** give many H⁺ ions; **weak acids** give fewer. The same goes for bases and OH⁻ ions.",
      table: {
        columns: ["pH", "Nature", "Example"],
        rows: [
          { cells: ["Close to 1", "Strongly acidic", "Gastric juice"] },
          { cells: ["Between 1 and 7", "Weakly to mildly acidic", "Lemon juice, vinegar"] },
          { cells: ["7", "Neutral", "Pure water"] },
          { cells: ["Between 7 and 14", "Mildly to strongly basic", "Milk of magnesia, then sodium hydroxide near 14"] },
        ],
      },
      practiceSet: [
        { prompt: "Solution X has pH 3.5 and solution Y has pH 11. Which is acidic and which is basic?", answer: "X is acidic, Y is basic" },
        { prompt: "Which has the higher hydrogen ion concentration: a solution of pH 4 or one of pH 6?", answer: "The solution of pH 4" },
        { prompt: "What is the pH of pure water?", answer: "7" },
      ],
      pyqExampleId: "acb4ebd3-3894-4a31-a9f2-92d95a56c536",
      traps: [
        {
          title: "Higher pH taken as more acidic",
          body: "It is the opposite. More hydrogen ions means a LOWER pH. pH 1 is far more acidic than pH 6.",
        },
        {
          title: "pH 7 put in the acid or base list",
          body: "A solution of pH exactly 7 is neutral. Only values below 7 are acidic and only values above 7 are basic.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsab-ph-life",
      name: "pH in the body, teeth, soil and salts",
      intuition:
        "Life is fussy about pH. Push it a little too low in the mouth and teeth decay; too low in rain and fish die; too much acid in the stomach and it hurts. Each fix is a mild base or a mild acid that brings pH back.",
      definition:
        "- **Body:** works within pH **7.0 to 7.8**.\n" +
        "- **Stomach:** makes hydrochloric acid to help digestion. Excess acid causes pain; **antacids**, mild bases such as **milk of magnesia** (magnesium hydroxide), neutralise it. A strong base would harm the stomach.\n" +
        "- **Teeth:** decay starts when the pH in the mouth falls **below 5.5**; basic toothpastes neutralise the acid.\n" +
        "- **Rain:** below pH **5.6** it is **acid rain**, which makes river water hard for aquatic life.\n" +
        "- **Stings:** a bee sting leaves an acid, eased by a mild base such as baking soda; nettle hairs inject methanoic acid, eased by a dock leaf.\n" +
        "- **Soil:** plants need a certain pH range; too acidic a soil is treated with a base such as slaked lime.\n" +
        "- **pH of salts:** a strong acid with a strong base gives a **neutral** salt (pH 7); strong acid with weak base, an **acidic** salt; strong base with weak acid, a **basic** salt.",
      table: {
        columns: ["Situation", "pH fact", "Remedy"],
        rows: [
          { cells: ["Acidity in the stomach", "Excess hydrochloric acid", "Antacid, a mild base (milk of magnesia)"] },
          { cells: ["Tooth decay", "Mouth pH below 5.5", "Clean the mouth; use basic toothpaste"] },
          { cells: ["Bee sting", "Leaves an acid", "Mild base such as baking soda"] },
          { cells: ["Acidic soil", "pH too low for crops", "Add a base such as slaked lime"] },
        ],
      },
      practiceSet: [
        { prompt: "Below what pH does tooth decay start?", answer: "5.5" },
        { prompt: "When is rain called acid rain?", answer: "When its pH is less than 5.6" },
        { prompt: "What kind of salt do a strong acid and a weak base give?", answer: "An acidic salt, pH less than 7" },
      ],
      pyqExampleId: "8d4570f7-b5cf-401c-b68e-848ef390d122",
      traps: [
        {
          title: "A strong base chosen as the antacid",
          body: "An antacid must be a MILD base. A solution of pH near 14 would neutralise the acid but harm the stomach, so pick the base with pH a little above 7.",
        },
        {
          title: "Any acid and base said to give a neutral salt",
          body: "Only a strong acid with a strong base gives a neutral salt. A weak partner on either side makes the salt acidic or basic.",
        },
      ],
    },
  ],
};
