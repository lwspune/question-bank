import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_ME_NONCONVENTIONAL_NOTE: SubtopicNote = {
  subtopicName: "Non-conventional Sources of Energy",
  title: "Non-conventional Sources of Energy",
  oneLineDefinition:
    "Non-conventional energy comes from nuclear power, the sun, wind, tides, biogas and the earth's inner heat; most of it is renewable and cleaner than fossil fuels.",
  whyItMatters:
    "2 questions, both one-mark MCQs on where a nuclear power plant is: Kalpakkam in 2024 and Kaiga in 2025. Learn each nuclear station with its state.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxme-nuclear",
      name: "Nuclear power and its stations",
      intuition:
        "In a nuclear plant, the structure of atoms is changed and a huge amount of heat comes out. That heat makes steam, which turns the turbine. Each station is a name to tie to a state, so learn them as pairs.",
      definition:
        "- Nuclear or atomic energy is obtained by altering the structure of atoms. The heat released is used to generate electricity.\n" +
        "- **Uranium and thorium**, found in Jharkhand and the Aravalli ranges of Rajasthan, are the fuels. The monazite sands of Kerala are rich in thorium.\n" +
        "- India uses non-conventional sources because oil and gas are costly and may run short, and fossil fuels harm the environment.",
      table: {
        columns: ["Nuclear power station", "State"],
        rows: [
          { cells: ["Tarapur", "Maharashtra"] },
          { cells: ["Rawatbhata", "Rajasthan"] },
          { cells: ["Narora", "Uttar Pradesh"] },
          { cells: ["Kakrapar", "Gujarat"] },
          {
            cells: ["Kaiga", "Karnataka (Uttara Kannada district)"],
            noteAmber: "Board 2025 asked where Kaiga is: Karnataka.",
          },
          {
            cells: ["Kalpakkam", "Tamil Nadu (near Chennai)"],
            noteAmber: "Board 2024 asked where Kalpakkam is: Tamil Nadu.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Which two minerals are used to produce nuclear power in India, and where are they found?",
        steps: [
          "Uranium and thorium are the fuels.",
          "They are found in Jharkhand and the Aravalli ranges of Rajasthan; the monazite sands of Kerala are rich in thorium.",
        ],
        answer: "Uranium and thorium, from Jharkhand, the Aravalli ranges of Rajasthan and the monazite sands of Kerala.",
      },
      practiceSet: [
        { prompt: "In which state is the Narora nuclear power station?", answer: "Uttar Pradesh" },
        { prompt: "Which sands of Kerala are rich in thorium?", answer: "The monazite sands" },
        { prompt: "Which nuclear power station is in Rajasthan?", answer: "Rawatbhata" },
      ],
      pyqExampleId: "bddb17c7-01c3-43e6-9c48-bc08951aca80",
      traps: [
        {
          title: "Kaiga and Kalpakkam swapped",
          body: "Both are in the south and both start with K. Kaiga is in Karnataka; Kalpakkam is in Tamil Nadu, near Chennai.",
        },
        {
          title: "Kerala as a nuclear plant state",
          body: "Kerala gives thorium from its monazite sands, but the nuclear stations named here are in other states. Kerala is the wrong option for Kalpakkam or Kaiga.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxme-renewables",
      name: "Solar, wind, biogas, tidal and geothermal energy",
      intuition:
        "India gets strong sun, steady winds on its coasts, plenty of cattle dung and many hot springs. Each of these can turn a turbine or light a lamp without burning coal or oil.",
      definition:
        "- **Solar:** India is a tropical country. Photovoltaic technology turns sunlight straight into electricity; it is spreading in rural and remote areas.\n" +
        "- **Wind:** the largest wind farm cluster runs from Nagarcoil to Madurai in Tamil Nadu. Nagarcoil and Jaisalmer use wind energy well.\n" +
        "- **Biogas:** shrubs, farm waste and animal and human waste give gas for rural homes. Plants using cattle dung are **gobar gas plants**: they give the farmer energy and better manure.\n" +
        "- **Tidal:** floodgate dams across inlets trap water at high tide and let it out through a turbine. The Gulf of Khambhat, the Gulf of Kuchchh and the Sunderban delta suit it.\n" +
        "- **Geothermal:** heat from inside the earth turns groundwater into steam. Two experimental projects: Parvati valley near Manikaran (Himachal Pradesh) and Puga valley (Ladakh).",
      formula: {
        label: "Twin planks of sustainable energy",
        latex: "\\text{energy conservation} + \\text{more renewable energy}",
      },
      authoredExample: {
        prompt: "Why do you think solar energy has a bright future in India?",
        steps: [
          "India is a tropical country with plenty of sunshine.",
          "Photovoltaic technology turns sunlight directly into electricity.",
          "Solar plants cut rural homes' use of firewood and dung cake, which saves forests and leaves dung for manure.",
        ],
        answer:
          "Because India gets abundant sunshine, solar power is easy to tap, and it reduces the use of firewood and dung cake in villages.",
      },
      selfCheckExample: {
        prompt: "Give two benefits of a gobar gas plant to a farmer.",
        steps: ["It gives energy for cooking and lighting.", "It improves the quality of manure."],
        answer: "Energy for the home and better manure for the fields.",
      },
      practiceSet: [
        { prompt: "Where is the largest wind farm cluster of India?", answer: "From Nagarcoil to Madurai in Tamil Nadu" },
        { prompt: "Name the two geothermal projects of India.", answer: "Parvati valley near Manikaran (Himachal Pradesh) and Puga valley (Ladakh)" },
        { prompt: "Name one place in India that suits tidal energy.", answer: "The Gulf of Khambhat (also the Gulf of Kuchchh or the Sunderban delta)" },
      ],
      traps: [
        {
          title: "Biogas only from dung",
          body: "Biogas comes from shrubs, farm waste and animal and human waste. Gobar gas plants are the kind that use cattle dung.",
        },
        {
          title: "Tidal energy on any beach",
          body: "Tidal power needs inlets where floodgate dams can trap water. India's ideal sites are the Gulfs of Khambhat and Kuchchh and the Sunderban delta.",
        },
      ],
    },
  ],
};
