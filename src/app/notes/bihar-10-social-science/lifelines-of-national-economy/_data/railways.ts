import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_LL_RAILWAYS_NOTE: SubtopicNote = {
  subtopicName: "Railways and Pipelines",
  title: "Railways and Pipelines",
  oneLineDefinition:
    "Indian Railways, the country's largest public sector undertaking, is run through zones, each with its own headquarters; pipelines carry crude oil, petroleum products and gas from fields to refineries and plants.",
  whyItMatters:
    "1 question. A 2024 MCQ gave four cities and asked which is not the headquarters of any railway zone. Learn the zone headquarters, Bihar's first among them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxll-zones",
      name: "Railway zones and their headquarters",
      intuition:
        "One office cannot run every train in a country this large, so the railway is split into zones, each run from one city. An MCQ names four cities; strike out the three that run a zone and the odd one is left.",
      definition:
        "- The **Indian Railways** is the **largest public sector undertaking** in the country.\n" +
        "- The **first train** ran from **Mumbai to Thane in 1853**, a distance of **34 km**.\n" +
        "- The railway is organised into **zones**; the book counts **17**.\n" +
        "- Bihar has the headquarters of the **East Central Railway** at **Hajipur**.\n" +
        "- Physiographic, economic and administrative factors shape the rail map: lines are dense on the level, crowded northern plains and thin in the Himalayas and other hilly areas.",
      table: {
        columns: ["Railway zone", "Headquarters"],
        rows: [
          {
            cells: ["East Central Railway", "Hajipur (Bihar)"],
            noteAmber: "Board 2024 asked which of four cities is not a zone headquarters.",
          },
          { cells: ["South East Central Railway", "Bilaspur (Chhattisgarh)"] },
          { cells: ["Eastern Railway and South Eastern Railway", "Kolkata"] },
          { cells: ["Northern Railway", "New Delhi"] },
          { cells: ["North Eastern Railway", "Gorakhpur"] },
          { cells: ["West Central Railway", "Jabalpur (Madhya Pradesh)"] },
        ],
      },
      pyqExampleId: "10fc79d6-fd23-4f54-a5a1-7ac73eb099ba",
      practiceSet: [
        { prompt: "Between which two places did the first train in India run, and in which year?", answer: "From Mumbai to Thane, in 1853" },
        { prompt: "Which railway zone has its headquarters at Gorakhpur?", answer: "The North Eastern Railway" },
        { prompt: "Which is the largest public sector undertaking in India?", answer: "The Indian Railways" },
      ],
      traps: [
        {
          title: "Every big city is a zone headquarters",
          body: "Some large cities, such as Indore and Patna, are not zone headquarters. The zone with its headquarters in Madhya Pradesh is run from Jabalpur, and Bihar's from Hajipur.",
        },
        {
          title: "Patna for East Central Railway",
          body: "The East Central Railway is run from Hajipur, across the Ganga from Patna. Write Hajipur.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxll-pipelines",
      name: "The three pipeline networks",
      intuition:
        "A pipe does not stop at signals or get stuck in traffic. Once laid, it pushes oil or gas day and night to the refinery or fertiliser plant at the other end, with almost no loss on the way.",
      definition:
        "- Pipelines once carried water to cities and industries; now they carry **crude oil, petroleum products and natural gas** from oil and gas fields to refineries, fertiliser factories and big power plants.\n" +
        "- Laying them costs a lot, but running them costs little and there are no delays or trans-shipment losses.\n" +
        "**Three networks:**\n" +
        "- From the oil field in **upper Assam to Kanpur** (Uttar Pradesh), via Guwahati, **Barauni** and Allahabad, with a branch from Barauni to Haldia.\n" +
        "- From **Salaya** in Gujarat to **Jalandhar** in Punjab, via Viramgam, Mathura, Delhi and Sonipat.\n" +
        "- The **Hazira-Vijaipur-Jagdishpur (HVJ)** gas pipeline, linking the Mumbai High and Bassein gas fields with fertiliser, power and industrial plants of western and northern India.",
      formula: {
        label: "Learn each network as a line",
        latex: "\\text{Start} \\to \\text{towns on the way} \\to \\text{End}",
      },
      authoredExample: {
        prompt: "Give two merits of pipeline transport.",
        steps: [
          "Once laid, pipelines cost little to run, and goods flow without delays or trans-shipment losses.",
          "They carry crude oil and gas straight to refineries and fertiliser plants, even to places far inland.",
        ],
        answer: "Low running cost with no delay or trans-shipment loss, and direct supply of oil and gas to inland plants.",
      },
      selfCheckExample: {
        prompt: "Which town of Bihar lies on the pipeline from upper Assam to Kanpur?",
        steps: ["The line runs from Assam via Guwahati, then through Bihar, then via Allahabad to Kanpur."],
        answer: "Barauni",
      },
      practiceSet: [
        { prompt: "What does HVJ stand for in the HVJ gas pipeline?", answer: "Hazira, Vijaipur and Jagdishpur" },
        { prompt: "Name the two ends of the pipeline from Gujarat to Punjab.", answer: "Salaya and Jalandhar" },
      ],
      traps: [
        {
          title: "Pipelines carry only oil",
          body: "They carry crude oil, petroleum products and natural gas, and in the past water. The HVJ line is a gas pipeline.",
        },
        {
          title: "Costly to run",
          body: "A pipeline is costly to lay, but cheap to run afterwards. Do not mix up the first cost with the running cost.",
        },
      ],
    },
  ],
};
