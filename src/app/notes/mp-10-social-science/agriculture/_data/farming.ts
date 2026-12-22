import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_AG_FARMING_NOTE: SubtopicNote = {
  subtopicName: "Types of Farming",
  title: "Types of Farming in India",
  oneLineDefinition:
    "Indian farming runs from primitive subsistence farming on small patches with simple tools, through intensive subsistence farming on crowded land, to commercial and plantation farming that grows crops for the market.",
  whyItMatters:
    "5 questions, all 2-mark short answers. The paper asked two features of commercial agriculture and the names of jhumming (2023), two features of plantation agriculture and of early subsistence farming (2024), and what primitive subsistence farming is (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxag-primitive",
      name: "Primitive subsistence farming (slash and burn)",
      intuition:
        "Picture a family in a forest village. They cut and burn a patch of trees, sow grain in the ash with a hoe, and eat what they grow. When the soil tires after a few seasons, they move on and clear a new patch, and the forest slowly heals the old one.",
      definition:
        "- **Where:** still practised in a few pockets of India.\n" +
        "- **Land and tools:** small patches of land, worked with primitive tools like the **hoe, dao and digging sticks**.\n" +
        "- **Labour:** the family or the community does the work.\n" +
        "- **Depends on:** the monsoon, the natural fertility of the soil and how well other conditions suit the crop.\n" +
        "- **Slash and burn:** the farmer clears a patch and grows cereals and other food crops to feed the family. When the soil loses its fertility, the farmer shifts to a fresh patch. Nature then refills the fertility of the old patch.\n" +
        "- **Low output:** land productivity is low because the farmer uses no fertilisers or other modern inputs.",
      authoredExample: {
        prompt: "Why does a slash and burn farmer keep moving to a new patch of land? Answer in two points.",
        steps: [
          "Point 1: the farmer adds no fertiliser, so after a few crops the soil's natural fertility falls and the harvest drops.",
          "Point 2: the farmer then clears a fresh patch, and leaving the old one lets nature restore its fertility.",
        ],
        answer: "Because the soil loses its natural fertility and no fertiliser is used; shifting lets nature restore the old patch",
      },
      selfCheckExample: {
        prompt: "Give two reasons why the output per hectare is low in primitive subsistence farming.",
        steps: [
          "The farmer uses no fertilisers, HYV seeds or other modern inputs.",
          "The crop depends on the monsoon and the natural fertility of the soil, with only simple tools.",
        ],
        answer: "No modern inputs, and dependence on the monsoon and natural soil fertility",
      },
      practiceSet: [
        { prompt: "Name three tools used in primitive subsistence farming.", answer: "Hoe, dao and digging sticks" },
        { prompt: "Who supplies the labour in primitive subsistence farming?", answer: "The farmer's family or community" },
        { prompt: "For whom is the crop grown in primitive subsistence farming?", answer: "For the farmer's own family" },
      ],
      pyqExampleId: "a6a597d3-4496-4724-aa1b-405d56d7f8b2",
      traps: [
        {
          title: "Calling it commercial",
          body: "Primitive subsistence farming feeds the family. Nothing is grown for the market, and no modern inputs are used.",
        },
        {
          title: "One point for a two-feature question",
          body: "Two features means two separate facts, such as the simple tools and the dependence on the monsoon. Two sentences that say the same thing earn one mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxag-jhum-names",
      name: "Local names of slash and burn farming",
      intuition:
        "The same way of farming is found from the hills of Odisha to the forests of Brazil, and each place has its own word for it. The board asks you to list some of these names.",
      definition:
        "Slash and burn farming has different names in different parts of India and of the world.\n" +
        "- In the north-eastern states (Assam, Meghalaya, Mizoram, Nagaland) it is **jhumming**.\n" +
        "- In **Madhya Pradesh** it is **Bewar** or **Dahiya**: the name to remember for the MP Board.\n" +
        "- It is **Pamlou** in Manipur, and **Dipa** in Bastar district of Chhattisgarh and in the Andaman and Nicobar Islands.",
      table: {
        columns: ["Region", "Name"],
        rows: [
          { cells: ["Madhya Pradesh", "Bewar or Dahiya"], noteAmber: "Board 2023 asked for the names of jhumming.", pyqExampleId: "ea42e7b2-e00d-4c21-b540-99f038683426" },
          { cells: ["Andhra Pradesh", "Podu or Penda"] },
          { cells: ["Odisha", "Pama Dabi, Koman or Bringa"] },
          { cells: ["Western Ghats", "Kumari"] },
          { cells: ["South-eastern Rajasthan", "Valre or Waltre"] },
          { cells: ["Himalayan belt", "Khil"] },
          { cells: ["Jharkhand", "Kuruwa"] },
          { cells: ["North-eastern region", "Jhumming"] },
          { cells: ["Mexico and Central America", "Milpa"] },
          { cells: ["Venezuela", "Conuco"] },
          { cells: ["Brazil", "Roca"] },
          { cells: ["Central Africa", "Masole"] },
          { cells: ["Indonesia", "Ladang"] },
          { cells: ["Vietnam", "Ray"] },
        ],
        caption: "For two marks, give a few Indian names with their states and a few foreign names with their countries.",
      },
      selfCheckExample: {
        prompt: "Write the name of slash and burn farming in each place: Jharkhand, Indonesia, the Himalayan belt.",
        steps: [
          "Jharkhand: Kuruwa.",
          "Indonesia: Ladang.",
          "Himalayan belt: Khil.",
        ],
        answer: "Kuruwa, Ladang, Khil",
      },
      practiceSet: [
        { prompt: "What is slash and burn farming called in Madhya Pradesh?", answer: "Bewar or Dahiya" },
        { prompt: "In which country is slash and burn farming called Roca?", answer: "Brazil" },
        { prompt: "What is the Andhra Pradesh name for slash and burn farming?", answer: "Podu or Penda" },
      ],
      pyqExampleId: "ea42e7b2-e00d-4c21-b540-99f038683426",
      traps: [
        {
          title: "Mixing up Milpa and Masole",
          body: "Milpa is the name in Mexico and Central America. Masole is the name in Central Africa.",
        },
        {
          title: "Names without places",
          body: "A bare list of words earns little. Write each name with its state or country, for example Kumari in the Western Ghats.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxag-commercial",
      name: "Intensive subsistence and commercial farming",
      intuition:
        "Two farmers can both use fertiliser and irrigation. One does it to squeeze enough food for his family out of a tiny plot. The other does it to sell a big harvest in the market. The first is intensive subsistence farming; the second is commercial farming.",
      definition:
        "- **Intensive subsistence farming** is found where there is **high population pressure on land**. It is **labour-intensive**, and uses high doses of biochemical inputs and irrigation to get more out of the land.\n" +
        "- The **right of inheritance** splits land among the next generations, so holdings become too small to pay. With no other way to earn, farmers still try to take the most from their small plots.\n" +
        "- **Commercial farming** uses **higher doses of modern inputs**: **high yielding variety (HYV) seeds, chemical fertilisers, insecticides and pesticides**, to get higher productivity. The crop is grown for **sale in the market**.\n" +
        "- How commercial the farming is **varies from region to region**. Rice is a commercial crop in **Haryana and Punjab**, but a subsistence crop in **Odisha**.",
      authoredExample: {
        prompt: "Rice is grown both in Punjab and in Odisha. Why is it called a commercial crop in one state and a subsistence crop in the other?",
        steps: [
          "In Punjab and Haryana rice is grown with HYV seeds, fertilisers and pesticides, mainly for sale in the market.",
          "In Odisha rice is grown mainly to feed the farmer's own family.",
          "So the same crop can be commercial in one region and subsistence in another.",
        ],
        answer: "Commercial in Punjab (grown for sale with modern inputs), subsistence in Odisha (grown for the family)",
      },
      selfCheckExample: {
        prompt: "Give two differences between intensive subsistence farming and commercial farming.",
        steps: [
          "Purpose: intensive subsistence farming feeds the farmer's family; commercial farming grows crops for sale.",
          "Cause: intensive subsistence farming comes from high population pressure on small holdings; commercial farming uses large doses of HYV seeds, fertilisers and pesticides for high productivity.",
        ],
        answer: "Family use versus sale, and small crowded holdings versus heavy modern inputs for profit",
      },
      practiceSet: [
        { prompt: "Where is intensive subsistence farming practised?", answer: "In areas of high population pressure on land" },
        { prompt: "Which right has made land holdings too small to pay in India?", answer: "The right of inheritance" },
        { prompt: "In which state is rice a subsistence crop, though it is commercial in Punjab?", answer: "Odisha" },
      ],
      pyqExampleId: "43f58ad9-f13e-44a3-a462-1ac03c3d53ce",
      traps: [
        {
          title: "Fertiliser means commercial",
          body: "Intensive subsistence farming also uses biochemical inputs and irrigation. What makes farming commercial is growing the crop for the market.",
        },
        {
          title: "Naming the inputs loosely",
          body: "Write the inputs by name: HYV seeds, chemical fertilisers, insecticides and pesticides. \"Modern things\" earns nothing.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxag-plantation",
      name: "Plantation farming",
      intuition:
        "A tea garden in Assam is one crop stretching over hill after hill, worked by hundreds of labourers, with a factory nearby waiting for the leaves. It is farming and industry joined together, which is what a plantation is.",
      definition:
        "- **Plantation** is a type of **commercial farming**. A **single crop** is grown over a **large area**.\n" +
        "- It joins agriculture and industry: the whole produce is used as **raw material** in its own industry.\n" +
        "- It needs **capital-intensive inputs** and **migrant labourers**.\n" +
        "- Since the crop is grown for the market, a good **network of transport and communication** linking the plantations, the processing industries and the markets is needed.\n" +
        "- Plantation crops of India: **tea, coffee, rubber, sugarcane, banana**. Tea in **Assam and North Bengal**, coffee in **Karnataka**.",
      table: {
        columns: ["Feature", "Primitive subsistence", "Plantation"],
        rows: [
          { cells: ["Size of land", "Small patches", "Large area under a single crop"] },
          { cells: ["Who works", "Family or community", "Migrant labourers"] },
          { cells: ["Inputs", "Simple tools, no fertiliser", "Heavy capital and modern inputs"] },
          { cells: ["Produce goes to", "The farmer's family", "Industries as raw material"], noteAmber: "Board 2024 asked two features of plantation agriculture.", pyqExampleId: "935e0106-afa4-43ac-bcaf-4e1311624bc9" },
          { cells: ["Example crops", "Cereals and other food crops", "Tea, coffee, rubber, sugarcane, banana"] },
        ],
        caption: "A \"distinguish\" answer needs both sides of each point, one point a line.",
      },
      selfCheckExample: {
        prompt: "Why does a plantation need a well-developed network of transport and communication?",
        steps: [
          "The crop is grown mainly for the market and goes to industries as raw material.",
          "So the plantation must be linked quickly to processing industries and to markets.",
        ],
        answer: "Its produce must reach processing industries and markets",
      },
      practiceSet: [
        { prompt: "Name two plantation crops of India.", answer: "Tea and coffee (or rubber, sugarcane, banana)" },
        { prompt: "Which state is known for coffee plantations?", answer: "Karnataka" },
        { prompt: "Plantation farming is a type of which farming?", answer: "Commercial farming" },
      ],
      pyqExampleId: "935e0106-afa4-43ac-bcaf-4e1311624bc9",
      traps: [
        {
          title: "Many crops on one plantation",
          body: "A plantation grows a single crop over a large area. Growing several food crops on a small plot is subsistence farming.",
        },
        {
          title: "Family labour on plantations",
          body: "Plantations use migrant labourers and large capital. Family labour belongs to primitive subsistence farming.",
        },
      ],
    },
  ],
};
