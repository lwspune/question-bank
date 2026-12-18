import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_AB_SALT_NOTE: SubtopicNote = {
  subtopicName: "Common Salt and Chemicals from It",
  title: "Common Salt and the Chemicals Made from It",
  oneLineDefinition:
    "From common salt come sodium hydroxide, chlorine and hydrogen by electrolysis, and from those bleaching powder, baking soda and washing soda, each with its formula, method and uses.",
  whyItMatters:
    "19 questions, the most of any page in this chapter, and the most asked formulas in the paper. Bleaching powder comes up in nine of them (its formula, its common name, its preparation with uses), baking soda in nine (its formula, what happens on heating, how it and baking powder are made), and washing soda in two. The 2026 papers also asked the three products of the electrolysis of brine and why setting plaster of Paris is an exothermic chemical change.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsab-bleaching",
      name: "Chlor-alkali process and bleaching powder",
      intuition:
        "Pass electricity through brine, a strong solution of common salt, and you get three useful products at once. One of them, chlorine, is then passed over dry slaked lime to make bleaching powder, the white powder that disinfects drinking water.",
      definition:
        "- **Chlor-alkali process:** electricity through brine gives sodium hydroxide (an alkali), chlorine and hydrogen. Chlorine forms at the anode, hydrogen at the cathode, and sodium hydroxide near the cathode.\n" +
        "- \\(2\\text{NaCl}(aq) + 2\\text{H}_2\\text{O}(l) \\rightarrow 2\\text{NaOH}(aq) + \\text{Cl}_2(g) + \\text{H}_2(g)\\)\n" +
        "- **Bleaching powder**, CaOCl₂ (calcium oxychloride), is made by passing chlorine over **dry slaked lime**.\n" +
        "- **Uses of bleaching powder:** bleaching cotton and linen in the textile industry, wood pulp in paper factories and washed clothes in laundries; as an oxidising agent in chemical industries; disinfecting drinking water.",
      formula: {
        label: "Making bleaching powder",
        latex: "\\text{Ca(OH)}_2 + \\text{Cl}_2 \\rightarrow \\text{CaOCl}_2 + \\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Name the three products of the chlor-alkali process and give one use of each.",
        steps: [
          "Sodium hydroxide: degreasing metals, and making soaps, detergents, paper and artificial fibres.",
          "Chlorine: water treatment, swimming pools, PVC, pesticides, and making bleaching powder.",
          "Hydrogen: fuels, margarine (hardening of oils), and ammonia for fertilisers.",
        ],
        answer: "NaOH (soaps, paper), Cl₂ (water treatment, bleaching powder), H₂ (fuels, ammonia)",
      },
      practiceSet: [
        { prompt: "Why is the process called chlor-alkali?", answer: "Its products are chlorine (chlor) and sodium hydroxide (an alkali)" },
        { prompt: "At which electrode does chlorine gas form in the electrolysis of brine?", answer: "At the anode" },
        { prompt: "Give the chemical name of CaOCl₂.", answer: "Calcium oxychloride (bleaching powder)" },
      ],
      pyqExampleId: "b6690d43-229e-491d-ba70-2532e68358f2",
      traps: [
        {
          title: "Wrong formula for bleaching powder",
          body: "It is CaOCl₂: one Ca, one O, two Cl. CaOCl and Ca(ClO₃) are distractors in MCQs.",
        },
        {
          title: "Leaving out \"dry\"",
          body: "Chlorine is passed over DRY slaked lime. Write the condition in a \"method of preparation\" answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsab-baking-soda",
      name: "Baking soda and baking powder",
      intuition:
        "Baking soda is a mild base made from common salt. Heat it, or meet it with an acid, and it gives off carbon dioxide. That gas puffs up cakes and puts out fires.",
      definition:
        "- **Baking soda** is sodium hydrogencarbonate, NaHCO₃, a mild non-corrosive base.\n" +
        "- **Made from:** sodium chloride, water, carbon dioxide and ammonia: \\(\\text{NaCl} + \\text{H}_2\\text{O} + \\text{CO}_2 + \\text{NH}_3 \\rightarrow \\text{NH}_4\\text{Cl} + \\text{NaHCO}_3\\).\n" +
        "- **On heating:** \\(2\\text{NaHCO}_3 \\xrightarrow{\\text{Heat}} \\text{Na}_2\\text{CO}_3 + \\text{H}_2\\text{O} + \\text{CO}_2\\).\n" +
        "- **Baking powder** is baking soda mixed with a mild edible acid such as tartaric acid. When it is heated or wetted, CO₂ forms and makes bread and cake soft and spongy, and the acid removes the bitter taste of the sodium carbonate.\n" +
        "- **Uses:** baking powder, an ingredient in antacids, and soda-acid fire extinguishers.",
      formula: {
        label: "Baking soda on heating",
        latex: "2\\text{NaHCO}_3 \\xrightarrow{\\text{Heat}} \\text{Na}_2\\text{CO}_3 + \\text{H}_2\\text{O} + \\text{CO}_2",
      },
      authoredExample: {
        prompt: "Why does a cake made with baking powder rise, but one made with baking soda alone tastes bitter?",
        steps: [
          "On heating, baking soda gives carbon dioxide, and the gas makes the cake rise.",
          "Baking soda alone also leaves sodium carbonate behind: \\(2\\text{NaHCO}_3 \\rightarrow \\text{Na}_2\\text{CO}_3 + \\text{H}_2\\text{O} + \\text{CO}_2\\). Sodium carbonate tastes bitter.",
          "In baking powder, tartaric acid reacts with the hydrogencarbonate, so CO₂ still forms but no bitter sodium carbonate is left.",
        ],
        answer: "CO₂ makes it rise; tartaric acid in baking powder prevents the bitter sodium carbonate",
      },
      practiceSet: [
        { prompt: "Give the chemical name and formula of baking soda.", answer: "Sodium hydrogencarbonate, NaHCO₃" },
        { prompt: "Name the by-product formed along with baking soda when it is made from common salt.", answer: "Ammonium chloride, NH₄Cl" },
        { prompt: "Give two uses of baking soda.", answer: "In baking powder; as an antacid (also in soda-acid fire extinguishers)" },
      ],
      pyqExampleId: "8aba6f66-ef4b-41e3-bab0-b47af7cc7691",
      traps: [
        {
          title: "Calling baking soda Na₂CO₃",
          body: "Baking soda is NaHCO₃. Na₂CO₃ is sodium carbonate, which with ten water molecules is washing soda.",
        },
        {
          title: "Baking soda and baking powder used as the same thing",
          body: "Baking powder is baking soda PLUS a mild edible acid such as tartaric acid. A \"preparation of baking powder\" answer must name the acid.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsab-washing-soda",
      name: "Washing soda",
      intuition:
        "Heat baking soda and sodium carbonate is left. Dissolve it and let it crystallise, and each unit picks up ten water molecules: that is washing soda, a basic salt used for cleaning and for removing hardness of water.",
      definition:
        "- **Washing soda** is sodium carbonate decahydrate, Na₂CO₃·10H₂O.\n" +
        "- It is made by recrystallising sodium carbonate, which itself comes from heating baking soda.\n" +
        "- It is a **basic salt**: a salt of a strong base (NaOH) and a weak acid (carbonic acid), so its solution has pH above 7.",
      table: {
        columns: ["Use of washing soda", "Where"],
        rows: [
          { cells: ["Making glass, soap and paper", "Industry"] },
          { cells: ["Making sodium compounds such as borax", "Chemical industry"] },
          { cells: ["Cleaning agent", "Homes"] },
          { cells: ["Removing permanent hardness of water", "Water treatment"] },
        ],
      },
      practiceSet: [
        { prompt: "How many molecules of water of crystallisation does washing soda have?", answer: "Ten" },
        { prompt: "Why is the solution of washing soda basic?", answer: "It is the salt of a strong base, NaOH, and a weak acid, carbonic acid" },
        { prompt: "Give two uses of washing soda.", answer: "Removing permanent hardness of water; making glass, soap and paper" },
      ],
      pyqExampleId: "ecf45659-3960-41dc-8edc-3e461e41dbda",
      traps: [
        {
          title: "Calling washing soda a neutral salt",
          body: "Its solution is basic (pH above 7). A salt of a strong acid and a strong base, such as NaCl, is neutral; a weak acid with a strong base gives a basic salt.",
        },
        {
          title: "Dropping the water",
          body: "Washing soda is Na₂CO₃·10H₂O. Na₂CO₃ alone is sodium carbonate, the soda ash it is made from.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsab-chemicals-summary",
      name: "The chemicals from common salt at a glance",
      intuition:
        "UP papers often ask for the formulas and one use of two or three of these compounds together, or a \"what happens when\" with three reactions. One table holds them all.",
      definition:
        "- Learn each compound with its common name, chemical name, formula, one way to make it and two uses.\n" +
        "- Plaster of Paris, made from gypsum, is taught on the water of crystallisation page; it appears here too because the papers ask it alongside these salts.",
      table: {
        columns: ["Common name", "Formula", "How it is made", "Main uses"],
        rows: [
          { cells: ["Bleaching powder", "CaOCl₂", "Chlorine over dry slaked lime", "Bleaching cotton, linen and wood pulp; disinfecting drinking water"] },
          { cells: ["Baking soda", "NaHCO₃", "NaCl + H₂O + CO₂ + NH₃", "Baking powder, antacid, fire extinguishers"] },
          { cells: ["Washing soda", "Na₂CO₃·10H₂O", "Recrystallising sodium carbonate", "Glass, soap, paper; removing permanent hardness"] },
          { cells: ["Plaster of Paris", "CaSO₄·½H₂O", "Heating gypsum at 373 K", "Plaster for fractured bones, toys, decoration, smooth walls"] },
        ],
      },
      practiceSet: [
        { prompt: "Write the formula and one use of washing soda and of baking soda.", answer: "Na₂CO₃·10H₂O, removing hardness of water; NaHCO₃, baking powder" },
        { prompt: "Which of these compounds is used to disinfect drinking water?", answer: "Bleaching powder" },
        { prompt: "From which compound is plaster of Paris made?", answer: "Gypsum, CaSO₄·2H₂O" },
      ],
      pyqExampleId: "9ce89a00-10ec-43ab-9fe6-0e85e3b70180",
      traps: [
        {
          title: "Giving a use without the formula",
          body: "\"Write the formula and one use\" carries a mark for each. Write both for every compound asked.",
        },
        {
          title: "Calling the setting of plaster of Paris a physical change",
          body: "Plaster of Paris takes up water and becomes gypsum, a new substance, and heat is given out: it is an exothermic chemical change.",
        },
      ],
    },
  ],
};
