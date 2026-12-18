import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_SC_AROUND_US_NOTE: SubtopicNote = {
  subtopicName: "Colloids Around Us",
  title: "Colloids Around Us",
  oneLineDefinition:
    "Everyday effects explained by colloids: deltas at river mouths, the blue sky, fog and clouds, blood, and smoke precipitation.",
  whyItMatters:
    "1 question, a \"give reason\" part from the 2023 UP Board paper: why rivers form a delta where they meet the sea. The answer is coagulation, so tie it to the charge on clay particles and the electrolytes in sea water.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcsc-around-us",
      name: "Everyday colloid effects",
      intuition:
        "Most of these effects come from two properties you already know: colloid particles scatter light, and their charge can be neutralised so they coagulate. A delta is coagulation on the scale of a coastline; a blue sky is scattering on the scale of the atmosphere.",
      definition:
        "- **Delta formation:** river water carries charged colloidal clay. Sea water holds many electrolytes (NaCl, MgCl₂), which neutralise the charge; the clay coagulates and settles where the river meets the sea, building a delta.\n" +
        "- **Blue sky:** dust and water particles in the air scatter blue light most, and the scattered light reaches the eye.\n" +
        "- **Fog, mist and rain:** water droplets on dust particles form a colloid in air; when they grow, rain falls. Artificial rain is made by spraying oppositely charged colloidal dust or sand on a cloud.\n" +
        "- **Blood:** a colloid of albumin; alum or ferric chloride stops bleeding by coagulating it.\n" +
        "- **Cottrell smoke precipitator:** smoke (charged carbon particles in air) passes between charged electrodes, and the particles lose their charge and settle.",
      table: {
        columns: ["Effect", "Colloid property behind it"],
        rows: [
          { cells: ["Delta at a river mouth", "Coagulation of charged clay by the electrolytes of sea water"], pyqExampleId: "61ac8046-ae1c-4042-a69e-bc002c2d9102", noteAmber: "UP Board 2023 asked this as a reason question." },
          { cells: ["Blue colour of the sky", "Scattering of light by colloid particles in air"] },
          { cells: ["Alum stopping bleeding", "Coagulation of blood, a colloid"] },
          { cells: ["Cottrell precipitator", "Neutralising charged smoke particles so they settle"] },
        ],
      },
      practiceSet: [
        { prompt: "Why does alum stop bleeding from a small cut?", answer: "Its ions coagulate the blood, which is a colloid" },
        { prompt: "How does a Cottrell precipitator clean smoke?", answer: "Charged electrodes neutralise the charged carbon particles, which then settle" },
        { prompt: "Why is the sky blue?", answer: "Colloid particles in the air scatter blue light most" },
      ],
      pyqExampleId: "61ac8046-ae1c-4042-a69e-bc002c2d9102",
      traps: [
        {
          title: "\"The river slows down\"",
          body: "The board's answer is coagulation: the electrolytes of sea water neutralise the charged clay. Slowing of the water is not the chemical reason.",
        },
        {
          title: "Leaving out the charge",
          body: "Say that the clay particles are charged and that the sea's electrolytes neutralise that charge. Without it the answer is incomplete.",
        },
      ],
    },
  ],
};
