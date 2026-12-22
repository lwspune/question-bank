import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_MW_SEWAGE_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Sewage Treatment",
  title: "Microbes in Sewage Treatment",
  oneLineDefinition:
    "Sewage is town waste-water full of organic matter and germs; a treatment plant first removes solids physically, then lets aerobic microbes eat the organic matter until the BOD is low enough to release the water.",
  whyItMatters:
    "2 Rajasthan Board questions: the full form of BOD and how it relates to the polluting power of waste water (2023), and what sewage is and why it harms us (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbmw-sewage",
      name: "Sewage and how a treatment plant cleans it",
      intuition:
        "Sewage cannot go straight into a river: its germs make people ill and its organic matter starves the river of oxygen. So a plant first sieves and settles it, then lets microbes eat the dirt.",
      definition:
        "- **Sewage** is the **municipal waste-water** of cities and towns, a major part of which is **human excreta**.\n" +
        "- It carries **a lot of organic matter and microbes, many of them pathogenic**, so it cannot be let into rivers and streams directly. It is first treated in **sewage treatment plants (STPs)**, by the **heterotrophic microbes** already present in it.\n" +
        "- **Primary treatment** is **physical**: floating debris is removed by **sequential filtration**, then grit (soil and small pebbles) by **sedimentation**. The settled solids are the **primary sludge**; the liquid above is the **effluent**.\n" +
        "- **Secondary (biological) treatment**: the effluent goes into **aeration tanks**, where it is stirred and air is pumped in. Useful **aerobic microbes** grow as **flocs** (bacteria held in a mesh of fungal threads) and eat most of the organic matter, so the **BOD falls**.\n" +
        "- In a settling tank the flocs sink as **activated sludge**. A small part goes back to the aeration tank as **inoculum**; most goes to **anaerobic sludge digesters**, where anaerobic bacteria digest it and give off **methane, hydrogen sulphide and carbon dioxide** (biogas).\n" +
        "- The treated effluent is then released into rivers and streams. The **Ministry of Environment and Forests** started the **Ganga Action Plan** and **Yamuna Action Plan** to build many STPs.",
      table: {
        columns: ["Stage", "How it works", "What it leaves"],
        rows: [
          { cells: ["Primary treatment", "Filtration, then sedimentation (physical)", "Primary sludge and primary effluent"] },
          { cells: ["Secondary treatment", "Aerobic flocs eat organic matter in aerated tanks (biological)", "Effluent with low BOD"] },
          { cells: ["Settling tank", "Flocs sink", "Activated sludge"] },
          { cells: ["Anaerobic sludge digester", "Anaerobic bacteria digest the sludge", "Biogas: methane, hydrogen sulphide, carbon dioxide"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a sewage plant, why is air pumped into the tanks and the water stirred during secondary treatment?",
        steps: [
          "The microbes that clean the effluent here are aerobic: they need oxygen to grow.",
          "With air and stirring they grow fast as flocs and eat most of the organic matter, which lowers the BOD.",
        ],
        answer: "To supply oxygen so aerobic microbes grow into flocs and consume the organic matter, lowering the BOD",
      },
      practiceSet: [
        { prompt: "What are flocs?", answer: "Masses of bacteria held together with fungal filaments in a mesh-like structure" },
        { prompt: "Why is a small part of the activated sludge sent back to the aeration tank?", answer: "To serve as the inoculum for the next batch" },
        { prompt: "Which gases are produced in an anaerobic sludge digester?", answer: "Methane, hydrogen sulphide and carbon dioxide" },
        { prompt: "Is primary treatment physical or biological?", answer: "Physical: filtration and sedimentation" },
      ],
      pyqExampleId: "5f349832-3665-4ab3-b784-eb16f8781668",
      traps: [
        {
          title: "Primary is physical, secondary is biological",
          body: "Microbes do the work only from secondary treatment on. Primary treatment just filters and settles out particles.",
        },
        {
          title: "Aerobic first, anaerobic later",
          body: "Flocs in the aeration tank are aerobic. The bacteria that make biogas in the sludge digester grow without oxygen.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbmw-bod",
      name: "BOD: the oxygen measure of pollution",
      intuition:
        "Bacteria use oxygen to break down organic matter. The more dirt there is to break down, the more oxygen they would use, so the oxygen they need tells you how dirty the water is.",
      definition:
        "- **BOD** stands for **Biochemical Oxygen Demand**: the amount of oxygen that would be used if **all the organic matter in one litre of water were oxidised by bacteria**.\n" +
        "- The BOD test measures the **rate at which microbes in a water sample take up oxygen**. So BOD is an **indirect measure of the organic matter** in the water.\n" +
        "- **Higher BOD means more polluting potential.** Clean water has a low BOD; raw sewage has a very high BOD.\n" +
        "- Sewage is kept in secondary treatment **until its BOD is reduced**, and only then is it passed on.",
      table: {
        columns: ["Water", "Organic matter", "BOD", "Polluting potential"],
        rows: [
          { cells: ["Raw sewage", "Very high", "Very high", "Very high"] },
          { cells: ["Effluent after secondary treatment", "Low", "Low", "Low"] },
          { cells: ["Clean stream water", "Very little", "Very low", "Very low"] },
        ],
      },
      selfCheckExample: {
        prompt: "Three water samples have BOD values of 12 mg/L, 3 mg/L and 250 mg/L. Which is most polluted, and which is most likely clean water?",
        steps: [
          "BOD rises with the amount of organic matter, and so with the polluting potential.",
          "The highest value, 250 mg/L, is the most polluted, likely untreated sewage.",
          "The lowest value, 3 mg/L, has the least organic matter, so it is the cleanest.",
        ],
        answer: "250 mg/L is the most polluted; 3 mg/L is most likely clean water",
      },
      practiceSet: [
        { prompt: "What does the BOD test actually measure?", answer: "The rate of uptake of oxygen by micro-organisms in a water sample" },
        { prompt: "The BOD of a river falls after a sewage plant starts working upstream. What does this show?", answer: "Less organic matter now reaches the river, so it is less polluted" },
        { prompt: "Until when is sewage kept in secondary treatment?", answer: "Until its BOD has been reduced significantly" },
      ],
      pyqExampleId: "8a196bcf-5636-42ba-b876-a63f87d98df6",
      traps: [
        {
          title: "High BOD is bad, not good",
          body: "A high BOD does not mean the water has plenty of oxygen. It means bacteria would need a lot of oxygen, because there is a lot of organic matter: the water is more polluted.",
        },
        {
          title: "Write the full form exactly",
          body: "BOD is Biochemical Oxygen Demand, not \"Biological Oxygen Density\". The full form is worth its own mark.",
        },
      ],
    },
  ],
};
