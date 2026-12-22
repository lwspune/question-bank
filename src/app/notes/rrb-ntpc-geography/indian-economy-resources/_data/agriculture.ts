import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_GIE_AGRICULTURE_NOTE: SubtopicNote = {
  subtopicName: "Agriculture, Crops, Soils and Land Use",
  title: "Agriculture, Crops, Soils and Land Use",
  oneLineDefinition:
    "The three crop seasons, the kinds of farming India practises and the local names of shifting cultivation, the plantation crops and their States, and which soil and irrigation suit which crop.",
  whyItMatters:
    "Twelve questions in the bank: one on the crop seasons, three on kinds of farming, four on crops and the States that grow them, and four on soils, irrigation and hill land.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbgieag-seasons",
      name: "Kharif, rabi and zaid",
      intuition:
        "The monsoon sets India's farming calendar. Crops sown as the rains arrive are kharif, crops sown as winter begins are rabi, and the short gap of summer between them is zaid.",
      definition:
        "- **Kharif**: sown with the first monsoon rains (June and July), harvested in September and October.\n" +
        "- **Rabi**: sown in winter (October to December), harvested in summer (April to June). It needs the cool season and some winter rain or irrigation.\n" +
        "- **Zaid**: a short summer season between rabi and kharif, for quick crops such as melons and cucumber.\n" +
        "- Speed move: a crop that needs a lot of rain and heat is kharif; a crop that needs cool weather to grow and sunshine to ripen is rabi.",
      table: {
        columns: ["Season", "Sown", "Harvested", "Crops"],
        rows: [
          { cells: ["Kharif", "June and July", "September and October", "Rice, maize, jowar, bajra, cotton, jute, groundnut, soybean"] },
          { cells: ["Rabi", "October to December", "April to June", "Wheat, barley, gram, peas, mustard"], pyqExampleId: "3de984e0-57e3-4d5a-b9ec-ad0710c95d05" },
          { cells: ["Zaid", "After the rabi harvest", "Before the kharif sowing", "Watermelon, muskmelon, cucumber, vegetables, fodder"] },
        ],
      },
      pyqExampleId: "3de984e0-57e3-4d5a-b9ec-ad0710c95d05",
      selfCheckExample: {
        prompt: "Mustard and jute are both grown in West Bengal. In which crop season is each grown?",
        steps: [
          "Mustard is an oilseed sown at the start of winter, so it is rabi.",
          "Jute needs heat and heavy rain, so it is sown with the monsoon as a kharif crop.",
        ],
        answer: "Mustard is rabi; jute is kharif.",
      },
      practiceSet: [
        { prompt: "In which crop season is gram grown in India?", answer: "Rabi" },
        { prompt: "Which crop season comes in the short summer between rabi and kharif?", answer: "Zaid" },
        { prompt: "In which months are kharif crops usually sown?", answer: "June and July, with the monsoon" },
        { prompt: "Is bajra a kharif or a rabi crop?", answer: "Kharif" },
        { prompt: "Name a fruit commonly grown in the zaid season.", answer: "Watermelon (or muskmelon)" },
      ],
      traps: [
        {
          title: "Rice is kharif, wheat is rabi",
          body: "Rice needs the monsoon's water and is a **kharif** crop. Wheat needs the cool winter and is a **rabi** crop. Some States grow a second rice crop, but the season a question means is kharif.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgieag-farming",
      name: "Kinds of farming and the names of shifting cultivation",
      intuition:
        "Most Indian farmers grow food for their own family on small plots. Some grow for sale, a few run large estates, and in the forested hills some still clear a patch, burn it, farm it and move on.",
      definition:
        "- **Subsistence farming**: small plots, family labour, crops grown mainly to feed the household. It is still the most widespread kind in India.\n" +
        "- **Commercial farming**: crops grown for sale with high-yielding seeds, fertilisers and irrigation, as in Punjab and Haryana.\n" +
        "- **Plantation farming**: one crop on a large estate, with much labour and capital (tea, coffee, rubber).\n" +
        "- **Shifting cultivation** (slash and burn): a forest patch is cleared and burnt, farmed for a few years until the soil tires, then left. It has a different name in each region; the table lists them.\n" +
        "- Farming varies so much across India because its **relief, soils, climate and irrigation** all vary. A uniform landform would make farming more alike, not less.",
      table: {
        columns: ["Name of shifting cultivation", "Where"],
        rows: [
          { cells: ["Jhum (jhumming)", "Assam, Meghalaya, Mizoram, Nagaland and the North-East"] },
          { cells: ["Pamlou", "Manipur"] },
          { cells: ["Dipa", "Bastar in Chhattisgarh, and the Andaman and Nicobar Islands"] },
          { cells: ["Bewar or Dahiya", "Madhya Pradesh"] },
          { cells: ["Podu or Penda", "Andhra Pradesh"] },
          { cells: ["Pama Dabi, Koman or Bringa", "Odisha"] },
          { cells: ["Kumari", "Western Ghats"] },
          { cells: ["Valre or Waltre", "South-east Rajasthan"] },
          { cells: ["Khil", "Himalayan belt"] },
          { cells: ["Kuruwa", "Jharkhand"] },
        ],
      },
      pyqExampleId: "2b6cf78c-cf4b-4866-8891-f38e084f11b8",
      selfCheckExample: {
        prompt: "What is shifting cultivation called in Andhra Pradesh, and what is it called in Manipur?",
        steps: [
          "In Andhra Pradesh the practice is called Podu or Penda.",
          "In Manipur it is called Pamlou.",
        ],
        answer: "Podu or Penda in Andhra Pradesh; Pamlou in Manipur.",
      },
      practiceSet: [
        { prompt: "What is slash and burn cultivation called in Madhya Pradesh?", answer: "Bewar or Dahiya" },
        { prompt: "What is shifting cultivation called in the North-Eastern States such as Mizoram?", answer: "Jhum" },
        { prompt: "Which kind of farming grows crops mainly to feed the farmer's own family?", answer: "Subsistence farming" },
        { prompt: "In which region of India is shifting cultivation called Kumari?", answer: "The Western Ghats" },
        { prompt: "Which kind of farming grows a single crop on a large estate using much labour and capital?", answer: "Plantation farming" },
      ],
      traps: [
        {
          title: "Jhum is the North-East's name only",
          body: "Shifting cultivation is jhum in the North-Eastern States. Jharkhand calls it **Kuruwa**, Madhya Pradesh **Bewar or Dahiya**, Odisha **Pama Dabi, Koman or Bringa** and south-east Rajasthan **Valre or Waltre**.",
        },
        {
          title: "Commercial farming has spread but not taken over",
          body: "The Green Revolution brought commercial farming to Punjab, Haryana and other irrigated plains, yet most Indian farmers still hold small plots and farm for subsistence.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgieag-crops",
      name: "Plantation and cash crops and their States",
      intuition:
        "Each crop sits where its weather and soil are found. Tea wants rain and slopes, coffee shaded hills, rubber hot wet lowlands near the equator. Know the leading State for each and the reason.",
      definition:
        "- **Tea**: warm, moist, frost-free climate, heavy rain spread through the year, and well-drained hill slopes with acidic soil. Grown mainly in the **North-Eastern hills** (Assam), the Darjeeling hills of West Bengal and the Nilgiris.\n" +
        "- **Coffee**: hill slopes with shade. **Karnataka** grows most of India's coffee; it was first planted in the Baba Budan hills there.\n" +
        "- **Natural rubber**: hot, wet equatorial climate. **Kerala** grows the great bulk of it (it ranked first in 2023-24).\n" +
        "- **Groundnut** is a kharif oilseed, not a plantation crop. **Gujarat** grows the most and was the main exporter in 2020-21.\n" +
        "- **Jute**, the golden fibre, is grown mainly in **West Bengal**; **sugarcane** mainly in **Uttar Pradesh**.\n" +
        "- Plantation crops are tea, coffee, rubber, sugarcane and banana. Grains such as wheat, rice, barley and ragi are field crops.",
      table: {
        columns: ["Crop", "Leading State or region", "Grows best in"],
        rows: [
          { cells: ["Tea", "Assam, in the North-Eastern hills", "Heavy rain, sloping well-drained acidic soil"], pyqExampleId: "9c9eb693-aa19-40f2-9c33-39655a6726ed" },
          { cells: ["Coffee", "Karnataka", "Shaded hill slopes"] },
          { cells: ["Natural rubber", "Kerala", "Hot, wet climate all year"], pyqExampleId: "ce399540-7245-4e4b-a994-18f9c9a8642a" },
          { cells: ["Groundnut", "Gujarat", "Light sandy soil, kharif season"], pyqExampleId: "9f826e14-5375-43a3-a613-74d23a048a35" },
          { cells: ["Jute", "West Bengal", "Hot, wet delta lands"] },
          { cells: ["Sugarcane", "Uttar Pradesh", "Hot, wet climate or irrigation"] },
        ],
      },
      pyqExampleId: "68dbe1ee-d8f9-4c6e-add6-45472c8e47f2",
      selfCheckExample: {
        prompt: "A crop needs a hot, wet climate all year round and is tapped for latex. Name the crop and India's leading State for it.",
        steps: [
          "A crop tapped for latex is natural rubber.",
          "Kerala, with its hot and wet climate, grows most of India's rubber.",
        ],
        answer: "Natural rubber; Kerala.",
      },
      practiceSet: [
        { prompt: "Which State grows most of India's coffee?", answer: "Karnataka" },
        { prompt: "In which hills of Karnataka was coffee first planted in India?", answer: "The Baba Budan hills" },
        { prompt: "Which crop is called the golden fibre, and which State grows most of it?", answer: "Jute; West Bengal" },
        { prompt: "Which kind of soil and slope does tea need?", answer: "Well-drained acidic soil on hill slopes" },
        { prompt: "Is groundnut a plantation crop or a field oilseed crop?", answer: "A field oilseed crop, grown in the kharif season" },
      ],
      traps: [
        {
          title: "Tea grows on slopes, not on flat plains",
          body: "Tea needs heavy rain but no standing water, so it grows on **well-drained hill slopes**. The Aravalli hills and the Thar desert are far too dry for it.",
        },
        {
          title: "Coffee is Karnataka, tea is Assam",
          body: "The two great plantation crops are often paired in one option. **Assam** leads in tea and **Karnataka** in coffee; Kerala leads in rubber.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgieag-soils",
      name: "Soils, irrigation and hill land",
      intuition:
        "A soil is named for what made it: river silt, lava rock, iron, or heavy rain washing it out. Irrigation is named for how the water reaches the plant: over the field, sprayed from above, or dripped at the root.",
      definition:
        "- **Alluvial soil**: laid down by rivers in the northern plains and the deltas. The most widespread soil in India; good for rice, wheat and sugarcane.\n" +
        "- **Black soil (regur)**: formed from the Deccan's lava rock. It holds moisture and is rich in lime and magnesia, so it suits **cotton** (black cotton soil). Found in Maharashtra, Gujarat and Madhya Pradesh.\n" +
        "- **Red and yellow soil**: red from iron oxide, in Tamil Nadu, Karnataka and Odisha.\n" +
        "- **Laterite soil**: heavy rain washes out its nutrients. Found in the hills of Kerala and Karnataka; with manure it grows tea, coffee and cashew.\n" +
        "- **Drip irrigation** sends water through pipes to **emitters** that release it drop by drop at the **root zone**, the most water-saving method. **Sprinkler** irrigation sprays water over the crop like rain. **Surface or flood** irrigation lets water run over the whole field.\n" +
        "- The **Hill Area Development Programme**, begun in the Fifth Five Year Plan, raised hill-land output with **vegetative methods** (planting trees and grass to hold the soil) and a **change in cropping pattern** towards horticulture and plantation crops.",
      table: {
        columns: ["Soil or method", "What marks it", "Use"],
        rows: [
          { cells: ["Alluvial soil", "River silt, the most widespread soil", "Rice, wheat, sugarcane"] },
          { cells: ["Black soil (regur)", "From Deccan lava, holds moisture", "Cotton"] },
          { cells: ["Red and yellow soil", "Iron oxide gives the colour", "Millets, pulses"] },
          { cells: ["Laterite soil", "Leached by heavy rain", "Tea, coffee, cashew with manure"] },
          { cells: ["Drip irrigation", "Water drop by drop at the root zone through emitters", "Saves the most water"], pyqExampleId: "aedf93ed-4d7b-43d8-9275-7d35568555ba" },
          { cells: ["Sprinkler irrigation", "Water sprayed over the crop like rain", "Uneven land"] },
          { cells: ["Surface or flood irrigation", "Water runs over the whole field", "The oldest and most wasteful"] },
        ],
      },
      pyqExampleId: "86764b3c-c8bf-40c7-83ef-ddc4fcfa44c1",
      selfCheckExample: {
        prompt: "Which soil of India is formed from lava rock, and which crop is it best known for?",
        steps: [
          "The Deccan plateau's lava rock weathered into black soil, also called regur.",
          "It holds moisture well, which suits cotton, so it is called black cotton soil.",
        ],
        answer: "Black soil (regur); cotton.",
      },
      practiceSet: [
        { prompt: "Which is the most widespread soil in India?", answer: "Alluvial soil" },
        { prompt: "What gives red soil its colour?", answer: "Iron oxide" },
        { prompt: "Which irrigation method sprays water over the crop like rain?", answer: "Sprinkler irrigation" },
        { prompt: "Which soil is formed when heavy rain washes the nutrients out of the ground?", answer: "Laterite soil" },
        { prompt: "In which Five Year Plan did the Hill Area Development Programme begin?", answer: "The Fifth Five Year Plan" },
      ],
      traps: [
        {
          title: "Drip and sprinkler are not the same",
          body: "**Drip** irrigation feeds water at the root zone, drop by drop, through emitters. **Sprinkler** irrigation throws water into the air over the crop. A question that says root zone or emitters wants drip.",
        },
        {
          title: "Hill land is improved by plants, not machines",
          body: "On fragile slopes the Hill Area Development Programme used **vegetative** soil conservation and new cropping patterns. Heavy machines, plains crops and heavy chemical inputs do not suit hill land.",
        },
        {
          title: "Black soil is not alluvial",
          body: "Alluvial soil is river silt of the northern plains. **Black soil** comes from the lava rock of the Deccan, and it is the cotton soil.",
        },
      ],
    },
  ],
};
