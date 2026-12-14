import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PG_MINERAL_NOTE: SubtopicNote = {
  subtopicName: "Mineral Nutrition",
  title: "Mineral Nutrition: Essential Elements, Deficiency Symptoms and Uptake",
  oneLineDefinition:
    "Essential elements and the criteria for them, macro and micro elements with their roles, deficiency symptoms such as chlorosis and necrosis, and how minerals are absorbed.",
  whyItMatters:
    "Ten questions, three from the board: deficiency symptoms of K, Mg and B (2025), four deficiency symptoms with the function of molybdenum, and chlorosis (both 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpg-elements",
      name: "Essential elements and their roles",
      intuition:
        "Plants make their own food but not their own elements. About 40 elements come in from soil, air and water, some in large amounts as building blocks and some in traces as enzyme helpers.",
      definition:
        "Plants use about **36 to 40** elements, absorbed from soil in **ionic** form. Carbon comes from atmospheric CO₂, hydrogen from water, oxygen from air and water; these three are not minerals in origin.\n\n" +
        "**Criteria of essentiality (Arnon and Stout, 1939):** the element must be absolutely necessary for normal growth and reproduction; its function must be specific and not replaceable by another element; it must be directly involved in the plant's nutrition.\n\n" +
        "- **Macroelements** (large amounts; structural and nutritive roles): C, H, O, N, P, K, S, Ca, Mg.\n" +
        "- **Microelements** (traces; catalytic roles as cofactors): Fe, Mn, Cu, Zn, B, Mo, Cl. The book lists Fe among the macroelements; most texts count it as a micronutrient.\n\n" +
        "**Liebig's law of minimum:** crop yield is set by the essential element present in the **least** amount.",
      table: {
        columns: ["Element", "Main role", "Deficiency symptom"],
        rows: [
          { cells: ["Nitrogen", "Proteins, nucleic acids, chlorophyll", "Stunted growth, chlorosis"], pyqExampleId: "9e4f7bf5-bed7-4a31-9d97-71e171af1faf" },
          { cells: ["Phosphorus", "Membranes, nucleic acids, ATP", "Poor growth, dull green leaves"] },
          { cells: ["Potassium", "Anion-cation balance, stomata, turgor", "Yellow leaf edges, premature death"] },
          { cells: ["Magnesium", "Constituent of chlorophyll", "Chlorosis"] },
          { cells: ["Zinc", "Enzymes for auxin (IAA) synthesis", "Malformed leaves"], pyqExampleId: "b8b185b8-879c-45f9-8ba1-f8a5701faf7a" },
          { cells: ["Boron", "Ca uptake, pollen germination", "Brown heart disease"] },
          { cells: ["Molybdenum", "Enzymes of nitrogen metabolism", "Slight retardation of growth"] },
          { cells: ["Copper", "Activates enzymes", "Die-back of shoots"] },
        ],
      },
      pyqExampleId: "52b71ea6-5600-415f-97e7-3b7f89ffcea3",
      selfCheckExample: {
        prompt: "Why does a magnesium-deficient leaf turn yellow?",
        steps: ["Magnesium is a constituent of chlorophyll.", "Without it, chlorophyll is not made."],
        answer: "Chlorophyll cannot form, so the leaf shows chlorosis.",
      },
      practiceSet: [
        { prompt: "Essential macroelements are made by the plant or absorbed from soil?", answer: "Absorbed from soil" },
        { prompt: "The function of zinc is ...", answer: "Biosynthesis of IAA (auxin)" },
        { prompt: "State Liebig's law of minimum.", answer: "Yield is determined by the essential element present in the minimum quantity" },
      ],
      traps: [
        {
          title: "Micro does not mean less important",
          body: "Microelements are needed in **traces** but are just as **essential**; without them the plant cannot complete its life cycle.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbpg-deficiency",
      name: "Deficiency symptoms",
      intuition:
        "A hungry plant shows it: yellow leaves, dead patches, stunted stems. Where the signs appear first, old leaves or young ones, tells you whether the element can move.",
      definition:
        "A **deficiency symptom (hunger sign)** is any visible deviation from normal structure and function. An element is deficient below its **critical concentration**.\n\n" +
        "- **Stunting:** growth retarded; stem short and condensed.\n" +
        "- **Chlorosis:** loss or non-development of chlorophyll, giving **yellow** leaves.\n" +
        "- **Necrosis:** localized **death of tissue** of leaves.\n" +
        "- **Mottling:** green and non-green patches on leaves.\n" +
        "- **Abscission:** premature fall of flowers, fruits and leaves.\n\n" +
        "**Where symptoms appear first:**\n" +
        "- **Mobile** elements (**N, Mg, K**) are moved to young tissues, so symptoms show first in **older leaves**.\n" +
        "- **Immobile** elements (**S, Ca**) cannot be moved, so symptoms show first in **young tissues**.\n\n" +
        "**Toxicity:** a concentration that reduces dry weight by 10% is toxic. Excess Mn competes with Fe and Mg and blocks Ca transport, producing their deficiency symptoms.",
      table: {
        columns: ["Symptom", "Meaning"],
        rows: [
          { cells: ["Chlorosis", "Yellowing from loss of chlorophyll"], pyqExampleId: "aa4fdfb0-5e50-4096-87b8-cfce32abebeb" },
          { cells: ["Necrosis", "Localized death of tissue"], pyqExampleId: "905bd962-d518-4c18-9a13-05ef88b4a84c" },
          { cells: ["Mottling", "Green and non-green patches"] },
          { cells: ["Stunting", "Retarded growth"], pyqExampleId: "00668dab-54be-40a1-ba2b-df87bb349404" },
        ],
      },
      pyqExampleId: "451110c1-4664-4c7f-a5e7-42445a13d089",
      selfCheckExample: {
        prompt: "A plant's older leaves turn yellow while its young leaves stay green. Is the missing element mobile or immobile?",
        steps: ["Symptoms in old leaves mean the element was moved out of them to the young leaves."],
        answer: "Mobile, such as nitrogen or magnesium.",
      },
      practiceSet: [
        { prompt: "Define chlorosis.", answer: "Loss or non-development of chlorophyll, giving yellow leaves" },
        { prompt: "Necrosis means ...", answer: "Death of tissue" },
        { prompt: "Give the deficiency symptom of potassium.", answer: "Yellow leaf edges and premature death" },
      ],
      traps: [
        {
          title: "Chlorosis yellow, necrosis dead",
          body: "**Chlorosis** = yellowing (tissue still alive). **Necrosis** = death of tissue.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbpg-uptake",
      name: "Absorption of minerals",
      intuition:
        "Most mineral ions are charged and cannot slip through a membrane on their own, so root cells pump them in, paying with ATP. A few drift in passively.",
      definition:
        "Mineral absorption is **independent** of water absorption.\n\n" +
        "- **Passive absorption:** ions move into the root by **diffusion**, from higher to lower concentration, without energy: by ion exchange, mass flow and **Donnan equilibrium** (fixed anions inside the cell attract extra cations).\n" +
        "- **Active absorption:** ions are taken up **against** the concentration gradient using **ATP** from respiration; it drops sharply when roots lack oxygen. **Carrier hypothesis** (Hoagland and Davis, 1923): membrane carrier proteins pump ions into the root cells.\n" +
        "- From the root hair the ions pass to the cortex and the **xylem**, travel up with the **transpiration stream**, are built into organic molecules and redistributed through the **phloem**.",
      table: {
        columns: ["Mode", "Energy", "Direction"],
        rows: [
          { cells: ["Passive", "None", "Along the concentration gradient"] },
          { cells: ["Active", "ATP from respiration", "Against the gradient"] },
          { cells: ["Upward transport", "Transpiration stream", "Through the xylem"], pyqExampleId: "10275d52-c6b8-4990-9ad3-f9f76dc7697c" },
        ],
      },
      pyqExampleId: "23a7dd88-3825-4d7a-a7a3-145c23d1ca8a",
      selfCheckExample: {
        prompt: "Roots in waterlogged soil absorb far fewer minerals. Why?",
        steps: ["Waterlogged soil has little oxygen.", "Without oxygen, respiration and ATP supply fall, and active uptake drops."],
        answer: "Active absorption needs ATP from aerobic respiration.",
      },
      practiceSet: [
        { prompt: "Who proposed the carrier hypothesis?", answer: "Hoagland and Davis (1923)" },
        { prompt: "The principal pathway of water translocation in angiosperms is ...", answer: "Xylem" },
      ],
      traps: [
        {
          title: "Most mineral uptake is active",
          body: "Charged ions cannot cross membranes freely, so **most** minerals are absorbed **actively**, with ATP.",
        },
      ],
    },
  ],
};
