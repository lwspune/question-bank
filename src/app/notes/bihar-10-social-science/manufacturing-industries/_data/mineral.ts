import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_MI_MINERAL_NOTE: SubtopicNote = {
  subtopicName: "Mineral-based Industries",
  title: "Mineral-based Industries: Iron and Steel, and Cement",
  oneLineDefinition:
    "Iron and steel is the basic heavy industry that every other industry depends on, and it gathers on the Chhotanagpur plateau where its raw materials lie close together, while cement is made from bulky limestone and gypsum.",
  whyItMatters:
    "4 questions, all MCQs: the Five Year Plan of Bokaro and the region with most steel plants (2024), the steel plant built with British help and the raw materials of cement (2026). Learn each steel plant with its state and the country that helped build it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxmi-steel-location",
      name: "Why steel plants gather on the Chhotanagpur plateau",
      intuition:
        "A steel plant eats mountains of iron ore, coal and limestone, and its finished steel is heavy too. Carrying such loads far is costly. So the plant goes where the raw materials lie side by side, and in India that place is the Chhotanagpur plateau.",
      definition:
        "- **Iron and steel** is the **basic industry**: all other industries, heavy, medium and light, depend on it for their machinery. Steel use is often taken as the **index of a country's development**.\n" +
        "- It is a **heavy industry**: its raw materials and its finished goods are **heavy and bulky**, so transport costs are high.\n" +
        "- Raw materials: **iron ore, coking coal and limestone** in a ratio of about **4 : 2 : 1**, with some **manganese** to harden the steel.\n" +
        "- The **Chhotanagpur plateau** region, part of the peninsular plateau, has the **largest number of iron and steel plants**.\n" +
        "- Its advantages: **low cost of iron ore**, **high-grade raw materials close by**, **cheap labour** and a **large home market** that can grow.",
      formula: {
        label: "Raw materials for steel",
        latex: "\\text{iron ore} : \\text{coking coal} : \\text{limestone} \\approx 4 : 2 : 1",
      },
      authoredExample: {
        prompt: "A company wants to build a new steel plant. Why would it prefer a site near iron ore and coal mines?",
        steps: [
          "Steel needs very large amounts of bulky raw materials: iron ore, coking coal and limestone.",
          "Carrying them far raises costs, so the cheapest site is where they lie close together.",
          "It must also have transport to send the heavy finished steel to markets.",
        ],
        answer: "To cut the high cost of moving bulky raw materials, with transport for the finished steel",
      },
      selfCheckExample: {
        prompt: "Give two reasons why iron and steel is called a basic industry.",
        steps: [
          "Other industries, heavy, medium and light, depend on it for their machinery.",
          "Its products are raw materials for many other goods, from construction material to tools.",
        ],
        answer: "Other industries depend on it for machinery, and its products are raw materials for many goods",
      },
      practiceSet: [
        { prompt: "Which metal is added to harden steel?", answer: "Manganese" },
        { prompt: "Why is iron and steel called a heavy industry?", answer: "Its raw materials and finished goods are heavy and bulky" },
        { prompt: "What does steel use tell us about a country?", answer: "It is taken as an index of the country's development" },
      ],
      pyqExampleId: "59967a5e-9c08-42b4-959d-b3581104393d",
      traps: [
        {
          title: "Steel plants on the coast or in the Himalayas",
          body: "Most plants are on the peninsular plateau, in the Chhotanagpur region, near the mines. The Himalayan region and the western coast are not the steel belt.",
        },
        {
          title: "Coal named as the only raw material",
          body: "Steel needs three main raw materials: iron ore, coking coal and limestone. Leaving one out loses the point.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxmi-steel-plants",
      name: "India's major steel plants",
      intuition:
        "After Independence India could not build big steel plants alone. Friendly countries lent their skill: the Soviet Union, West Germany and Britain each helped build one plant, and the Soviet Union came back for another.",
      definition:
        "- **TISCO, Jamshedpur** (Jharkhand) is a **private sector** plant, started by the Tatas in 1907.\n" +
        "- In the **Second Five Year Plan** three public sector plants came up with foreign help: **Bhilai** with the **Soviet Union**, **Rourkela** with **West Germany**, and **Durgapur** with **Britain**.\n" +
        "- **Bokaro Steel** was set up in **1964**, during the **Third Five Year Plan**, also with **Soviet** help.\n" +
        "- These public sector plants are now run by **SAIL** (Steel Authority of India Limited).",
      table: {
        columns: ["Plant", "State", "Built with the help of"],
        rows: [
          { cells: ["Durgapur", "West Bengal", "Britain"], noteAmber: "Board 2026 asked which steel plant was built with British collaboration.", pyqExampleId: "cf5b1fa3-b989-455b-9add-084bd7bf4071" },
          { cells: ["Bhilai", "Chhattisgarh", "Soviet Union"] },
          { cells: ["Rourkela", "Odisha", "West Germany"] },
          { cells: ["Bokaro", "Jharkhand", "Soviet Union"] },
          { cells: ["TISCO, Jamshedpur", "Jharkhand", "Private, built by the Tatas"] },
        ],
        caption: "Learn the three helper countries as a set: Soviet Union for Bhilai and Bokaro, West Germany for Rourkela, Britain for Durgapur.",
      },
      selfCheckExample: {
        prompt: "Which steel plant in Odisha was built with German help?",
        steps: [
          "The plant built with West German collaboration is Rourkela.",
          "Rourkela is in Odisha.",
        ],
        answer: "Rourkela",
      },
      practiceSet: [
        { prompt: "In which state is the Bhilai steel plant?", answer: "Chhattisgarh" },
        { prompt: "Which country helped to build Bokaro Steel?", answer: "The Soviet Union" },
        { prompt: "Is TISCO a public sector or a private sector plant?", answer: "Private sector" },
      ],
      pyqExampleId: "cf5b1fa3-b989-455b-9add-084bd7bf4071",
      traps: [
        {
          title: "Bhilai built with British help",
          body: "Bhilai was built with Soviet help. The British helped with Durgapur.",
        },
        {
          title: "Bokaro in the Second Plan",
          body: "Bhilai, Rourkela and Durgapur belong to the Second Plan. Bokaro was set up in 1964, in the Third Plan.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxmi-cement",
      name: "The cement industry",
      intuition:
        "Every house, bridge and dam needs cement, and cement needs rock. Limestone is quarried, heated with other minerals and ground into powder. The rock is heavy, so cement plants sit near limestone, coal and a railway line.",
      definition:
        "- Cement is needed for **houses, factories, bridges, roads, airports and dams**.\n" +
        "- It needs **bulky and heavy raw materials**: **limestone** (the main one), **silica** and **gypsum**. Clay or **bauxite** supplies the alumina in the mix, and gypsum controls how fast cement sets.\n" +
        "- It also needs **coal, electric power and rail transport**.\n" +
        "- The **first cement plant** was set up in **Chennai in 1904**; the industry grew after Independence.\n" +
        "- Plants in **Gujarat** are placed to reach the market in the **Gulf countries**.",
      table: {
        columns: ["Raw material", "Its job in cement"],
        rows: [
          { cells: ["Limestone", "The main raw material"], noteAmber: "Board 2026 asked the raw material of cement: limestone, bauxite and gypsum are all used.", pyqExampleId: "12c55c53-f68e-4f2d-a4e3-9d1ecc2e7d1d" },
          { cells: ["Silica", "Part of the raw mix"] },
          { cells: ["Clay or bauxite", "Supplies alumina to the mix"] },
          { cells: ["Gypsum", "Added at the end to control setting"] },
          { cells: ["Coal and power", "Fuel to heat the mix"] },
        ],
        caption: "If limestone, bauxite and gypsum all appear as options, choose all of these.",
      },
      selfCheckExample: {
        prompt: "Why do cement plants need good rail transport?",
        steps: [
          "The raw materials, limestone, silica and gypsum, are bulky and heavy.",
          "The finished cement must also reach building sites all over the country, so rail links keep costs down.",
        ],
        answer: "To move bulky raw materials and heavy finished cement cheaply",
      },
      practiceSet: [
        { prompt: "Where was India's first cement plant set up?", answer: "Chennai" },
        { prompt: "Why are cement plants of Gujarat well placed?", answer: "They can reach the market in the Gulf countries" },
        { prompt: "What is the main raw material of cement?", answer: "Limestone" },
      ],
      pyqExampleId: "12c55c53-f68e-4f2d-a4e3-9d1ecc2e7d1d",
      traps: [
        {
          title: "Bauxite only for aluminium",
          body: "Bauxite is the ore of aluminium, but it can also supply alumina to cement. In the cement MCQ it is one of the right answers.",
        },
        {
          title: "Cement as an agro-based industry",
          body: "Cement uses limestone, a mineral, so it is mineral-based, like iron and steel.",
        },
      ],
    },
  ],
};
