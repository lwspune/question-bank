import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_RD_DEGRADATION_NOTE: SubtopicNote = {
  subtopicName: "Land Degradation and Conservation",
  title: "Land Degradation and Conservation",
  oneLineDefinition:
    "Deforestation, overgrazing, mining and over-irrigation degrade land; contour ploughing, terraces, strip cropping, shelter belts and crop rotation help save the soil.",
  whyItMatters:
    "3 questions. The 2025 paper asked for two soil conservation measures and, as an MCQ, where contour ploughing is done; the 2026 paper asked why crop rotation is needed.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxrd-save-soil",
      name: "Causes of land degradation and ways to check soil erosion",
      intuition:
        "Rain and wind carry soil away fastest where nothing holds it: bare slopes, ploughed lines running downhill, open sandy fields. Every method of conservation either slows the water or breaks the wind.",
      definition:
        "**Causes of land degradation (with states):**\n" +
        "- Mining and the deforestation it brings: Jharkhand, Chhattisgarh, Madhya Pradesh, Odisha.\n" +
        "- Overgrazing: Gujarat, Rajasthan, Madhya Pradesh, Maharashtra.\n" +
        "- Over-irrigation, which causes waterlogging and raises salinity and alkalinity: Punjab, Haryana, western Uttar Pradesh.\n" +
        "- Dust from grinding limestone, calcite and soapstone, and industrial effluents.\n" +
        "**Soil erosion:** running water cuts gullies and makes bad land (ravines in the Chambal basin); sheet erosion washes off the top soil; wind blows loose soil away. Ploughing up and down a slope also causes erosion.\n" +
        "**Other measures for land:** afforestation, managed grazing, thorny bushes to fix sand dunes, control of mining, and treating industrial waste before disposal.",
      table: {
        columns: ["Method", "How it works", "Where used"],
        rows: [
          {
            cells: ["Contour ploughing", "Ploughing along contour lines slows water running down the slope", "Hill slopes"],
            noteAmber: "Board 2025 asked where contour ploughing is done: in mountainous areas.",
          },
          { cells: ["Terrace farming", "Steps cut in the slope hold back water and soil", "Western and central Himalayas"] },
          { cells: ["Strip cropping", "Strips of grass between crops break the force of the wind", "Large open fields"] },
          { cells: ["Shelter belts", "Rows of trees break the wind and fix sand dunes", "Desert of western India"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does over-irrigation degrade land in Punjab and Haryana?",
        steps: [
          "Too much irrigation water causes waterlogging.",
          "Waterlogging raises the salinity and alkalinity of the soil, so the land loses fertility.",
        ],
        answer: "It causes waterlogging, which makes the soil saline and alkaline.",
      },
      practiceSet: [
        { prompt: "What are the bad lands of the Chambal basin called?", answer: "Ravines" },
        { prompt: "What is sheet erosion?", answer: "Water flowing as a sheet down a slope washes away the top soil over a large area." },
        { prompt: "In which states is overgrazing a main cause of land degradation?", answer: "Gujarat, Rajasthan, Madhya Pradesh and Maharashtra" },
      ],
      pyqExampleId: "2b919b21-e675-4629-ac1d-7f987d40182c",
      traps: [
        {
          title: "Contour ploughing on flat plains",
          body: "Contour lines matter only on slopes. Contour ploughing and terraces are for hilly and mountainous land.",
        },
        {
          title: "Naming a measure without saying how it works",
          body: "Write \"shelter belts: rows of trees that break the wind\", not just \"shelter belts\". The marks are for the working.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxrd-crop-rotation",
      name: "Crop rotation",
      intuition:
        "Eating the same food every day leaves the body short of something. Growing the same crop every year does the same to the soil. Changing crops gives the soil a rest and refills what was taken out.",
      definition:
        "- **Crop rotation** is growing different crops one after another on the same field.\n" +
        "- A pulse (gram, moong, arhar) grown after a cereal adds nitrogen to the soil, because pulses fix nitrogen.\n" +
        "- It keeps the soil fertile, breaks the cycle of pests and diseases, cuts the need for fertiliser and gives better yields.",
      formula: {
        label: "Why crops are rotated",
        latex: "\\text{cereal} \\rightarrow \\text{pulse} \\Rightarrow \\text{nitrogen returned to soil}",
      },
      authoredExample: {
        prompt: "A farmer grows wheat on a field every year and the yield keeps falling. What should he do, and why?",
        steps: [
          "Wheat every year takes the same nutrients out of the soil and lets its pests build up.",
          "He should rotate crops: grow a pulse such as gram after the wheat.",
          "The pulse adds nitrogen to the soil, and the change of crop breaks the pest cycle.",
        ],
        answer: "Rotate crops by growing a pulse after wheat; it adds nitrogen and checks pests, so fertility returns.",
      },
      selfCheckExample: {
        prompt: "How does crop rotation save money for a farmer?",
        steps: [
          "A pulse in the rotation adds nitrogen naturally.",
          "So the farmer needs less chemical fertiliser.",
        ],
        answer: "Pulses add nitrogen, so less fertiliser has to be bought.",
      },
      practiceSet: [
        { prompt: "Which group of crops adds nitrogen to the soil?", answer: "Pulses (leguminous crops)" },
        { prompt: "Name two benefits of crop rotation.", answer: "It keeps the soil fertile and checks pests and diseases." },
      ],
      pyqExampleId: "44319bb7-a10b-4560-bf27-f473b9e7fe75",
      traps: [
        {
          title: "Crop rotation as mixed cropping",
          body: "Mixed cropping grows two crops together. Crop rotation grows different crops one after another, season by season.",
        },
      ],
    },
  ],
};
