import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_AB_SALT_NOTE: SubtopicNote = {
  subtopicName: "Common Salt and Chemicals from It",
  title: "Common Salt, the Chlor-alkali Process and Baking Soda",
  oneLineDefinition:
    "Common salt, sodium chloride, is the raw material for sodium hydroxide, chlorine and hydrogen (made by passing electricity through brine) and for baking soda, which gives off carbon dioxide on heating.",
  whyItMatters:
    "4 questions, all written answers. The chlor-alkali process came twice: explain it with its equation (2025), and identify common salt and write the reactions that make it and turn it into sodium hydroxide (2023). Baking soda came twice too: its chemical name and why a cake turns soft and spongy (2024), and the effect of heat on it with the equation (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtsab-brine-current",
      name: "Common salt and the chlor-alkali process",
      intuition:
        "Common salt looks ordinary, but pass electricity through its solution in water and it splits into three useful chemicals at once. The process is named after two of them: chlor for chlorine and alkali for sodium hydroxide.",
      definition:
        "- **Common salt** is sodium chloride, NaCl, the salt of hydrochloric acid and sodium hydroxide. It also forms when sodium carbonate reacts with hydrochloric acid.\n" +
        "- **Brine** is a solution of sodium chloride in water.\n" +
        "- **Chlor-alkali process:** electricity passed through brine decomposes it into **sodium hydroxide, chlorine and hydrogen**.\n" +
        "- **Chlorine** is given off at the **anode** and **hydrogen** at the **cathode**. Sodium hydroxide solution forms **near the cathode**.\n" +
        "- **Uses:** sodium hydroxide for soaps and detergents, paper making and de-greasing metals; chlorine for water treatment, PVC and disinfectants; hydrogen for fuels, margarine and ammonia for fertilisers.\n" +
        "- Chlorine from this process acts on dry slaked lime to make bleaching powder.",
      formula: {
        label: "Electrolysis of brine",
        latex: "2\\text{NaCl}(aq) + 2\\text{H}_2\\text{O}(l) \\rightarrow 2\\text{NaOH}(aq) + \\text{Cl}_2(g) + \\text{H}_2(g)",
      },
      authoredExample: {
        prompt: "Name the three products of the chlor-alkali process, say where each one is formed, and give one use of each.",
        steps: [
          "Chlorine gas: given off at the anode. Use: water treatment.",
          "Hydrogen gas: given off at the cathode. Use: making ammonia for fertilisers.",
          "Sodium hydroxide solution: formed near the cathode. Use: making soaps and detergents.",
        ],
        answer: "Chlorine (anode), hydrogen (cathode), sodium hydroxide (near the cathode), with one use each",
      },
      selfCheckExample: {
        prompt: "Chlorine from the chlor-alkali process is passed over dry slaked lime. Name the product and write the equation.",
        steps: [
          "Chlorine acting on dry slaked lime, Ca(OH)₂, gives bleaching powder.",
          "\\(\\text{Ca(OH)}_2 + \\text{Cl}_2 \\rightarrow \\text{CaOCl}_2 + \\text{H}_2\\text{O}\\).",
        ],
        answer: "Bleaching powder; Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O",
      },
      practiceSet: [
        { prompt: "What is brine?", answer: "A solution of sodium chloride in water" },
        { prompt: "Why is the process called chlor-alkali?", answer: "After its products: chlor for chlorine and alkali for sodium hydroxide" },
        { prompt: "At which electrode is hydrogen gas given off during the electrolysis of brine?", answer: "At the cathode" },
      ],
      pyqExampleId: "9006a5ed-01ca-4418-beb1-946e27e04505",
      traps: [
        {
          title: "Chlorine and hydrogen at the wrong electrodes",
          body: "Chlorine comes off at the anode and hydrogen at the cathode. Sodium hydroxide forms near the cathode, not at the anode.",
        },
        {
          title: "Using solid salt instead of brine",
          body: "The process needs an aqueous solution of sodium chloride. Write brine, and show water on the left side of the equation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtsab-baking-soda-gas",
      name: "Baking soda and what heat does to it",
      intuition:
        "Baking soda is a mild base kept in every kitchen. When it gets hot, or meets an acid, it lets out carbon dioxide. Those tiny gas bubbles are what puff up a cake.",
      definition:
        "- **Baking soda** is **sodium hydrogencarbonate, NaHCO₃**, a mild, non-corrosive basic salt. It is made from sodium chloride, water, carbon dioxide and ammonia.\n" +
        "- **On heating** it breaks down into sodium carbonate, water and carbon dioxide.\n" +
        "- **Baking powder** is baking soda mixed with a mild edible acid such as **tartaric acid**. Heated or mixed with water, it gives carbon dioxide.\n" +
        "- **Why a cake is soft and spongy:** the carbon dioxide forms bubbles in the dough, so the cake rises.\n" +
        "- **Other uses:** an ingredient of antacids (it neutralises extra stomach acid), and soda-acid fire extinguishers.",
      formula: {
        label: "Baking soda on heating",
        latex: "2\\text{NaHCO}_3 \\xrightarrow{\\text{heat}} \\text{Na}_2\\text{CO}_3 + \\text{H}_2\\text{O} + \\text{CO}_2",
      },
      authoredExample: {
        prompt: "Write the equation for the making of baking soda from common salt, and name the other product.",
        steps: [
          "The raw materials are sodium chloride, water, carbon dioxide and ammonia.",
          "\\(\\text{NaCl} + \\text{H}_2\\text{O} + \\text{CO}_2 + \\text{NH}_3 \\rightarrow \\text{NH}_4\\text{Cl} + \\text{NaHCO}_3\\).",
          "One Na, one Cl, one N, five H, one C and three O on each side: balanced.",
          "The other product is ammonium chloride.",
        ],
        answer: "NaCl + H₂O + CO₂ + NH₃ → NH₄Cl + NaHCO₃; ammonium chloride",
      },
      selfCheckExample: {
        prompt: "Why is sodium hydrogencarbonate used in antacids?",
        steps: [
          "It is a mild, non-corrosive base.",
          "It neutralises the extra acid in the stomach and gives relief.",
        ],
        answer: "Being a mild base, it neutralises excess stomach acid",
      },
      practiceSet: [
        { prompt: "What is baking powder made of?", answer: "Baking soda mixed with a mild edible acid such as tartaric acid" },
        { prompt: "Which gas makes bread and cake rise?", answer: "Carbon dioxide" },
        { prompt: "Name the solid left behind when baking soda is heated.", answer: "Sodium carbonate, Na₂CO₃" },
      ],
      pyqExampleId: "70ba13ac-4f03-4694-8540-394b3c913580",
      traps: [
        {
          title: "Baking soda and washing soda mixed up",
          body: "Baking soda is sodium hydrogencarbonate, NaHCO₃. Washing soda is Na₂CO₃·10H₂O. Heating baking soda gives sodium carbonate, not baking soda again.",
        },
        {
          title: "Explaining the cake without the gas",
          body: "\"Baking soda makes the cake soft\" earns nothing on its own. Say that carbon dioxide is released and its bubbles make the cake rise, and write the equation.",
        },
        {
          title: "The 2 in front of NaHCO₃",
          body: "One unit of Na₂CO₃ needs two sodium atoms, so the heating equation starts with 2NaHCO₃.",
        },
      ],
    },
  ],
};
