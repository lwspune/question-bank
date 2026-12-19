import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_P1_PHYSICAL_NOTE: SubtopicNote = {
  subtopicName: "Physical Factors Affecting Population Distribution",
  title: "Physical Factors: Relief, Climate, Water and Soil",
  oneLineDefinition:
    "How landforms, climate, the availability of water and the fertility of soil pull people into some places and keep them out of others.",
  whyItMatters:
    "Seventeen questions, thirteen from board papers: reasons on mountains and climate (2024 to 2026), chains on plains, ice and the Amazon, a note on climate (2026) and desert and ice map items.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgp1-relief",
      name: "Relief (landforms)",
      intuition:
        "Flat land is easy to farm, build on and cross with roads, so people crowd there. Steep land is hard on all three.",
      definition:
        "- Population is **dense on flat plains and gentle slopes**: they suit crops, and roads and industries are easier to build there.\n" +
        "- **Mountainous and hilly** areas are less populated: steep slopes, thin soil, cold and few routes.\n" +
        "- Where a **means of livelihood** exists, people gather even in hills, for example **Dehradun** and **Leh**.\n" +
        "- So **plateaus and mountains are less populated than plains**.",
      table: {
        columns: ["Landform", "Population", "Why"],
        rows: [
          { cells: ["Plains (Ganga plains)", "Dense", "Level, fertile land; easy farming, roads and industry"], pyqExampleId: "8657eb19-5e1d-4d0f-a03c-6c904a324c88" },
          { cells: ["Mountains (Himalaya)", "Sparse", "Steep slopes, thin soil, severe cold, few routes"], pyqExampleId: "3c8499fa-66f5-4d99-8968-a0b1957d167c", noteAmber: "Board March 2026 asked for the reason." },
          { cells: ["Hill towns (Dehradun, Leh)", "Locally dense", "A means of livelihood is available"] },
        ],
      },
      pyqExampleId: "fc79e8fe-0c34-4b4f-bdbb-432dfcd48f06",
      selfCheckExample: {
        prompt: "Complete the chain: Plain, ______, development of agriculture.",
        steps: ["Plains are built of river deposits.", "So they are fertile and level."],
        answer: "Plain, fertile region, development of agriculture.",
      },
      practiceSet: [
        { prompt: "Name two hill towns the book gives as places where livelihood draws people into the mountains.", answer: "Dehradun and Leh" },
        { prompt: "Identify the odd one out among relief features: plains, lakes, plateaus, mountains.", answer: "Lakes, a waterbody, not a landform" },
        { prompt: "Which are less populated, plateaus or plains?", answer: "Plateaus" },
      ],
      traps: [
        {
          title: "Mountains can be crowded where there is work",
          body: "Do not write that mountains are always empty. Where **minerals or other livelihood** exist, people gather, as in the coal and iron fields of the **Appalachians** in the USA.",
        },
        {
          title: "A reason needs the chain of cause",
          body: "For 'mountains are sparsely populated', write the cause and its effect: steep slopes and cold **make farming and building hard**, **so** there is little work and few people.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgp1-climate",
      name: "Climate",
      intuition:
        "People like a climate that is neither too hot, too cold nor too wet. Where the weather is extreme, only a few specially adapted people live.",
      definition:
        "- **Extreme climates** (very hot or cold deserts, very heavy rainfall) are uncomfortable for living and have **less population**.\n" +
        "- An **equable climate**, without much seasonal change, attracts people. **Mediterranean** regions were settled for their pleasant climate.\n" +
        "- In cold lands only people highly adapted to the cold, like the **Eskimos and Lapps**, can live.\n" +
        "- The vast equatorial **Amazon lowland and Congo basin** are very sparsely populated because of their unfavourable climate.",
      table: {
        columns: ["Climate", "Population", "Example"],
        rows: [
          { cells: ["Equable, pleasant", "Dense", "Mediterranean regions"] },
          { cells: ["Hot desert", "Sparse", "The Sahara"], pyqExampleId: "01e5ae47-6918-459a-bc15-b6d44c4a3e69" },
          { cells: ["Ice cold", "Sparse", "Polar regions, Antarctica, Siberia"], pyqExampleId: "bd561013-943e-4b69-95df-d0e1d6204ab8" },
          { cells: ["Hot, very wet equatorial", "Sparse", "Amazon basin, Congo basin"], pyqExampleId: "0532729a-8bee-4536-811f-225001ff947a" },
        ],
      },
      pyqExampleId: "14e6c2d7-bd21-4093-8c9e-2f22b9daf87d",
      selfCheckExample: {
        prompt: "Why are the Mediterranean regions well populated while the Congo basin is not?",
        steps: ["The Mediterranean has a pleasant climate with little seasonal change.", "The Congo basin is hot and very wet all year, which is unfavourable."],
        answer: "An equable climate attracts people; an extreme equatorial climate keeps them away.",
      },
      practiceSet: [
        { prompt: "Name two peoples the book says are adapted to very cold climates.", answer: "The Eskimos and the Lapps" },
        { prompt: "True or false: the Kalahari desert is the home of the Eskimos.", answer: "False; the Eskimos live in the Arctic lands" },
        { prompt: "What kind of climate attracts more people?", answer: "An equable climate without much seasonal variation" },
      ],
      traps: [
        {
          title: "Wet can be as bad as dry",
          body: "Very heavy rainfall is an **extreme climate** too. The Amazon and Congo basins are empty although water is plentiful.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgp1-water-soil",
      name: "Availability of water and fertile soil",
      intuition:
        "No one can live far from drinking water, and fertile soil feeds many mouths. River valleys have both, so they are among the most crowded places on earth.",
      definition:
        "- **Water** is the most important factor for all life. River valleys and coasts are among the most densely populated areas, for example the **Nile valley** and the **coastal plains of India**. In deserts, people live near **oases**: **Phalodi** in the Thar and **Al-Ahsa** in Saudi Arabia.\n" +
        "- **Fertile loamy soils** support intensive agriculture: the flood plains of the **Mississippi, Ganga, Irrawaddy and Yangtze** are densely populated. Areas of **regur (black) soil** are also dense.\n" +
        "- The slopes of many volcanoes are crowded because of fertile **volcanic soil**: **Java, Japan, Sicily, Central America**. Such settlements face disaster if a volcano erupts.",
      table: {
        columns: ["Physical factor", "High density", "Low density"],
        rows: [
          { cells: ["Relief", "Flat lowland, Ganges plains", "Mountains, Himalaya"], pyqExampleId: "b23ffafe-eb4a-42ca-95e4-91bae34cb46a" },
          { cells: ["Climate", "Equable, Mediterranean lands", "Extreme, polar lands and hot deserts"] },
          { cells: ["Water", "River valleys and coasts, Nile valley", "Deserts away from oases"] },
          { cells: ["Soil", "Fertile flood plains, volcanic slopes of Java", "Infertile, thin soils"] },
        ],
      },
      pyqExampleId: "98c31627-c55c-4350-931b-b9f61e0cd66b",
      selfCheckExample: {
        prompt: "Why do people live on the slopes of volcanoes in Java and Sicily despite the danger?",
        steps: ["The slopes are covered with fertile volcanic soil.", "Fertile soil supports intensive farming."],
        answer: "Fertile volcanic soil supports farming, so the slopes are densely populated.",
      },
      practiceSet: [
        { prompt: "Name two towns that grew around oases.", answer: "Phalodi in the Thar desert and Al-Ahsa in Saudi Arabia" },
        { prompt: "Which soil apart from alluvium supports dense population?", answer: "Regur or black soil" },
      ],
      traps: [
        {
          title: "Assertion and reason: check that R explains A",
          body: "'Fertile soil areas are dense' (A) and 'fertile soils are good for agriculture' (R): both are true **and R explains A**, because farming is what feeds the crowd.",
        },
        {
          title: "Four physical factors",
          body: "An 'explain the physical factors' answer needs all four: **relief, climate, water and soil**, each with an example. Missing one loses marks.",
        },
      ],
    },
  ],
};
