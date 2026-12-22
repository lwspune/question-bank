import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_MW_SEWAGE_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Sewage Treatment",
  title: "Microbes in Sewage Treatment",
  oneLineDefinition:
    "Sewage is cleaned in two stages: primary treatment removes solids by filtering and settling, and in secondary treatment air-fed tanks let floc-forming aerobic microbes digest the organic load and bring the BOD down.",
  whyItMatters:
    "2 questions, both on BOD. The 2023 paper asked what BOD is; the 2026 paper asked the same and added three ways of decreasing the BOD of a polluted pond, so learn the definition word for word and the secondary treatment that lowers it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbmw-bod",
      name: "Primary and secondary treatment, flocs and BOD",
      intuition:
        "Dirty water is dirty mostly because it is full of food for bacteria. Give aerobic bacteria plenty of air and they eat that food, using up oxygen as they do. How much oxygen they would need tells you how much food, and so how much dirt, the water holds.",
      definition:
        "- **Sewage** is the municipal waste water of towns and cities. It holds **large amounts of organic matter** and many **pathogenic** microbes, so it cannot go straight into rivers. It is treated in **sewage treatment plants (STPs)**, mostly by **heterotrophic microbes** naturally present in it.\n" +
        "- **Primary treatment** (physical): first, floating rubbish is filtered out step by step (**sequential filtration**); then soil and small pebbles, the **grit**, are allowed to settle (**sedimentation**). The solids that settle form the **primary sludge**; the liquid above is the **primary effluent**.\n" +
        "- **Secondary (biological) treatment**: the primary effluent goes into large **aeration tanks**, where it is **agitated mechanically** and **air is pumped** in. Useful **aerobic microbes** grow into **flocs**: masses of bacteria tied up with **fungal filaments** in mesh-like structures. They consume most of the organic matter, which greatly **reduces the BOD**.\n" +
        "- **BOD (biochemical oxygen demand)**: the **oxygen bacteria would use up in oxidising all the organic matter present in one litre of water**. It is an indirect measure of the organic matter in water: **the greater the BOD, the more polluting** the water.\n" +
        "- Once the BOD is low, the effluent goes to a **settling tank** where the flocs settle as **activated sludge**. A little is pumped back to the aeration tank as **inoculum**; the rest goes to **anaerobic sludge digesters**, where other bacteria digest it and give off **methane, hydrogen sulphide and carbon dioxide** (biogas). The cleaned **secondary effluent** is released into rivers.\n" +
        "- **To lower the BOD of a polluted pond**: stop untreated sewage and organic waste from entering it (treat sewage first in an STP), aerate the water so aerobic microbes break down the organic matter, and remove dead plants, algal mats and other decaying matter. The **Ganga Action Plan** and **Yamuna Action Plan** were started to build STPs so that only treated sewage reaches these rivers.",
      table: {
        columns: ["Stage", "What happens", "What is left"],
        rows: [
          { cells: ["Primary treatment", "Filtration and sedimentation of solids", "Primary sludge and primary effluent"] },
          { cells: ["Secondary treatment", "Aerobic microbes in flocs eat organic matter in aeration tanks", "Effluent with low BOD"] },
          { cells: ["Settling tank", "Flocs settle", "Activated sludge"] },
          { cells: ["Anaerobic sludge digester", "Bacteria digest the sludge", "Methane, hydrogen sulphide and carbon dioxide"] },
        ],
      },
      selfCheckExample: {
        prompt: "Water samples from a canal, a drain and a well show BOD values of 35 mg/L, 250 mg/L and 12 mg/L. Which is the most polluted, and why?",
        steps: [
          "BOD measures the organic matter that bacteria would oxidise.",
          "The higher the BOD, the more organic matter and the greater the pollution.",
          "250 mg/L is the highest, so the drain water is the most polluted; the well, at 12 mg/L, is the least.",
        ],
        answer: "The drain (250 mg/L), because the highest BOD means the most organic matter",
      },
      practiceSet: [
        { prompt: "What are flocs?", answer: "Masses of bacteria associated with fungal filaments in mesh-like structures" },
        { prompt: "Why is air pumped into the aeration tank?", answer: "So that aerobic microbes grow vigorously and consume the organic matter" },
        { prompt: "What is the sediment of flocs in the settling tank called?", answer: "Activated sludge" },
      ],
      pyqExampleId: "deededb1-0255-4f8b-9710-6fb567302b89",
      traps: [
        {
          title: "High BOD means dirty water",
          body: "A high BOD does not mean the water is rich in oxygen. It means much organic matter is waiting to be oxidised, so the water is more polluted.",
        },
        {
          title: "Write 'one litre' in the definition",
          body: "Two details make the BOD definition complete: the oxygen is used up by bacteria, and it is counted for one litre of water. Drop either and the mark is at risk.",
        },
        {
          title: "Aerobic in the tank, anaerobic in the digester",
          body: "Secondary treatment needs air for aerobic microbes. The sludge digester works without air and gives biogas.",
        },
      ],
    },
  ],
};
