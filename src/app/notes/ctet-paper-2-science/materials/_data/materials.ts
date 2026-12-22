import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SC_MA_MATERIALS_NOTE: SubtopicNote = {
  subtopicName: "Materials of Daily Use",
  title: "Atoms, acids, metals, chemical changes, fire and fibres",
  oneLineDefinition:
    "Materials of daily use are the substances around us: atoms make them up, acids and bases change indicators and neutralise each other, metals differ in how readily they react, changes are physical or chemical, fuels burn in flames, and fibres and plastics are natural or man-made.",
  whyItMatters:
    "41 questions, all from Paper II, from all eight sittings: three from August 2023, twenty from the four 2024 sittings and eighteen from the three 2026 sittings. The papers ask you to count protons, electrons and neutrons in an atom or ion, read indicator colours, name the salt or the gas a reaction gives, match common compounds with their chemical names, rank metals from displacement results, tell physical from chemical changes, explain rusting and its prevention, describe the zones of a candle flame and the matchbox, and order the steps of making wool or sort plastics. Many are Assertion-Reason items, statement sets and tables to fill in.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2smama-atoms",
      name: "Atomic number, mass number, ions and isotopes",
      intuition:
        "An atom is counted by three numbers: protons and neutrons in the centre, electrons around it. The protons give the element its identity and never change in a reaction. Only electrons are lost or gained, and the electrons decide how the atom behaves.",
      definition:
        "- An atom has a small **nucleus** holding **protons** (positive) and **neutrons** (no charge), with **electrons** (negative) moving round it in shells.\n" +
        "- **Atomic number (Z)** = the number of protons. In a **neutral atom** the number of electrons equals the number of protons.\n" +
        "- **Mass number (A)** = protons + neutrons. So the number of neutrons is the mass number minus the atomic number. A paper may write \"atomic mass\" for the mass number.\n" +
        "- An **ion** forms when an atom loses or gains electrons; the protons stay the same. A **positive ion** has lost electrons: an ion with charge 3+ has three electrons fewer than its atom. A **negative ion** has gained electrons.\n" +
        "- For the first eighteen elements the shells K, L and M hold up to 2, 8 and 8 electrons. An atom with 1, 2 or 3 outer electrons loses them (**valency** 1, 2 or 3); an atom with 5, 6 or 7 outer electrons gains 3, 2 or 1. To write the formula of a compound, balance the valencies.\n" +
        "- **Isotopes** are atoms of one element with the **same atomic number** but **different mass numbers**: they differ only in the number of neutrons. Since they have the same electrons, they have the **same chemical properties**. Chemical properties depend on the electrons, not the neutrons.",
      formula: {
        label: "Mass number",
        latex: "A = Z + N",
        symbols: [
          { symbol: "A", meaning: "mass number" },
          { symbol: "Z", meaning: "atomic number, the number of protons" },
          { symbol: "N", meaning: "number of neutrons" },
        ],
      },
      authoredExample: {
        prompt:
          "A calcium atom has atomic number 20 and mass number 40. It forms the ion \\(\\mathrm{Ca^{2+}}\\). How many protons, electrons and neutrons does the ion have?",
        steps: [
          "Protons = atomic number = 20. Forming an ion does not change this.",
          "The neutral atom has 20 electrons. A charge of 2+ means two electrons were lost: \\(20 − 2 = 18\\) electrons.",
          "Neutrons = mass number minus atomic number: \\(40 − 20 = 20\\).",
        ],
        answer: "20 protons, 18 electrons and 20 neutrons",
      },
      selfCheckExample: {
        prompt:
          "Element P has atomic number 11 and element Q has atomic number 8. What is the formula of the compound they form?",
        steps: [
          "P has shells 2, 8, 1. It loses its one outer electron, so its valency is 1.",
          "Q has shells 2, 6. It gains two electrons, so its valency is 2.",
          "Two atoms of P supply the two electrons one atom of Q needs.",
        ],
        answer: "\\(\\mathrm{P_2Q}\\) (like sodium oxide, \\(\\mathrm{Na_2O}\\))",
      },
      practiceSet: [
        { prompt: "An atom has 17 protons and 18 neutrons. What is its mass number?", answer: "35", method: "\\(17 + 18\\)" },
        {
          prompt: "Chlorine has atomic number 17. How many neutrons are there in chlorine-35 and in chlorine-37?",
          answer: "18 and 20",
          method: "\\(35 − 17\\) and \\(37 − 17\\)",
        },
        {
          prompt: "An atom of atomic number 16 gains two electrons to form an ion with charge 2−. How many electrons does the ion have?",
          answer: "18",
          method: "\\(16 + 2\\)",
        },
        { prompt: "An atom has mass number 31 and 16 neutrons. What is its atomic number?", answer: "15", method: "\\(31 − 16\\)" },
      ],
      pyqExampleId: "9dac9f87-5110-44f4-a855-02ccecd4c861",
      traps: [
        {
          title: "Protons never change in an ion",
          body: "An ion of atomic number 20 with charge 2+ still has 20 protons. Only the electrons change. An option that changes the protons is wrong.",
        },
        {
          title: "A plus charge means fewer electrons",
          body: "Charge 3+ means three electrons lost, so subtract. Charge 2− means two gained, so add. Use the charge the question prints, even if that element usually forms a different ion.",
        },
        {
          title: "Neutrons come from the mass number",
          body: "Neutrons are the mass number minus the atomic number. Do not subtract the electrons of an ion from the mass number.",
        },
        {
          title: "Isotopes differ only in neutrons",
          body: "Isotopes have the same protons and the same electrons, so they react alike. Only their mass differs. An option giving isotopes different atomic numbers is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2smama-acids",
      name: "Acids, bases, indicators and neutralisation",
      intuition:
        "An indicator is a dye that shows one colour in an acid and another in a base. Learn each indicator's two colours, and remember that an acid and a base cancel each other out, giving a salt and water.",
      definition:
        "- **Acids** taste sour and turn **blue litmus red**. **Bases** taste bitter, feel soapy and turn **red litmus blue**. A **neutral** solution (pure water, sugar or glucose solution, common salt solution) changes neither litmus.\n" +
        "- Natural indicators: **litmus** (from lichens), **turmeric** and **China rose** petals. Laboratory indicators: **phenolphthalein** and **methyl orange**.\n" +
        "- The **pH scale** runs from 0 to 14: below 7 is acidic, 7 is neutral, above 7 is basic. pH paper turns red, orange or yellow in acids, green near neutral, and blue or violet in bases.\n" +
        "- **Neutralisation**: acid + base gives **salt + water**, and heat is given out. Milk of magnesia (a base) relieves acidity in the stomach; quicklime or slaked lime treats acidic soil; baking soda is rubbed on an ant bite, which injects an acid.\n" +
        "- A salt is named from its acid and its base: sodium chloride from hydrochloric acid and sodium hydroxide, sodium nitrate from nitric acid and sodium hydroxide, ammonium chloride from hydrochloric acid and ammonia (\\(\\mathrm{NH_3 + HCl \\rightarrow NH_4Cl}\\)).\n" +
        "- A **carbonate or hydrogencarbonate with an acid** gives salt, water and **carbon dioxide**: \\(\\mathrm{Na_2CO_3 + 2HCl \\rightarrow 2NaCl + H_2O + CO_2}\\). Carbon dioxide turns **lime water** (calcium hydroxide) **milky**: \\(\\mathrm{Ca(OH)_2 + CO_2 \\rightarrow CaCO_3 + H_2O}\\). Passing excess gas makes the milkiness disappear, as soluble calcium hydrogencarbonate forms.\n" +
        "- To dilute an acid, add the **acid slowly to water**, never water to acid. Mixing an acid with water gives out a lot of heat, and water poured into acid can boil and splash the acid out.",
      table: {
        columns: ["Indicator", "In an acid", "In a base"],
        rows: [
          { cells: ["Blue litmus", "Turns red", "Stays blue"] },
          { cells: ["Red litmus", "Stays red", "Turns blue"] },
          { cells: ["Turmeric", "No change (stays yellow)", "Turns reddish brown"] },
          {
            cells: ["China rose", "Turns dark pink (magenta)", "Turns green"],
            pyqExampleId: "17e527e9-8a60-45d5-9ea6-d098eb92e8c4",
            noteAmber: "Paper II, 7 February 2026: no change in China rose means the solution is neutral.",
          },
          { cells: ["Phenolphthalein", "Stays colourless", "Turns pink"] },
          { cells: ["Methyl orange", "Turns red", "Turns yellow"] },
          {
            cells: ["pH paper", "Red, orange or yellow", "Blue or violet"],
            pyqExampleId: "18d375aa-5aaf-44c4-95a5-956f8d699ea8",
            noteAmber: "Paper II, 15 December 2024: soil that turns pH paper yellowish orange is acidic; a base such as milk of magnesia turns it bluish.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Three solutions P, Q and R are tested. Red litmus turns blue in P. Blue litmus turns red in Q. Neither litmus changes colour in R. A few drops of phenolphthalein are then added to each. Which solution turns pink?",
        steps: [
          "Red litmus turning blue shows P is a base.",
          "Blue litmus turning red shows Q is an acid; no change shows R is neutral.",
          "Phenolphthalein turns pink only in a base.",
        ],
        answer: "Only P",
      },
      practiceSet: [
        { prompt: "Baking soda is added to lemon juice. Name the gas given off and the test for it.", answer: "Carbon dioxide; it turns lime water milky." },
        { prompt: "Which salt forms when hydrochloric acid reacts with sodium hydroxide?", answer: "Sodium chloride (with water)" },
        { prompt: "Turmeric paper is dipped in soap solution. What colour does it turn?", answer: "Reddish brown, because soap solution is basic" },
        { prompt: "While diluting concentrated sulphuric acid, what is added to what?", answer: "The acid is added slowly to water, with stirring." },
      ],
      pyqExampleId: "4eea4ac6-2949-444a-b22b-86ed04a6891d",
      traps: [
        {
          title: "No change can mean neutral",
          body: "If an indicator shows no change, the solution may be neutral. Do not read it as acidic. Check the colour the indicator shows in an acid first.",
        },
        {
          title: "Only an acid removes the pink",
          body: "Phenolphthalein is pink in a base. Adding another base, weak or strong, keeps it pink; the pink goes only when an acid neutralises the base.",
        },
        {
          title: "Lime water turns milky first",
          body: "Carbon dioxide with lime water gives calcium carbonate, which is the milkiness. Calcium hydrogencarbonate forms only when excess gas is passed and the milkiness clears.",
        },
        {
          title: "Carbonate or hydrogencarbonate",
          body: "Sodium carbonate, \\(\\mathrm{Na_2CO_3}\\), needs two HCl; sodium hydrogencarbonate, \\(\\mathrm{NaHCO_3}\\), needs one. Read which one the question names before choosing the equation.",
        },
        {
          title: "\\(\\mathrm{NH_4}\\) is not a base",
          body: "The base behind ammonium chloride is ammonia, \\(\\mathrm{NH_3}\\) (or ammonium hydroxide). \\(\\mathrm{NH_4}\\) alone is an ion, and formulas such as \\(\\mathrm{Na(OH)_2}\\) do not exist.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2smama-compounds",
      name: "Compounds and their chemical names",
      intuition:
        "A compound is a new substance, not a mix: its elements are joined in a fixed ratio and it behaves differently from them. Many everyday compounds have a common name and a chemical name, and the papers ask you to match the two.",
      definition:
        "- An **element** is made of one kind of atom. A **compound** is two or more elements joined **chemically** in a **fixed ratio by mass**.\n" +
        "- A compound's properties are **different** from those of its elements: sodium is a reactive metal and chlorine a poisonous gas, but sodium chloride is common salt.\n" +
        "- A compound can be broken into its elements only by **chemical** methods (or electricity), not by physical methods such as filtering or evaporating. Compounds can also react with other compounds: an acid and a base give a salt and water.\n" +
        "- A **mixture** has no fixed composition, its parts keep their own properties, and it can be separated by physical methods.\n" +
        "- **The lime family:** heating limestone, \\(\\mathrm{CaCO_3}\\), gives **quicklime**, \\(\\mathrm{CaO}\\), and carbon dioxide. Quicklime with water gives **slaked lime**, \\(\\mathrm{Ca(OH)_2}\\), with a lot of heat.\n" +
        "- **Gypsum**, \\(\\mathrm{CaSO_4 \\cdot 2H_2O}\\), heated to 373 K loses water and becomes **Plaster of Paris**, \\(\\mathrm{CaSO_4 \\cdot \\tfrac{1}{2}H_2O}\\). Mixed with water, Plaster of Paris sets back into hard gypsum.",
      table: {
        columns: ["Common name", "Chemical name", "Formula", "A use"],
        rows: [
          {
            cells: ["Table salt", "Sodium chloride", "\\(\\mathrm{NaCl}\\)", "Food; making other chemicals"],
            pyqExampleId: "558fe898-1cfe-4ca7-9314-65f7e408e0f5",
            noteAmber: "Paper II, January 2024: six common names matched with six chemical names.",
          },
          { cells: ["Baking soda", "Sodium hydrogencarbonate (sodium bicarbonate)", "\\(\\mathrm{NaHCO_3}\\)", "Baking; antacid"] },
          { cells: ["Washing soda", "Sodium carbonate", "\\(\\mathrm{Na_2CO_3 \\cdot 10H_2O}\\)", "Cleaning; removing hardness of water"] },
          { cells: ["Caustic soda", "Sodium hydroxide", "\\(\\mathrm{NaOH}\\)", "Making soaps and paper"] },
          { cells: ["Limestone", "Calcium carbonate", "\\(\\mathrm{CaCO_3}\\)", "Making lime and cement"] },
          { cells: ["Quicklime", "Calcium oxide", "\\(\\mathrm{CaO}\\)", "Making slaked lime"] },
          { cells: ["Slaked lime", "Calcium hydroxide", "\\(\\mathrm{Ca(OH)_2}\\)", "Whitewash; lowering the acidity of soil"] },
          { cells: ["Bleaching powder", "Calcium oxychloride", "\\(\\mathrm{CaOCl_2}\\)", "Bleaching cotton and clothes in laundries; disinfecting water"] },
          { cells: ["Plaster of Paris", "Calcium sulphate hemihydrate", "\\(\\mathrm{CaSO_4 \\cdot \\tfrac{1}{2}H_2O}\\)", "Setting fractured bones; toys; smoothing walls"] },
          { cells: ["Gypsum", "Calcium sulphate dihydrate", "\\(\\mathrm{CaSO_4 \\cdot 2H_2O}\\)", "Making Plaster of Paris"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Limestone is heated strongly, and the white solid left behind is added to water. Name the white solid and the substance formed in water, with their formulas.",
        steps: [
          "Heating limestone, \\(\\mathrm{CaCO_3}\\), drives off carbon dioxide and leaves calcium oxide.",
          "Calcium oxide reacts with water to form calcium hydroxide, giving out heat.",
        ],
        answer: "Quicklime, \\(\\mathrm{CaO}\\), then slaked lime, \\(\\mathrm{Ca(OH)_2}\\)",
      },
      practiceSet: [
        { prompt: "What is the chemical name of baking soda?", answer: "Sodium hydrogencarbonate (sodium bicarbonate)" },
        { prompt: "Which white powder do doctors use to set fractured bones, and what does it become when mixed with water?", answer: "Plaster of Paris; it sets into gypsum." },
        { prompt: "Is common salt a mixture or a compound? Give one reason.", answer: "A compound: it has a fixed composition, and its properties differ from those of sodium and chlorine." },
        { prompt: "Which calcium compound is used for bleaching clothes in laundries?", answer: "Bleaching powder" },
      ],
      pyqExampleId: "2ff27ae8-0925-4d2b-a163-19acc8eb98df",
      traps: [
        {
          title: "Quicklime and slaked lime differ by water",
          body: "Quicklime is calcium oxide, \\(\\mathrm{CaO}\\). Slaked lime is calcium hydroxide, \\(\\mathrm{Ca(OH)_2}\\). A set that gives slaked lime the formula CaO is the mismatched one.",
        },
        {
          title: "A compound is not the sum of its elements",
          body: "A statement that a compound shows the properties of its elements is false. Its properties are new.",
        },
        {
          title: "Physical methods cannot split a compound",
          body: "A compound is separated into its elements only by chemical methods. Filtering, evaporating or picking apart works for mixtures.",
        },
        {
          title: "Half or two water molecules",
          body: "Plaster of Paris has half a molecule of water for each \\(\\mathrm{CaSO_4}\\); gypsum has two. Do not swap their formulas.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2smama-metals",
      name: "Metals, non-metals and the reactivity series",
      intuition:
        "Metals form a ladder. One higher on the ladder pushes a lower one out of its salt, and the higher a metal sits, the more fiercely it reacts with water. Non-metals behave the other way: their oxides make acids.",
      definition:
        "- The **reactivity series**, most reactive first: potassium, sodium, calcium, magnesium, aluminium, zinc, iron, lead, (hydrogen), copper, mercury, silver, gold.\n" +
        "- **Displacement**: a more reactive metal takes the place of a less reactive metal in its salt solution. An iron nail in blue copper sulphate solution gets a brown coat of copper, and the blue colour fades: \\(\\mathrm{Fe + CuSO_4 \\rightarrow FeSO_4 + Cu}\\). A less reactive metal causes **no change**.\n" +
        "- **With water**: potassium and sodium react **violently** with cold water; the reaction gives out so much heat that the hydrogen catches fire. Calcium reacts with cold water less violently, magnesium with hot water, and aluminium, zinc and iron only with **steam**. Lead, copper, silver and gold do not react with water at all.\n" +
        "- Metals with oxygen give **basic oxides**: magnesium oxide in water turns red litmus blue. Non-metals with oxygen give **acidic oxides**: sulphur dioxide in water gives an acid that turns blue litmus red, and further oxidation still gives an acid.\n" +
        "- **Non-metals** generally do **not react with water** or with **dilute acids**. Phosphorus is kept under water because it catches fire in air.\n" +
        "- Among non-metals too, a more reactive one displaces a less reactive one: chlorine displaces bromine from sodium bromide, \\(\\mathrm{Cl_2 + 2NaBr \\rightarrow 2NaCl + Br_2}\\).",
      table: {
        columns: ["Metal", "With water", "Place in the series"],
        rows: [
          {
            cells: ["Potassium, sodium", "Violently with cold water; the hydrogen catches fire", "At the top"],
            pyqExampleId: "060406eb-a471-4419-8c33-cc9948043233",
            noteAmber: "Paper II, 7 July 2024: the reaction gives out heat, so it is exothermic, not endothermic.",
          },
          { cells: ["Calcium", "With cold water, less violently", "Just below sodium"] },
          {
            cells: ["Magnesium", "With hot water", "Above aluminium"],
            pyqExampleId: "d94302b1-ff8b-4e2d-9737-a8f75f9e53f1",
            noteAmber: "Paper II, 14 December 2024: magnesium is above aluminium, and potassium is above sodium.",
          },
          {
            cells: ["Aluminium, zinc, iron", "Only with steam", "In the middle"],
            pyqExampleId: "fe55bfd0-9afc-4b8e-addd-30dc0923526d",
            noteAmber: "Paper II, 8 February 2026: potassium (violent with cold water), iron (steam only), copper (no reaction).",
          },
          { cells: ["Lead, copper, silver, gold", "No reaction at all", "At the bottom"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "An iron nail is kept in blue copper sulphate solution for half an hour. A copper wire is kept in green iron sulphate solution for the same time. What is seen in each, and why?",
        steps: [
          "Iron is above copper in the reactivity series, so iron displaces copper: the nail gets a brown coat and the blue colour fades.",
          "Copper is below iron, so it cannot displace iron: nothing changes in the second tube.",
        ],
        answer: "The nail turns brown and the blue colour fades; the copper wire shows no change",
      },
      practiceSet: [
        { prompt: "Which gas is given off when sodium reacts with water?", answer: "Hydrogen" },
        { prompt: "Can copper displace zinc from zinc sulphate solution?", answer: "No, copper is less reactive than zinc." },
        { prompt: "Sulphur dioxide is dissolved in water. Will the solution turn blue litmus red or red litmus blue?", answer: "Blue litmus red: the oxide of a non-metal is acidic." },
        { prompt: "Name a metal that reacts with steam but not with cold or hot water.", answer: "Iron (or aluminium, or zinc)" },
      ],
      pyqExampleId: "1f2b5279-77ff-406e-941f-f1d8c7ad7aa5",
      traps: [
        {
          title: "Only a higher metal displaces",
          body: "Zinc cannot take calcium out of calcium sulphate, because calcium is above zinc. A reaction where a lower metal meets the salt of a higher one is not feasible.",
        },
        {
          title: "Two pairs people swap",
          body: "Potassium is more reactive than sodium, and magnesium is more reactive than aluminium.",
        },
        {
          title: "Read every result both ways",
          body: "A deposit means the added metal is ABOVE the metal in the salt; no change means it is BELOW. Collect each pair, then join them into one order from least to most reactive.",
        },
        {
          title: "Violent means exothermic",
          body: "Potassium and sodium with water give out heat; hydrogen gas forms and catches fire with a pop. Calling the reaction endothermic is wrong.",
        },
        {
          title: "A non-metal oxide stays acidic",
          body: "If an oxide gives a solution that turns blue litmus red, the element is a non-metal, and oxidising that acid further gives another acid, not a base.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2smama-changes",
      name: "Physical and chemical changes and types of reactions",
      intuition:
        "Ask one question: has a new substance formed? If not, the change is physical, even when it looks dramatic. If yes, it is chemical, and it usually cannot be undone.",
      definition:
        "- A **physical change** alters properties such as shape, size, colour or state, but **no new substance** forms. It is usually **reversible**: melting ice, dissolving sugar, cutting paper, crystallisation.\n" +
        "- A **chemical change** forms one or more **new substances**. Signs: heat or light given out or taken in, a sound, a smell, a change of colour, a gas. It is usually **not reversible**: burning, rusting, ripening of fruit, curd from milk, photosynthesis, caramelising sugar.\n" +
        "- **Crystallisation** gives large, pure crystals of a solid from its solution, as with common salt or alum from an impure sample. The same substance comes out, so it is a physical change. It is not the way to get a liquid back from a solution; that needs distillation.\n" +
        "- Water **expands when it freezes**, so ice is less dense than water and **floats** on it.\n" +
        "- **Combination**: two or more substances form one product, as in \\(\\mathrm{2Mg + O_2 \\rightarrow 2MgO}\\) (magnesium burns with a dazzling white flame, leaving white ash) and \\(\\mathrm{CaO + H_2O \\rightarrow Ca(OH)_2}\\).\n" +
        "- **Decomposition**: one substance breaks into simpler ones. On heating, \\(\\mathrm{CaCO_3 \\rightarrow CaO + CO_2}\\) and \\(\\mathrm{Ca(HCO_3)_2 \\rightarrow CaCO_3 + H_2O + CO_2}\\). Decomposition by heat **takes in** heat (endothermic).\n" +
        "- **Exothermic** reactions give out heat (burning, respiration, quicklime with water, slaked lime with carbon dioxide); **endothermic** reactions take it in.",
      table: {
        columns: ["Change", "Physical or chemical", "Why"],
        rows: [
          { cells: ["Dissolving sugar in water", "Physical", "Evaporating the water gives the sugar back"] },
          {
            cells: ["Crystallisation", "Physical", "The same substance separates out as crystals"],
            pyqExampleId: "5576a1b4-4e10-4c64-a2f3-0908fa673743",
            noteAmber: "Paper II, 14 December 2024: photosynthesis and curd formation are chemical; crystallisation is physical; ripening of fruit is chemical.",
          },
          { cells: ["Ripening of fruit, curd from milk, photosynthesis", "Chemical", "New substances form and the change cannot be undone"] },
          {
            cells: ["Burning magnesium ribbon", "Chemical (combination)", "A white ash of magnesium oxide forms"],
            pyqExampleId: "a09f6de0-4a85-4a64-a9ca-3021a349451c",
            noteAmber: "Paper II, 1 March 2026: white flame and white ash point to magnesium, in a combination reaction.",
          },
          {
            cells: ["Heating calcium bicarbonate", "Chemical (decomposition)", "It breaks into calcium carbonate, water and carbon dioxide"],
            pyqExampleId: "5189c500-0300-4bae-b0c3-d724f903de76",
            noteAmber: "Paper II, 1 March 2026: slaked lime with carbon dioxide is exothermic; heating calcium bicarbonate is decomposition.",
          },
          {
            cells: ["Water freezing into ice", "Physical", "Water expands, so ice is lighter and floats"],
            pyqExampleId: "5aed3b0d-4306-4451-96ff-819b69bd652a",
            noteAmber: "Paper II, 1 March 2026: ice floats because it is less dense than water; it does not combine with air.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "When a candle burns, some wax melts and runs down the side, while the wax vapour near the wick burns in the flame. Which is a physical change and which a chemical change?",
        steps: [
          "Melted wax cools and becomes solid wax again: no new substance, so melting is physical.",
          "Burning wax vapour gives carbon dioxide, water, heat and light: new substances, so burning is chemical.",
        ],
        answer: "Melting of wax is physical; burning of wax vapour is chemical",
      },
      practiceSet: [
        { prompt: "Is cutting a log of wood into small pieces a physical or a chemical change?", answer: "Physical" },
        { prompt: "Quicklime reacts with water to form slaked lime. Name the type of reaction.", answer: "Combination (it is also exothermic)" },
        { prompt: "Name two signs that a chemical change has taken place.", answer: "Any two of: heat or light given out, a gas formed, a change of colour, a new smell, a sound." },
        { prompt: "Why may a glass bottle filled to the top with water crack in a freezer?", answer: "Water expands when it freezes." },
      ],
      pyqExampleId: "f32b8c3b-3381-4df3-a968-adff8a4c4ec1",
      traps: [
        {
          title: "Ripening is chemical",
          body: "Ripe fruit has new substances and cannot turn raw again. An option calling ripening a physical change is false.",
        },
        {
          title: "Crystallisation is physical",
          body: "Crystals look new, but they are the same substance that was dissolved. Calling crystallisation a chemical change is false.",
        },
        {
          title: "Burning is not decomposition",
          body: "A metal burning in oxygen joins with it: that is combination, and it gives out heat.",
        },
        {
          title: "Heating to break up takes in heat",
          body: "A decomposition driven by heating is endothermic. Do not label it exothermic or call it combination.",
        },
        {
          title: "Ice floats because it is less dense",
          body: "Ice does not combine with the air around it. Water expands on freezing, so ice is lighter for its size than water.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2smama-rusting",
      name: "Rusting, corrosion and how to prevent them",
      intuition:
        "Air and moisture slowly eat into metals. Iron turns into flaky rust, silver turns black and copper turns green. Every way of preventing it keeps air and water off the metal, or puts a tougher layer on top.",
      definition:
        "- **Rusting**: iron reacts with **oxygen and water (moisture)** to form rust, an iron oxide. It is a **chemical change** that happens slowly at **room temperature**, gives out heat slowly (**exothermic**) and is **not reversible**. Both air and water are needed; rusting is faster in humid, salty coastal air.\n" +
        "- **Corrosion** is metals being eaten away by air, moisture or chemicals. **Silver** turns **black** because it reacts with sulphur compounds such as **hydrogen sulphide** in the air (silver sulphide); **copper** gets a **green** coat of basic copper carbonate; iron rusts.\n" +
        "- Prevention: **painting, oiling, greasing**; **galvanisation**, a thin layer of **zinc** on iron or steel, which protects even if the coat is broken; **electroplating**, in which an electric current deposits a thin layer of another metal from a solution, such as chromium on taps or tin on iron food cans (tin is less reactive than iron); **anodising**, a **thick oxide layer** on **aluminium**; and **alloys** such as stainless steel.",
      table: {
        columns: ["Process", "What happens", "Example"],
        rows: [
          {
            cells: ["Rusting", "Iron + oxygen + water form iron oxide; slow, exothermic, not reversible", "An iron gate in the rainy season"],
            pyqExampleId: "3552cee1-0055-42f8-99fa-f1baaf98bdad",
            noteAmber: "Paper II, January 2024: rusting is a chemical reaction, exothermic and possible at room temperature, but not reversible.",
          },
          { cells: ["Tarnishing of silver", "Silver reacts with hydrogen sulphide in air; black silver sulphide forms", "Silver anklets and coins"] },
          { cells: ["Green coat on copper", "Copper reacts with moist air; basic copper carbonate forms", "Old copper vessels"] },
          { cells: ["Galvanisation", "A thin layer of zinc covers iron or steel", "Iron pipes and roofing sheets"] },
          { cells: ["Electroplating", "An electric current deposits a thin metal layer from a solution", "Chromium on taps, tin on food cans"] },
          {
            cells: ["Anodising", "A thick protective oxide layer forms on aluminium", "Aluminium utensils and window frames"],
            pyqExampleId: "5188cb92-f4f5-49bb-9468-c8de01396def",
            noteAmber: "Paper II, 7 February 2026: anodising is for aluminium; zinc on iron is galvanisation.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Iron nail 1 is placed in boiled water with a layer of oil on top. Iron nail 2 is placed in a little tap water in an open test tube. After a week, which nail has rusted, and why?",
        steps: [
          "Boiling removes the air dissolved in the water, and the oil stops fresh air entering: nail 1 has water but no air.",
          "Nail 2 has both water and air.",
          "Rusting needs both oxygen and water.",
        ],
        answer: "Only nail 2 rusts",
      },
      practiceSet: [
        { prompt: "Why do iron grills rust faster in coastal towns?", answer: "The air there is humid and carries salt, which speeds up rusting." },
        { prompt: "Which metal is coated on iron in galvanisation?", answer: "Zinc" },
        { prompt: "What forms the green coat on a copper vessel left in moist air?", answer: "Basic copper carbonate" },
        { prompt: "Why are food cans made of iron coated with tin?", answer: "Tin is less reactive than iron, so the food does not touch the iron and is kept from spoiling." },
      ],
      pyqExampleId: "1d863041-62ae-463c-8bcc-85e47f8fe42c",
      traps: [
        {
          title: "Rust does not turn back into iron",
          body: "Rusting is a chemical change that is not reversible. A statement calling it reversible is false.",
        },
        {
          title: "Silver blackens because of sulphur",
          body: "Silver hardly reacts with oxygen. The black layer is silver sulphide, formed with hydrogen sulphide in the air.",
        },
        {
          title: "Anodising is not galvanisation",
          body: "Anodising builds a thick oxide layer on aluminium. Coating iron with zinc is galvanisation. A Reason that mixes them is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2smama-combustion",
      name: "Combustion, flames and the safety match",
      intuition:
        "Fire needs three things: a fuel, air and enough heat. A flame is burning vapour, so only fuels that turn into vapour give a flame, and the flame is hottest where it gets the most air.",
      definition:
        "- **Combustion** is a chemical process in which a substance reacts with **oxygen** and gives out **heat**, often with light. It needs a **fuel**, **air (oxygen)** and heating to the **ignition temperature**. Removing any one puts the fire out.\n" +
        "- Kinds: **rapid** combustion (gas at a stove lit by a match), **spontaneous** combustion (phosphorus catches fire in air at room temperature) and **explosion** (crackers).\n" +
        "- Only substances that **vaporise while burning** give a **flame**: wax and kerosene rise up the wick, vaporise and burn with a flame. Charcoal does not vaporise, so it only **glows**.\n" +
        "- The **colour** of a flame depends on the **fuel** and the **oxygen supply**. Magnesium burns with a dazzling white flame. A candle or gas flame with enough air burns blue; with too little air it is yellow and sooty, a sign of incomplete combustion, which can also give poisonous carbon monoxide.\n" +
        "- **The safety match**: the head carries **antimony trisulphide and potassium chlorate**; the rubbing surface of the box carries **powdered glass and a little red phosphorus**. Striking turns some red phosphorus into white phosphorus, which lights the head. White phosphorus itself is not used, because it is dangerous.\n" +
        "- Water must not be used on fires in electrical equipment or oil; carbon dioxide is used instead.",
      table: {
        columns: ["Zone of a candle flame", "What happens there", "Heat"],
        rows: [
          { cells: ["Innermost dark zone", "Unburnt wax vapour; no burning", "Least hot"] },
          { cells: ["Middle luminous (yellow) zone", "Partial combustion; unburnt carbon particles glow", "Moderately hot"] },
          { cells: ["Outer non-luminous (blue) zone", "Complete combustion", "Hottest"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A goldsmith blows air through a thin metal pipe onto a flame to melt gold and silver. Which zone of the flame does he use, and why?",
        steps: [
          "Complete combustion happens in the outer, non-luminous zone.",
          "Complete combustion gives the most heat, so that zone is the hottest.",
        ],
        answer: "The outermost zone, because it is the hottest",
      },
      practiceSet: [
        { prompt: "Name the three things needed for combustion.", answer: "A fuel, air (oxygen) and heating to the ignition temperature" },
        { prompt: "Why does charcoal glow but not burn with a flame?", answer: "It does not vaporise while burning." },
        { prompt: "Why is white phosphorus not used in matches today?", answer: "It catches fire in air on its own and is dangerous." },
        { prompt: "A gas burner gives a yellow, sooty flame. What is wrong?", answer: "Too little air reaches it, so combustion is incomplete." },
      ],
      pyqExampleId: "7fc618d2-0e0b-4456-83b0-bb9bcaa75449",
      traps: [
        {
          title: "The bright zone is not the hottest",
          body: "The yellow, luminous zone looks the brightest, but the outer non-luminous zone is the hottest. The middle and outer zones are not at the same temperature.",
        },
        {
          title: "Red phosphorus is on the box",
          body: "The rubbing surface has powdered glass and red phosphorus; the head has antimony trisulphide and potassium chlorate. White phosphorus is on neither.",
        },
        {
          title: "Vapour, not state, makes a flame",
          body: "A solid that vaporises on burning (wax) gives a flame; a liquid that does not vaporise does not. Look at the vapour column of a table, not the state.",
        },
        {
          title: "The surroundings do not colour a flame",
          body: "Flame colour depends on the fuel and on how much oxygen it gets. The temperature of the room around it does not decide the colour.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2smama-fibres",
      name: "Fibres and plastics",
      intuition:
        "Fibres come from plants, animals or factories. Wool goes through a fixed order of steps from sheep to yarn. Plastics split into two kinds: those that soften again on heating and those that never do.",
      definition:
        "- **Natural fibres** come from plants (cotton, jute) or animals: **wool** from the fleece of sheep, goat, yak, camel, llama and alpaca, and **silk** from the cocoons of the silkworm.\n" +
        "- **Wool, from fleece to yarn**: **shearing** (removing the fleece with a thin layer of skin, usually in hot weather), **scouring** (washing it in tanks to remove grease, dust and dirt), **sorting** (separating hair of different textures), **picking out burrs** (small fluffy fibres), **dyeing**, then straightening, combing and rolling into yarn.\n" +
        "- **Synthetic (man-made) fibres** are made from chemicals; each is a long chain of small units (a polymer). **Rayon** (artificial silk) is made by treating **wood pulp** chemically, so it is man-made from a natural raw material. **Nylon** is very strong. **Polyester** does not wrinkle easily. **Acrylic** looks like wool and costs less.\n" +
        "- **Thermoplastics** soften on heating and can be reshaped: polythene and **PVC**, used for carry bags, containers, pipes and toys.\n" +
        "- **Thermosetting plastics**, once moulded, do not soften on heating: **Bakelite**, a poor conductor of heat and electricity, used for electrical switches and utensil handles, and **melamine**, which resists fire and heat, used for kitchenware and floor tiles.\n" +
        "- Plastics do not break down easily in nature, so we should reduce, reuse and recycle them.",
      table: {
        columns: ["Material", "Type", "Made from or property", "Used for"],
        rows: [
          {
            cells: ["Rayon", "Man-made (artificial silk)", "Wood pulp treated with chemicals", "Clothes, bed sheets, carpets"],
            pyqExampleId: "4d0f5fb1-eee8-4f96-8f1f-41bec32da147",
            noteAmber: "Paper II, January 2024: rayon counts as a synthetic fibre, yet it is made from a natural raw material.",
          },
          { cells: ["Nylon", "Synthetic fibre", "Very strong", "Ropes, parachutes, toothbrush bristles"] },
          { cells: ["Polyester", "Synthetic fibre", "Does not wrinkle easily", "Dress material"] },
          { cells: ["Acrylic", "Synthetic fibre", "Looks like wool, cheaper", "Sweaters, shawls"] },
          { cells: ["Polythene, PVC", "Thermoplastic", "Softens on heating, can be reshaped", "Carry bags, containers, pipes, toys"] },
          {
            cells: ["Bakelite", "Thermosetting plastic", "Does not soften; poor conductor of heat and electricity", "Electrical switches, utensil handles"],
            pyqExampleId: "fc3d53cb-dd84-4161-932d-a4f46c132be5",
            noteAmber: "Paper II, 15 December 2024: Bakelite is thermosetting and used for switches; PVC is a thermoplastic used for containers.",
          },
          { cells: ["Melamine", "Thermosetting plastic", "Resists fire and heat", "Kitchenware, floor tiles"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A frying pan has a plastic handle, and a water bucket is also made of plastic. Which kind of plastic suits each, and why?",
        steps: [
          "The handle gets hot, so its plastic must not soften on heating and must not conduct heat: a thermosetting plastic such as Bakelite.",
          "A bucket is never heated and is moulded easily from plastic that softens on heating: a thermoplastic.",
        ],
        answer: "Handle: thermosetting plastic (Bakelite); bucket: thermoplastic",
      },
      practiceSet: [
        { prompt: "Why is rayon called artificial silk?", answer: "It looks and feels like silk but is made by people from wood pulp." },
        { prompt: "Name two animals other than sheep that give wool.", answer: "Any two of: goat, yak, camel, llama, alpaca" },
        { prompt: "Which fibre is used for parachutes and climbing ropes?", answer: "Nylon" },
        { prompt: "Can a broken Bakelite switch be melted and moulded again?", answer: "No: Bakelite is thermosetting and does not soften on heating." },
      ],
      pyqExampleId: "53856e31-40cc-4d5a-800a-96728ba7e463",
      traps: [
        {
          title: "Shearing comes first",
          body: "The fleece is sheared off first and only then scoured (washed). 'Shearing is done after scouring' is wrong; sorting, picking burrs and dyeing follow in that order.",
        },
        {
          title: "Rayon is man-made from a natural source",
          body: "Rayon is grouped with synthetic fibres, but it is not made without natural raw material: it comes from wood pulp.",
        },
        {
          title: "Do not swap the two plastics",
          body: "Bakelite (switches, handles) is thermosetting; PVC (containers, pipes) is a thermoplastic. An option that reverses them is wrong.",
        },
      ],
    },
  ],
};
