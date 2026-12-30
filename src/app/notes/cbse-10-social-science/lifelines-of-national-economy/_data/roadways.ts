import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_LL_ROADWAYS_NOTE: SubtopicNote = {
  subtopicName: "Roadways",
  title: "Roadways",
  oneLineDefinition:
    "India has the second largest road network in the world, and roads are cheaper and more flexible than rail.",
  whyItMatters:
    "13 questions. Board papers of 2022, 2023 and 2025 asked why roads score over rail, the importance of National Highways, transport as a base of development, road problems, a passage and a map item.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxll-road-edge",
      name: "Why roads have an edge over railways",
      intuition:
        "A truck can stop at the farm gate and climb a hill road. A train needs level track and a station, and the goods must be loaded again at both ends.",
      definition:
        "- India's roads total about **62.16 lakh km** (2020 to 2021); roads came before railways.\n" +
        "- **Cheaper to build** than railway lines.\n" +
        "- Can cross **broken, uneven land** and **higher slopes**, even the Himalayas.\n" +
        "- **Economical** for few people and small loads over short distances.\n" +
        "- **Door to door** service, so loading and unloading costs less.\n" +
        "- **Feeder** to rail stations, airports and sea ports.",
      formula: {
        label: "Six edges",
        latex: "\\text{cost} + \\text{terrain} + \\text{slope} + \\text{short haul} + \\text{doorstep} + \\text{feeder}",
      },
      authoredExample: {
        prompt: "A farmer must send a small load of tomatoes to a market 40 km away. Which transport suits her and why? (3 marks)",
        steps: [
          "Road transport, since it is economical for small loads over short distances.",
          "A vehicle can collect the crop at the farm and drop it at the market.",
          "Less handling means less loss for a perishable crop.",
        ],
        answer: "Road: short distance, small load and door to door service.",
      },
      selfCheckExample: {
        prompt: "Which means of transport helps link a railway station with a village?",
        steps: ["One mode feeds the others."],
        answer: "Road transport",
      },
      practiceSet: [
        { prompt: "About how long is India's road network?", answer: "About 62.16 lakh km" },
        { prompt: "Name one kind of land where road building is easier than rail building.", answer: "Hilly or broken, uneven land" },
      ],
      pyqExampleId: "3fe1829d-b3f9-4ce7-a52b-24308a9f2a2d",
      traps: [
        {
          title: "Cheap running confused with cheap building",
          body: "The edge stated is lower construction cost, along with short distance economy. Write both exactly.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxll-road-classes",
      name: "Classes of roads and the highway project",
      intuition:
        "Think of a tree: the trunk highways, then state branches, then district twigs, then village lanes. Border roads guard the edges.",
      definition:
        "- **Golden Quadrilateral:** six lane super highways linking Delhi, Kolkata, Chennai and Mumbai, built by the **National Highway Authority of India (NHAI)**, to cut time and distance between mega cities.\n" +
        "- **North-South corridor:** Srinagar to Kanniyakumari. **East-West corridor:** Silchar (Assam) to Porbandar (Gujarat).\n" +
        "- Metalled roads work in all weather; unmetalled ones fail in the rains.",
      table: {
        columns: ["Road", "What it links or does", "Key fact"],
        rows: [
          { cells: ["National Highways", "Extreme parts of the country", "Primary road system, many running north to south and east to west"], noteAmber: "Asked in 2022.", pyqExampleId: "76c6e123-6294-42a4-ae52-f0532d48a111" },
          { cells: ["State Highways", "State capital with district headquarters", "Second rank"] },
          { cells: ["District roads", "District headquarters with other places in the district", "Local network"] },
          { cells: ["Rural roads", "Villages and towns", "Pradhan Mantri Grameen Sadak Yojana gives villages all weather roads"] },
          { cells: ["Border roads", "Border areas in the north and north east", "Border Roads Organisation, set up in 1960; built the Atal Tunnel (9.02 km)"] },
        ],
      },
      pyqExampleId: "76c6e123-6294-42a4-ae52-f0532d48a111",
      selfCheckExample: {
        prompt: "Which organisation builds the super highways?",
        steps: ["It is named by four letters."],
        answer: "NHAI",
      },
      practiceSet: [
        { prompt: "Which two towns do the North-South corridor join?", answer: "Srinagar and Kanniyakumari" },
        { prompt: "Which valley does the Atal Tunnel keep connected all year?", answer: "The Lahaul and Spiti valley (from Manali)" },
      ],
      traps: [
        {
          title: "Corridor ends swapped",
          body: "East-West is Silchar and Porbandar. North-South is Srinagar and Kanniyakumari.",
        },
        {
          title: "Coffee and corridor map items",
          body: "Silchar is the eastern end of the East-West corridor, Karnataka the leading coffee state, Narora the atomic plant of Uttar Pradesh and Paradip a port of Odisha.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxll-transport-development",
      name: "Transport as a condition of development",
      intuition:
        "Wheat in a village warehouse is worth little to a hungry city until something moves it.",
      definition:
        "- Goods and services do not move from supply places to demand places on their own.\n" +
        "- Development depends on **production and movement** over space, so efficient transport is a **prerequisite**.\n" +
        "- **Three domains:** land, water and air.\n" +
        "- Traders bring products to consumers.\n" +
        "- Science has widened the reach of trade and transport, turning the world into a large village, helped by communication.\n" +
        "- Transport has added to socio-economic progress in a country of many languages and cultures.",
      formula: {
        label: "Why transport comes first",
        latex: "\\text{production} + \\text{movement} \\rightarrow \\text{development}",
      },
      authoredExample: {
        prompt: "A new road reaches an isolated village. Give three ways it can help development. (3 marks)",
        steps: [
          "Farmers can sell their produce in bigger markets.",
          "Inputs such as fertiliser and goods can reach the village at lower cost.",
          "People can get to schools, clinics and jobs.",
        ],
        answer: "Markets, supplies and services.",
      },
      selfCheckExample: {
        prompt: "Name the three domains over which goods can move.",
        steps: ["Think where a truck, a ship and a plane travel."],
        answer: "Land, water and air",
      },
      practiceSet: [
        { prompt: "Who make products reach consumers through transport?", answer: "Traders" },
        { prompt: "What does the phrase large village mean here?", answer: "Efficient transport and communication have brought distant places close together." },
      ],
      pyqExampleId: "980c5f2f-0d1c-470b-9852-3b7a3fa14edb",
      traps: [
        {
          title: "Listing only modes",
          body: "Say what transport does for production, trade and people, then use the modes as examples.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxll-road-problems",
      name: "Problems of road transport",
      intuition:
        "Too many vehicles, too few good roads: the queues at a narrow bridge tell the story.",
      definition:
        "- **Asked in 2023; the present NCERT book does not have a list of these problems, so give it less time.**\n" +
        "- The network is small for the volume of traffic and passengers.\n" +
        "- About half the roads are unmetalled and fail in the rains.\n" +
        "- National Highways are too few.\n" +
        "- City roads are congested and many bridges and culverts are old and narrow.\n" +
        "- Few highway facilities such as emergency care and police.",
      formula: {
        label: "Problem groups",
        latex: "\\text{quantity} + \\text{quality} + \\text{congestion} + \\text{services}",
      },
      authoredExample: {
        prompt: "Why does an unmetalled road fail a village in July? Answer in two points. (2 marks)",
        steps: [
          "Heavy monsoon rain turns it to mud.",
          "Vehicles cannot use it, so produce and patients are cut off.",
        ],
        answer: "It is not an all weather road.",
      },
      selfCheckExample: {
        prompt: "What makes a road metalled?",
        steps: ["The book names the materials."],
        answer: "It is made of cement, concrete or bitumen.",
      },
      practiceSet: [
        { prompt: "Which kind of road can be used in all weathers?", answer: "A metalled road" },
        { prompt: "Name one highway service that is often poor.", answer: "Emergency medical help" },
      ],
      pyqExampleId: "ea57ee40-e353-4c68-93c1-d62dfb5fb981",
      traps: [
        {
          title: "Edge points written as problems",
          body: "Low building cost is an advantage, not a problem. Read what the question asks.",
        },
      ],
    },
  ],
};
