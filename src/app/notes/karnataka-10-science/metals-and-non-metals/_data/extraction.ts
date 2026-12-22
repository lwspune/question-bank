import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_MN_EXTRACTION_NOTE: SubtopicNote = {
  subtopicName: "Occurrence and Extraction of Metals",
  title: "Extracting and Refining Metals",
  oneLineDefinition:
    "A metal's place in the reactivity series decides how it is taken out of its ore: middle metals are first turned into oxides by roasting or calcination and then reduced, and the impure metal is purified by electrolytic refining.",
  whyItMatters:
    "5 questions, one or two every year. Two are the labelled diagram of the electrolytic refining of copper (2024 with the electrolyte labelled, 2025 with the cathode and the impurities). The others asked how middle metals are extracted (2023), two differences between roasting and calcination (2026) and whether aluminium or copper reduces manganese oxide, with the reason (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktsmn-ore-to-oxide",
      name: "Metals in the middle of the reactivity series",
      intuition:
        "Zinc, iron and lead sit in the middle of the reactivity series. Nature holds them as sulphides or carbonates, which are hard to turn straight into metal. So the ore is first changed into an oxide, and the oxide is then stripped of its oxygen by carbon.",
      definition:
        "- **Middle metals:** iron, zinc, lead and copper. They usually occur as **sulphide or carbonate** ores.\n" +
        "- A metal is easier to get from its **oxide**, so the ore is changed into an oxide first.\n" +
        "- **Roasting:** a sulphide ore is heated strongly in **excess air**; sulphur dioxide is given off.\n" +
        "- **Calcination:** a carbonate ore is heated strongly in **limited air**; carbon dioxide is given off.\n" +
        "- **Reduction:** the oxide is heated with a reducing agent such as **carbon (coke)**, which takes away the oxygen and leaves the metal.\n" +
        "- Metals at the **top** of the series (sodium, magnesium, calcium, aluminium) hold oxygen more strongly than carbon does, so they are obtained by **electrolysis** of their molten chlorides or oxides instead.",
      formula: {
        label: "Zinc: roasting, calcination and reduction",
        latex: "2\\text{ZnS} + 3\\text{O}_2 \\rightarrow 2\\text{ZnO} + 2\\text{SO}_2;\\quad \\text{ZnCO}_3 \\rightarrow \\text{ZnO} + \\text{CO}_2;\\quad \\text{ZnO} + \\text{C} \\rightarrow \\text{Zn} + \\text{CO}",
      },
      authoredExample: {
        prompt: "Nickel, a metal of moderate reactivity, occurs as nickel sulphide, NiS. Name the two steps used to get nickel from it and write the equations.",
        steps: [
          "NiS is a sulphide ore, so it is roasted: heated strongly in excess air.",
          "\\(2\\text{NiS} + 3\\text{O}_2 \\rightarrow 2\\text{NiO} + 2\\text{SO}_2\\). Check: Ni 2 = 2, S 2 = 2, O 6 = 2 + 4.",
          "The oxide is reduced by heating with carbon: \\(\\text{NiO} + \\text{C} \\rightarrow \\text{Ni} + \\text{CO}\\). Check: Ni 1, O 1, C 1 on each side.",
        ],
        answer: "Roasting, 2NiS + 3O₂ → 2NiO + 2SO₂, then reduction, NiO + C → Ni + CO",
      },
      selfCheckExample: {
        prompt: "An ore of copper is copper carbonate, CuCO₃. Which process turns it into an oxide? Write the equation for it and for the reduction with carbon.",
        steps: [
          "A carbonate ore is calcined: heated strongly in limited air.",
          "\\(\\text{CuCO}_3 \\rightarrow \\text{CuO} + \\text{CO}_2\\). Check: Cu 1, C 1, O 3 = 1 + 2.",
          "Reduction: \\(\\text{CuO} + \\text{C} \\rightarrow \\text{Cu} + \\text{CO}\\).",
        ],
        answer: "Calcination, CuCO₃ → CuO + CO₂, then CuO + C → Cu + CO",
      },
      practiceSet: [
        { prompt: "Why are sulphide and carbonate ores changed into oxides before reduction?", answer: "A metal is easier to obtain from its oxide than from its sulphide or carbonate" },
        { prompt: "Why can carbon not be used to get sodium from its oxide?", answer: "Sodium holds oxygen more strongly than carbon does, so carbon cannot reduce its oxide; sodium is obtained by electrolysis" },
        { prompt: "What are the soil and sand mixed with a mined ore called?", answer: "Gangue" },
      ],
      pyqExampleId: "15f86c0d-a05d-43b8-bcf8-558d048d27e7",
      traps: [
        {
          title: "Stopping at the oxide",
          body: "\"How are middle metals extracted?\" has two stages. Roasting or calcination gives only the oxide; the answer must go on to reduction with carbon to reach the metal.",
        },
        {
          title: "Carbon for every metal",
          body: "Carbon reduces only the oxides of middle metals. Sodium, magnesium, calcium and aluminium are obtained by electrolysis, because carbon cannot take oxygen from them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsmn-roast-calcine",
      name: "Roasting and calcination compared",
      intuition:
        "Both are strong heating of an ore to make an oxide. The difference is which ore goes in and how much air is let in, and that decides the gas that comes out.",
      definition:
        "- **Roasting:** heating a **sulphide** ore strongly in **excess air**.\n" +
        "- **Calcination:** heating a **carbonate** ore strongly in **limited air**.\n" +
        "- Both give the metal oxide, which is then reduced.",
      table: {
        columns: ["Point", "Roasting", "Calcination"],
        rows: [
          { cells: ["Ore used", "Sulphide ore, such as ZnS", "Carbonate ore, such as ZnCO₃"] },
          { cells: ["Air supply", "Excess air", "Limited air"] },
          { cells: ["Gas given off", "Sulphur dioxide, SO₂", "Carbon dioxide, CO₂"] },
          { cells: ["Product", "Metal oxide", "Metal oxide"] },
        ],
      },
      practiceSet: [
        { prompt: "Which process gives off sulphur dioxide: roasting or calcination?", answer: "Roasting" },
        { prompt: "Name the process used for an ore of formula FeCO₃.", answer: "Calcination, since it is a carbonate" },
        { prompt: "In which process is the air supply limited?", answer: "Calcination" },
      ],
      pyqExampleId: "cc3e760c-5c09-4800-9c38-e7f960aca3ea",
      traps: [
        {
          title: "A difference with one side only",
          body: "\"Roasting uses excess air\" is half a difference. Write both sides in one line: roasting uses excess air, calcination uses limited air.",
        },
        {
          title: "Ore types swapped",
          body: "Roasting is for SULPHIDES (think of the S in SO₂ given off). Calcination is for CARBONATES (CO₂ given off).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktsmn-reducing-metal",
      name: "A reactive metal as the reducing agent",
      intuition:
        "Carbon is not the only thing that can pull oxygen away. A metal high in the reactivity series, such as aluminium, can take oxygen from the oxide of a less reactive metal. The reaction gives out so much heat that the freed metal comes out molten.",
      definition:
        "- A **more reactive metal** displaces a **less reactive metal** from its oxide. Sodium, calcium and aluminium are used this way as **reducing agents**.\n" +
        "- The reactions are **highly exothermic**: the metal formed is molten.\n" +
        "- **Thermit reaction:** iron(III) oxide with aluminium gives molten iron, used to join railway tracks and cracked machine parts.\n" +
        "- A **less reactive** metal (copper, for example) cannot reduce the oxide of a more reactive one.",
      formula: {
        label: "The thermit reaction",
        latex: "\\text{Fe}_2\\text{O}_3 + 2\\text{Al} \\rightarrow 2\\text{Fe} + \\text{Al}_2\\text{O}_3 + \\text{heat}",
      },
      authoredExample: {
        prompt: "Copper(II) oxide is heated with aluminium powder in one tube, and zinc oxide with copper powder in another. In which tube is a metal set free? Write the equation.",
        steps: [
          "Aluminium is above copper in the reactivity series, so it takes oxygen from copper(II) oxide.",
          "\\(3\\text{CuO} + 2\\text{Al} \\rightarrow 3\\text{Cu} + \\text{Al}_2\\text{O}_3\\). Check: Cu 3 = 3, O 3 = 3, Al 2 = 2.",
          "Copper is below zinc, so it cannot reduce zinc oxide: no reaction in the second tube.",
        ],
        answer: "Only in the first tube: 3CuO + 2Al → 3Cu + Al₂O₃",
      },
      selfCheckExample: {
        prompt: "In the thermit reaction, which substance is oxidised and which is reduced?",
        steps: [
          "Aluminium gains oxygen and becomes aluminium oxide: aluminium is oxidised.",
          "Iron(III) oxide loses oxygen and becomes iron: iron(III) oxide is reduced.",
        ],
        answer: "Aluminium is oxidised; iron(III) oxide is reduced",
      },
      practiceSet: [
        { prompt: "What is the thermit reaction used for?", answer: "Joining railway tracks and cracked machine parts" },
        { prompt: "Why does the metal come out molten in a reaction with aluminium?", answer: "The reaction is highly exothermic, so enough heat is given out to melt the metal" },
        { prompt: "Can iron reduce aluminium oxide?", answer: "No. Iron is less reactive than aluminium" },
      ],
      pyqExampleId: "063fc106-fe4c-47c6-a4c9-f7bbcb1486a2",
      traps: [
        {
          title: "An answer with no reason",
          body: "When asked which metal reduces an oxide and why, the reason is reactivity: the chosen metal must be MORE reactive than the metal in the oxide. Naming the metal alone earns half.",
        },
        {
          title: "Heat left out",
          body: "These displacement reactions are highly exothermic. Write \"+ heat\" on the product side; it is why the metal is produced molten.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsmn-refining-cell",
      name: "Electrolytic refining of copper",
      intuition:
        "Copper from the furnace is not pure enough for electric wires. In the refining tank, current carries copper atoms from a dirty block to a clean strip, one by one, and the rubbish is left behind at the bottom.",
      definition:
        "- **Anode:** a thick block of **impure copper**, joined to the positive terminal.\n" +
        "- **Cathode:** a thin strip of **pure copper**, joined to the negative terminal.\n" +
        "- **Electrolyte:** a solution of **acidified copper sulphate**.\n" +
        "- On passing current, copper from the anode **dissolves** into the electrolyte, and an equal amount of pure copper is **deposited** on the cathode.\n" +
        "- **Soluble impurities** stay in the solution; **insoluble impurities** settle below the anode as **anode mud**.\n" +
        "- The same method refines zinc, tin, nickel, silver and gold.",
      table: {
        columns: ["Part to label", "What it is", "What happens there"],
        rows: [
          { cells: ["Anode", "Thick block of impure copper (positive)", "Copper dissolves into the solution"], pyqExampleId: "06e39c6b-9e15-4fdd-be60-93e5ac3dc66f", noteAmber: "The 2024 paper asked the electrolyte to be labelled" },
          { cells: ["Cathode", "Thin strip of pure copper (negative)", "Pure copper is deposited"] },
          { cells: ["Electrolyte", "Acidified copper sulphate solution", "Carries copper ions from anode to cathode"] },
          { cells: ["Anode mud", "Insoluble impurities", "Settles at the bottom below the anode"] },
        ],
      },
      practiceSet: [
        { prompt: "In the electrolytic refining of silver, what is taken as the cathode?", answer: "A thin strip of pure silver" },
        { prompt: "Which electrode becomes thinner during refining?", answer: "The anode, the impure metal" },
        { prompt: "Where do the soluble impurities go?", answer: "Into the solution (the electrolyte)" },
      ],
      pyqExampleId: "4c69e665-e3f5-45a1-8cf7-cb8ae77c7093",
      traps: [
        {
          title: "Anode and cathode swapped",
          body: "The IMPURE block is the anode (positive); the PURE strip is the cathode (negative). Pure copper grows on the cathode.",
        },
        {
          title: "Anode mud drawn under the cathode",
          body: "The impurities fall from the anode, so draw and label the anode mud at the bottom directly below the anode.",
        },
      ],
    },
  ],
};
