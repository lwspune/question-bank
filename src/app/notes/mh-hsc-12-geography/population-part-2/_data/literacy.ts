import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_P2_LITERACY_NOTE: SubtopicNote = {
  subtopicName: "Literacy and Education",
  title: "Literacy Rate and Regional Differences",
  oneLineDefinition:
    "Why the literacy rate is an indicator of development, how India defines a literate person, and how literacy differs by region and between men and women.",
  whyItMatters:
    "Eighteen questions, twelve from board papers: the reason literacy shows development in every year, a 2024 bar graph on adult literacy by region and sex, and the Sub-Saharan belt on the map (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgp2-literacy-indicator",
      name: "Literacy as an indicator of development",
      intuition:
        "A literate person can learn a skill, read instructions and know their rights. A country full of such people works better and lives better.",
      definition:
        "The proportion of literate people is an **indicator of socio-economic development**. It reveals:\n\n" +
        "- the **standard of living**;\n" +
        "- the **social status of females**;\n" +
        "- the **availability of educational facilities**;\n" +
        "- the **policies of the government**.\n\n" +
        "Economic development is **both a cause and a consequence** of the literacy rate.\n\n" +
        "**Every country has its own definition** of literacy. In **India**, the literacy rate is the percentage of the population **above 7 years** of age that can **read, write and do arithmetic** with understanding.",
      table: {
        columns: ["Literacy reveals", "Why it matters"],
        rows: [
          { cells: ["Standard of living", "Literate people take up skilled, better paid work"] },
          { cells: ["Status of women", "Female literacy shows women's place in society"] },
          { cells: ["Educational facilities", "Schools and colleges must exist to make people literate"] },
          { cells: ["Government policy", "Spending on education shows the state's priorities"] },
        ],
      },
      pyqExampleId: "7399d182-fbbf-4c93-8843-5317b6cabca9",
      selfCheckExample: {
        prompt: "Why is economic development both a cause and a consequence of literacy?",
        steps: ["A richer country can build more schools, so literacy rises.", "Literate workers raise output, so the economy grows."],
        answer: "Each feeds the other: wealth spreads literacy, and literacy creates wealth.",
      },
      practiceSet: [
        { prompt: "Above what age is literacy counted in India?", answer: "Above 7 years" },
        { prompt: "True or false: every country has its own definition of literacy.", answer: "True" },
      ],
      traps: [
        {
          title: "Four things, not one",
          body: "A reason answer on literacy should name what it reveals: **living standard, status of women, educational facilities and government policy**. Saying only 'literate people earn more' is too thin.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgp2-literacy-regions",
      name: "Literacy by region and sex",
      intuition:
        "Literacy is high in Europe and East Asia and low in South Asia and Africa south of the Sahara, and almost everywhere women lag behind men.",
      definition:
        "From the book's graph of **adult literacy by region and sex (2016)**:\n\n" +
        "- Literacy differs even **within the same continent**.\n" +
        "- Higher than the world average: **Europe, North America, Eastern and South-Eastern Asia**.\n" +
        "- Lower: **Northern Africa, Western Asia, Southern Asia, Sub-Saharan Africa**.\n" +
        "- The **lowest** is **Sub-Saharan Africa**; **Central Asia** has full literacy.\n" +
        "- **Female literacy is not higher than male anywhere**; it is equal only where literacy is full (Central Asia), and the same in Europe and North America.",
      table: {
        columns: ["Region (2016)", "Adult literacy (%)"],
        rows: [
          { cells: ["Central Asia", "100"] },
          { cells: ["Europe and Northern America", "99"] },
          { cells: ["Eastern and South-Eastern Asia", "96"] },
          { cells: ["Southern Asia", "72"] },
          { cells: ["Sub-Saharan Africa", "65"], pyqExampleId: "ce4c6aff-5cea-47ee-9a62-b6d56835e271" },
        ],
        caption: "Totals read from the book's Fig. 2.3.",
      },
      pyqExampleId: "d99b3515-c950-4510-b4d6-3b0d6533c827",
      selfCheckExample: {
        prompt: "In which region do women fare better than men in literacy?",
        steps: ["Female literacy is never above male in any region of the graph.", "It only equals male literacy where literacy is full."],
        answer: "In none; they are equal only in Central Asia, and in Europe and North America.",
      },
      practiceSet: [
        { prompt: "Which region has the lowest adult literacy rate?", answer: "Sub-Saharan Africa" },
        { prompt: "Name two regions with literacy above the world average.", answer: "Europe and North America; Eastern and South-Eastern Asia" },
      ],
      traps: [
        {
          title: "Read the graph you are given",
          body: "Board graphs may show different regions from the book. Answer **from the bars printed in the question**, quoting their figures.",
        },
      ],
    },
  ],
};
