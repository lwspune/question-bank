import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_LL_ROADWAYS_NOTE: SubtopicNote = {
  subtopicName: "Roadways",
  title: "Roadways: Why Roads Lead, and the Classes of Roads",
  oneLineDefinition:
    "India has the second largest road network in the world; roads cost less to build than railways, climb hills, give door-to-door service and feed every other mode of transport.",
  whyItMatters:
    "8 questions, from all four years. Why road transport is more important than rail came in 2023 and again in 2026 (in three points). In 2025 the paper asked for a road and rail comparison in four points and, in one sentence, the most convenient means of transport. The Golden Quadrilateral and its objective came in 2026, the Pradhan Mantri Grameen Sadak Yojana in 2024, and the world's longest highway tunnel in 2023 and 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxll-road-merits",
      name: "Why road transport is more important than rail",
      intuition:
        "A railway needs flat land, long straight tracks and a station. A road can wind up a hill, stop at a farm gate and end at a shop door. That freedom is the reason roads came first in India and still carry the small, everyday loads.",
      definition:
        "India's roads came before its railways, and they are still easier to build and keep up. The book gives six reasons:\n" +
        "- **Low cost:** building a road costs much less than laying a railway line.\n" +
        "- **Any land:** roads can cross dissected and undulating land.\n" +
        "- **Steep slopes:** roads can climb higher gradients, so they cross mountains like the Himalayas.\n" +
        "- **Short trips:** roads are cheaper for a few people and small loads over short distances.\n" +
        "- **Door-to-door service:** goods are loaded and unloaded at the doorstep, so that cost is low.\n" +
        "- **Feeder:** roads link railway stations, airports and sea ports to the places around them.",
      formula: {
        label: "The six points of the answer",
        latex:
          "\\text{Low cost} + \\text{Any land} + \\text{Steep slopes} + \\text{Short trips} + \\text{Door to door} + \\text{Feeder}",
      },
      authoredExample: {
        prompt:
          "A farmer in a hill village has to send 15 crates of tomatoes to a market town 30 km away. Which mode of transport suits him? Give three reasons.",
        steps: [
          "The load is small and the trip is short: road transport is cheapest for this.",
          "The village is on a hill slope: a road can climb it, a railway line cannot easily reach it.",
          "The truck can be loaded at the farm and unloaded at the market: door-to-door service saves the extra loading cost.",
        ],
        answer: "Road transport: cheap for a small load over a short trip, it reaches the hill village, and it gives door-to-door service.",
      },
      selfCheckExample: {
        prompt:
          "A company has to move 5,000 tonnes of coal over 1,200 km across the plains every week. Should it pick road or rail? Give one reason.",
        steps: [
          "The load is heavy and bulky, and the distance is long.",
          "Railways are the principal mode for freight over long distances; roads win only for short trips and small loads.",
        ],
        answer: "Rail: it suits heavy goods over long distances.",
      },
      practiceSet: [
        {
          prompt: "Which mode of transport links railway stations, airports and sea ports to the towns around them?",
          answer: "Road transport (it works as a feeder)",
        },
        {
          prompt: "Why can roads cross the Himalayas where railway lines are hard to lay?",
          answer: "Roads can climb steeper slopes and cross dissected, uneven land",
        },
        {
          prompt: "Is road transport cheaper for a few people on a short trip, or for a very large load on a long trip?",
          answer: "For a few people on a short trip",
        },
      ],
      pyqExampleId: "72f0b69d-108a-4cc5-8ce9-486206fafba5",
      traps: [
        {
          title: "Three points that say one thing",
          body: "\"Roads are cheap to build\" and \"roads cost less to make\" are the same point. Each point must be a different idea: cost, land, slopes, short trips, door-to-door service, feeder.",
        },
        {
          title: "Inventing a reason",
          body: "Speed is not one of the book's reasons. Marks go to the six points the book gives, so learn those and write them.",
        },
        {
          title: "Most important or most convenient",
          body: "The book says railways have become more important in the national economy than all other modes put together. Road transport wins on convenience: door-to-door, short trips, small loads, hilly land. Read which word the question uses.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxll-road-rail-compare",
      name: "Road transport and rail transport compared",
      intuition:
        "A comparison is a two-sided answer. Every point says what the road does and what the railway does on the same thing, side by side.",
      definition:
        "- Write a comparison as a table or as matched pairs, one idea a row.\n" +
        "- Good ideas to compare: the cost of building, the land each can cross, the loads and distances each suits, and loading and unloading.\n" +
        "- Railways are the **principal mode** for freight and passengers in India and suit long distances; roads suit short trips, small loads and hilly land.",
      table: {
        columns: ["Point", "Road transport", "Rail transport"],
        rows: [
          { cells: ["Cost of building", "Much lower", "Much higher"] },
          {
            cells: [
              "Land it can cross",
              "Dissected, undulating land and steep hill slopes",
              "Needs level land; hills need low passes, gaps or tunnels",
            ],
          },
          {
            cells: [
              "Loads and distances",
              "A few people and small loads over short distances",
              "Heavy goods and many passengers over long distances",
            ],
          },
          {
            cells: [
              "Loading and unloading",
              "At the doorstep, so cheap",
              "Only at stations; roads carry goods to and from them",
            ],
          },
          {
            cells: [
              "Role",
              "A feeder to railways, airports and ports",
              "The principal mode for freight and passengers",
            ],
          },
        ],
      },
      practiceSet: [
        {
          prompt: "Which needs more money to build: one kilometre of road or one kilometre of railway line?",
          answer: "Railway line",
        },
        {
          prompt: "Give one point where rail transport is better than road transport.",
          answer: "It carries heavy goods and many passengers over long distances",
        },
        {
          prompt: "Why is loading and unloading cheaper by road?",
          answer: "Road transport gives door-to-door service, so goods are loaded and unloaded at the doorstep",
        },
      ],
      pyqExampleId: "de2936a1-1ed7-499d-ab2f-ab54b7a9d02b",
      traps: [
        {
          title: "A one-sided comparison",
          body: "\"Roads are cheap\" alone is half a point. Write the other side too: \"railway lines cost much more to build\".",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxll-road-classes",
      name: "The six classes of roads",
      intuition:
        "Think of the road network as a tree. Super highways join the biggest cities, national highways run across the country, and smaller roads branch out until the last one reaches a village.",
      definition:
        "By **capacity**, Indian roads fall into six classes (table below).\n" +
        "- The **Golden Quadrilateral** links Delhi, Kolkata, Chennai and Mumbai by six-lane super highways. Its main objective is to **reduce the time and distance** between the megacities. The **National Highway Authority of India (NHAI)** builds it.\n" +
        "- The **North-South Corridor** joins Srinagar (Jammu and Kashmir) and Kanniyakumari (Tamil Nadu); the **East-West Corridor** joins Silchar (Assam) and Porbandar (Gujarat). Both are part of the same project.\n" +
        "- Under the **Pradhan Mantri Grameen Sadak Yojana**, every village is to be linked to a major town by an **all-season motorable road**.\n" +
        "- By **material**, roads are **metalled** (cement, concrete or bitumen of coal, usable in all weather) or **unmetalled** (they go out of use in the rainy season).",
      table: {
        columns: ["Class of road", "What it links or does"],
        rows: [
          {
            cells: [
              "Golden Quadrilateral Super Highways",
              "Six-lane highways joining Delhi, Kolkata, Chennai and Mumbai, built by NHAI",
            ],
            noteAmber: "Board 2026 asked what it is and its major objective.",
          },
          { cells: ["National Highways", "Link the extreme parts of the country; the primary road system"] },
          { cells: ["State Highways", "Link a state capital with its district headquarters"] },
          { cells: ["District Roads", "Link district headquarters with other places in the district"] },
          {
            cells: [
              "Other Roads",
              "Rural roads linking villages with towns; given a special push by the Pradhan Mantri Grameen Sadak Yojana",
            ],
            noteAmber: "Board 2024 asked what this scheme means.",
          },
          {
            cells: [
              "Border Roads",
              "Roads in the border areas, built and kept by the Border Roads Organisation (set up in 1960)",
            ],
          },
        ],
      },
      practiceSet: [
        { prompt: "Which corridor joins Silchar and Porbandar?", answer: "The East-West Corridor" },
        { prompt: "Which class of roads links a state capital with its district headquarters?", answer: "State Highways" },
        {
          prompt: "Which roads go out of use in the rainy season: metalled or unmetalled?",
          answer: "Unmetalled roads",
        },
      ],
      pyqExampleId: "f4ff04ad-51a2-4c32-9b0d-2faabf319f94",
      traps: [
        {
          title: "The wrong four cities",
          body: "The Golden Quadrilateral joins Delhi, Kolkata, Chennai and Mumbai. Srinagar, Kanniyakumari, Silchar and Porbandar are the ends of the two corridors, not the corners of the quadrilateral.",
        },
        {
          title: "Leaving out the objective",
          body: "A question on the Golden Quadrilateral usually asks its purpose too: to reduce the time and distance of travel between the megacities. Write it as its own sentence.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxll-atal-tunnel",
      name: "Border roads and the Atal Tunnel",
      intuition:
        "Every winter, snow shut the road to the Lahul-Spiti valley for months. A tunnel under the mountain keeps the valley open all year.",
      definition:
        "- The **Border Roads Organisation** (a Government of India undertaking, set up in **1960**) builds and keeps roads in the northern and north-eastern border areas. These roads reach difficult terrain and help those areas develop.\n" +
        "- It built the **Atal Tunnel**, which the book names as the **world's longest highway tunnel**.",
      table: {
        columns: ["Fact", "Atal Tunnel"],
        rows: [
          { cells: ["Length", "9.02 km"] },
          { cells: ["Built by", "Border Roads Organisation"] },
          { cells: ["Where", "Pir Panjal range of the Himalayas, about 3000 m above mean sea level"] },
          { cells: ["Links", "Manali with the Lahul-Spiti valley, all through the year"] },
          { cells: ["Before it", "The valley was cut off for about 6 months each year by heavy snow"] },
        ],
      },
      practiceSet: [
        { prompt: "Which organisation built the Atal Tunnel?", answer: "The Border Roads Organisation" },
        { prompt: "Which two places does the Atal Tunnel connect?", answer: "Manali and the Lahul-Spiti valley" },
        { prompt: "In which year was the Border Roads Organisation set up?", answer: "1960" },
      ],
      pyqExampleId: "a0928a8f-2c90-4791-848d-558419df1e78",
      traps: [
        {
          title: "Naming a foreign tunnel",
          body: "The book this paper is set from names the Atal Tunnel as the world's longest highway tunnel. Write Atal Tunnel, with its length (9.02 km) if the question gives room.",
        },
      ],
    },
  ],
};
