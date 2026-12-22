import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_GE_AGRICULTURE_NOTE: SubtopicNote = {
  subtopicName: "Agriculture",
  title: "Agriculture",
  oneLineDefinition:
    "Agriculture is the primary activity of growing crops, fruits, vegetables and flowers and rearing livestock; it is practised as subsistence or commercial farming, and each crop needs its own climate and soil.",
  whyItMatters:
    "11 questions, all from Paper II, from all eight sittings: one from August 2023, six from the four 2024 sittings and four from the three 2026 sittings. Most are matching items or 'choose the correct statements'. The papers ask what agriculture includes, the words sericulture, pisciculture, viticulture and horticulture, the types of farming and where each is practised, why the Prairies are the 'Granaries of the World' and why the USA farmer works like a businessman, and the climate each crop needs (jute alone appears in three of them).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xgeag-types",
      name: "What agriculture is and the types of farming",
      intuition:
        "A family growing food for itself and a company growing wheat for the world market are both farming, but in very different ways.",
      definition:
        "- **Agriculture** is a **primary activity**. It includes **growing crops, fruits, vegetables and flowers** and **rearing of livestock**. The word comes from Latin ager (soil) and culture (cultivation).\n" +
        "- Related words: **sericulture** is commercial rearing of **silkworms**; **pisciculture** is breeding **fish** in tanks and ponds; **viticulture** is cultivation of **grapes**; **horticulture** is growing **vegetables, flowers and fruits** for commercial use.\n" +
        "- **Subsistence farming** meets the needs of the **farmer's own family**, with low technology and family labour.\n" +
        "- **Intensive subsistence agriculture**: a small plot, simple tools, much labour; rice is the main crop. It is found in the **thickly populated** monsoon lands of south, southeast and east Asia.\n" +
        "- **Primitive subsistence** farming includes **shifting cultivation** (slash and burn) in **thickly forested** areas of heavy rain (Amazon basin, tropical Africa, northeast India, where it is called jhumming), and **nomadic herding**, in which herders move with their animals along fixed routes in **semi-arid and arid regions** (Sahara, Central Asia, Rajasthan, Jammu and Kashmir).\n" +
        "- **Commercial farming** grows crops and rears animals **for sale**, on large areas with much capital and machines. It includes **commercial grain farming** (wheat and maize in the **temperate grasslands**), **mixed farming** (food and fodder crops with livestock) and **plantations** (one crop such as tea, coffee, rubber or sugarcane).",
      table: {
        columns: ["Type of farming", "Where", "Key feature"],
        rows: [
          {
            cells: ["Subsistence farming", "Many developing countries", "Meets the needs of the farmer's own family"],
            pyqExampleId: "2b4b2406-4c60-49d1-b0f5-cf1937457230",
            noteAmber: "Paper II, 14 December 2024: moving from place to place with animals is nomadic herding, not shifting cultivation.",
          },
          { cells: ["Intensive subsistence", "Thickly populated monsoon Asia", "Small plot, much labour, rice"] },
          {
            cells: ["Shifting cultivation", "Thickly forested areas", "Clear, burn, farm, then move on"],
            pyqExampleId: "87170510-9f43-497a-a870-464d8e99db25",
            noteAmber: "Paper II, August 2023: a matching item on four types of farming.",
          },
          { cells: ["Nomadic herding", "Semi-arid and arid regions", "Herders move with animals for fodder and water"] },
          { cells: ["Commercial grain farming", "Temperate grasslands", "Wheat and maize on huge farms"] },
          { cells: ["Plantation", "Tropical regions", "One crop: tea, coffee, rubber, sugarcane"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A herder in western Rajasthan moves every season with his camels and goats along the same routes, looking for fodder and water. What type of farming is this, and which group does it belong to?",
        steps: [
          "Moving with animals from place to place for fodder and water is nomadic herding.",
          "It is practised to feed the herder's own family, so it is primitive subsistence farming.",
        ],
        answer: "Nomadic herding, a kind of primitive subsistence farming",
      },
      practiceSet: [
        { prompt: "What is the farming called in which land is used for food and fodder crops and for rearing livestock?", answer: "Mixed farming" },
        { prompt: "What is shifting cultivation called in northeast India?", answer: "Jhumming" },
        { prompt: "Which type of farming grows a single crop like rubber or tea for sale?", answer: "Plantation agriculture" },
        { prompt: "Is agriculture a primary, secondary or tertiary activity?", answer: "A primary activity" },
      ],
      pyqExampleId: "5254dd10-9901-4ea5-8933-00188f84a63b",
      traps: [
        {
          title: "Seri is silk, pisci is fish, viti is grapes",
          body: "Match the root: sericulture (silkworms), pisciculture (fish), viticulture (grapes), horticulture (fruits, vegetables, flowers). The options shuffle them.",
        },
        {
          title: "Shifting cultivation is not nomadic herding",
          body: "In shifting cultivation the farmer moves to a new forest plot when the soil is tired. People moving with their animals is nomadic herding.",
        },
        {
          title: "Use the book's list for 'agriculture includes'",
          body: "The book's definition names crops, fruits, vegetables, flowers and livestock. Pisciculture is defined separately, and the papers leave it out of 'agriculture includes'.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xgeag-farms",
      name: "Farms in India and the USA, and the Prairies",
      intuition:
        "Munna Lal in Uttar Pradesh farms 1.5 hectares with help from his family; Joe Horan in Iowa farms about 300 hectares with machines and a computer. Same work, very different scale.",
      definition:
        "- Developing countries with large populations mostly practise **intensive** farming on **small holdings**; large holdings suit **commercial** farming, as in the USA, Canada and Australia.\n" +
        "- **A farm in India:** about 1.5 hectares; the farmer lives in the village; he rents a tractor (some still plough with bullocks), takes credit to buy seeds, and sells at the mandi, often when prices are low because he **lacks storage**.\n" +
        "- **A farm in the USA:** about 250 to 300 hectares; the farmer lives on the farm; **soil is tested** so fertilisers are used as needed; a computer linked to a **satellite** shows the field; **tractors, seed drills, combine harvesters** do the work; grain goes to **automated grain storage**. The farmer **works like a businessman**, not a peasant.\n" +
        "- The **Prairies** of North America are called the **'Granaries of the World'** because of their huge surplus of **wheat**. **Scientific methods** of cultivation and machines such as tractors, harvesters and combines have made the **USA and Canada** surplus food producers, with hardworking farmers on huge farms.",
      table: {
        columns: ["Topic", "Fact"],
        rows: [
          {
            cells: ["Why the Prairies give surplus wheat", "Scientific cultivation and hardworking farmers; technology is used a lot and rainfall is moderate, not lacking"],
            pyqExampleId: "28128573-acab-4a8c-b71f-6d52ee8bcbf3",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["Who became surplus producers by machine farming", "The USA and Canada, not South Africa"],
            pyqExampleId: "74e5697a-7049-4a26-bb83-276e5d50c5fa",
            noteAmber: "Paper II, 14 December 2024: the Assertion is true, the Reason false.",
          },
          { cells: ["Size of a typical USA farm", "About 250 hectares"] },
          { cells: ["Size of the Indian farm in the book", "About 1.5 hectares"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A farmer sells his whole wheat crop at the mandi just after harvest, though prices are low that week. Going by the book's Indian farm, what is the most likely reason?",
        steps: [
          "The book says most such farmers lack storage facilities.",
          "With nowhere to keep the grain, he must sell at once, even when the market is not in his favour.",
        ],
        answer: "He has no storage, so he is forced to sell straight away",
      },
      practiceSet: [
        { prompt: "Where does the USA farmer in the book live: in the main village or on the farm?", answer: "On the farm" },
        { prompt: "Which crop makes the Prairies the 'Granaries of the World'?", answer: "Wheat" },
        { prompt: "How does a USA farmer know how much fertiliser his field needs?", answer: "He sends soil samples to a soil testing laboratory." },
        { prompt: "Name two machines used on a USA farm.", answer: "Any two of: tractors, seed drills, levellers, combine harvesters, threshers." },
      ],
      pyqExampleId: "69b4e240-5131-404d-acc5-9016baa18fd0",
      traps: [
        {
          title: "USA farms are large, not small",
          body: "'Farm size is small' is the wrong reason. USA farms run to hundreds of hectares; small holdings belong to the Indian farm.",
        },
        {
          title: "Read which country the Reason names",
          body: "Machine farming made the USA and Canada surplus producers. A Reason that names South Africa is false even though the Prairies really are the 'Granaries of the World'.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xgeag-crops",
      name: "Major crops and the climate they need",
      intuition:
        "Each crop has its favourite weather: rice and jute love heat and heavy rain, wheat likes moderate weather, and tea likes cool hills with rain all year.",
      definition:
        "- **Rice:** high temperature, high humidity and rainfall; alluvial clayey soil that holds water. China leads, followed by India.\n" +
        "- **Wheat:** moderate temperature and rainfall in the growing season, bright sunshine at harvest; well-drained loamy soil. In India it is a winter crop.\n" +
        "- **Maize:** moderate temperature, rainfall and lots of sunshine; well-drained fertile soil.\n" +
        "- **Millets** (jowar, bajra, ragi): hardy; grow on less fertile, sandy soils with low rainfall.\n" +
        "- **Cotton:** high temperature, light rainfall, about 210 frost-free days and bright sunshine; black and alluvial soils.\n" +
        "- **Jute** ('golden fibre'): alluvial soil, **high temperature, heavy rainfall and humid climate**. **India and Bangladesh** lead.\n" +
        "- **Coffee:** **warm and wet** climate, well-drained loamy soil on hill slopes. Brazil leads.\n" +
        "- **Tea:** **cool climate** and **well-distributed high rainfall** all year, on gentle slopes with well-drained loamy soil.",
      table: {
        columns: ["Crop", "Climate", "Leading producers"],
        rows: [
          {
            cells: ["Jute", "High temperature, heavy rainfall, humid; alluvial soil", "India and Bangladesh"],
            pyqExampleId: "70807a71-b985-402f-959d-6061e4482839",
            noteAmber: "Paper II, 15 December 2024: the four clues point to jute, not rice.",
          },
          {
            cells: ["Coffee", "Warm and wet; hill slopes", "Brazil, then Colombia and India"],
            pyqExampleId: "e1dc31c8-c66f-47d3-b97e-6ebcb70ea26f",
            noteAmber: "Paper II, July 2024: neither 'coffee: cool and dry' nor 'tea: warm' is correct.",
          },
          { cells: ["Tea", "Cool; high rainfall spread through the year", "Kenya, India, China, Sri Lanka"] },
          { cells: ["Wheat", "Moderate temperature and rainfall; sunny harvest", "USA, Canada, Argentina, Russia, India and others"] },
          { cells: ["Rice", "High temperature, humidity and rainfall", "China, then India"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A crop needs high temperature, light rainfall, about 210 frost-free days and bright sunshine, and grows best on black soil. Which crop is it?",
        steps: [
          "Light rainfall rules out rice and jute, which need heavy rain.",
          "Black soil with high temperature, sunshine and 210 frost-free days is the book's description of cotton.",
        ],
        answer: "Cotton",
      },
      practiceSet: [
        { prompt: "Which crop is called the 'golden fibre'?", answer: "Jute" },
        { prompt: "Which crops can grow on less fertile, sandy soils with low rainfall?", answer: "Millets: jowar, bajra and ragi." },
        { prompt: "Which country is the leading producer of coffee?", answer: "Brazil" },
        { prompt: "In which season is wheat grown in India?", answer: "Winter" },
      ],
      pyqExampleId: "a4ec98d2-c55f-4a17-99e9-a958dd3a4b0a",
      traps: [
        {
          title: "Coffee warm, tea cool",
          body: "The papers swap the two beverage crops. Coffee needs a warm and wet climate; tea needs a cool climate with rain spread through the year.",
        },
        {
          title: "Jute needs heat and heavy rain",
          body: "'Low temperature and low rainfall' is the opposite of what jute needs. Drop every option that contains it.",
        },
      ],
    },
  ],
};
