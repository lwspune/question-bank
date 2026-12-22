import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_MN_EXTRACTION_NOTE: SubtopicNote = {
  subtopicName: "Occurrence and Extraction of Metals",
  title: "Minerals, Ores, Extraction and Electrolysis",
  oneLineDefinition:
    "Metals come from minerals in the earth's crust; an ore is a mineral that pays to work, and the way a metal is taken out of it depends on how high the metal stands in the reactivity series.",
  whyItMatters:
    "8 questions, the most written answers in the chapter (five). In 2024 the paper asked what an ore is, the steps of extracting a metal and, in an MCQ, the metal of malachite. In 2025 it asked to define ores and the name of the impurities in an ore. In 2026 it asked what minerals are, what electrolysis is, and the ore of mercury.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btsmn-mineral-ore",
      name: "Minerals, ores and gangue",
      intuition:
        "Every ore is a mineral, but not every mineral is worth digging up. A rock with only a trace of a metal is a mineral; one with so much metal that extracting it earns money is an ore. The soil and sand that come out with it are the waste, the gangue.",
      definition:
        "- The **earth's crust** is the main source of metals; seawater also holds salts such as sodium chloride and magnesium chloride.\n" +
        "- **Minerals:** the elements or compounds that **occur naturally in the earth's crust**.\n" +
        "- **Ores:** minerals that contain a high percentage of a metal, from which the metal can be **extracted profitably**.\n" +
        "- **Gangue:** the **impurities** such as soil and sand mixed with a mined ore. It is removed first (enrichment of the ore).\n" +
        "- Metals at the **bottom** of the reactivity series (gold, silver, platinum, and copper in part) are often found **free**; the others occur as **oxides, sulphides or carbonates**.",
      authoredExample: {
        prompt: "\"All ores are minerals, but all minerals are not ores.\" Explain this statement.",
        steps: [
          "A mineral is any element or compound found naturally in the earth's crust.",
          "An ore is a mineral that holds enough metal for the metal to be extracted at a profit.",
          "So an ore is always a mineral, but a mineral with too little metal is not an ore.",
        ],
        answer: "An ore is a mineral from which a metal can be extracted profitably; minerals with too little metal are not ores",
      },
      selfCheckExample: {
        prompt: "Why must the gangue be removed before a metal is extracted from its ore?",
        steps: [
          "Gangue is the soil, sand and rock mixed with the ore.",
          "If it is left in, much heat and chemicals are wasted on useless material and the metal comes out impure.",
        ],
        answer: "Removing it enriches the ore, so the metal is extracted cheaply and in a purer form",
      },
      practiceSet: [
        { prompt: "What is the main source of metals?", answer: "The earth's crust" },
        { prompt: "Name two metals found in the free state.", answer: "Gold and silver (also platinum)" },
        { prompt: "In what forms are moderately reactive metals usually found in nature?", answer: "As oxides, sulphides or carbonates" },
      ],
      pyqExampleId: "927310fe-3015-4a50-8358-b9b071bf034d",
      traps: [
        {
          title: "Gangue called slag",
          body: "Gangue is the soil and sand in the ore as it is mined. Slag is a different substance, formed later in a furnace. The impurities in an ore are gangue.",
        },
        {
          title: "An ore defined as any mineral",
          body: "The word that earns the mark is \"profitably\". An ore is a mineral from which the metal can be extracted with profit.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsmn-ore-names",
      name: "Common ores and their metals",
      intuition:
        "MCQs on ores are pure memory: the paper gives an ore's name and four metals. Learn each ore with its metal and its formula, and the formula itself reminds you of the metal.",
      definition:
        "- Each ore's **formula contains its metal**: HgS has mercury, ZnS zinc, Fe₂O₃ iron.\n" +
        "- **Iron** has two common ores in MCQs (haematite and magnetite); **copper** has two as well (malachite and copper glance).\n" +
        "- In a written answer on ores, give the ore's name, the metal and, if you know it, the formula.",
      table: {
        columns: ["Ore", "Formula", "Metal"],
        rows: [
          { cells: ["Bauxite", "Al₂O₃·2H₂O", "Aluminium"] },
          { cells: ["Haematite", "Fe₂O₃", "Iron"] },
          { cells: ["Magnetite", "Fe₃O₄", "Iron"] },
          {
            cells: ["Cinnabar", "HgS", "Mercury"],
            noteAmber: "Board 2026 asked the ore of mercury.",
          },
          { cells: ["Zinc blende", "ZnS", "Zinc"] },
          {
            cells: ["Malachite", "CuCO₃·Cu(OH)₂", "Copper"],
            noteAmber: "Board 2024 asked the metal of malachite.",
          },
          { cells: ["Copper glance", "Cu₂S", "Copper"] },
          { cells: ["Rock salt", "NaCl", "Sodium"] },
        ],
      },
      practiceSet: [
        { prompt: "Bauxite is an ore of which metal?", answer: "Aluminium" },
        { prompt: "Name an ore of zinc and give its formula.", answer: "Zinc blende, ZnS" },
        { prompt: "Haematite and magnetite are ores of which metal?", answer: "Iron" },
      ],
      pyqExampleId: "d0c08d53-2e41-4f90-b2d1-7945bf8af834",
      traps: [
        {
          title: "Magnetite as a magnesium ore",
          body: "The name sounds like magnesium, but magnetite (Fe₃O₄) is an ore of iron. Read the formula, not the sound of the name.",
        },
        {
          title: "Bauxite for mercury",
          body: "Bauxite is the ore of aluminium. Mercury's ore is cinnabar, HgS.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btsmn-three-routes",
      name: "Steps of extraction, by reactivity",
      intuition:
        "Pulling a metal out of its compound is like separating two friends. A weakly held metal lets go with heat alone; a moderately held one needs carbon to take the oxygen away; a strongly held one needs electricity.",
      definition:
        "- **Step 1, concentration (enrichment):** remove the gangue.\n" +
        "- **Step 2, conversion to oxide** (for metals in the middle of the series):\n" +
        "- **Roasting:** a **sulphide** ore is heated strongly in **excess air**.\n" +
        "- **Calcination:** a **carbonate** ore is heated strongly in **limited air**.\n" +
        "- **Step 3, reduction to metal:** metals **low** in the series (mercury, copper) by **heating alone**; metals in the **middle** (zinc, iron, lead) by heating the oxide with **carbon**, or with a more reactive metal such as aluminium (the thermite reaction); metals **high** in the series (sodium, magnesium, calcium, aluminium) by **electrolysis** of their molten compounds.\n" +
        "- **Step 4, refining:** the impure metal is purified, mostly by **electrolytic refining**.\n" +
        "- The thermite reaction gives so much heat that the iron formed is molten; it is used to join railway tracks and cracked machine parts.",
      formula: {
        label: "Thermite reaction",
        latex: "\\text{Fe}_2\\text{O}_3 + 2\\text{Al} \\rightarrow 2\\text{Fe} + \\text{Al}_2\\text{O}_3 + \\text{heat}",
      },
      authoredExample: {
        prompt: "How is mercury obtained from cinnabar? Write the equations.",
        steps: [
          "Mercury is low in the reactivity series, so heat alone is enough.",
          "Cinnabar is heated in air and changes to mercuric oxide: \\(2\\text{HgS} + 3\\text{O}_2 \\xrightarrow{\\text{heat}} 2\\text{HgO} + 2\\text{SO}_2\\). Check: Hg 2 = 2, S 2 = 2, O 6 = 6.",
          "On further heating the oxide gives mercury: \\(2\\text{HgO} \\xrightarrow{\\text{heat}} 2\\text{Hg} + \\text{O}_2\\). Check: Hg 2 = 2, O 2 = 2.",
        ],
        answer: "By heating alone: 2HgS + 3O₂ → 2HgO + 2SO₂, then 2HgO → 2Hg + O₂",
      },
      selfCheckExample: {
        prompt: "Why can sodium not be obtained by heating sodium oxide with carbon? How is it obtained?",
        steps: [
          "Sodium is very high in the reactivity series: it holds oxygen more strongly than carbon does.",
          "So carbon cannot take oxygen from sodium oxide.",
          "Sodium is obtained by electrolysis of molten sodium chloride.",
        ],
        answer: "Sodium is too reactive for carbon to reduce its oxide; it is extracted by electrolysis of molten sodium chloride",
      },
      practiceSet: [
        { prompt: "What is calcination?", answer: "Heating a carbonate ore strongly in limited air to change it into its oxide" },
        { prompt: "Which kind of ore is roasted?", answer: "A sulphide ore, heated strongly in excess air" },
        { prompt: "Give one use of the thermite reaction.", answer: "Joining railway tracks or cracked machine parts" },
      ],
      pyqExampleId: "fd279897-40f7-43b1-aa9f-bd131dcde6d3",
      traps: [
        {
          title: "Roasting and calcination swapped",
          body: "A sulphide ore is roasted (plenty of air); a carbonate ore is calcined (little air). Match the ore to the process before you write the equation.",
        },
        {
          title: "Steps written without equations",
          body: "A long answer on extraction earns its marks for each step with one example and its equation. Name a metal for every route.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btsmn-current-split",
      name: "Electrolysis: extraction and refining by current",
      intuition:
        "Melt common salt and pass a current through it. The positive sodium ions drift to the negative plate and become metal there, while chloride ions go to the positive plate and bubble off as chlorine gas. Electricity does the job carbon cannot.",
      definition:
        "- **Electrolysis:** the **decomposition of a compound**, molten or in solution, by **passing an electric current** through it.\n" +
        "- **Cathode** (negative electrode): **positive ions** (metal ions) move here and **gain electrons**, so the **metal** is deposited.\n" +
        "- **Anode** (positive electrode): **negative ions** move here and **lose electrons**.\n" +
        "- **Electrolytic reduction:** the very reactive metals (sodium, magnesium, calcium, aluminium) are extracted by electrolysis of their **molten chlorides or oxides**.\n" +
        "- **Electrolytic refining** of copper: **anode = impure copper**, **cathode = thin strip of pure copper**, **electrolyte = acidified copper sulphate solution**. Pure copper collects on the cathode; soluble impurities go into the solution and insoluble ones settle below the anode as **anode mud**.",
      formula: {
        label: "Electrolysis of molten sodium chloride",
        latex: "\\text{Cathode: } \\text{Na}^+ + e^- \\rightarrow \\text{Na};\\quad \\text{Anode: } 2\\text{Cl}^- \\rightarrow \\text{Cl}_2 + 2e^-",
      },
      authoredExample: {
        prompt: "Impure copper is to be purified by passing a current. Which plate is made of the impure copper, which of pure copper, and what liquid is used? Where does the pure metal collect, and what is anode mud?",
        steps: [
          "Anode: a block of impure copper.",
          "Cathode: a thin strip of pure copper.",
          "Electrolyte: acidified copper sulphate solution.",
          "When current passes, pure copper is deposited on the cathode, and an equal amount of copper dissolves from the anode.",
          "The insoluble impurities that settle at the bottom below the anode are the anode mud.",
        ],
        answer: "Anode impure copper, cathode pure copper strip, electrolyte acidified copper sulphate; pure copper collects on the cathode; anode mud is the insoluble impurity under the anode",
      },
      selfCheckExample: {
        prompt: "Why is aluminium extracted by electrolysis of molten aluminium oxide rather than by heating it with carbon?",
        steps: [
          "Aluminium is high in the reactivity series.",
          "Carbon cannot remove oxygen from the oxide of such a reactive metal.",
          "Only electrolysis can reduce it.",
        ],
        answer: "Aluminium is too reactive for carbon to reduce its oxide, so electrolysis is used",
      },
      practiceSet: [
        { prompt: "To which electrode do metal ions move during electrolysis?", answer: "The cathode (negative electrode)" },
        { prompt: "Name two metals refined by electrolysis.", answer: "Copper and zinc (also tin, nickel, silver, gold)" },
        { prompt: "Is the metal deposited at the anode or the cathode?", answer: "At the cathode" },
      ],
      pyqExampleId: "eb9b3449-6d7e-4688-a3d5-cb2d54c5e284",
      traps: [
        {
          title: "Pure copper as the anode",
          body: "In refining, the impure metal is the anode and the pure strip is the cathode. Swapping them is the commonest slip in this answer.",
        },
        {
          title: "Electrolysis of solid salt",
          body: "The compound must be molten or dissolved so its ions can move. A solid ionic compound does not conduct, so nothing happens.",
        },
      ],
    },
  ],
};
