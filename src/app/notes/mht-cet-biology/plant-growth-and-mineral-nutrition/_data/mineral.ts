import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PG_MINERAL_NOTE: SubtopicNote = {
  subtopicName: "Mineral Nutrition",
  title: "Mineral Nutrition: Macro and Micro Elements, Functions, Deficiency, Toxicity",
  oneLineDefinition:
    "Which elements a plant needs in large and in trace amounts, what each one does, the deficiency symptoms and how mobility decides where they show, and manganese toxicity.",
  whyItMatters:
    "13 questions, all from 2026. Four are on deficiency (match chlorosis, necrosis, mottling, abscission; brown heart; which element is not remobilised or is immobile), four on functions (element to job, molybdenum, phosphorus is not in the cell wall, plus a transamination equation), three on macro against micro and two on manganese toxicity. The element table below answers nearly all of them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpg-macro-micro",
      name: "Macroelements and microelements",
      intuition:
        "A plant needs some elements by the bucket and some by the pinch. The bucket ones (nitrogen, potassium, calcium, magnesium, sulphur, phosphorus) build its body. The pinch ones (zinc, copper, boron, manganese, molybdenum, chlorine) mostly help enzymes work. Exam questions ask you to sort them.",
      definition:
        "- Plants take **36 to 40 elements** from soil, air and water, in **ionic** form, mostly through the roots. **Carbon** comes from atmospheric CO₂, **hydrogen** from water, **oxygen** from air and water; these three are not mineral in origin. **Nitrogen** comes from the soil.\n" +
        "- The old **essential against non-essential** split is now obsolete. **Arnon and Stout (1939)** gave the criteria: an essential element is absolutely necessary for normal growth and reproduction, has a specific function that no other element can take over, and is directly involved in nutrition.\n" +
        "- **Macroelements** are needed in **large** amounts and play nutritive and structural roles: C, H, O, N, P, K, S, Ca, Mg.\n" +
        "- **Microelements (trace elements)** are needed in **traces** and act as catalysts (co-factors): the book lists **Zn, Cu, Al, Si, Mn, B, Mo, Cl**.\n" +
        "- **Liebig's law of minimum:** crop yield is set by the essential element present in the **minimum** quantity.",
      table: {
        columns: ["Group", "Amount needed", "Main role", "Elements"],
        rows: [
          { cells: ["Macroelements", "Large", "Nutritive and structural", "C, H, O, N, P, K, S, Ca, Mg"] },
          {
            cells: ["Microelements", "Traces", "Catalytic (co-factors)", "Zn, Cu, Al, Si, Mn, B, Mo, Cl"],
            noteAmber: "23 April 2026 Shift I: zinc, copper and silicon is the group with all three micro-elements.",
            pyqExampleId: "c17031b8-3c17-450a-8b8e-6b8577e682c9",
          },
        ],
      },
      pyqExampleId: "55ccc09e-b8bb-46dc-9a7c-a14845b0f5ad",
      selfCheckExample: {
        prompt: "Sort these into macro and micro: calcium, molybdenum, sulphur, chlorine, potassium, zinc.",
        steps: [
          "Calcium, sulphur and potassium are needed in large amounts: macro.",
          "Molybdenum, chlorine and zinc are needed in traces: micro.",
        ],
        answer: "Macro: calcium, sulphur, potassium. Micro: molybdenum, chlorine, zinc.",
      },
      practiceSet: [
        { prompt: "Which law says yield depends on the essential element present in the least amount?", answer: "Liebig's law of minimum" },
        { prompt: "From where does a plant get its carbon?", answer: "Atmospheric carbon dioxide" },
        { prompt: "Is magnesium a macro or a micro element?", answer: "Macro" },
        { prompt: "Who proposed the criteria of essentiality of elements?", answer: "Arnon and Stout (1939)" },
      ],
      traps: [
        {
          title: "Magnesium and sulphur are macro",
          body: "Magnesium is in chlorophyll and sounds 'small', so students call it a trace element. **Mg, S, Ca and K are all macro.** The trace ones are Zn, Cu, Mn, B, Mo, Cl (and Si, Al in the book).",
        },
        {
          title: "Check all three in a group",
          body: "In 'which group has all three micro-elements', one macro element spoils a group. Zn, Mg, K fails because of Mg and K; only a group with **no** macro member is right.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpg-functions",
      name: "What each element does",
      intuition:
        "Each element has one or two jobs the CET loves: magnesium sits in chlorophyll, calcium glues cell walls together, phosphorus is in every nucleic acid and in ATP, molybdenum serves nitrogen metabolism, chlorine helps release oxygen in photosynthesis. Hold one job per element and the matches fall out.",
      definition:
        "Roles of mineral elements in the book's table:\n\n" +
        "- **Nitrogen:** constituent of proteins, nucleic acids, vitamins, hormones, coenzymes, **ATP and chlorophyll**.\n" +
        "- **Phosphorus:** constituent of the **cell membrane**, certain proteins, **all nucleic acids** and nucleotides; needed for all **phosphorylation** reactions.\n" +
        "- **Potassium:** anion and cation balance, protein synthesis, **opening and closing of stomata**, turgidity, enzyme activation.\n" +
        "- **Calcium:** selective permeability of membranes; enzyme activation; **calcium pectate in the middle lamella**.\n" +
        "- **Magnesium:** enzymes of **phosphate metabolism**, **constituent of chlorophyll**, ribosome structure.\n" +
        "- **Sulphur:** certain proteins, vitamins (thiamine, biotin, CoA) and ferredoxin.\n" +
        "- **Iron:** ferredoxin and cytochrome; activates catalase; needed for chlorophyll synthesis.\n" +
        "- **Molybdenum:** activates enzymes of **nitrogen metabolism**.\n" +
        "- **Boron:** uptake and use of **Ca²⁺**, pollen germination, cell differentiation, carbohydrate translocation.\n" +
        "- **Copper:** activates certain enzymes. **Zinc:** carboxylases, carbonic anhydrase, dehydrogenases; needed for **auxin synthesis**.\n" +
        "- **Chlorine:** with Na⁺ and K⁺ sets solute concentration and ion balance; essential for **oxygen evolution in photosynthesis**.",
      table: {
        columns: ["Element", "Job the CET asks", "Second fact"],
        rows: [
          { cells: ["Nitrogen", "Constituent of proteins, vitamins, hormones, ATP, chlorophyll", "Deficiency: stunting, chlorosis"] },
          {
            cells: ["Phosphorus", "Phosphorylation reactions", "Constituent of cell membrane and all nucleic acids"],
            noteAmber: "24 April 2026 Shift I: phosphorus with cell wall is the incorrect match (calcium is in the middle lamella).",
            pyqExampleId: "49326594-9933-45f3-a8d5-254e776fa042",
          },
          { cells: ["Magnesium", "Constituent of chlorophyll", "Activates phosphate metabolism enzymes"] },
          { cells: ["Calcium", "Calcium pectate of the middle lamella", "Selective permeability of membranes"] },
          { cells: ["Copper", "Activates certain enzymes", "Deficiency: die-back of shoots"] },
          {
            cells: ["Molybdenum", "Activates enzymes of nitrogen metabolism", "Needed only in traces"],
            noteAmber: "23 April 2026 Shift II: molybdenum activates enzymes in nitrogen metabolism.",
            pyqExampleId: "5a8ea562-ac83-4f38-b7a9-7ef2bd361280",
          },
          { cells: ["Chlorine", "Oxygen evolution in photosynthesis", "Ion balance with Na⁺ and K⁺"] },
        ],
      },
      pyqExampleId: "56ce7422-5835-448b-8575-a68a37e2b8cd",
      selfCheckExample: {
        prompt: "Which element is needed both for the uptake of calcium ions and for pollen germination?",
        steps: [
          "The book gives boron the jobs of Ca²⁺ uptake and use, pollen germination, cell differentiation and carbohydrate translocation.",
        ],
        answer: "Boron.",
      },
      practiceSet: [
        { prompt: "Which element is needed for the synthesis of auxin?", answer: "Zinc" },
        { prompt: "Which element helps in opening and closing of stomata?", answer: "Potassium" },
        { prompt: "Name the element that is a constituent of chlorophyll and keeps ribosome structure.", answer: "Magnesium" },
        { prompt: "Which element is part of ferredoxin and cytochrome?", answer: "Iron" },
      ],
      traps: [
        {
          title: "Phosphorus is in the membrane, calcium in the wall",
          body: "Phosphorus is a constituent of the **cell membrane** and nucleic acids. The cell wall element is **calcium**, as calcium pectate. Pairing phosphorus with the cell wall is the wrong match.",
        },
        {
          title: "Chlorine for oxygen, copper for enzymes",
          body: "In the four-pair match, **chloride** goes with **oxygen evolution** in photosynthesis and **copper** with **activation of certain enzymes**. Swapping these two is the usual slip.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpg-deficiency",
      name: "Deficiency symptoms and mobility",
      intuition:
        "When an element runs short, the plant shows hunger signs. Where they show first tells you about the element: if the plant can pull it out of old leaves and send it to young ones, the old leaves suffer first; if it is locked in place, the young leaves suffer first.",
      definition:
        "- A visible change from normal structure and function is a **symptom** or **hunger sign**. The concentration below which growth is retarded is the **critical concentration**; below it the element is deficient.\n" +
        "- **Relatively immobile** elements (**sulphur, calcium**): symptoms appear first in **young** tissues.\n" +
        "- **Actively mobilised** elements (**nitrogen, magnesium, potassium**) are exported to young tissues, so symptoms appear first in **older** (senescent) leaves.\n" +
        "- Calcium is fixed in the wall as **calcium pectate**, which is why it is the classic element that is not remobilised.\n" +
        "- Symptoms: **stunting** (retarded growth, short condensed stem), **chlorosis** (yellowing from loss of chlorophyll), **necrosis** (local death of leaf tissue), **mottling** (green and non-green patches), **abscission** (premature fall of flowers, fruits and leaves).",
      table: {
        columns: ["Deficient element", "Symptom in the book"],
        rows: [
          {
            cells: ["Boron", "Brown heart disease"],
            noteAmber: "21 April 2026 Shift I: brown heart disease is due to boron deficiency.",
            pyqExampleId: "d5835a56-b2b2-4509-a6c3-75c36c52b081",
          },
          { cells: ["Copper", "Die-back of shoots"] },
          { cells: ["Zinc", "Malformed leaves"] },
          { cells: ["Potassium", "Yellow edges to leaves, premature death"] },
          { cells: ["Nitrogen", "Stunted growth, chlorosis"] },
          { cells: ["Phosphorus", "Poor growth, leaves dull green"] },
          {
            cells: ["Calcium", "Stunted growth; shows in young tissue first (not remobilised)"],
            noteAmber: "21 April 2026 Shift I: calcium is the ion that is not readily remobilised. 26 April 2026 Shift I: sulphur is relatively immobile.",
            pyqExampleId: "4b918a72-06d0-42a6-9a85-6deb6e67e088",
          },
        ],
      },
      pyqExampleId: "6da49996-6f23-4ec7-af7e-bf3a50b580b4",
      selfCheckExample: {
        prompt: "A plant's oldest leaves turn yellow first while its new leaves stay green. Is the missing element mobile or immobile, and which of nitrogen or calcium fits?",
        steps: [
          "Symptoms in old leaves first mean the element is moved out of them to the young leaves, so it is mobile.",
          "Nitrogen is actively mobilised; calcium is not.",
        ],
        answer: "A mobile element; nitrogen.",
      },
      practiceSet: [
        { prompt: "Why do calcium deficiency symptoms show first in young leaves?", answer: "Calcium is fixed in the wall as calcium pectate and is not remobilised from old leaves" },
        { prompt: "What is stunting?", answer: "Retarded growth, with a condensed and short stem" },
        { prompt: "In which tissues do symptoms of an immobile element appear first?", answer: "Young tissues" },
        { prompt: "What is the critical concentration of an element?", answer: "The concentration below which plant growth is retarded" },
      ],
      traps: [
        {
          title: "Chlorosis is yellowing, necrosis is death",
          body: "Both are leaf symptoms, so matches swap them. **Chlorosis: yellowing from loss of chlorophyll. Necrosis: local death of tissue.** Mottling is the patchy one; abscission is the falling one.",
        },
        {
          title: "Nitrogen, magnesium and potassium move; calcium and sulphur stay",
          body: "In 'which element is immobile', pick **calcium or sulphur**. Nitrogen, magnesium and potassium are mobile, so their symptoms start in old leaves.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpg-toxicity",
      name: "Toxicity of micronutrients: the manganese case",
      intuition:
        "Too much of a trace element can be as bad as too little. Excess manganese crowds out iron and magnesium at the root and stops calcium reaching the shoot tip, so a manganese-poisoned plant looks as if it lacks three other elements.",
      definition:
        "- A mineral ion concentration that **reduces the dry weight of tissues by 10%** is considered **toxic**.\n" +
        "- Toxicity of one element can inhibit the uptake of another. **Manganese competes with iron and magnesium for uptake** and **inhibits the translocation of calcium to the shoot apex**.\n" +
        "- So **Mn toxicity shows as deficiency symptoms of Ca, Mg and Fe**.\n" +
        "- When the toxic effect of one mineral is counterbalanced by another ion, it is called **antagonism**.",
      table: {
        columns: ["Step", "What excess manganese does", "Result"],
        rows: [
          {
            cells: ["At uptake", "Competes with iron and magnesium", "Fe and Mg deficiency symptoms"],
            noteAmber: "21 April 2026 Shift II: Mn competes with Fe and Mg for uptake and inhibits calcium translocation.",
            pyqExampleId: "0a812f24-0434-4da6-960a-8b9a314031de",
          },
          { cells: ["In transport", "Stops calcium moving to the shoot apex", "Ca deficiency symptoms"] },
        ],
      },
      pyqExampleId: "a6a4ed1c-3fc7-40b3-9b7a-00ea3eb8bb39",
      selfCheckExample: {
        prompt: "Tissue from a plant grown with extra copper weighs 270 g dry, against 300 g for a normal plant. Is the copper level toxic by the book's rule?",
        steps: [
          "The drop is 300 − 270 = 30 g.",
          "30 ÷ 300 = 0.1, a 10% fall in dry weight.",
          "A concentration that cuts dry weight by 10% is taken as toxic.",
        ],
        answer: "Yes, the dry weight fell by 10%, so the level counts as toxic.",
      },
      practiceSet: [
        { prompt: "What reduction in dry weight marks a mineral concentration as toxic?", answer: "10%" },
        { prompt: "Manganese toxicity shows deficiency symptoms of which three elements?", answer: "Calcium, magnesium and iron" },
        { prompt: "What is antagonism among mineral ions?", answer: "The toxic effect of one ion being counterbalanced by another ion" },
        { prompt: "Excess manganese blocks the movement of which element to the shoot apex?", answer: "Calcium" },
      ],
      traps: [
        {
          title: "Mn competes at uptake, but blocks calcium in transport",
          body: "The option 'Mn competes with Fe, Mg for translocation' looks right but is wrong. Manganese competes with Fe and Mg for **uptake**; it is **calcium's translocation** to the shoot apex that it inhibits.",
        },
        {
          title: "Not iron and calcium for uptake",
          body: "The pair it competes with for uptake is **iron and magnesium**. Calcium is the one held back later, so 'iron and calcium' is the trap option.",
        },
      ],
    },
  ],
};
