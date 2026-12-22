import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_LL_ROADWAYS_NOTE: SubtopicNote = {
  subtopicName: "Roadways",
  title: "Roadways: Why Roads Matter and the Classes of Roads",
  oneLineDefinition:
    "India has the second largest road network in the world, and roads are gaining on railways because they are cheaper to build, reach hilly land and give door-to-door service.",
  whyItMatters:
    "2 questions. The 2023 paper asked for two reasons for the growing importance of road transport compared with rail, and the 2026 MCQ asked which roads the Central Public Works Department looks after.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxll-road-edge",
      name: "Why road transport is gaining on rail",
      intuition:
        "A railway needs a costly track on fairly level land and stops only at stations. A road can be cut up a steep hill and can end at a farmer's gate. That flexibility is why roads keep growing.",
      definition:
        "- India has the **second largest road network** in the world, about **62.16 lakh km** (2020 to 2021). In India, roadways came before railways.\n" +
        "- **The book's six reasons why road transport is growing in importance compared with rail:**\n" +
        "- Building a road costs much **less** than laying a railway line.\n" +
        "- Roads can cross more **dissected and undulating** land.\n" +
        "- Roads can climb **steeper slopes**, so they can cross mountains such as the **Himalayas**.\n" +
        "- Roads are **economical for a few persons and small loads over short distances**.\n" +
        "- Roads give **door-to-door service**, so loading and unloading cost much less.\n" +
        "- Roads act as a **feeder** to other modes, linking railway stations, airports and sea ports.",
      authoredExample: {
        prompt: "A trader must send ten sacks of vegetables from a hill village to a market town 40 km away. Give two reasons why a truck suits him better than a train.",
        steps: [
          "The village is on a slope, and roads can climb steep slopes where railway lines cannot easily go.",
          "The load is small and the distance short, and a truck carries it from his door to the market, saving loading and unloading cost.",
        ],
        answer: "Roads reach hilly land, and they are cheaper for small loads over short distances with door-to-door service",
      },
      selfCheckExample: {
        prompt: "How does road transport help the railways and ports instead of only competing with them?",
        steps: [
          "Goods and people must first reach a station, airport or port.",
          "Roads carry them there, so road transport works as a feeder to the other modes.",
        ],
        answer: "It acts as a feeder, linking railway stations, airports and sea ports",
      },
      practiceSet: [
        { prompt: "What rank does India's road network hold in the world?", answer: "Second largest" },
        { prompt: "Which came first in India, roadways or railways?", answer: "Roadways" },
        { prompt: "Why are the loading and unloading costs low in road transport?", answer: "Because roads give door-to-door service" },
        { prompt: "Which mountains can roads cross because they can climb steep slopes?", answer: "The Himalayas" },
      ],
      pyqExampleId: "208ad024-d881-44bf-a3ff-5a3a3e7de751",
      traps: [
        {
          title: "Saying roads are better for every load",
          body: "Roads are cheaper for a few persons and small loads over short distances. For heavy goods over long distances the book still calls railways the principal mode.",
        },
        {
          title: "Writing two halves of one reason",
          body: "\"Roads are cheap\" and \"roads cost less\" are one point. Give two different reasons, for example low cost and door-to-door service.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxll-road-classes",
      name: "The classes of roads and who builds them",
      intuition:
        "Think of the road system as a tree. The super highways and national highways are the trunk, the state highways and district roads are the branches, and village roads are the twigs that reach every home.",
      definition:
        "- The book sorts India's roads into **six classes** by capacity.\n" +
        "- **Golden Quadrilateral Super Highways:** six-lane roads linking **Delhi, Kolkata, Chennai and Mumbai**. The **North-South corridor** (Srinagar to Kanniyakumari) and **East-West corridor** (Silchar to Porbandar) are part of the project, run by the **National Highway Authority of India (NHAI)**.\n" +
        "- **National Highways** link extreme parts of the country and are the primary road system. They are laid and maintained by the **Central Public Works Department (CPWD)**.\n" +
        "- **State Highways** link a state capital with its district headquarters, and are built by the **State Public Works Department**.\n" +
        "- **District Roads** connect a district headquarters with other places in the district.\n" +
        "- **Other Roads** (rural roads) link villages with towns, helped by the **Pradhan Mantri Grameen Sadak Yojana**.\n" +
        "- **Border Roads** are built by the **Border Roads Organisation**, set up in **1960**. It built the **Atal Tunnel** (9.02 km), linking Manali with the Lahul-Spiti valley all year.\n" +
        "- By material, roads are **metalled** (cement, concrete or bitumen, all-weather) or **unmetalled** (out of use in the rains).",
      table: {
        columns: ["Class of road", "Links", "Built or run by"],
        rows: [
          { cells: ["Golden Quadrilateral Super Highways", "Delhi, Kolkata, Chennai and Mumbai", "NHAI"] },
          {
            cells: ["National Highways", "Extreme parts of the country", "Central Public Works Department"],
            noteAmber: "Board 2026 asked which roads come under the CPWD. National Highways; State Highways belong to the state's own department.",
            pyqExampleId: "9a1c3bbc-5744-4d2e-969a-eb80d955e33a",
          },
          { cells: ["State Highways", "A state capital with its district headquarters", "State Public Works Department"] },
          { cells: ["Border Roads", "Strategic areas of the northern and north-eastern borders", "Border Roads Organisation"] },
        ],
        caption: "District Roads and Other Roads complete the six classes.",
      },
      selfCheckExample: {
        prompt: "Which corridor links Silchar in Assam with Porbandar in Gujarat, and which body carries out this project?",
        steps: [
          "Silchar is in the east and Porbandar in the west, so this is the East-West corridor.",
          "The super highway projects are carried out by the National Highway Authority of India.",
        ],
        answer: "The East-West corridor, built by NHAI",
      },
      practiceSet: [
        { prompt: "Which four cities does the Golden Quadrilateral link?", answer: "Delhi, Kolkata, Chennai and Mumbai" },
        { prompt: "Under which scheme are villages being linked to towns by all-season roads?", answer: "The Pradhan Mantri Grameen Sadak Yojana" },
        { prompt: "In which year was the Border Roads Organisation set up?", answer: "1960" },
        { prompt: "Why are metalled roads called all-weather roads?", answer: "They are made of cement, concrete or bitumen and stay usable in the rains" },
      ],
      pyqExampleId: "9a1c3bbc-5744-4d2e-969a-eb80d955e33a",
      traps: [
        {
          title: "Giving the super highways to the CPWD",
          body: "The Golden Quadrilateral and the two corridors are run by NHAI. The CPWD lays and maintains the National Highways.",
        },
        {
          title: "Mixing State Highways and District Roads",
          body: "A State Highway joins the state capital to district headquarters. A District Road joins a district headquarters to other places in that district.",
        },
      ],
    },
  ],
};
