import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_AB_SALT_NOTE: SubtopicNote = {
  subtopicName: "Common Salt and Chemicals from It",
  title: "Bleaching Powder, Baking Soda and Other Salts from Common Salt",
  oneLineDefinition:
    "Common salt is the raw material for bleaching powder, baking soda and washing soda; learn each one's formula, how it is made and two uses.",
  whyItMatters:
    "6 questions, the most of any page here, and every year has at least one. \"Write two uses\" is the favourite: of baking soda (2024 and 2026), of bleaching powder (2026), and of four compounds at once (2023). The 2025 paper asked the common name of CaOCl₂ and which solution is used for whitewashing, with its reaction.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtsab-bleach-powder",
      name: "Bleaching powder",
      intuition:
        "Electricity passed through brine (a strong solution of common salt) gives chlorine gas. Pass that chlorine over dry slaked lime and you get bleaching powder, a white powder that kills germs and removes colour.",
      definition:
        "- **Chlor-alkali process:** when an electric current is passed through brine, it splits into sodium hydroxide, chlorine and hydrogen:\\(2\\text{NaCl} + 2\\text{H}_2\\text{O} \\rightarrow 2\\text{NaOH} + \\text{Cl}_2 + \\text{H}_2\\).\n" +
        "- **Bleaching powder** has the formula **CaOCl₂** (often called calcium oxychloride). It is made by passing chlorine over **dry slaked lime**, Ca(OH)₂.\n" +
        "- **Uses:** (1) textile mills use it to bleach cotton and linen, paper mills to bleach wood pulp, and laundries to whiten washed clothes; (2) chemical industries use it as an oxidising agent; (3) it kills germs in drinking water.",
      formula: {
        label: "Making bleaching powder",
        latex: "\\text{Ca(OH)}_2(s) + \\text{Cl}_2(g) \\rightarrow \\text{CaOCl}_2(s) + \\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Name the two substances used to make bleaching powder and write the equation. Check that it is balanced.",
        steps: [
          "Raw materials: chlorine gas and dry slaked lime, calcium hydroxide.",
          "\\(\\text{Ca(OH)}_2 + \\text{Cl}_2 \\rightarrow \\text{CaOCl}_2 + \\text{H}_2\\text{O}\\).",
          "Count: Ca 1 and 1; O 2 on the left, 1 + 1 = 2 on the right; H 2 and 2; Cl 2 and 2. It is balanced.",
        ],
        answer: "Chlorine and dry slaked lime; Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O",
      },
      selfCheckExample: {
        prompt: "Which gas from the electrolysis of brine is used to make bleaching powder, and at which electrode does it form?",
        steps: [
          "Brine gives sodium hydroxide, chlorine and hydrogen.",
          "Chlorine is the gas that reacts with slaked lime. It forms at the anode.",
        ],
        answer: "Chlorine, formed at the anode",
      },
      practiceSet: [
        { prompt: "What is the formula of bleaching powder?", answer: "CaOCl₂" },
        { prompt: "Why is bleaching powder added to drinking water?", answer: "To kill germs and make the water safe to drink" },
        { prompt: "Brine is electrolysed in the chlor-alkali process. What do the two parts of the name stand for?", answer: "Chlor for the chlorine it gives, alkali for the sodium hydroxide" },
      ],
      pyqExampleId: "1bf44f5a-f1b7-46b3-8aab-296c869d70d9",
      traps: [
        {
          title: "Wet slaked lime",
          body: "The chlorine is passed over DRY slaked lime. Put the word \"dry\" in any method of preparation.",
        },
        {
          title: "Two uses that are really one",
          body: "\"Bleaching cotton\" and \"bleaching linen\" count as one use. Give two different ones, such as bleaching cloth and disinfecting drinking water.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtsab-baking-soda-uses",
      name: "Baking soda",
      intuition:
        "Baking soda is a mild base made from common salt. It gives off carbon dioxide when heated or when it meets an acid, and that gas is what makes a cake rise and a soda-acid extinguisher spray.",
      definition:
        "- **Baking soda** is sodium hydrogencarbonate, **NaHCO₃**, a mild base that does not burn the skin.\n" +
        "- **Made from:** \\(\\text{NaCl} + \\text{H}_2\\text{O} + \\text{CO}_2 + \\text{NH}_3 \\rightarrow \\text{NH}_4\\text{Cl} + \\text{NaHCO}_3\\).\n" +
        "- **On heating** it gives sodium carbonate, water and carbon dioxide.\n" +
        "- **Baking powder** = baking soda + a mild acid that is safe to eat, such as tartaric acid. Wetted or heated, it releases carbon dioxide, which puffs up bread and cake and makes them soft and spongy.\n" +
        "- **Uses:** making baking powder; in antacids, because it neutralises extra stomach acid; in soda-acid fire extinguishers.",
      formula: {
        label: "Baking soda on heating",
        latex: "2\\text{NaHCO}_3(s) \\xrightarrow{\\text{heat}} \\text{Na}_2\\text{CO}_3(s) + \\text{H}_2\\text{O} + \\text{CO}_2(g)",
      },
      authoredExample: {
        prompt: "Baking soda is heated in a test tube and the gas is passed through lime water. Write the equation and say what you see.",
        steps: [
          "\\(2\\text{NaHCO}_3 \\rightarrow \\text{Na}_2\\text{CO}_3 + \\text{H}_2\\text{O} + \\text{CO}_2\\).",
          "Count: Na 2 and 2; H 2 and 2; C 2 and 1 + 1 = 2; O 6 and 3 + 1 + 2 = 6. It is balanced.",
          "The gas is carbon dioxide, so the lime water turns milky.",
        ],
        answer: "2NaHCO₃ → Na₂CO₃ + H₂O + CO₂; lime water turns milky",
      },
      selfCheckExample: {
        prompt: "Why is tartaric acid mixed with baking soda to make baking powder?",
        steps: [
          "Baking soda alone leaves sodium carbonate in the cake, which tastes bitter.",
          "Tartaric acid reacts with the baking soda, so carbon dioxide still forms and makes the cake rise, but no bitter taste is left.",
        ],
        answer: "It removes the bitter taste of sodium carbonate while CO₂ still makes the cake rise",
      },
      practiceSet: [
        { prompt: "Give the chemical name and formula of baking soda.", answer: "Sodium hydrogencarbonate, NaHCO₃" },
        { prompt: "Which gas makes bread soft and spongy when baking powder is used?", answer: "Carbon dioxide" },
        { prompt: "Name the other product formed with baking soda when it is made from common salt.", answer: "Ammonium chloride, NH₄Cl" },
      ],
      pyqExampleId: "fe62c454-3614-45e4-9847-0adf9f06ec60",
      traps: [
        {
          title: "Baking soda and baking powder taken as the same",
          body: "Baking soda is NaHCO₃ alone. Baking powder is baking soda mixed with a mild acid such as tartaric acid.",
        },
        {
          title: "Writing Na₂CO₃ for baking soda",
          body: "Na₂CO₃ is sodium carbonate (washing soda when it has 10 H₂O). Baking soda is NaHCO₃, with one Na and one H.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtsab-salt-uses-table",
      name: "Uses at a glance: four compounds and slaked lime",
      intuition:
        "A \"write two uses of each\" question is pure recall, and each compound has its own short list. Learn the formula with the uses, so one row of this table gives you the whole answer.",
      definition:
        "- Each compound below is made from common salt or from a product of it, except plaster of Paris and slaked lime, which come from gypsum and lime.\n" +
        "- **Washing soda** is made by recrystallising sodium carbonate: \\(\\text{Na}_2\\text{CO}_3 + 10\\text{H}_2\\text{O} \\rightarrow \\text{Na}_2\\text{CO}_3\\cdot 10\\text{H}_2\\text{O}\\).\n" +
        "- **Whitewashing:** a solution of slaked lime, Ca(OH)₂, is put on walls. It reacts slowly with carbon dioxide in the air and leaves a thin layer of calcium carbonate, which gives a shiny finish after two or three days.",
      table: {
        columns: ["Compound", "Formula", "Two uses"],
        rows: [
          { cells: ["Baking soda", "NaHCO₃", "An ingredient of baking powder; an antacid for acidity (a third: soda-acid fire extinguishers)"] },
          { cells: ["Bleaching powder", "CaOCl₂", "Whitening cloth in textile mills and pulp in paper mills; killing germs in drinking water"] },
          { cells: ["Washing soda", "Na₂CO₃·10H₂O", "In glass, soap and paper industries; removing permanent hardness of water (also as a cleaning agent at home)"] },
          { cells: ["Plaster of Paris", "CaSO₄·½H₂O", "Plaster for supporting fractured bones; making toys, decoration materials and smooth surfaces"] },
          { cells: ["Slaked lime", "Ca(OH)₂", "Whitewashing walls: \\(\\text{Ca(OH)}_2 + \\text{CO}_2 \\rightarrow \\text{CaCO}_3 + \\text{H}_2\\text{O}\\)"], pyqExampleId: "2d65fa4f-d1ca-4402-b598-19f655bb3b55", noteAmber: "Board 2025 asked which solution is used for whitewashing, with the reaction." },
        ],
      },
      practiceSet: [
        { prompt: "Which compound is used to remove permanent hardness of water?", answer: "Washing soda, Na₂CO₃·10H₂O" },
        { prompt: "Which compound do doctors use to support fractured bones?", answer: "Plaster of Paris, CaSO₄·½H₂O" },
        { prompt: "What forms on a whitewashed wall that gives it a shine?", answer: "A thin layer of calcium carbonate, CaCO₃" },
      ],
      pyqExampleId: "0931d271-11ee-47a9-850d-76cd21db5148",
      traps: [
        {
          title: "Using one compound's uses for another",
          body: "Removing hardness of water belongs to washing soda, not baking soda. Antacid and baking powder belong to baking soda.",
        },
        {
          title: "Quick lime in place of slaked lime",
          body: "Whitewash is a solution of slaked lime, Ca(OH)₂. Quick lime, CaO, is what you start with before adding water.",
        },
      ],
    },
  ],
};
