import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_PH_HEAT_AND_ENERGY_NOTE: SubtopicNote = {
  subtopicName: "Heat, Energy and Friction",
  title: "Heat, Energy and Friction",
  oneLineDefinition:
    "Heat given out on cooling, the unit of specific heat, which substance conducts heat best, latent heat, the energy changes in a hydropower station and solar technology, and what ball bearings reduce.",
  whyItMatters:
    "Eight questions in the bank, one of them a calculation of the heat given out on cooling. The rest are single facts: a unit, a best conductor, an order of energy changes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgphhe-heat",
      name: "Heat and its units",
      intuition:
        "Heat flows from hot to cold by itself; the amount given out or taken in depends on the mass, the material and the change in temperature.",
      definition:
        "- **Heat on a temperature change**: \\(Q = m c \\Delta T\\), with \\(m\\) in kg and \\(c\\) in J kg⁻¹ K⁻¹.\n" +
        "- **Specific heat** (विशिष्ट उष्णता) in the C.G.S. system: **calorie per gram per °C**.\n" +
        "- Among common materials **silver** conducts heat best; wood and glass are poor conductors.\n" +
        "- Heat moves from a colder body to a hotter one **only if external work is done**, as in a refrigerator.\n" +
        "- **Latent heat of fusion**: the heat that turns unit mass of a solid into liquid at its melting point **without a rise in temperature**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["10 g of water at 100°C cools to 30°C on the skin", "2.94 kJ"], pyqExampleId: "79434e55-ab86-4310-8d75-68162c695805" },
          { cells: ["C.G.S. unit of specific heat", "Calories/gram °C"], pyqExampleId: "4ee6c2f7-22ce-4ea0-a358-cc9e69446b92" },
          { cells: ["Highest thermal conductivity: wood, aluminium, glass, silver", "Silver"], pyqExampleId: "e2aab57a-0e5e-46d5-a3ae-b8a43abb11be" },
          { cells: ["Heat from a colder body to a hotter one", "Possible by doing external work"], pyqExampleId: "a3dcfb1a-676c-4df7-9939-92b87ba5c13e" },
        ],
      },
      pyqExampleId: "79434e55-ab86-4310-8d75-68162c695805",
      selfCheckExample: {
        prompt: "How much heat does 2 kg of water give out when it cools by 5°C? Take c = 4200 J kg⁻¹ K⁻¹.",
        steps: ["\\(Q = m c \\Delta T\\).", "\\(Q = 2 \\times 4200 \\times 5 = 42000\\) J."],
        answer: "42 kJ.",
      },
      practiceSet: [
        { prompt: "Which conducts heat better, aluminium or silver?", answer: "Silver" },
        { prompt: "What is the C.G.S. unit of specific heat?", answer: "Calorie per gram per °C" },
      ],
      traps: [
        {
          title: "Grams to kilograms",
          body: "The specific heat is per **kg**, so 10 g is **0.01 kg**. Keeping 10 makes the answer a thousand times too big: 2940 kJ is that option.",
        },
        {
          title: "Not impossible, just not by itself",
          body: "Heat **can** go from cold to hot; it needs external work. The option **impossible** and the option **by keeping the bodies in contact** are both wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgphhe-energy",
      name: "Energy changes and friction",
      intuition:
        "Every power source is a chain of energy changes, and every machine loses some energy to friction that good design keeps small.",
      definition:
        "- **Hydropower**: potential energy of stored water, then kinetic energy as it falls, then electrical energy from the generator.\n" +
        "- **Solar PV** turns sunlight **directly into electricity**; **solar thermal** turns it into **heat**.\n" +
        "- **Biomass** contains carbon, hydrogen and oxygen as well as nitrogen, not nitrogen only.\n" +
        "- **Ball bearings** let parts roll instead of slide, so they reduce **sliding friction** (सर्पी घर्षण).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Energy changes at a hydropower station", "Potential, kinetic, electrical"], pyqExampleId: "d91c69d7-b85a-436d-a199-f1c39fe412c5" },
          { cells: ["Solar PV, solar thermal, biomass nitrogen only", "True, true, false"], pyqExampleId: "81591570-2b8e-4a40-b824-26cca9c7c12a" },
          { cells: ["Ball bearings reduce", "Sliding friction"], pyqExampleId: "44ca7660-4e4c-4eae-9ed8-6f78a33b1a9d" },
        ],
      },
      pyqExampleId: "d91c69d7-b85a-436d-a199-f1c39fe412c5",
      selfCheckExample: {
        prompt: "In a solar water heater, into what is sunlight turned?",
        steps: ["A water heater collects sunlight to warm water.", "That is solar thermal technology."],
        answer: "Heat energy.",
      },
      practiceSet: [
        { prompt: "Which form of energy does falling water have just before the turbine?", answer: "Kinetic" },
        { prompt: "What kind of friction do ball bearings reduce?", answer: "Sliding friction" },
      ],
      traps: [
        {
          title: "Potential comes first",
          body: "Water stored behind a dam has **potential** energy before it falls. The option that starts with kinetic energy has the order wrong.",
        },
        {
          title: "Bearings turn sliding into rolling",
          body: "Ball bearings **use** rolling to cut **sliding** friction. The option rolling friction names the thing they bring in, not what they reduce.",
        },
      ],
    },
  ],
};
