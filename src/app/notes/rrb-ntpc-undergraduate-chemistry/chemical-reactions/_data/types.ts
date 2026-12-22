import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_CCR_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Reactions and Energy Changes",
  title: "Reaction Types, Precipitates and Redox",
  oneLineDefinition:
    "A change is chemical when a new substance forms; chemical reactions then sort into combination, decomposition, displacement and double displacement, and many of them also move oxygen or electrons from one substance to another.",
  whyItMatters:
    "Seven questions in the bank, all EASY, one each from 7 of the 32 shifts (two in May, five in June). Three of them are the same barium chloride and sodium sulphate mixture asked three ways (its type, the name of its product, its state symbol), so one textbook reaction is worth three marks here.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruccrty-change",
      name: "Physical and chemical changes",
      intuition:
        "Ask one question about any change: is there a new substance at the end? If the same substance is still there in a new shape, state or place, the change is physical. If something new has formed, it is chemical.",
      definition:
        "- A **physical change** alters shape, size or state. No new substance forms, and the change can usually be undone: melting ice, boiling water, dissolving salt, getting crystals back from a solution, breaking glass.\n" +
        "- A **chemical change** makes a new substance with new properties and is hard to undo: burning, rusting, cooking, curdling of milk, digestion of food.\n" +
        "- Every chemical change is a **chemical reaction**, and it can be written as a chemical equation.\n" +
        "- Clues that a reaction has taken place: a change of colour, a gas given off, a change of temperature, a change of state. One clue alone can mislead (melting also changes state), so always check for a new substance.",
      table: {
        columns: ["Change", "Type", "Why"],
        rows: [
          { cells: ["Melting of wax or ice", "Physical", "Same substance, new state"] },
          { cells: ["Dissolving sugar in water", "Physical", "The sugar comes back when the water evaporates"] },
          { cells: ["Crystallisation of copper sulphate from its solution", "Physical", "The same solid separates out, only purer"] },
          { cells: ["Sublimation of camphor", "Physical", "Solid turns straight to vapour, still camphor"] },
          { cells: ["Burning of magnesium ribbon", "Chemical", "White magnesium oxide forms"] },
          { cells: ["Rusting of iron", "Chemical", "Iron oxide (rust) forms"] },
          { cells: ["Curdling of milk", "Chemical", "Curd is a new substance"] },
          { cells: ["Burning of a candle", "Both", "Wax melts (physical) and wax vapour burns (chemical)"] },
        ],
        caption: "Any process whose name means a reaction (oxidation, reduction, combustion, decomposition) is a chemical change.",
      },
      pyqExampleId: "0182d53b-ee18-484d-9aec-b0336cb6e805",
      selfCheckExample: {
        prompt: "Which of these is a chemical change: freezing of water, tearing of paper, souring of milk, dissolving of salt?",
        steps: [
          "Freezing water gives ice, which is still water: physical.",
          "Torn paper is still paper, and dissolved salt returns on evaporation: both physical.",
          "Sour milk has a new substance (an acid) made by microbes, and it cannot turn back into fresh milk.",
        ],
        answer: "Souring of milk.",
      },
      practiceSet: [
        { prompt: "Is the melting of butter a physical or a chemical change?", answer: "Physical: it is still butter" },
        { prompt: "Is the rusting of an iron gate a physical or a chemical change?", answer: "Chemical: a new substance, iron oxide, forms" },
        { prompt: "Is the sublimation of camphor a physical or a chemical change?", answer: "Physical" },
        { prompt: "Name the two changes that take place when a candle burns.", answer: "Wax melts (physical) and wax vapour burns (chemical)" },
      ],
      tricks: [
        {
          title: "Strike every reaction word",
          body:
            "When a question asks for the physical change, cross out each option that names a reaction: oxidation, reduction, combustion, rusting, decomposition. The one left is usually a change of state or a separation, which is physical.",
        },
      ],
      traps: [
        {
          title: "Dissolving is not a reaction",
          body:
            "Salt or sugar in water seems to vanish, but it is still there. Boil the water away and the solid returns, so dissolving is a **physical** change.",
        },
        {
          title: "Crystallisation is physical",
          body:
            "Crystals that grow from a solution are the same substance that was dissolved in it. Nothing new forms, so crystallisation is a **physical** change, used to purify a solid.",
        },
        {
          title: "A burning candle is both",
          body:
            "An option that calls a burning candle only physical or only chemical is half right. The wax **melts** (physical) and the wax vapour **burns** to carbon dioxide and water (chemical).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruccrty-kinds",
      name: "Combination, decomposition and displacement",
      intuition:
        "Read an equation like a story about partners. Two things join into one (combination), one thing splits into several (decomposition), or a more reactive element pushes a weaker one out of its compound (displacement).",
      definition:
        "- **Combination**: two or more reactants give a single product. Quicklime with water gives slaked lime: \\(\\text{CaO} + \\text{H}_2\\text{O} \\rightarrow \\text{Ca(OH)}_2\\).\n" +
        "- **Decomposition**: one reactant splits into simpler products. The energy is supplied as heat (**thermal**), electricity (**electrolytic**) or light (**photolytic**).\n" +
        "- **Electrolysis of water**: \\(2\\text{H}_2\\text{O} \\rightarrow 2\\text{H}_2 + \\text{O}_2\\). Hydrogen collects at the negative electrode (cathode) and oxygen at the positive electrode (anode), and the hydrogen is **twice** the oxygen by volume.\n" +
        "- **Displacement**: a more reactive metal pushes a less reactive metal out of its salt solution. The order to remember, most reactive first: K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Hg, Ag, Au.\n" +
        "- **Energy**: a reaction that gives out heat is **exothermic** (burning, respiration, quicklime with water); one that takes in heat is **endothermic** (heating limestone, the decompositions that need heat or light).",
      table: {
        columns: ["Type", "Textbook example", "What you see"],
        rows: [
          { cells: ["Combination", "\\(\\text{CaO} + \\text{H}_2\\text{O} \\rightarrow \\text{Ca(OH)}_2\\)", "The beaker gets very hot; slaked lime forms"] },
          { cells: ["Combination", "\\(2\\text{Mg} + \\text{O}_2 \\rightarrow 2\\text{MgO}\\)", "A dazzling white flame and a white powder"] },
          { cells: ["Thermal decomposition", "\\(\\text{CaCO}_3 \\rightarrow \\text{CaO} + \\text{CO}_2\\)", "Limestone gives quicklime and carbon dioxide on heating"] },
          { cells: ["Thermal decomposition", "\\(2\\text{FeSO}_4 \\rightarrow \\text{Fe}_2\\text{O}_3 + \\text{SO}_2 + \\text{SO}_3\\)", "Green crystals change colour; a smell of burning sulphur"] },
          {
            cells: ["Electrolytic decomposition", "\\(2\\text{H}_2\\text{O} \\rightarrow 2\\text{H}_2 + \\text{O}_2\\)", "Hydrogen and oxygen in the ratio 2 : 1 by volume"],
            pyqExampleId: "b8e60bfd-8560-427e-a673-41ff07f3ae7a",
          },
          { cells: ["Photolytic decomposition", "\\(2\\text{AgCl} \\rightarrow 2\\text{Ag} + \\text{Cl}_2\\)", "White silver chloride turns grey in sunlight"] },
          { cells: ["Displacement", "\\(\\text{Zn} + \\text{CuSO}_4 \\rightarrow \\text{ZnSO}_4 + \\text{Cu}\\)", "The blue colour fades and reddish-brown copper appears"] },
        ],
        caption: "A metal can push out only a metal that comes after it in the reactivity order.",
      },
      pyqExampleId: "372f438e-8928-490d-904b-5eb04b5d565e",
      selfCheckExample: {
        prompt: "A copper wire is left in silver nitrate solution, and the solution slowly turns blue. Name the type of reaction and say why it can happen.",
        steps: [
          "A metal (copper) meets the salt of another metal (silver): the pattern of a displacement.",
          "Copper comes before silver in the reactivity order, so copper is the more reactive of the two.",
          "Copper pushes silver out: \\(\\text{Cu} + 2\\text{AgNO}_3 \\rightarrow \\text{Cu(NO}_3)_2 + 2\\text{Ag}\\). Copper nitrate in solution is blue.",
        ],
        answer: "A displacement reaction, possible because copper is more reactive than silver.",
      },
      practiceSet: [
        { prompt: "Heating calcium carbonate gives calcium oxide and carbon dioxide. Which type of reaction is this?", answer: "Thermal decomposition" },
        { prompt: "In the electrolysis of water, which gas collects at the cathode (negative electrode)?", answer: "Hydrogen" },
        { prompt: "Will copper displace zinc from zinc sulphate solution?", answer: "No: copper is less reactive than zinc" },
        { prompt: "Is the reaction of quicklime with water exothermic or endothermic?", answer: "Exothermic: it gives out a lot of heat" },
        { prompt: "Silver chloride turns grey in sunlight. Which kind of decomposition is this?", answer: "Photolytic (decomposition by light)" },
      ],
      tricks: [
        {
          title: "Count the reactants and products",
          body:
            "One reactant splitting up is decomposition. Several reactants giving one product is combination. An element plus a compound giving another element and compound is displacement. Two compounds giving two new compounds is double displacement. This settles most type questions before you read the options.",
        },
      ],
      traps: [
        {
          title: "The 2 : 1 is by volume, hydrogen first",
          body:
            "Electrolysis of water gives **two volumes of hydrogen for one of oxygen**. By mass the ratio is 1 : 8 (4 g of hydrogen to 32 g of oxygen), so an option that puts oxygen first, or quotes a mass ratio, is wrong.",
        },
        {
          title: "A less reactive metal displaces nothing",
          body:
            "Copper placed in iron sulphate or zinc sulphate solution gives **no reaction**: copper comes after iron and zinc in the reactivity order. Only a metal higher in the order pushes another out.",
        },
        {
          title: "Respiration gives out energy",
          body:
            "Respiration breaks glucose down, so it can look like a reaction that needs energy. It **releases** energy and is **exothermic**, like burning.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruccrty-precipitate",
      name: "Double displacement, precipitates and state symbols",
      intuition:
        "In a double displacement, two compounds swap partners. When one of the new pair cannot stay dissolved in water, it shows up as a solid that settles out of the clear liquid. That solid is the precipitate.",
      definition:
        "- **Double displacement**: two compounds exchange their ions, \\(\\text{AB} + \\text{CD} \\rightarrow \\text{AD} + \\text{CB}\\), usually between two solutions.\n" +
        "- When a product is **insoluble** in water, it separates as a solid called a **precipitate**, and the reaction is also called a **precipitation reaction**. It is marked (s), or with a down arrow.\n" +
        "- **State symbols** after a formula: (s) solid, (l) liquid, (g) gas, (aq) dissolved in water.\n" +
        "- An acid and a base giving a salt and water (**neutralisation**) is also a double displacement.\n" +
        "- No oxygen or electrons pass from one substance to another here, so a precipitation is not a redox reaction.",
      table: {
        columns: ["Solutions mixed", "Precipitate formed", "Colour"],
        rows: [
          {
            cells: ["Barium chloride and sodium sulphate", "Barium sulphate, \\(\\text{BaSO}_4\\)", "White"],
            pyqExampleId: "602ba407-a1f9-4b2b-822e-629b17fa04d2",
          },
          { cells: ["Lead nitrate and potassium iodide", "Lead iodide, \\(\\text{PbI}_2\\)", "Yellow"] },
          { cells: ["Silver nitrate and sodium chloride", "Silver chloride, \\(\\text{AgCl}\\)", "White"] },
          { cells: ["Copper sulphate and sodium hydroxide", "Copper hydroxide, \\(\\text{Cu(OH)}_2\\)", "Blue"] },
        ],
        caption: "The other product of each pair (sodium chloride, potassium nitrate and so on) stays dissolved and is written (aq).",
      },
      pyqExampleId: "d4508f78-366f-4a2e-a37e-c5183eeefa66",
      selfCheckExample: {
        prompt: "Lead nitrate solution is poured into potassium iodide solution. Write the equation with state symbols and name the type of reaction.",
        steps: [
          "The two compounds swap partners: lead goes with iodide, potassium with nitrate.",
          "Lead iodide does not dissolve in water, so it falls out as a yellow solid (s); potassium nitrate stays dissolved (aq).",
          "\\(\\text{Pb(NO}_3)_2\\text{(aq)} + 2\\text{KI(aq)} \\rightarrow \\text{PbI}_2\\text{(s)} + 2\\text{KNO}_3\\text{(aq)}\\)",
        ],
        answer: "A double displacement (precipitation) reaction that gives a yellow precipitate of lead iodide.",
      },
      practiceSet: [
        { prompt: "Which state symbol is written after a substance dissolved in water?", answer: "(aq)" },
        { prompt: "What colour is the precipitate of silver chloride?", answer: "White" },
        { prompt: "What colour is the precipitate formed when lead nitrate solution meets potassium iodide solution?", answer: "Yellow (lead iodide)" },
        { prompt: "Sodium hydroxide reacts with hydrochloric acid to give sodium chloride and water. What type of reaction is this?", answer: "Neutralisation, a kind of double displacement" },
      ],
      tricks: [
        {
          title: "A solid from two clear solutions means precipitation",
          body:
            "If a stem says a solid forms, appears or settles when two solutions are mixed, the answer is a precipitation (double displacement) reaction, and that solid takes the state symbol (s).",
        },
      ],
      traps: [
        {
          title: "A precipitate is (s), not (aq)",
          body:
            "The insoluble product is a **solid**, so its state symbol is **(s)**. Only the product that stays dissolved, such as sodium chloride, is written (aq).",
        },
        {
          title: "Displacement is not double displacement",
          body:
            "In a **displacement** an element pushes another element out of a compound (zinc and copper sulphate). In a **double displacement** two compounds swap partners and no free element takes part.",
        },
        {
          title: "Common salt is not the precipitate",
          body:
            "When barium chloride meets sodium sulphate, the white solid is **barium sulphate**. Sodium chloride also forms, but it is soluble and stays in the water.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruccrty-redox",
      name: "Oxidation and reduction",
      intuition:
        "Oxidation and reduction always happen together: whatever one substance loses, another gains. Remember one side of the pair and the other side is just its opposite.",
      definition:
        "- **Oxidation** is gain of oxygen, loss of hydrogen, or **loss of electrons**.\n" +
        "- **Reduction** is loss of oxygen, gain of hydrogen, or **gain of electrons**.\n" +
        "- A reaction in which one substance is oxidised and another reduced is a **redox reaction**.\n" +
        "- The **oxidising agent** gives oxygen (or takes electrons) and is itself reduced. The **reducing agent** takes oxygen (or gives electrons) and is itself oxidised.\n" +
        "- Oxidation in daily life: **corrosion** (rusting of iron) and **rancidity** (fats and oils in stored food going stale and smelly).",
      table: {
        columns: ["Test", "Oxidation", "Reduction"],
        rows: [
          { cells: ["Oxygen", "Gained", "Lost"] },
          { cells: ["Hydrogen", "Lost", "Gained"] },
          { cells: ["Electrons", "Lost", "Gained"] },
          { cells: ["In \\(\\text{CuO} + \\text{H}_2 \\rightarrow \\text{Cu} + \\text{H}_2\\text{O}\\)", "Hydrogen, which becomes water", "Copper oxide, which becomes copper"] },
        ],
        caption: "Oxygen and electrons move in opposite senses: gaining oxygen goes with losing electrons.",
      },
      pyqExampleId: "5575e4dd-cbfa-4d94-a44a-db628b247c24",
      selfCheckExample: {
        prompt: "In \\(\\text{ZnO} + \\text{C} \\rightarrow \\text{Zn} + \\text{CO}\\), which substance is oxidised and which is reduced?",
        steps: [
          "Carbon starts alone and ends as carbon monoxide: it has gained oxygen, so it is oxidised.",
          "Zinc oxide ends as zinc: it has lost oxygen, so it is reduced.",
          "Carbon is therefore the reducing agent and zinc oxide the oxidising agent.",
        ],
        answer: "Carbon is oxidised; zinc oxide is reduced.",
      },
      practiceSet: [
        { prompt: "Is the gain of electrons oxidation or reduction?", answer: "Reduction" },
        { prompt: "Is the loss of hydrogen oxidation or reduction?", answer: "Oxidation" },
        { prompt: "In the reaction of copper oxide with hydrogen to give copper and water, which substance is the reducing agent?", answer: "Hydrogen" },
        { prompt: "Fried food kept for a long time starts to smell and taste bad. What is this called, and what kind of process causes it?", answer: "Rancidity, caused by oxidation" },
      ],
      tricks: [
        {
          title: "One mnemonic for electrons",
          body:
            "OIL RIG: Oxidation Is Loss, Reduction Is Gain (of electrons). If you prefer, LEO the lion says GER: Lose Electrons, Oxidation; Gain Electrons, Reduction. Either one answers an electron question in a second.",
        },
      ],
      traps: [
        {
          title: "Oxidation is not only about oxygen",
          body:
            "A reaction can be an oxidation with no oxygen in it at all. The wider meaning is **loss of electrons**, and that is the definition an electron-based option tests.",
        },
        {
          title: "The oxidising agent is itself reduced",
          body:
            "The substance that oxidises another does so by giving away oxygen or taking electrons, so it ends up **reduced**. Swapping the two agents is the commonest slip.",
        },
        {
          title: "Electrons move, not protons",
          body:
            "Oxidation and reduction are about **electrons**. Options that speak of protons gained or lost are distractors.",
        },
      ],
    },
  ],
};
