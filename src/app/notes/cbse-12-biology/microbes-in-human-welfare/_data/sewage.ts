import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_MW_SEWAGE_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Sewage Treatment",
  title: "Microbes in Sewage Treatment",
  oneLineDefinition:
    "Sewage is cleaned in two stages: primary treatment removes particles physically, and secondary treatment lets aerobic microbes in flocs eat the organic matter until the BOD falls.",
  whyItMatters:
    "24 questions, 21 of them from board papers: three in 2022, three in 2023, four in 2024, seven in 2025 and four in 2026. The board asks for flocs, activated sludge and the anaerobic sludge digester, and gives BOD values or an oxygen graph to read.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbmw-primary",
      name: "Sewage and primary treatment",
      intuition:
        "First take out what can be filtered or settled; only then let microbes work on what is dissolved.",
      definition:
        "- Waste water from cities and towns, with **human excreta** as a major component, is **sewage**. It contains a lot of **organic matter** and **microbes**, many of them **pathogenic**.\n" +
        "- It cannot go straight into rivers and streams, so it is treated in **sewage treatment plants (STPs)** to make it less polluting. The treatment is done by the **heterotrophic microbes** naturally present in sewage.\n" +
        "- **Primary treatment** is the **physical removal of particles**, large and small, by **filtration and sedimentation**.\n" +
        "- First, **floating debris** is removed by **sequential filtration**; then **grit** (soil and small pebbles) is removed by **sedimentation**.\n" +
        "- All solids that settle form the **primary sludge**; the supernatant is the **effluent**, which goes on to secondary treatment.\n" +
        "- Untreated sewage discharged into rivers pollutes them and raises water-borne diseases. The **Ganga Action Plan** and **Yamuna Action Plan** propose many STPs so that only treated sewage reaches these rivers.",
      table: {
        columns: ["What is removed or formed", "How"],
        rows: [
          { cells: ["Floating debris", "Removed by sequential filtration"] },
          { cells: ["Grit (soil, small pebbles)", "Removed by sedimentation"] },
          { cells: ["Primary sludge", "All the solids that settle"] },
          {
            cells: ["Primary effluent", "The supernatant, sent on for secondary treatment"],
            pyqExampleId: "a57164bf-e91f-4742-85ad-b968590d46a9",
            noteAmber: "NCERT exercise: the key difference between primary and secondary treatment.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why must sewage not be emptied straight into a river?",
        steps: [
          "Sewage carries a large amount of organic matter and many pathogenic microbes.",
          "In a river it would cause pollution and spread water-borne diseases.",
        ],
        answer: "Its organic matter and pathogens would pollute the river and spread water-borne diseases",
      },
      practiceSet: [
        { prompt: "What is removed by sedimentation in primary treatment?", answer: "Grit: soil and small pebbles" },
        { prompt: "What forms the primary sludge?", answer: "All the solids that settle during primary treatment" },
      ],
      pyqExampleId: "62a31e3d-ebfe-4809-ba4a-9dadb63ee4cf",
      traps: [
        {
          title: "Primary is physical only",
          body: "No microbes are used on purpose in primary treatment: it is filtration and sedimentation. Biological treatment is the secondary stage.",
        },
        {
          title: "Filtration comes before biology",
          body: "An order that sends sewage to biological treatment before filtration is wrong: floating debris and grit go first.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmw-secondary",
      name: "Secondary treatment, flocs and sludge",
      intuition:
        "Stir and aerate the effluent so aerobic microbes thrive; let them settle; send most of them to anaerobic tanks, where other bacteria digest them and give off biogas.",
      definition:
        "- **Secondary (biological) treatment**: the primary effluent is passed into large **aeration tanks**, where it is **constantly agitated mechanically** and **air is pumped** in.\n" +
        "- This allows vigorous growth of useful **aerobic microbes** into **flocs**: masses of **bacteria associated with fungal filaments** forming **mesh-like structures**.\n" +
        "- While growing, these microbes **consume the major part of the organic matter**, which significantly **reduces the BOD** of the effluent.\n" +
        "- Once the BOD is reduced, the effluent goes to a **settling tank**, where the flocs sediment. This sediment is the **activated sludge**.\n" +
        "- A **small part** of the activated sludge is pumped back into the aeration tank as **inoculum**. The **major part** goes to large tanks called **anaerobic sludge digesters**.\n" +
        "- In the digesters, other bacteria growing **anaerobically** digest the bacteria and fungi of the sludge, producing **methane, hydrogen sulphide and carbon dioxide**. These form **biogas**, usable as fuel because it is inflammable.\n" +
        "- The effluent from secondary treatment is released into rivers and streams. Microbial sewage treatment has been practised for more than a century; no man-made technology has yet rivalled it.",
      table: {
        columns: ["Tank", "What happens there"],
        rows: [
          {
            cells: ["Aeration tank", "Agitation and pumped air; aerobic microbes grow and eat organic matter"],
            pyqExampleId: "0cbee669-713b-4886-8e63-40031e8175ed",
            noteAmber: "Board 2024: the mesh-like masses formed in this tank.",
          },
          {
            cells: ["Settling tank", "The flocs sediment as activated sludge; part goes back as inoculum"],
            pyqExampleId: "3237734d-c70c-470f-a0c0-c7bc5dd8f929",
            noteAmber: "Board 2025: activated sludge and what happens to most of it.",
          },
          { cells: ["Anaerobic sludge digester", "Anaerobic bacteria digest the sludge; biogas is given off"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is a small part of the activated sludge pumped back into the aeration tank?",
        steps: [
          "The activated sludge is the settled mass of microbes from the aeration tank.",
          "Returning some of it supplies microbes to the next batch of effluent: it serves as the inoculum.",
        ],
        answer: "It serves as the inoculum, seeding the aeration tank with microbes",
      },
      practiceSet: [
        { prompt: "Why is air pumped into the aeration tank?", answer: "To let useful aerobic microbes grow vigorously into flocs" },
        { prompt: "Name the gases produced in the anaerobic sludge digester.", answer: "Methane, hydrogen sulphide and carbon dioxide" },
        { prompt: "Where does the effluent from secondary treatment go?", answer: "Into natural water bodies such as rivers and streams" },
      ],
      pyqExampleId: "2cf3030e-f646-43e6-8420-ceb432c554d0",
      traps: [
        {
          title: "Flocs are aerobic",
          body: "Flocs grow in the aerated tank and digest organic matter aerobically. Anaerobic digestion happens later, in the sludge digesters, by other bacteria.",
        },
        {
          title: "Activated sludge is the sediment of flocs",
          body: "Primary sludge settles in primary treatment; activated sludge is the sediment of flocs in the settling tank after aeration.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmw-bod",
      name: "Biochemical oxygen demand",
      intuition:
        "Microbes use oxygen to break down organic matter. The more organic matter in the water, the more oxygen they would use: that demand is the BOD.",
      definition:
        "- **BOD (biochemical oxygen demand)** is the amount of **oxygen** that would be consumed if all the **organic matter in one litre of water** were oxidised by bacteria.\n" +
        "- The BOD test measures the **rate of uptake of oxygen by micro-organisms** in a water sample, so BOD is **indirectly a measure of the organic matter** in the water.\n" +
        "- The **greater the BOD**, the greater the **polluting potential** of the waste water.\n" +
        "- Sewage is treated in the aeration tank **until the BOD is reduced**.",
      table: {
        columns: ["Sample", "Organic matter", "BOD"],
        rows: [
          {
            cells: ["Untreated sewage", "Very high", "Highest"],
            pyqExampleId: "9b3c0586-098d-4736-b294-96a268279a1c",
            noteAmber: "Board 2026: label three samples from their BOD.",
          },
          { cells: ["Secondary effluent", "Mostly consumed", "Much lower"] },
          { cells: ["Relatively clean river water", "Little", "Lowest"] },
        ],
      },
      selfCheckExample: {
        prompt: "Three samples show BOD values of 15 mg/L, 350 mg/L and 6 mg/L. Which is most polluted, and which is most likely clean river water?",
        steps: [
          "A higher BOD means more organic matter and more polluting potential, so 350 mg/L is the most polluted.",
          "The lowest value, 6 mg/L, fits relatively clean river water; 15 mg/L fits a treated effluent.",
        ],
        answer: "The 350 mg/L sample is most polluted; the 6 mg/L sample is the river water",
      },
      practiceSet: [
        { prompt: "Expand BOD.", answer: "Biochemical oxygen demand" },
        { prompt: "What does a high BOD tell you about water?", answer: "It has much organic matter and a high polluting potential" },
      ],
      pyqExampleId: "af9ef289-8a1d-4302-b48c-447e23c1b7f1",
      traps: [
        {
          title: "High BOD means dirty water",
          body: "BOD rises with organic matter. A high BOD is a sign of pollution, not of clean, oxygen-rich water.",
        },
        {
          title: "BOD is per litre",
          body: "The definition is the oxygen needed to oxidise all the organic matter in one litre of water by bacteria.",
        },
      ],
    },
  ],
};
