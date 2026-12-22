import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EE_NUTRIENT_CYCLES_NOTE: SubtopicNote = {
  subtopicName: "Nutrient Cycles",
  title: "Nutrient Cycles: Gaseous and Sedimentary, Carbon and Phosphorus",
  oneLineDefinition:
    "Gaseous and sedimentary cycles and their reservoirs, the processes that run the carbon cycle, carbon sinks and carbonates, and how the phosphorus cycle differs from the carbon cycle.",
  whyItMatters:
    "10 questions, all EASY: one from 2025 and nine from the 2026 shifts. Phosphorus is asked most, four times, always as a pair of statements or the false one: rock as its reservoir (21 April Shift II), the two differences from carbon (22 April Shift I and 24 April Shift I) and its role as a limiting factor (24 April Shift II). Carbon sinks come up three times (2025, 22 April Shift II, 25 April Shift II) and calcium and magnesium carbonates once (26 April Shift I). The other two ask which cycle is sedimentary and which process plays no part in nutrient cycling.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbeenu-types",
      name: "Gaseous and sedimentary cycles",
      intuition:
        "Nutrients are never used up; they go round and round between living things and their surroundings. Each nutrient has a big store it returns to. For some the store is the air, for others the rock of the earth's crust. Which store a nutrient uses decides the type of its cycle.",
      definition:
        "Nutrient cycling:\n" +
        "- The movement of nutrient elements through the components of an ecosystem is **nutrient cycling**, also called the **biogeochemical cycle**. Elements pass from the abiotic world to the biotic world and back, and are **never lost** from the ecosystem.\n" +
        "- The **reservoir** of a cycle makes up any deficit caused by an imbalance between influx and efflux.\n\n" +
        "Two types:\n" +
        "- **Gaseous** cycles have the **atmosphere** as reservoir: carbon and nitrogen.\n" +
        "- **Sedimentary** cycles have the **earth's crust** as reservoir: phosphorus.\n\n" +
        "The processes:\n" +
        "- The carbon cycle is run by **photosynthesis, respiration, decomposition, sedimentation and combustion**. Each of these moves the element between living and non living parts.\n" +
        "- **Evaporation** moves water only, so it plays no part in cycling nutrients.",
      table: {
        columns: ["Type of cycle", "Reservoir", "Examples"],
        rows: [
          { cells: ["Gaseous", "Atmosphere", "Carbon, nitrogen"] },
          { cells: ["Sedimentary", "Earth's crust (rock)", "Phosphorus"] },
        ],
      },
      pyqExampleId: "9bc4cf9b-061c-41cf-bb5e-e192d1e8f718",
      selfCheckExample: {
        prompt: "A nutrient is drawn from the air by plants and returned to the air by the respiration of animals. Which type of cycle does it follow, and name one nutrient of that type.",
        steps: [
          "Its main store is the atmosphere.",
          "Cycles with the atmosphere as reservoir are gaseous.",
        ],
        answer: "A gaseous cycle; carbon (or nitrogen) is an example.",
      },
      practiceSet: [
        { prompt: "Give another name for nutrient cycling.", answer: "Biogeochemical cycle" },
        { prompt: "What is the reservoir of a sedimentary cycle?", answer: "The earth's crust" },
        { prompt: "Name the five processes that run the carbon cycle.", answer: "Photosynthesis, respiration, decomposition, sedimentation and combustion" },
        { prompt: "What is the job of the reservoir in a nutrient cycle?", answer: "To meet the deficit caused by an imbalance in the rates of influx and efflux" },
      ],
      traps: [
        {
          title: "Nitrogen and carbon are gaseous",
          body: "Of carbon, nitrogen, phosphorus and oxygen, only **phosphorus** has rock as its store, so it is the **sedimentary** cycle.",
        },
        {
          title: "Evaporation moves water, not nutrients",
          body: "Photosynthesis, respiration and decomposition all shift nutrients between the living and non living. In a NOT stem, **evaporation** is the odd one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbeenu-carbon",
      name: "The carbon cycle and carbon sinks",
      intuition:
        "Carbon is the backbone of every living molecule, and it keeps moving: from the air into leaves, into the animals that eat them, and back to the air with every breath and every rotting log. Some carbon gets locked away for millions of years in coal, oil and rock. Burning fuel unlocks it in a hurry.",
      definition:
        "How carbon moves:\n" +
        "- Carbon makes up **49% of the dry weight** of organisms, and **71%** of the world's carbon is dissolved in the **oceans**, which regulate the CO₂ of the air.\n" +
        "- Air to plants by **photosynthesis**; plants to animals through **food chains**; back to the air by **respiration** and by **decomposers** working on dead matter and wastes.\n" +
        "- **Burning** wood, forest fires, combustion of fossil fuel and volcanic activity add more CO₂.\n" +
        "- Oceans absorb CO₂ from the air. Part of the carbon dissolved in sea water is lost to **sediments** and removed from circulation.\n\n" +
        "Sinks:\n" +
        "- Carbon in **rocks and fossil fuels** (oil, coal, natural gas) has been out of the cycle for a long time. These long term storage places are **sinks**. Burning fossil fuel returns their carbon to the air as CO₂.\n" +
        "- Each year **5.5 billion tons** of carbon is released by burning fossil fuels; **3.3 billion tons** of it stays in the air. Most of the rest dissolves in sea water and is laid down as **calcium or magnesium carbonate**, the stuff of marine shells.\n\n" +
        "People:\n" +
        "- **Rapid deforestation** and **massive burning of fossil fuels** have greatly raised the release of CO₂ and changed the carbon cycle.",
      table: {
        columns: ["Fact", "Figure or place"],
        rows: [
          { cells: ["Carbon in the dry weight of organisms", "49%"] },
          { cells: ["World carbon dissolved in the oceans", "71%"] },
          {
            cells: ["Long term carbon stores (sinks)", "Rocks and fossil fuels"],
            noteAmber: "22 April Shift II and 25 April Shift II both asked the name of these stores, with source, sediments and sea bed among the options.",
            pyqExampleId: "09c1fbcc-7db2-4749-b3ba-7724b0c58345",
          },
          { cells: ["Carbon released each year by burning fossil fuels", "5.5 billion tons, 3.3 billion of it staying in the air"] },
          {
            cells: ["Human activities that changed the cycle", "Deforestation and burning fossil fuels"],
            pyqExampleId: "66a3acde-b967-4ed6-9539-c15092e467e5",
          },
        ],
      },
      pyqExampleId: "0f9f4bf6-8769-4872-87ac-19874f61cb65",
      selfCheckExample: {
        prompt: "Coal is burnt in a power plant. Where was its carbon held before burning, and where does most of it go first?",
        steps: [
          "Coal is a fossil fuel, a long term store of carbon.",
          "Burning fossil fuel releases carbon quickly as carbon dioxide.",
        ],
        answer: "It was in a sink; most of it enters the atmosphere first as CO₂.",
      },
      practiceSet: [
        { prompt: "What share of the dry weight of organisms is carbon?", answer: "49%" },
        { prompt: "Where is most of the world's carbon found?", answer: "Dissolved in the oceans (71%)" },
        { prompt: "Of the carbon released each year by burning fossil fuels, how much stays in the atmosphere?", answer: "3.3 billion tons of the 5.5 billion tons" },
        { prompt: "Name two ways other than respiration that release CO₂ into the air.", answer: "Any two of burning wood, forest fires, fossil fuel combustion and volcanic activity" },
      ],
      traps: [
        {
          title: "A sink stores, it does not supply",
          body: "Long term stores of carbon such as fossil fuels are **sinks**. Source, atmosphere and sea bed are the distractors.",
        },
        {
          title: "Calcium and magnesium carbonates",
          body: "Carbon settling in the sea is laid down as carbonates of **calcium and magnesium**, as in shells. Sodium and potassium carbonates, carbohydrate and carbonic acid are wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbeenu-phosphorus",
      name: "The phosphorus cycle against the carbon cycle",
      intuition:
        "Phosphorus does not travel through the air the way carbon does. It sits in rock, leaks out slowly as the rock weathers, passes through plants and animals and returns to the soil when they rot. Because so little is free at any time, it is usually what holds plant growth back.",
      definition:
        "Why living things need it:\n" +
        "- Phosphorus is a major part of **biological membranes, nucleic acids** and the **cellular energy transfer** systems. Many animals need large amounts for **shells, bones, hooves and teeth**.\n\n" +
        "The cycle:\n" +
        "- The cyclic movement of phosphorus through hydrosphere, lithosphere and biosphere. Its **natural reservoir is rock**, holding phosphorus as **phosphates**.\n" +
        "- Weathering dissolves tiny amounts into the soil solution; **roots** absorb them; animals get phosphorus from plants.\n" +
        "- **Phosphate solubilising bacteria** decompose wastes and dead bodies and release the phosphorus.\n" +
        "- Unlike carbon, there is **no respiratory release** of phosphorus into the air.\n\n" +
        "Limiting factor and eutrophication:\n" +
        "- Phosphorus is always in **short supply**, so it acts as a **limiting factor for plant growth**.\n" +
        "- A sudden influx of phosphate in **agricultural runoff** or industrial effluents causes **eutrophication**: an overgrowth of algae that kills or harms aquatic life.",
      table: {
        columns: ["Point", "Carbon cycle", "Phosphorus cycle"],
        rows: [
          { cells: ["Type", "Gaseous", "Sedimentary"] },
          {
            cells: ["Reservoir", "Atmosphere", "Rock (phosphates)"],
            noteAmber: "21 April Shift II asked for the incorrect statement: the natural reservoir is the ocean.",
            pyqExampleId: "f174e294-e00b-4fce-8be8-bd38253fb37b",
          },
          {
            cells: ["Input through rainfall", "Large", "Much smaller than carbon"],
            pyqExampleId: "4cd196c3-e922-493e-94c6-e391b7b18055",
          },
          {
            cells: ["Exchange between organisms and environment", "Large, including release by respiration", "Negligible; no respiratory release"],
            noteAmber: "24 April Shift I gave both differences the wrong way round, so both statements were incorrect.",
            pyqExampleId: "b4c21216-f42c-4a94-a249-20cb45b04d2d",
          },
          { cells: ["Limiting factor for plants", "Not in short supply", "Yes, always in short supply"] },
        ],
      },
      pyqExampleId: "a944ccc5-2412-405a-afa3-4eb9b0f67f44",
      selfCheckExample: {
        prompt: "An animal bone lies buried in moist soil. Trace how its phosphorus can reach the roots of a nearby plant.",
        steps: [
          "The bone is a dead remain, so decomposers act on it.",
          "Phosphate solubilising bacteria release its phosphorus as phosphate into the soil solution.",
          "Roots absorb phosphate from the soil solution.",
        ],
        answer: "Phosphate solubilising bacteria free the phosphate into the soil solution, and the roots take it up.",
      },
      practiceSet: [
        { prompt: "Name three cell parts or systems that contain phosphorus.", answer: "Biological membranes, nucleic acids and the cellular energy transfer systems" },
        { prompt: "In what form does rock hold phosphorus?", answer: "As phosphates" },
        { prompt: "Which bacteria release phosphorus from dead organisms?", answer: "Phosphate solubilising bacteria" },
        { prompt: "Is phosphorus released into the atmosphere by respiration, as carbon is?", answer: "No, there is no respiratory release of phosphorus" },
      ],
      traps: [
        {
          title: "Rock, not ocean",
          body: "The natural reservoir of phosphorus is **rock**. The ocean is the big carbon store, which is why \"ocean\" is the incorrect statement about phosphorus.",
        },
        {
          title: "Both differences point the same way",
          body: "Phosphorus has the **smaller** rainfall input **and** the **negligible** exchange with organisms. Any statement making phosphorus the bigger one, or carbon the smaller one, is false.",
        },
        {
          title: "Phosphorus does limit growth",
          body: "Because it is always scarce, phosphorus **is** a limiting factor for plants. A statement that it is not is the false one.",
        },
      ],
    },
  ],
};
