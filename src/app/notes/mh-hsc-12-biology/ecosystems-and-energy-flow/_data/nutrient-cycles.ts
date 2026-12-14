import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_EE_NUTRIENT_CYCLES_NOTE: SubtopicNote = {
  subtopicName: "Nutrient Cycles",
  title: "Nutrient Cycles: Carbon and Phosphorus",
  oneLineDefinition:
    "Gaseous and sedimentary nutrient cycles, how carbon moves through air, oceans, living things and sinks, how human activity changes it, and why phosphorus limits plant growth.",
  whyItMatters:
    "Six questions. The 2025 board paper asked the name for carbon's long-term stores in rocks and fossil fuels (sinks). The exercise asks the carbon cycle with human impact, the features of a sedimentary cycle, and phosphorus as the limiting factor twice.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbee-carbon-cycle",
      name: "Carbon cycle",
      intuition:
        "Carbon goes round and round: plants pull carbon dioxide out of the air, animals eat the plants, and breathing, decay and burning put it back. Some carbon gets locked away for millions of years in rocks, coal and oil. Burning fossil fuels unlocks that old carbon far faster than nature put it away.",
      definition:
        "Nutrient cycles:\n" +
        "- The movement of nutrient elements through the components of an ecosystem is **nutrient cycling**, also called the **biogeochemical cycle**.\n" +
        "- **Gaseous cycles** (carbon, nitrogen) have their **reservoir in the atmosphere**; **sedimentary cycles** (phosphorus) have it in the **Earth's crust**.\n\n" +
        "Carbon:\n" +
        "- Carbon forms **49%** of the dry weight of organisms; **71%** of global carbon is **dissolved in the oceans**, which regulate atmospheric CO₂.\n" +
        "- Carbon in **rocks and fossil fuels** (coal, oil, natural gas) is kept away from the cycle for a long time: these stores are **sinks**.\n\n" +
        "Human impact:\n" +
        "- About **5.5 billion tons** of carbon are released each year by burning fossil fuels, and **3.3 billion tons** of it stay in the atmosphere.\n" +
        "- **Rapid deforestation** and **massive burning of fossil fuels** for energy and transport have greatly raised the rate of release of CO₂.\n\n" +
        "The whole cycle runs on five processes: **photosynthesis, respiration, decomposition, sedimentation and combustion**.",
      table: {
        columns: ["Movement of carbon", "Process"],
        rows: [
          { cells: ["Atmosphere to plants", "Photosynthesis"] },
          { cells: ["Plants to animals", "Food chains"] },
          { cells: ["Living things to atmosphere", "Respiration; decomposers processing dead matter"] },
          { cells: ["Fossil fuels and wood to atmosphere", "Combustion, forest fires, volcanic activity"] },
          { cells: ["Atmosphere to oceans", "CO₂ dissolves in water; some is deposited as carbonates in shells"] },
          {
            cells: ["Into long-term storage", "Sedimentation into rocks and fossil fuels (sinks)"],
            pyqExampleId: "9396e6db-8e7e-4b72-adb5-3af147dc5fa2",
          },
        ],
      },
      pyqExampleId: "3f4007a6-92a6-49dd-aa3e-9bea9ce3d705",
      selfCheckExample: {
        prompt: "Coal formed millions of years ago is burnt in a power plant. Where was its carbon, and where does it go?",
        steps: [
          "Coal is a fossil fuel, a long-term carbon sink.",
          "Combustion releases its carbon as CO₂.",
        ],
        answer: "It was locked in a sink away from the cycle; burning releases it into the atmosphere as carbon dioxide.",
      },
      practiceSet: [
        { prompt: "What percentage of global carbon is dissolved in the oceans?", answer: "71%" },
        { prompt: "What are sinks in the carbon cycle?", answer: "Long-term stores of carbon, such as rocks and fossil fuels, kept away from the cycle" },
        { prompt: "What is the reservoir of a gaseous cycle?", answer: "The atmosphere" },
        { prompt: "Name the five processes that run the carbon cycle.", answer: "Photosynthesis, respiration, decomposition, sedimentation and combustion" },
        { prompt: "Name two human activities that raise CO₂ in the atmosphere.", answer: "Burning fossil fuels and deforestation" },
      ],
      traps: [
        {
          title: "Reservoir and sink are not the same",
          body: "The **reservoir** of the carbon cycle is the **atmosphere** (with the oceans regulating it). **Sinks** are long-term stores locked away: **rocks and fossil fuels**.",
        },
        {
          title: "Add the human note",
          body: "When the question says \"add a note on human activities\", that note is its own marks: **burning fossil fuels** and **deforestation**, with the figures if you know them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbee-phosphorus-cycle",
      name: "Phosphorus cycle and sedimentary cycles",
      intuition:
        "Phosphorus has no gas form, so it cannot come from the air. It sits in rocks and trickles out only as the rocks wear away. That slow supply is why plants are so often short of it, and why a sudden flood of phosphate into a lake makes algae explode.",
      definition:
        "Phosphorus cycle (a sedimentary cycle):\n" +
        "- Phosphorus is part of **biological membranes, nucleic acids** and energy transfer systems, and of shells, bones and teeth.\n" +
        "- Its natural **reservoir is rock**, as phosphates. **Weathering** releases small amounts into the soil solution, which plant roots absorb; animals get it from plants.\n" +
        "- Wastes and dead bodies are decomposed by **phosphate-solubilising bacteria**, which release phosphorus.\n" +
        "- Phosphate also reaches water by runoff and leaching, settles as detritus, forms **new rocks by sedimentation**, and comes back by **geological uplifting**.\n\n" +
        "Phosphorus against carbon:\n" +
        "- Atmospheric input of phosphorus through rainfall is **much smaller** than that of carbon.\n" +
        "- Exchange of phosphorus between organisms and environment is **negligible** compared with carbon.\n" +
        "- Unlike carbon and nitrogen, phosphorus is **always in short supply**, so it is the **limiting factor** for plant growth.\n" +
        "- A sudden influx of phosphate (agricultural runoff, industrial effluents) causes **eutrophication**: overgrowth of algae that harms aquatic life.",
      table: {
        columns: ["Basis", "Gaseous cycle", "Sedimentary cycle"],
        rows: [
          { cells: ["Reservoir", "Atmosphere", "Earth's crust (rocks)"] },
          { cells: ["Examples", "Carbon, nitrogen", "Phosphorus"] },
          {
            cells: ["Supply to plants", "Plentiful", "Slow, by weathering; often limiting"],
            pyqExampleId: "16d9d342-1f83-48f1-8616-581e25f9adb4",
          },
          { cells: ["Exchange with organisms", "Large", "Negligible"] },
        ],
      },
      pyqExampleId: "5d871314-ea80-4ffb-998f-d20078e5d623",
      selfCheckExample: {
        prompt: "Fertiliser washes from farms into a lake, and soon the lake turns green and its fish die. Explain.",
        steps: [
          "Fertiliser runoff adds a sudden load of phosphate.",
          "Phosphorus was the limiting factor, so algae now grow without check.",
        ],
        answer: "The phosphate causes eutrophication: algae overgrow and kill or harm the aquatic life.",
      },
      practiceSet: [
        { prompt: "Which mineral is the limiting factor for productivity in an aquatic ecosystem?", answer: "Phosphorus" },
        { prompt: "What is the natural reservoir of phosphorus?", answer: "Rock (phosphates in the Earth's crust)" },
        { prompt: "Which bacteria release phosphorus from dead organisms?", answer: "Phosphate-solubilising bacteria" },
        { prompt: "What is eutrophication?", answer: "Overgrowth of algae in a water body due to a high level of dissolved phosphorus, which harms aquatic life" },
      ],
      traps: [
        {
          title: "Phosphorus, not nitrogen",
          body: "Nitrogen and carbon have a large reservoir in the air. The nutrient the book calls **always in short supply** is **phosphorus**.",
        },
      ],
    },
  ],
};
