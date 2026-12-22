import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_SI_ACTIVITIES_NOTE: SubtopicNote = {
  subtopicName: "Sectors of Economic Activities",
  title: "The Three Sectors of Economic Activity",
  oneLineDefinition:
    "Every economic activity belongs to one of three sectors: primary (using nature directly), secondary (making goods by manufacturing) or tertiary (giving services that support the other two).",
  whyItMatters:
    "8 questions, the most of any page in this chapter. 2023 asked two features of the secondary sector, what the tertiary sector is, and the other name of the tertiary sector. 2025 asked which sector agriculture belongs to, one activity of the secondary sector, and whether the three sectors are independent (they are not). 2026 asked which activity is primary in an MCQ, and a 3-mark answer on the primary and secondary sectors with examples.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxsi-three-sectors",
      name: "Primary, secondary and tertiary sectors",
      intuition:
        "Follow a cotton shirt back to the field. A farmer grows the cotton, a mill turns it into cloth, and a truck and a shop bring the shirt to you. Those three steps are the three sectors.",
      definition:
        "- **Primary sector:** activities that produce a good by **directly using natural resources**. Examples: agriculture, dairy, fishing, forestry, mining. It is called primary because it forms the **base** for all other products. Since most of its products come from agriculture, dairy, fishing and forestry, it is also called the **agriculture and related sector**.\n" +
        "- **Secondary sector:** activities in which natural products are **changed into other forms through manufacturing**. It is the next step after primary. The making may happen in a factory, a workshop or at home. It is also called the **industrial sector**, because it grew along with different kinds of industries.\n" +
        "- **Tertiary sector:** activities that **do not produce a good** themselves but **help the primary and secondary sectors** develop. Examples: transport, storage, communication, banking, trade. Because these activities give **services** rather than goods, it is also called the **service sector**.\n" +
        "- The service sector also includes essential services that do not directly help production: teachers, doctors, washermen, barbers, cobblers, lawyers, and new IT services such as call centres, ATM booths and software companies.",
      table: {
        columns: ["Sector", "Other name", "What it does", "Examples"],
        rows: [
          {
            cells: [
              "**Primary**",
              "Agriculture and related sector",
              "Produces natural goods by using natural resources directly",
              "Growing cotton, dairy, fishing, forestry, mining of minerals and ores",
            ],
            noteAmber: "Board 2025 asked: agriculture is a primary sector activity.",
            pyqExampleId: "291319da-9690-4b7a-8e8c-a1c7a9cfb5ba",
          },
          {
            cells: [
              "**Secondary**",
              "Industrial sector",
              "Changes natural products into other forms by manufacturing",
              "Spinning yarn and weaving cloth from cotton, sugar from sugarcane, bricks from earth",
            ],
            noteAmber: "Board 2023 asked two characteristics of this sector.",
            pyqExampleId: "cb6873cd-72f2-4f35-bfe9-8ffb7e3074fd",
          },
          {
            cells: [
              "**Tertiary**",
              "Service sector",
              "Gives services that support production, and essential services",
              "Transport, storage, communication, banking, trade, teachers, doctors, call centres",
            ],
            noteAmber: "Board 2023 asked the blank: the tertiary sector is also called the service sector.",
            pyqExampleId: "e84c78ba-739f-4109-88d6-e33e92d1f801",
          },
        ],
        caption: "Learn each sector as a set of three: what it does, its other name, and two examples.",
      },
      selfCheckExample: {
        prompt: "Why is the primary sector called primary?",
        steps: [
          "The primary sector gives us natural products such as cotton, milk and minerals.",
          "All other products are later made from these natural products.",
          "So this sector forms the base, the first step, for everything else.",
        ],
        answer: "Because it forms the base for all the other products we make later",
      },
      practiceSet: [
        { prompt: "What is the other name of the secondary sector?", answer: "The industrial sector" },
        { prompt: "What is the other name of the primary sector?", answer: "The agriculture and related sector" },
        { prompt: "Does the tertiary sector produce goods?", answer: "No. It gives services, such as transport and banking, that help the other two sectors." },
        { prompt: "Name two new services based on information technology.", answer: "Any two: call centres, software companies, ATM booths, internet cafes" },
      ],
      pyqExampleId: "3e398846-fd2f-4e99-aedf-6dc5296c8784",
      traps: [
        {
          title: "Mixing up the other names",
          body: "Primary is the agriculture and related sector, secondary is the industrial sector, tertiary is the service sector. A blank asking for the tertiary sector's other name wants \"service sector\", not \"industrial sector\".",
        },
        {
          title: "A definition with no example",
          body: "\"Explain with the help of examples\" carries marks for the examples. For each sector give what it does, its other name and at least one example.",
        },
        {
          title: "Saying the tertiary sector makes goods",
          body: "The tertiary sector produces no good of its own. It supports the making and selling of goods, for example by transport, storage and banking.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxsi-classify",
      name: "Placing an activity in its sector",
      intuition:
        "Ask one question about the work: what comes out of it? If it is a natural product, it is primary. If a natural product has been turned into something new, it is secondary. If nothing is made and someone is helped or served, it is tertiary.",
      definition:
        "Three checks, in this order:\n" +
        "- **Does the work take a product straight from nature?** (crops, milk, fish, wood, minerals) Then it is **primary**.\n" +
        "- **Does the work change a natural product into another form?** (cloth, sugar, furniture, bricks) Then it is **secondary**, even if it is done at home or in a small workshop.\n" +
        "- **Does the work make no good at all, but give a service?** (carrying, storing, selling, lending, teaching, treating) Then it is **tertiary**.",
      authoredExample: {
        prompt: "Place each in its sector: a beekeeper collecting honey, a potter making clay pots, a bus conductor, a worker in a coal mine.",
        steps: [
          "Beekeeper collecting honey: honey is a natural product taken straight from nature, so primary.",
          "Potter making pots: clay is changed into another form, so secondary.",
          "Bus conductor: nothing is made; people are carried, which is transport, so tertiary.",
          "Coal miner: coal is a mineral, a natural product, so primary.",
        ],
        answer: "Primary: beekeeper, coal miner. Secondary: potter. Tertiary: bus conductor.",
      },
      selfCheckExample: {
        prompt: "A woman stitches shirts at home and her brother sells them in the weekly market. Which sector does each work belong to?",
        steps: [
          "Stitching shirts changes cloth into another form. That is manufacturing, so it is secondary, even though it is done at home.",
          "Selling the shirts makes no new good. It is trade, a service, so it is tertiary.",
        ],
        answer: "Stitching: secondary. Selling: tertiary.",
      },
      practiceSet: [
        { prompt: "A tailor: which sector?", answer: "Secondary (cloth is changed into clothes)" },
        { prompt: "A moneylender: which sector?", answer: "Tertiary (lending money is a service)" },
        { prompt: "A flower grower: which sector?", answer: "Primary (flowers are grown directly using land and water)" },
        { prompt: "Making jam from fruit: which sector?", answer: "Secondary (a natural product is changed into another form)" },
      ],
      pyqExampleId: "2f66e93e-449a-4c4b-82a5-74c07ed68123",
      traps: [
        {
          title: "A village job is not always primary",
          body: "Many secondary activities happen in villages and homes. Turning a crop into a new product is manufacturing, wherever it is done. Judge by what the work does, not where it happens.",
        },
        {
          title: "Selling is not producing",
          body: "A milk vendor or a fruit seller makes nothing; they trade, which is tertiary. The dairy farmer who keeps the cows is primary.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxsi-interdependence",
      name: "The sectors depend on each other",
      intuition:
        "No sector can stand alone. A mill needs a farmer's crop, the farmer needs the mill's buyers and a factory's tools, and both need trucks and shops to move and sell what they make.",
      definition:
        "The book calls the three sectors **highly interdependent**. Each one needs the others:\n" +
        "- The **secondary** sector needs raw materials from the **primary** sector.\n" +
        "- The **primary** sector needs buyers in the secondary sector, and goods such as tractors, pumpsets, fertilisers and pesticides.\n" +
        "- Both need the **tertiary** sector to transport, store and sell their goods.\n" +
        "- People in industry and services need **food** from the primary sector.",
      table: {
        columns: ["If this happens", "What follows", "What it shows"],
        rows: [
          {
            cells: [
              "Farmers refuse to sell sugarcane to a sugar mill",
              "The mill has to shut down",
              "The secondary sector depends on the primary",
            ],
          },
          {
            cells: [
              "Companies import all their cotton instead of buying it in India",
              "Indian cotton growing earns less and may suffer",
              "The primary sector depends on the secondary",
            ],
          },
          {
            cells: [
              "The price of fertilisers or pumpsets goes up",
              "Farming costs more and farmers earn less",
              "The primary sector depends on the secondary",
            ],
          },
          {
            cells: [
              "Lorries go on strike and do not carry vegetables and milk from villages",
              "Food becomes scarce in towns and farmers cannot sell",
              "Both sectors depend on the tertiary (transport)",
            ],
            noteAmber: "Board 2025 asked true or false: the three sectors are independent. False.",
            pyqExampleId: "16bdf26a-15da-46fc-ad34-b82f52cad8c8",
          },
        ],
        caption: "To prove the sectors are interdependent, give one \"if this happens\" example.",
      },
      selfCheckExample: {
        prompt: "A cold storage near a town closes. How does this show that the sectors depend on each other?",
        steps: [
          "A cold storage gives a storage service, so it is in the tertiary sector.",
          "Farmers can no longer store potatoes and onions and must sell them at once, often at a low price.",
          "So the primary sector is hurt when a tertiary service stops.",
        ],
        answer: "The primary sector needs the tertiary sector's storage service; when it stops, farmers lose.",
      },
      practiceSet: [
        { prompt: "Which sector supplies raw materials to the secondary sector?", answer: "The primary sector" },
        { prompt: "Name two goods that farmers buy from the secondary sector.", answer: "Any two: tractors, pumpsets, fertilisers, pesticides" },
        { prompt: "In one word, how are the three sectors related?", answer: "Interdependent" },
      ],
      pyqExampleId: "16bdf26a-15da-46fc-ad34-b82f52cad8c8",
      traps: [
        {
          title: "Writing only \"True\" or \"False\"",
          body: "Know the reason behind a true or false answer: the sectors are interdependent, for example industry needs raw materials from agriculture.",
        },
        {
          title: "Dependence runs one way only",
          body: "It is not just industry that needs farms. Farms need industry's tools and fertilisers, and both need services. Show at least two directions.",
        },
      ],
    },
  ],
};
