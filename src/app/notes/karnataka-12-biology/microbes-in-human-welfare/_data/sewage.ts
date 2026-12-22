import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_MW_SEWAGE_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Sewage Treatment",
  title: "Microbes in Sewage Treatment",
  oneLineDefinition:
    "Sewage is cleaned first by filtering and settling, then by aerobic microbes that grow into flocs and eat the organic matter, cutting the water's BOD.",
  whyItMatters:
    "1 question so far, a 2-mark short answer in 2024: define BOD and give its significance. The same section also carries the two stages of treatment, flocs and activated sludge, which a longer answer would need.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabmw-bod",
      name: "Two stages of treatment and BOD",
      intuition:
        "Think of BOD as the bill for oxygen that bacteria would run up eating the dirt in water. Dirty water runs a big bill; clean water a small one. Treatment is done when the bill has dropped a lot.",
      definition:
        "- **Sewage** is the municipal waste water of towns and cities, mostly with **human excreta**. It holds much **organic matter** and many microbes, several of them **pathogenic**, so it is treated in **sewage treatment plants (STPs)** before it reaches rivers.\n" +
        "- **Primary treatment** is **physical**: floating debris is removed by **sequential filtration**, and grit (soil, small pebbles) by **sedimentation**. The settled solids are the **primary sludge**; the liquid above is the **effluent**.\n" +
        "- **Secondary (biological) treatment**: the effluent goes to **aeration tanks**, stirred and fed with air, where useful **aerobic microbes** grow into **flocs** (bacteria held in a mesh of fungal filaments). They eat most of the organic matter.\n" +
        "- The flocs then settle in a **settling tank** as **activated sludge**. A small part goes back to the aeration tank as **inoculum**; the major part is digested in **anaerobic sludge digesters**, where bacteria give off **methane, hydrogen sulphide and CO₂**, that is, **biogas**.\n" +
        "- **BOD (biochemical oxygen demand)** is the amount of **oxygen that would be consumed if all the organic matter in one litre of water were oxidised by bacteria**.\n" +
        "- **Significance:** the BOD test measures the rate at which microbes take up oxygen, so it is an **indirect measure of the organic matter** in water. The **greater the BOD, the greater the polluting potential**. Sewage is treated until its BOD falls a lot.",
      table: {
        columns: ["Stage", "What happens", "Effect on BOD"],
        rows: [
          {
            cells: ["Primary treatment", "Filtration and sedimentation remove debris and grit", "Organic matter stays dissolved, so BOD stays high"],
          },
          {
            cells: ["Aeration tank", "Aerobic microbes in flocs eat the organic matter", "BOD falls sharply"],
            pyqExampleId: "9d47d99d-3d68-4ca9-83dc-337695fc2d34",
            noteAmber: "Board 2024 asked the definition of BOD and its significance.",
          },
          {
            cells: ["Settling tank", "Flocs settle as activated sludge", "The clear effluent goes to rivers"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Three water samples gave BOD values of 6 mg/L, 250 mg/L and 30 mg/L. One is untreated sewage, one is effluent after secondary treatment, and one is clean river water. Match each value to its sample.",
        steps: [
          "Higher BOD means more organic matter, so the dirtiest water has the highest value.",
          "Untreated sewage is the dirtiest: 250 mg/L.",
          "Secondary treatment removes most organic matter but not all: 30 mg/L.",
          "Relatively clean river water has the least: 6 mg/L.",
        ],
        answer: "250 mg/L untreated sewage, 30 mg/L secondary effluent, 6 mg/L river water",
      },
      practiceSet: [
        { prompt: "What are flocs?", answer: "Masses of bacteria associated with fungal filaments, forming mesh-like structures" },
        { prompt: "What is the sediment of flocs in the settling tank called?", answer: "Activated sludge" },
        { prompt: "Is primary treatment of sewage physical or biological?", answer: "Physical: filtration and sedimentation" },
        { prompt: "Name the three gases made in an anaerobic sludge digester.", answer: "Methane, hydrogen sulphide and carbon dioxide" },
      ],
      pyqExampleId: "9d47d99d-3d68-4ca9-83dc-337695fc2d34",
      traps: [
        {
          title: "One litre and all the organic matter",
          body: "A BOD definition without 'in one litre of water' and 'oxidised by bacteria' is incomplete. Write the whole sentence.",
        },
        {
          title: "High BOD is bad water",
          body: "A high BOD means much organic matter and a high polluting potential. A falling BOD is the sign that treatment is working.",
        },
        {
          title: "Aerobic first, anaerobic later",
          body: "Flocs grow in the aerated tank with air pumped in. The anaerobic bacteria work later, in the sludge digesters.",
        },
      ],
    },
  ],
};
