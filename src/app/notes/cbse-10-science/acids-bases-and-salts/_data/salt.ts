import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_AB_SALT_NOTE: SubtopicNote = {
  subtopicName: "Common Salt and Chemicals from It",
  title: "Chemicals from Common Salt: Caustic Soda, Bleaching Powder, Baking Soda and Washing Soda",
  oneLineDefinition:
    "How common salt is turned into sodium hydroxide, chlorine and hydrogen by the chlor-alkali process, and then into bleaching powder, baking soda and washing soda, with the equation and the uses of each.",
  whyItMatters:
    "48 questions, forty-one of them from the board papers. The chlor-alkali process came in every year from 2023 to 2026, six times in 2026 alone. Every year the board also asks how baking soda and washing soda are made and what they are used for, and it asks how bleaching powder is made from chlorine.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsab-chlor-alkali",
      name: "The chlor-alkali process",
      intuition:
        "Pass electricity through brine and common salt splits into three useful things at once: chlorine at the anode, hydrogen at the cathode, and sodium hydroxide left in the solution near the cathode. Chlorine plus alkali gives the process its name.",
      definition:
        "- **Brine** is an aqueous solution of sodium chloride. When electricity is passed through it, it decomposes to form sodium hydroxide.\n" +
        "- It is called the **chlor-alkali process** because of its products: chlor for chlorine and alkali for sodium hydroxide.\n" +
        "- **Chlorine** gas is given off at the **anode**, **hydrogen** gas at the **cathode**, and **sodium hydroxide** solution forms near the cathode.\n" +
        "- Uses of **hydrogen:** fuels, margarine, ammonia for fertilisers.\n" +
        "- Uses of **chlorine:** water treatment and swimming pools, PVC, disinfectants, CFCs, pesticides, and bleaching powder.\n" +
        "- Uses of **sodium hydroxide:** de-greasing metals, soaps and detergents, paper making, artificial fibres.\n" +
        "- Hydrogen and chlorine together give **hydrochloric acid** (for cleaning steel, ammonium chloride, medicines and cosmetics); sodium hydroxide and chlorine give household **bleach**.",
      formula: {
        label: "Electrolysis of brine",
        latex: "2\\text{NaCl}(aq) + 2\\text{H}_2\\text{O}(l) \\rightarrow 2\\text{NaOH}(aq) + \\text{Cl}_2(g) + \\text{H}_2(g)",
      },
      authoredExample: {
        prompt: "Electricity is passed through brine. Gas X disinfects drinking water and gas Y burns with a pop sound; substance Z forms in the solution. Identify X, Y and Z, say where each forms, and write the equation.",
        steps: [
          "X is chlorine, given off at the anode. Y is hydrogen, given off at the cathode.",
          "Z is sodium hydroxide, which forms near the cathode.",
          "\\(2\\text{NaCl}(aq) + 2\\text{H}_2\\text{O}(l) \\rightarrow 2\\text{NaOH}(aq) + \\text{Cl}_2(g) + \\text{H}_2(g)\\)",
          "Z is a base, so a drop of red litmus solution added to it turns blue.",
        ],
        answer: "X chlorine (anode), Y hydrogen (cathode), Z sodium hydroxide (near the cathode)",
      },
      practiceSet: [
        { prompt: "Why is the electrolysis of brine called the chlor-alkali process?", answer: "Its products are chlorine (chlor) and sodium hydroxide (alkali)" },
        { prompt: "The chlorine from the electrolysis of brine is used to make which of these: ammonia, disinfectants, Plaster of Paris, soaps?", answer: "Disinfectants" },
        { prompt: "Give two uses of sodium hydroxide.", answer: "Making soaps and detergents; paper making (also de-greasing metals, artificial fibres)" },
      ],
      pyqExampleId: "eff92a8d-431d-4d07-95e6-d15e7d257c11",
      traps: [
        {
          title: "Swapping the electrodes",
          body: "Chlorine at the anode, hydrogen at the cathode, sodium hydroxide near the cathode. The board gives a mark for each place.",
        },
        {
          title: "Leaving out the water",
          body: "The equation needs 2H₂O on the left: 2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂. Without it the hydrogen and oxygen do not balance.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsab-bleaching",
      name: "Bleaching powder",
      intuition:
        "The chlorine from the chlor-alkali process is passed over dry slaked lime, and the product is bleaching powder. It bleaches cloth and paper and kills germs in drinking water.",
      definition:
        "- Bleaching powder is produced by the action of **chlorine on dry slaked lime**, Ca(OH)₂.\n" +
        "- It is represented as **CaOCl₂** (calcium oxychloride), though its actual composition is quite complex.\n" +
        "- Uses: bleaching cotton and linen in the textile industry, wood pulp in paper factories and washed clothes in laundry; as an oxidising agent in chemical industries; to make **drinking water free from germs**.",
      formula: {
        label: "Making bleaching powder",
        latex: "\\text{Ca(OH)}_2 + \\text{Cl}_2 \\rightarrow \\text{CaOCl}_2 + \\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Compound X bleaches washed clothes and makes drinking water free from germs. Identify X, give its formula, and write the equation for its preparation.",
        steps: [
          "X is bleaching powder, represented as CaOCl₂.",
          "It is made by passing chlorine over dry slaked lime.",
          "\\(\\text{Ca(OH)}_2 + \\text{Cl}_2 \\rightarrow \\text{CaOCl}_2 + \\text{H}_2\\text{O}\\)",
        ],
        answer: "Bleaching powder, CaOCl₂",
      },
      practiceSet: [
        { prompt: "What is the common name of CaOCl₂?", answer: "Bleaching powder" },
        { prompt: "Name the substance which on treatment with chlorine gives bleaching powder.", answer: "Dry slaked lime, Ca(OH)₂" },
        { prompt: "Give two uses of bleaching powder.", answer: "Bleaching cotton, linen and wood pulp; making drinking water free from germs" },
      ],
      pyqExampleId: "3df2a779-810f-49f5-8fa1-14f74fdb8dea",
      traps: [
        {
          title: "Quick lime instead of slaked lime",
          body: "Chlorine acts on dry slaked lime, Ca(OH)₂, not on quick lime, CaO.",
        },
        {
          title: "Thinking bleaching powder has water of crystallisation",
          body: "CaOCl₂ carries no water of crystallisation (board 2025). Plaster of Paris and washing soda do.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsab-baking-soda",
      name: "Baking soda and baking powder",
      intuition:
        "Baking soda is a mild, non-corrosive base. Heat it and it gives off carbon dioxide, which puffs up dough; add an edible acid to it and you get baking powder, which does the same without leaving a bitter taste.",
      definition:
        "- **Baking soda** is sodium hydrogencarbonate, **NaHCO₃**. It is made from sodium chloride: \\(\\text{NaCl} + \\text{H}_2\\text{O} + \\text{CO}_2 + \\text{NH}_3 \\rightarrow \\text{NH}_4\\text{Cl} + \\text{NaHCO}_3\\).\n" +
        "- It is a **mild non-corrosive basic salt**. Heated during cooking: \\(2\\text{NaHCO}_3 \\xrightarrow{\\text{Heat}} \\text{Na}_2\\text{CO}_3 + \\text{H}_2\\text{O} + \\text{CO}_2\\).\n" +
        "- **Baking powder** is a mixture of baking soda and a mild edible acid such as **tartaric acid**. Heated or mixed with water: NaHCO₃ + H⁺ → CO₂ + H₂O + sodium salt of the acid. The carbon dioxide makes bread and cake rise, soft and spongy.\n" +
        "- Baking soda alone leaves sodium carbonate, which tastes bitter; in baking powder the acid neutralises it.\n" +
        "- It is an ingredient in **antacids**, and it is used in **soda-acid fire extinguishers**.\n" +
        "- A milkman adds a little baking soda to fresh milk: the milk turns slightly alkaline and takes longer to set as curd.",
      formula: {
        label: "Baking soda on heating",
        latex: "2\\text{NaHCO}_3 \\xrightarrow{\\text{Heat}} \\text{Na}_2\\text{CO}_3 + \\text{H}_2\\text{O} + \\text{CO}_2",
      },
      authoredExample: {
        prompt: "State the chemical property behind each use of baking soda: (i) as an antacid, (ii) in baking powder, (iii) in soda-acid fire extinguishers.",
        steps: [
          "(i) It is a mild, non-corrosive base, so it neutralises excess acid in the stomach.",
          "(ii) It reacts with the edible acid in baking powder and gives carbon dioxide, which makes the dough rise.",
          "(iii) It reacts with the acid in the extinguisher and gives carbon dioxide, which puts out the fire.",
        ],
        answer: "Basic nature; gives CO₂ with an acid; gives CO₂ with an acid",
      },
      practiceSet: [
        { prompt: "Write the equation for the preparation of baking soda.", answer: "NaCl + H₂O + CO₂ + NH₃ → NH₄Cl + NaHCO₃" },
        { prompt: "Baking powder is a mixture of which two substances?", answer: "Sodium hydrogencarbonate and tartaric acid (a mild edible acid)" },
        { prompt: "Why does milk with a little baking soda take longer to set as curd?", answer: "The lactic acid formed is first used up neutralising the base, so the milk becomes acidic later" },
      ],
      pyqExampleId: "50e9e404-261f-4190-86aa-6b4b4bb05307",
      traps: [
        {
          title: "Baking powder with acetic acid or sodium carbonate",
          body: "Baking powder is sodium hydrogencarbonate with tartaric acid. Options with sodium carbonate or acetic acid are wrong.",
        },
        {
          title: "Calling baking soda and baking powder the same",
          body: "Baking soda is one compound, NaHCO₃. Baking powder is a mixture of it with an edible acid.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsab-washing-soda",
      name: "Washing soda",
      intuition:
        "Heat baking soda and you get sodium carbonate. Dissolve it and let it crystallise again, and each unit picks up ten water molecules: that crystal is washing soda, the salt that softens hard water.",
      definition:
        "- **Washing soda** is sodium carbonate decahydrate, **Na₂CO₃·10H₂O**. It is a basic salt.\n" +
        "- Made in two steps: heat baking soda to get sodium carbonate, then recrystallise it: \\(\\text{Na}_2\\text{CO}_3 + 10\\text{H}_2\\text{O} \\rightarrow \\text{Na}_2\\text{CO}_3 \\cdot 10\\text{H}_2\\text{O}\\).\n" +
        "- From brine the whole route is: brine with NH₃ and CO₂ gives NaHCO₃; heat gives Na₂CO₃; recrystallisation gives washing soda.\n" +
        "- Uses: in the **glass, soap and paper industries**; to make sodium compounds such as **borax**; as a domestic **cleaning agent**; for **removing permanent hardness of water**.",
      formula: {
        label: "Recrystallisation",
        latex: "\\text{Na}_2\\text{CO}_3 + 10\\text{H}_2\\text{O} \\rightarrow \\text{Na}_2\\text{CO}_3 \\cdot 10\\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "A compound X is used in the glass, soap and paper industries and gives a salt, water and carbon dioxide with ethanoic acid. Identify X and show how it is obtained from brine.",
        steps: [
          "X is washing soda, Na₂CO₃·10H₂O; as a carbonate it gives CO₂ with an acid.",
          "\\(\\text{NaCl} + \\text{H}_2\\text{O} + \\text{CO}_2 + \\text{NH}_3 \\rightarrow \\text{NH}_4\\text{Cl} + \\text{NaHCO}_3\\)",
          "\\(2\\text{NaHCO}_3 \\xrightarrow{\\text{Heat}} \\text{Na}_2\\text{CO}_3 + \\text{H}_2\\text{O} + \\text{CO}_2\\)",
          "\\(\\text{Na}_2\\text{CO}_3 + 10\\text{H}_2\\text{O} \\rightarrow \\text{Na}_2\\text{CO}_3 \\cdot 10\\text{H}_2\\text{O}\\); it has 10 molecules of water of crystallisation.",
        ],
        answer: "Washing soda, Na₂CO₃·10H₂O",
      },
      practiceSet: [
        { prompt: "Which compound removes the permanent hardness of water?", answer: "Washing soda, Na₂CO₃·10H₂O" },
        { prompt: "Write the formula of washing soda.", answer: "Na₂CO₃·10H₂O" },
        { prompt: "Give two uses of washing soda.", answer: "In the glass, soap and paper industries; for removing permanent hardness of water" },
      ],
      pyqExampleId: "e799c270-643b-4e3d-9f2d-9887c6ca2e60",
      traps: [
        {
          title: "Six or five water molecules",
          body: "Washing soda has ten: Na₂CO₃·10H₂O. Na₂CO₃·5H₂O and NaHCO₃·10H₂O are wrong options.",
        },
        {
          title: "Baking soda for hard water",
          body: "Washing soda, not baking soda, removes permanent hardness. Baking soda is for cooking, antacids and fire extinguishers.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsab-salt-summary",
      name: "Six everyday chemicals at a glance",
      intuition:
        "Most board questions describe a compound by its use and ask you to name it. Learn each one as a row: common name, chemical name, formula, how it is made and one use.",
      definition:
        "- Identify the compound from its use first, then write the chemical name and formula.\n" +
        "- Five of these come from common salt; Plaster of Paris comes from gypsum.",
      table: {
        columns: ["Common name", "Chemical name", "Formula", "Made from", "A use"],
        rows: [
          { cells: ["Common salt", "Sodium chloride", "NaCl", "Sea water, rock salt", "Raw material for the others"] },
          { cells: ["Caustic soda", "Sodium hydroxide", "NaOH", "Electrolysis of brine", "Soaps and detergents"] },
          { cells: ["Bleaching powder", "Calcium oxychloride", "CaOCl₂", "Chlorine on dry slaked lime", "Disinfecting drinking water"] },
          { cells: ["Baking soda", "Sodium hydrogencarbonate", "NaHCO₃", "Brine with NH₃ and CO₂", "Antacids, baking powder"] },
          { cells: ["Washing soda", "Sodium carbonate decahydrate", "Na₂CO₃·10H₂O", "Heated baking soda, recrystallised", "Removing permanent hardness"] },
          {
            cells: ["Plaster of Paris", "Calcium sulphate hemihydrate", "CaSO₄·½H₂O", "Gypsum heated at 373 K", "Supporting fractured bones"],
            noteAmber: "Asked from this page in 2023 and 2024; see the Water of Crystallisation page.",
            pyqExampleId: "8aee1bd2-05dd-4100-b725-9300ae68187b",
          },
        ],
      },
      practiceSet: [
        { prompt: "Compound A is used in soda-acid fire extinguishers and on heating gives B, used to remove hardness of water. Identify A and B.", answer: "A is baking soda (NaHCO₃); B is sodium carbonate (washing soda)" },
        { prompt: "Give the chemical name of the compound doctors use for setting fractured bones.", answer: "Calcium sulphate hemihydrate (Plaster of Paris)" },
        { prompt: "What is the difference in composition between baking soda and baking powder?", answer: "Baking soda is NaHCO₃ alone; baking powder is NaHCO₃ mixed with tartaric acid" },
      ],
      pyqExampleId: "c3ae1d96-3475-4058-8bd7-6280ed49b4ee",
      traps: [
        {
          title: "Giving the common name when the chemical name is asked",
          body: "\"Washing soda\" is the common name; the chemical name is sodium carbonate decahydrate. The board often asks for both.",
        },
        {
          title: "Saying Plaster of Paris comes from common salt",
          body: "It comes from heating gypsum, CaSO₄·2H₂O, at 373 K.",
        },
      ],
    },
  ],
};
