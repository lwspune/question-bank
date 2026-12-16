import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_RD_LAND_NOTE: SubtopicNote = {
  subtopicName: "Land, Soil and Water",
  title: "Land, Soil and Water",
  oneLineDefinition:
    "Land is used for farms, forests, pastures and towns; soil forms slowly from rock and is saved by methods like terrace farming, and very little of the earth's water is fresh water we can use.",
  whyItMatters:
    "Eight questions are on this page. Two are on land use and how soil forms, three on saving land and soil (afforestation and terrace farming, which is asked twice), and three on water (fresh water, ground water and ways to save water).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9rdla-soil",
      name: "Land use and how soil forms",
      intuition:
        "Soil is broken rock mixed with dead plants and animals. It takes hundreds of years to form a few centimetres of it, so losing it is losing something that cannot be quickly replaced.",
      definition:
        "- **Land use**: land is used for farming, forests, **pasture** (land covered with grass and shrubs where animals graze), mining, roads, houses and industries.\n" +
        "- **Fallow land** is farm land left uncultivated for a while so that it gets back its fertility.\n" +
        "- Soil is the thin layer of grainy material on the earth's surface. It forms by the **weathering** of rocks.\n" +
        "- The **factors of soil formation** are **parent rock**, **climate**, **relief** (the height and slope of land), **flora, fauna and micro-organisms**, and **time**.\n" +
        "- Rain and temperature are part of climate, not separate factors.",
      table: {
        columns: ["Factor of soil formation", "What it decides"],
        rows: [
          { cells: ["Parent rock", "The colour, texture and minerals of the soil"] },
          { cells: ["Climate", "How fast rocks weather (rain and temperature)"] },
          { cells: ["Relief", "How thick the soil gets on a slope or a plain"] },
          { cells: ["Flora, fauna and micro-organisms", "How fast humus forms"] },
          { cells: ["Time", "How thick the soil profile becomes"] },
        ],
      },
      selfCheckExample: {
        prompt: "Farm land that is left without crops for a season or two so that it regains fertility is called what?",
        steps: ["Land rested in this way is fallow land."],
        answer: "Fallow land",
      },
      practiceSet: [
        { prompt: "What is land covered with grass and shrubs, where animals graze, called?", answer: "Pasture" },
        { prompt: "Name the factor of soil formation that is the rock from which the soil comes.", answer: "Parent rock" },
        { prompt: "Which factor of soil formation means the height and slope of the land?", answer: "Relief" },
        { prompt: "What is the breaking down of rocks into small pieces called?", answer: "Weathering" },
      ],
      pyqExampleId: "627b2a1a-7177-4e47-911f-593990931257",
      traps: [
        {
          title: "Overgrazing is not a kind of land",
          body: "Overgrazing is the harm done when too many animals graze one place. The grassy land itself is pasture.",
        },
        {
          title: "Rain is part of climate",
          body: "The five factors of soil formation are parent rock, climate, relief, living things and time. Precipitation (rain) is counted inside climate.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9rdla-conserve",
      name: "Saving land and soil",
      intuition:
        "Running water and strong wind carry soil away. Every method of saving soil does one of three things: slows the water, breaks the wind, or holds the soil with roots and cover.",
      definition:
        "- **Saving land**: **afforestation** (planting trees), land reclamation, checking overgrazing, and careful use of chemical pesticides and fertilisers.\n" +
        "- **Overgrazing**, heavy use of chemicals and land degradation **harm** land.\n" +
        "- **Terrace farming** is used on **hill slopes**. The slope is made into flat plots, the plots are cut in steps, the sides of each plot are raised to hold water, and then a crop such as rice is grown.\n" +
        "- Other methods: mulching, contour ploughing, contour barriers, rock dams, intercropping and shelter belts.",
      table: {
        columns: ["Method", "How it saves soil"],
        rows: [
          { cells: ["Terrace farming", "Steps on a hill slope slow the water running down"] },
          { cells: ["Contour ploughing", "Furrows along the slope's contours hold back water"] },
          { cells: ["Mulching", "Straw on bare ground keeps soil moist and in place"] },
          { cells: ["Rock dam", "Piled rocks slow the water and stop gullies"] },
          { cells: ["Intercropping", "Crops in alternate rows protect soil from rain wash"] },
          { cells: ["Shelter belts", "Rows of trees check the wind in dry and coastal areas"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a dry, windy area, farmers plant rows of trees along the edge of their fields. What is this method called?",
        steps: ["Rows of trees that check the wind are shelter belts."],
        answer: "Shelter belts",
      },
      practiceSet: [
        { prompt: "Planting trees on bare land to save it is called what?", answer: "Afforestation" },
        { prompt: "Covering bare ground between plants with straw to keep the soil moist is called what?", answer: "Mulching" },
        { prompt: "In terrace farming, what is done to the sides of each flat plot before the crop is grown?", answer: "They are raised to hold water" },
        { prompt: "Name one practice that harms land.", answer: "Overgrazing (or too much chemical pesticide)" },
      ],
      pyqExampleId: "9c411144-76fe-4195-a5a8-dd80dfc6f010",
      traps: [
        {
          title: "The order of terrace farming",
          body: "First flatten the slope into plots, then cut them into steps, then raise the sides to hold water, and only then grow rice.",
        },
        {
          title: "Shelter belts are for wind, terraces for slopes",
          body: "Shelter belts check wind in dry and coastal areas. On hill slopes the method is terrace farming.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9rdla-water",
      name: "Water and saving it",
      intuition:
        "The earth looks blue from space, but almost all of that water is salty sea water or frozen ice. The fresh water we can drink is a tiny share, which is why every drop saved matters.",
      definition:
        "- About three-fourths of the earth's surface is covered with water, but only about **2.7%** of all water is **fresh water**.\n" +
        "- Most fresh water is frozen in ice sheets and glaciers. Only about 1% of the fresh water is fit for human use, which is **far less than 1%** of all the earth's water.\n" +
        "- **Ground water** is stored below the surface and drawn out with **wells, hand pumps and submersible pumps**. **River and lake water** is **surface water**.\n" +
        "- **Saving water**: rainwater harvesting, **drip irrigation**, **sprinkler irrigation**, lining canals so water does not seep away, and keeping forest cover.\n" +
        "- **Agricultural runoff** (water flowing off fields with fertilisers) **pollutes** water; it does not save it.",
      table: {
        columns: ["Way to save water", "How it works"],
        rows: [
          { cells: ["Rainwater harvesting", "Rain from roofs is collected and stored or sent into the ground"] },
          { cells: ["Drip irrigation", "Water drips slowly at the roots of plants"] },
          { cells: ["Sprinkler irrigation", "Water is sprayed like rain, so less is wasted"] },
          { cells: ["Lined canals", "Water does not seep away on the way to fields"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is water from a tube well surface water or ground water?",
        steps: ["A tube well pulls up water stored below the ground."],
        answer: "Ground water",
      },
      practiceSet: [
        { prompt: "Name the method of irrigation in which water drips slowly at the roots of plants.", answer: "Drip irrigation" },
        { prompt: "About what share of all the earth's water is fresh water?", answer: "About 2.7%" },
        { prompt: "Is the water of a lake ground water or surface water?", answer: "Surface water" },
        { prompt: "Collecting rain from rooftops and storing it is called what?", answer: "Rainwater harvesting" },
      ],
      pyqExampleId: "c270290a-ee0c-465b-917b-d12dad3c112d",
      traps: [
        {
          title: "Less than 1%, not 1%",
          body: "About 1% of the FRESH water is fit for use. Of ALL the earth's water, the usable fresh water is far less than 1%.",
        },
        {
          title: "Runoff wastes water",
          body: "Agricultural runoff carries fertilisers and pesticides into rivers. It pollutes water and is not a method of saving it.",
        },
        {
          title: "River water is not ground water",
          body: "Wells and pumps draw ground water from below the surface. Water flowing in rivers is surface water.",
        },
      ],
    },
  ],
};
