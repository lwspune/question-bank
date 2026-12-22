import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_MI_MINERAL_NOTE: SubtopicNote = {
  subtopicName: "Mineral-based Industries",
  title: "Mineral-based Industries: Iron and Steel, Aluminium and Cement",
  oneLineDefinition:
    "Mineral-based industries use minerals as raw material: iron and steel is the basic industry, aluminium smelting comes second among metal industries, and cement needs limestone, silica and gypsum.",
  whyItMatters:
    "4 questions, the busiest page of the chapter. MCQs asked the second most important metallurgical industry (2023) and, in 2024 and again in 2026, the industry that uses limestone, silica and gypsum; a 2026 one-line answer asked why iron and steel is called a basic industry.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxmi-basic-industry",
      name: "Why iron and steel is the basic industry",
      intuition:
        "Before a factory can make bicycles, trains or medicines, it needs machines, and machines are made of steel. So every other industry rests on iron and steel, like a house rests on its foundation.",
      definition:
        "- **Basic industry:** iron and steel is the **basic industry** because all other industries, **heavy, medium and light**, depend on it for their **machinery**.\n" +
        "- Steel is needed for engineering goods, construction material, defence, medical, telephonic and scientific equipment and many consumer goods.\n" +
        "- The production and consumption of steel is often taken as the **index of a country's development**.\n" +
        "- It is also a **heavy industry**: what goes in (ore, coal, limestone) and what comes out (steel) both weigh a lot, which makes moving them costly.\n" +
        "- **Raw materials:** iron ore, coking coal and limestone in the ratio of about **4 : 2 : 1**, with some manganese to harden the steel.\n" +
        "- The **Chhotanagpur plateau** has the most iron and steel plants, because of low-cost iron ore, high-grade raw materials close by and cheap labour.",
      formula: {
        label: "Raw materials of iron and steel by weight",
        latex: "\\text{iron ore} : \\text{coking coal} : \\text{limestone} \\approx 4 : 2 : 1",
      },
      authoredExample: {
        prompt: "A steel plant uses 1,400 tonnes of raw materials a day in the ratio iron ore : coking coal : limestone = 4 : 2 : 1. How much of each does it use?",
        steps: [
          "Total parts = 4 + 2 + 1 = 7, so one part = 1,400 ÷ 7 = 200 tonnes.",
          "Iron ore = 4 × 200 = 800 tonnes; coking coal = 2 × 200 = 400 tonnes; limestone = 1 × 200 = 200 tonnes.",
        ],
        answer: "Iron ore 800 tonnes, coking coal 400 tonnes, limestone 200 tonnes",
      },
      selfCheckExample: {
        prompt: "Why is iron and steel called a heavy industry?",
        steps: [
          "Its raw materials, iron ore, coking coal and limestone, are heavy and bulky.",
          "Its finished goods are heavy too, so transport costs are high.",
        ],
        answer: "Because both its raw materials and its finished goods are heavy and bulky",
      },
      practiceSet: [
        { prompt: "What is often regarded as the index of a country's development?", answer: "The production and consumption of steel" },
        { prompt: "Which mineral is added in small amounts to harden steel?", answer: "Manganese" },
        { prompt: "Which region has the largest concentration of iron and steel plants?", answer: "The Chhotanagpur plateau" },
      ],
      pyqExampleId: "d180fbb5-1f2c-44bd-9e53-936c6b627061",
      traps: [
        {
          title: "Mixing up basic and heavy",
          body: "It is basic because other industries depend on it for machinery. It is heavy because its raw materials and products are bulky. Answer the word that is asked.",
        },
        {
          title: "Getting the ratio backwards",
          body: "Iron ore is the largest share, then coking coal, then limestone: about 4 : 2 : 1.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxmi-aluminium-cement",
      name: "Aluminium smelting and the cement industry",
      intuition:
        "Two industries, two bulky raw materials. Aluminium is pulled out of reddish bauxite rock with huge amounts of electricity; cement is ground out of limestone, silica and gypsum.",
      definition:
        "- **Aluminium smelting** is the **second most important metallurgical industry** in India, after iron and steel.\n" +
        "- Its raw material is **bauxite**, a very bulky, dark reddish rock. The two prime factors for its location are a **regular supply of electricity** and an **assured source of raw material** at minimum cost.\n" +
        "- Smelting plants are in **Odisha, West Bengal, Kerala, Uttar Pradesh, Chhattisgarh, Maharashtra and Tamil Nadu**.\n" +
        "- **Cement** is essential for building houses, factories, bridges, roads, airports and dams. It needs bulky, heavy raw materials: **limestone, silica and gypsum**, plus coal, electric power and rail transport.\n" +
        "- The **first cement plant** was set up in **Chennai in 1904**. Plants in **Gujarat** have easy access to markets in the Gulf countries.",
      table: {
        columns: ["Industry", "Main raw material", "Key fact"],
        rows: [
          {
            cells: ["Aluminium smelting", "Bauxite", "Second most important metallurgical industry"],
            noteAmber: "Board 2023 asked this as an MCQ. Iron and steel is first; aluminium is second.",
            pyqExampleId: "5162b999-6fad-4d71-bc37-80d93d0b8167",
          },
          {
            cells: ["Cement", "Limestone, silica and gypsum", "First plant in Chennai; Gujarat plants serve the Gulf"],
            noteAmber: "Board 2024 and Board 2026 both asked which industry uses these three. Cement.",
            pyqExampleId: "ab18adf4-0015-4b56-89fc-32ab8697b9d8",
          },
          { cells: ["Iron and steel", "Iron ore, coking coal and limestone", "The basic industry"] },
        ],
        caption: "Limestone appears in both cement and steel, but silica and gypsum point to cement alone.",
      },
      selfCheckExample: {
        prompt: "State the two prime factors that decide where an aluminium smelter is located.",
        steps: [
          "Smelting needs a regular supply of electricity.",
          "It also needs an assured source of bauxite at minimum cost.",
        ],
        answer: "Steady electric power, and bauxite available cheaply and reliably",
      },
      practiceSet: [
        { prompt: "What is the raw material of aluminium smelting?", answer: "Bauxite" },
        { prompt: "Where was the first cement plant in India set up?", answer: "In Chennai" },
        { prompt: "Why do cement plants in Gujarat have an advantage?", answer: "They have easy access to markets in the Gulf countries" },
        { prompt: "Name two states with aluminium smelting plants.", answer: "Any two of Odisha, West Bengal, Kerala, Uttar Pradesh, Chhattisgarh, Maharashtra, Tamil Nadu" },
      ],
      pyqExampleId: "ab18adf4-0015-4b56-89fc-32ab8697b9d8",
      traps: [
        {
          title: "Choosing iron and steel for limestone",
          body: "Steel uses limestone too, but with iron ore and coking coal. Limestone with silica and gypsum is the cement industry.",
        },
        {
          title: "Putting aluminium first",
          body: "Iron and steel is the most important metallurgical industry. Aluminium smelting is second.",
        },
        {
          title: "Forgetting electricity for aluminium",
          body: "An aluminium smelter is located for power as much as for bauxite. A regular supply of electricity is one of its two prime factors.",
        },
      ],
    },
  ],
};
