import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_AB_SALTS_NOTE: SubtopicNote = {
  subtopicName: "Common Salt and Chemicals from It",
  title: "Chemicals from Common Salt: NaOH, Bleaching Powder, Baking Soda, Washing Soda",
  oneLineDefinition:
    "Common salt is the raw material for sodium hydroxide, chlorine and hydrogen (the chlor-alkali process), for bleaching powder made from that chlorine, and for baking soda and washing soda; each has its own formula and uses.",
  whyItMatters:
    "5 questions, the busiest part of the chapter. 2023 asked the salts (with formulas) that remove permanent hardness, make water germ-free and set broken bones. 2024 asked two uses of washing soda and the litmus test on brine before and after electrolysis. 2025 asked how bleaching powder is made, and 2026 the formulas and two uses each of washing soda and Plaster of Paris.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsab-chlor-alkali",
      name: "The chlor-alkali process and bleaching powder",
      intuition:
        "Pass electricity through salty water and it splits into three useful things at once: chlorine at one end, hydrogen at the other, and sodium hydroxide left in the water. The name says it: chlor for chlorine, alkali for sodium hydroxide.",
      definition:
        "- **Brine** is a solution of sodium chloride in water. It is **neutral**: no change with red or blue litmus.\n" +
        "- **Chlor-alkali process:** electricity passed through brine gives \\(2\\text{NaCl} + 2\\text{H}_2\\text{O} \\rightarrow 2\\text{NaOH} + \\text{Cl}_2 + \\text{H}_2\\).\n" +
        "- **Chlorine** is given off at the **anode**, **hydrogen** at the **cathode**, and **sodium hydroxide** solution forms near the cathode. The solution is now basic: red litmus turns blue.\n" +
        "- **Bleaching powder**, CaOCl₂ (calcium oxychloride), is made by the action of chlorine on **dry slaked lime**: \\(\\text{Ca(OH)}_2 + \\text{Cl}_2 \\rightarrow \\text{CaOCl}_2 + \\text{H}_2\\text{O}\\).\n" +
        "- **Uses of bleaching powder:** bleaching cotton and linen, wood pulp in paper factories and washed clothes in laundry; as an oxidising agent in industry; to make drinking water free from germs.",
      table: {
        columns: ["Product", "Where it forms", "One use"],
        rows: [
          { cells: ["Chlorine, Cl₂", "Anode", "Making bleaching powder; disinfecting water"] },
          { cells: ["Hydrogen, H₂", "Cathode", "Fuels; making ammonia for fertilisers"] },
          { cells: ["Sodium hydroxide, NaOH", "Near the cathode", "Soaps and detergents; paper making"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is the process called the chlor-alkali process?", answer: "Its products are chlorine (chlor) and sodium hydroxide (alkali)" },
        { prompt: "At which electrode is chlorine given off during electrolysis of brine?", answer: "The anode" },
        { prompt: "Bleaching powder is used to bleach which material in paper factories?", answer: "Wood pulp" },
      ],
      pyqExampleId: "ddd30903-ebb6-4117-950e-c2b90966b113",
      traps: [
        {
          title: "Brine called acidic or basic",
          body: "Sodium chloride is the salt of a strong acid and a strong base, so brine is neutral. Litmus changes only AFTER electrolysis, because then the solution holds sodium hydroxide.",
        },
        {
          title: "Bleaching powder made from sodium hydroxide",
          body: "Bleaching powder needs chlorine and slaked lime, Ca(OH)₂. Sodium hydroxide and hydrogen play no part.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsab-salt-uses",
      name: "Formulas and uses of the salts",
      intuition:
        "Four salts, four jobs to learn with their formulas. Link each to one picture: the cake for baking soda, the laundry for washing soda, the water tank for bleaching powder, and the plaster cast for Plaster of Paris.",
      definition:
        "- **Baking soda**, sodium hydrogencarbonate, NaHCO₃: made from NaCl, water, carbon dioxide and ammonia. A mild, non-corrosive basic salt. On heating: \\(2\\text{NaHCO}_3 \\rightarrow \\text{Na}_2\\text{CO}_3 + \\text{H}_2\\text{O} + \\text{CO}_2\\).\n" +
        "- **Baking powder** is baking soda with a mild edible acid such as tartaric acid; its carbon dioxide makes cakes soft and spongy.\n" +
        "- **Washing soda**, Na₂CO₃·10H₂O: heating baking soda gives sodium carbonate, and recrystallising it gives washing soda. A basic salt.\n" +
        "- **Plaster of Paris**, CaSO₄·½H₂O: made by heating gypsum (see water of crystallisation).",
      table: {
        columns: ["Salt", "Formula", "Uses"],
        rows: [
          { cells: ["Baking soda", "NaHCO₃", "Baking powder; antacids; soda-acid fire extinguishers"] },
          { cells: ["Washing soda", "Na₂CO₃·10H₂O", "Glass, soap and paper industries; making borax; cleaning at home; removing permanent hardness of water"] },
          { cells: ["Bleaching powder", "CaOCl₂", "Bleaching cotton, linen and wood pulp; oxidising agent; germ-free drinking water"] },
          { cells: ["Plaster of Paris", "CaSO₄·½H₂O", "Plaster for fractured bones; toys; decoration; smooth surfaces"] },
        ],
      },
      practiceSet: [
        { prompt: "What is baking powder made of?", answer: "Baking soda and a mild edible acid such as tartaric acid" },
        { prompt: "What are the products when baking soda is heated?", answer: "Sodium carbonate, water and carbon dioxide" },
        { prompt: "Which salt is used in soda-acid fire extinguishers?", answer: "Sodium hydrogencarbonate (baking soda)" },
      ],
      pyqExampleId: "7fce1fc0-e209-4a13-b558-b85b9a7bb157",
      traps: [
        {
          title: "Baking soda and washing soda swapped",
          body: "Baking soda is NaHCO₃ (in the kitchen and antacids). Washing soda is Na₂CO₃·10H₂O (for hardness of water and cleaning). The 10H₂O belongs only to washing soda.",
        },
        {
          title: "Plaster of Paris written with two waters",
          body: "CaSO₄·2H₂O is gypsum. Plaster of Paris has only half a water molecule per formula unit: CaSO₄·½H₂O.",
        },
        {
          title: "A formula without its name, or a name without its formula",
          body: "When a question asks the salt and its molecular formula, write both for every part, with the water of crystallisation where the salt has it.",
        },
      ],
    },
  ],
};
