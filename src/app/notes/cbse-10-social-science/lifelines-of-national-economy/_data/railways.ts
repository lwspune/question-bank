import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_LL_RAILWAYS_NOTE: SubtopicNote = {
  subtopicName: "Railways and Pipelines",
  title: "Railways and Pipelines",
  oneLineDefinition:
    "Railways are the chief carrier of people and freight in India, and pipelines move oil, gas and slurry.",
  whyItMatters:
    "12 questions. Board papers of 2022 and 2023 asked the importance of railways and pipelines, factors behind the rail pattern and a gauge table, and the NCERT exercise adds the HVJ line.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxll-rail-role",
      name: "Importance of the railways",
      intuition:
        "One long train carries what hundreds of trucks would, and the same line takes a student home and a pilgrim to a shrine.",
      definition:
        "- **Principal carrier** of freight and passengers, especially bulky goods over long distances.\n" +
        "- Allow business, sightseeing and pilgrimage.\n" +
        "- A great **integrating force** for more than 150 years.\n" +
        "- Bind economic life and speed up industry and agriculture.\n" +
        "- **Largest public sector undertaking**; first train Mumbai to Thane in 1853, 34 km; now 17 zones.\n" +
        "- **Problems:** ticketless travel, theft and damage, needless chain pulling.",
      formula: {
        label: "Social and economic",
        latex: "\\text{freight} + \\text{people} + \\text{unity} + \\text{industry and farms}",
      },
      authoredExample: {
        prompt: "Coal from a mine must reach a power station 900 km away every day. Why is rail a good choice? (3 marks)",
        steps: [
          "Coal is bulky and heavy.",
          "Rail carries large loads over long distances.",
          "A fixed route gives a regular supply for the station.",
        ],
        answer: "Rail suits bulky goods over long distances.",
      },
      selfCheckExample: {
        prompt: "Between which two towns did the first train run in India?",
        steps: ["It covered 34 km in 1853."],
        answer: "Mumbai and Thane",
      },
      practiceSet: [
        { prompt: "Name one problem caused by people on the railways.", answer: "Travelling without tickets (theft or chain pulling also counts)" },
        { prompt: "How many zones does Indian Railways have?", answer: "17" },
      ],
      pyqExampleId: "bbd70cf5-4b2f-4918-862e-a15939043410",
      traps: [
        {
          title: "Only economic points",
          body: "A socio-economic question needs social points too: pilgrimage, travel and national unity.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxll-rail-distribution",
      name: "What shapes the rail network",
      intuition:
        "Flat crowded farmland gets thick webs of track. Sand, swamp, forest and high mountain get thin ones.",
      definition:
        "- **Factors:** physiographic, economic and administrative.\n" +
        "- **Northern plains:** level land, dense population, rich farming, though wide rivers need bridges.\n" +
        "- **Peninsular hills:** track passes through low hills, gaps or tunnels.\n" +
        "- **Himalayas:** high relief, sparse people, few economic openings.\n" +
        "- **Hard ground:** sandy western Rajasthan, Gujarat swamps, forests of Madhya Pradesh, Chhattisgarh, Odisha and Jharkhand.\n" +
        "- **Sahyadri** crossed only through gaps or passes (Ghats). The **Konkan Railway** helped the west coast but faces sinking track and landslides.",
      formula: {
        label: "Terrain and demand",
        latex: "\\text{flat and crowded} \\rightarrow \\text{dense} \\quad \\text{rough and thin} \\rightarrow \\text{sparse}",
      },
      authoredExample: {
        prompt: "Why did the Konkan Railway matter for the west coast, and what trouble has it faced? (3 marks)",
        steps: [
          "It eased movement of passengers and goods along an important economic belt.",
          "It runs through the foot of the Sahyadri, where building was hard.",
          "Sinking track in places and landslides have troubled it.",
        ],
        answer: "Better movement, but landslide and subsidence risk.",
      },
      selfCheckExample: {
        prompt: "Which mountain range in the west can be crossed only through gaps?",
        steps: ["It is a contiguous stretch along the coast."],
        answer: "The Sahyadri (Western Ghats)",
      },
      practiceSet: [
        { prompt: "Why is track laying hard in western Rajasthan?", answer: "The land is a sandy plain." },
        { prompt: "What obstacle do the wide rivers of the north pose?", answer: "Bridges have to be built across wide beds." },
      ],
      pyqExampleId: "43ae3206-a471-4f7d-9915-a18d89e26816",
      traps: [
        {
          title: "Plains called problem free",
          body: "The plains favour rail, but their many wide rivers still need bridges.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxll-rail-gauge",
      name: "Reading a railway gauge table",
      intuition:
        "Gauge means the distance between the two rails. Read the column the question names, then pick the largest or smallest.",
      definition:
        "- **Broad:** 1.676 m. **Metre:** 1.000 m. **Narrow:** 0.762 m and 0.610 m.\n" +
        "- Broad gauge is far the longest. Narrow gauge lines are mostly in hilly areas.\n" +
        "- A table has route, running track and total track: use the one asked.\n" +
        "- Figures differ from one table to another. Always use the table printed with the question.",
      formula: {
        label: "Check a total",
        latex: "\\text{total} = \\text{broad} + \\text{metre} + \\text{narrow}",
      },
      authoredExample: {
        prompt: "A table gives route lengths of 500 km (broad), 90 km (metre) and 40 km (narrow). Find the total and the broad gauge share. (2 marks)",
        steps: [
          "Total = 500 + 90 + 40 = 630 km.",
          "Broad share = 500 out of 630, which is about 79 per cent.",
        ],
        answer: "630 km, with broad gauge about 79 per cent.",
      },
      selfCheckExample: {
        prompt: "Which gauge is 1.000 metre wide?",
        steps: ["The name tells the width."],
        answer: "Metre gauge",
      },
      practiceSet: [
        { prompt: "What does gauge measure?", answer: "The distance between the two rails" },
        { prompt: "Which gauge is mostly confined to hilly tracts?", answer: "Narrow gauge" },
      ],
      pyqExampleId: "507e80bc-4446-4268-bb6d-d8b2b9e714ed",
      traps: [
        {
          title: "Wrong column read",
          body: "Route length and total track length differ. Use the column the question points to.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxll-pipelines",
      name: "Pipelines",
      intuition:
        "Once the pipe is down, the oil just flows. No wagons, no loading, no stoppages.",
      definition:
        "- Carry crude oil, petroleum products and gas from fields to refineries, fertiliser factories and big thermal plants; solids travel as **slurry**.\n" +
        "- They made inland refineries at **Barauni, Mathura, Panipat** and gas based fertiliser plants possible.\n" +
        "- **High initial cost, very low running cost, no trans-shipment losses or delays.**\n" +
        "- **Three networks:** upper Assam to Kanpur (via Guwahati, Barauni, Allahabad); Salaya (Gujarat) to Jalandhar (Punjab) via Viramgam, Mathura, Delhi, Sonipat; and the 1,700 km **Hazira-Vijaipur-Jagdishpur** gas line, joined to Mumbai High and Bassein.\n" +
        "- HVJ touches Gujarat, Madhya Pradesh and Uttar Pradesh.",
      formula: {
        label: "Cost pattern",
        latex: "\\text{high initial cost} + \\text{low running cost} + \\text{no trans-shipment}",
      },
      authoredExample: {
        prompt: "Why could a refinery be built at an inland town far from any oil field or port? (2 marks)",
        steps: [
          "Crude can reach it by pipeline.",
          "Running cost is small and nothing is lost in reloading.",
        ],
        answer: "Pipelines bring the raw material cheaply and without loss.",
      },
      selfCheckExample: {
        prompt: "What must be done to carry a solid by pipeline?",
        steps: ["It has to flow."],
        answer: "Turn it into slurry",
      },
      practiceSet: [
        { prompt: "Name the three terminals of the HVJ line.", answer: "Hazira, Vijaipur and Jagdishpur" },
        { prompt: "Where does the oil line from upper Assam end?", answer: "At Kanpur in Uttar Pradesh" },
      ],
      pyqExampleId: "57af4e6d-3cce-45ac-8cb0-4dcd6cf3a5dc",
      traps: [
        {
          title: "Pipelines called cheap from the start",
          body: "Laying them is costly. Only running them is cheap.",
        },
        {
          title: "Maharashtra put on the HVJ route",
          body: "The three ends are in Gujarat, Madhya Pradesh and Uttar Pradesh. Maharashtra is not on it.",
        },
      ],
    },
  ],
};
