import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_AG_FARMING_NOTE: SubtopicNote = {
  subtopicName: "Types of Farming",
  title: "Types of Farming",
  oneLineDefinition:
    "Indian farming runs from slash and burn plots that feed one family, to small crowded holdings worked very hard, to commercial farms and plantations that grow for sale.",
  whyItMatters:
    "4 questions. The 2023 paper asked in one mark the farming of areas with high population pressure, and for 2 marks what slash and burn agriculture is. The 2025 paper asked its name in Andhra Pradesh as an MCQ. The 2026 paper asked, for 3 marks as an OR, why jhumming harms the environment.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxag-slash-burn",
      name: "Primitive subsistence (slash and burn) farming",
      intuition:
        "A family cuts a patch of forest, burns it, and sows grain in the ash. After a few harvests the soil is tired, so they walk on and clear the next patch. The family eats, but the forest pays the price.",
      definition:
        "- Practised in a few pockets of India on **small patches of land**, with primitive tools like the **hoe, dao and digging sticks**, and family or community labour.\n" +
        "- It depends on the monsoon, the natural fertility of the soil and other conditions suiting the crop.\n" +
        "- Farmers clear a patch, grow cereals and food crops for the family, and **shift** to a fresh patch when fertility falls. Nature then slowly restores the old patch.\n" +
        "- No fertilisers or modern inputs are used, so **land productivity is low**.\n" +
        "**Why it harms the environment:**\n" +
        "- Trees are felled and burnt to clear every new patch, so forests shrink.\n" +
        "- The bare soil is left open to rain and is washed away.\n" +
        "- Plants and animals of the forest lose their home.",
      formula: {
        label: "The slash and burn cycle",
        latex: "\\text{clear and burn} \\rightarrow \\text{grow food} \\rightarrow \\text{fertility falls} \\rightarrow \\text{shift to a new patch}",
      },
      authoredExample: {
        prompt: "Why is land productivity low in primitive subsistence farming?",
        steps: [
          "The farmer uses only primitive tools such as the hoe, dao and digging sticks.",
          "No fertilisers or other modern inputs are used.",
          "The crop depends on the monsoon and on the soil's natural fertility alone.",
        ],
        answer: "Because only simple tools are used, no fertilisers or modern inputs are added, and the crop rests on rain and natural fertility.",
      },
      selfCheckExample: {
        prompt: "Name three tools used in primitive subsistence farming.",
        steps: ["The book names the hoe, the dao and digging sticks."],
        answer: "Hoe, dao and digging sticks",
      },
      practiceSet: [
        { prompt: "Why do slash and burn farmers move to a fresh patch of land?", answer: "Because the soil of the old patch loses its fertility." },
        { prompt: "Who does the work in primitive subsistence farming?", answer: "The family or the community" },
        { prompt: "For whom are the crops grown in slash and burn farming?", answer: "For the farmer's own family" },
      ],
      pyqExampleId: "e299e9cc-0489-48a6-8c3c-49789e11c0db",
      traps: [
        {
          title: "One point for a 3-mark answer",
          body: "Saying \"trees are cut\" is one point. Add soil erosion and loss of home for wildlife, and explain the shifting that repeats the damage.",
        },
        {
          title: "Slash and burn as high-yield farming",
          body: "It uses no fertilisers or modern inputs, so productivity is low. High doses of inputs belong to intensive and commercial farming.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxag-local-names",
      name: "Local names of slash and burn farming",
      intuition:
        "The same kind of farming has a different name in each region, the way one dish has many local names. Learn the names with their regions, starting with the one used in Rajasthan.",
      definition:
        "- Jhumming is the name in Assam, Meghalaya, Mizoram and Nagaland; Manipur says **Pamlou**; Bastar in Chhattisgarh and the Andaman and Nicobar Islands say **Dipa**.\n" +
        "- In south-eastern **Rajasthan** it is called **Valre or Waltre**.",
      table: {
        columns: ["Region", "Name"],
        rows: [
          { cells: ["Madhya Pradesh", "Bewar or Dahiya"] },
          {
            cells: ["Andhra Pradesh", "Podu or Penda"],
            noteAmber: "Board 2025 asked the Andhra Pradesh name as an MCQ: Podu.",
          },
          { cells: ["Odisha", "Pama Dabi, Koman or Bringa"] },
          { cells: ["Western Ghats", "Kumari"] },
          { cells: ["South-eastern Rajasthan", "Valre or Waltre"] },
          { cells: ["Himalayan belt", "Khil"] },
          { cells: ["Jharkhand", "Kuruwa"] },
          { cells: ["North-eastern region", "Jhumming"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is slash and burn farming called in south-eastern Rajasthan?",
        steps: ["The book gives two names for south-eastern Rajasthan."],
        answer: "Valre or Waltre",
      },
      practiceSet: [
        { prompt: "What is slash and burn farming called in Jharkhand?", answer: "Kuruwa" },
        { prompt: "In which region is it called Khil?", answer: "The Himalayan belt" },
        { prompt: "What is it called in Manipur?", answer: "Pamlou" },
      ],
      pyqExampleId: "e7ddfe24-d2b0-43a2-91c7-a71f65c68112",
      traps: [
        {
          title: "Valre as the Andhra Pradesh name",
          body: "Valre or Waltre is south-eastern Rajasthan. Andhra Pradesh uses Podu or Penda.",
        },
        {
          title: "Khil in Jharkhand",
          body: "Khil is the Himalayan belt's name. Jharkhand calls it Kuruwa.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxag-intensive-commercial",
      name: "Intensive subsistence, commercial and plantation farming",
      intuition:
        "When many people live off one small piece of land, they squeeze every grain out of it with lots of labour and inputs. When a farmer grows mainly to sell, the aim is the market, and a plantation turns a whole estate into one crop for a factory.",
      definition:
        "- **Intensive subsistence farming** is practised where **population pressure on land is high**. Much human labour goes into it, with heavy use of biochemical inputs and irrigation to raise output.\n" +
        "- The **right of inheritance** splits land among heirs, so holdings become too small, yet farmers keep taking the most from them because they have no other livelihood.\n" +
        "- **Commercial farming** uses high doses of modern inputs: HYV seeds, chemical fertilisers, insecticides and pesticides. Whether a crop is grown for sale depends on the region: rice is commercial in Haryana and Punjab but subsistence in Odisha.\n" +
        "- **Plantation** is commercial farming of a **single crop on a large area**, with capital-intensive inputs and migrant labour; it links agriculture and industry.",
      table: {
        columns: ["Type", "Main feature", "Example"],
        rows: [
          {
            cells: ["Intensive subsistence", "High population pressure; much labour, inputs and irrigation", "Small family holdings worked very hard"],
            noteAmber: "Board 2023 asked the farming of areas with high population pressure: intensive subsistence farming.",
          },
          { cells: ["Commercial", "High doses of modern inputs for higher productivity, grown for sale", "Rice in Haryana and Punjab"] },
          { cells: ["Plantation", "One crop on a large area; capital and migrant labour; produce goes to industry", "Tea in Assam and North Bengal, coffee in Karnataka"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does a plantation need a good network of transport and communication?",
        steps: [
          "Plantation produce is grown mainly for the market.",
          "It must reach processing industries and markets quickly.",
          "So the plantation areas, factories and markets have to be well connected.",
        ],
        answer: "Because its produce is for the market and must move fast to processing industries and markets.",
      },
      practiceSet: [
        { prompt: "Name three plantation crops of India.", answer: "Tea, coffee and rubber (also sugarcane, banana)" },
        { prompt: "In which state is rice a subsistence crop, according to the book?", answer: "Odisha" },
        { prompt: "What has made land holdings uneconomical in intensive subsistence areas?", answer: "The right of inheritance, which divides land among successive generations" },
      ],
      pyqExampleId: "3838f3cb-9969-4488-b7bc-7905d6ff52b0",
      traps: [
        {
          title: "Intensive means commercial",
          body: "Intensive subsistence farming still feeds the family. It is intensive because the land is crowded, not because the crop is sold.",
        },
        {
          title: "A crop is always commercial or always subsistence",
          body: "It depends on the region: rice is commercial in Punjab and Haryana and a subsistence crop in Odisha.",
        },
      ],
    },
  ],
};
