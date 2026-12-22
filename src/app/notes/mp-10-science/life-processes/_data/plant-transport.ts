import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_LP_PLANT_TRANSPORT_NOTE: SubtopicNote = {
  subtopicName: "Transportation in Plants",
  title: "Transportation in Plants: Xylem and Phloem",
  oneLineDefinition:
    "Plants move water and minerals up from the roots in the xylem, pulled mainly by transpiration, and move food made in the leaves to every part in the phloem.",
  whyItMatters:
    "3 questions. The 2025 long answer asked the parts of the plant transport system and how water and minerals rise, and a 2026 MCQ asked what xylem carries. The third, a 2025 difference between blood and lymph, is taught on the human transportation page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtslp-water-rise",
      name: "How water and minerals rise in the xylem",
      intuition:
        "A tall tree has no heart to pump water up. Instead the leaves act like a straw: as water evaporates from them, the thin columns of water in the xylem are pulled up behind it, all the way from the roots. At night, when little water evaporates, a small push from the roots takes over.",
      definition:
        "- The xylem vessels and tracheids of roots, stems and leaves are joined into one **continuous system of water-conducting channels**.\n" +
        "- **Root pressure:** root cells take up ions from the soil. The ion concentration inside the root becomes higher than in the soil, so water enters the root and pushes the water column up a little. This matters most at **night**.\n" +
        "- **Transpiration pull:** water evaporates from the leaves through the stomata. This loss creates a **suction** that pulls water up from the roots through the xylem. It is the **main force in the daytime**, when the stomata are open.\n" +
        "- Transpiration also helps the plant keep cool (temperature regulation).",
      authoredExample: {
        prompt: "A gardener waters a wilting tulsi plant in the morning sun, and by noon its leaves are firm again. Explain how the water reached the leaves.",
        steps: [
          "Root cells take up ions from the soil water, so water moves into the root.",
          "Water enters the xylem of the root, which is joined to the xylem of the stem and the leaves.",
          "In the sun the stomata are open and water evaporates from the leaves (transpiration).",
          "This loss pulls the water column up through the xylem, and the leaf cells fill with water and become firm.",
        ],
        answer: "Water rose through the xylem, pulled mainly by transpiration from the leaves",
      },
      selfCheckExample: {
        prompt: "Which force moves water up the xylem mainly at night, and which mainly by day? Give one reason for each.",
        steps: [
          "At night the stomata are mostly closed and little water evaporates, so the pull from the leaves is weak.",
          "Then root pressure, from ions taken in by the roots, does most of the pushing.",
          "By day the stomata are open and transpiration is fast, so its suction is the main force.",
        ],
        answer: "Night: root pressure. Day: transpiration pull",
      },
      practiceSet: [
        { prompt: "Name the two kinds of water-conducting cells in xylem.", answer: "Vessels and tracheids" },
        { prompt: "What is transpiration?", answer: "The loss of water as vapour from the leaves, through the stomata" },
        { prompt: "Give one use of transpiration to a plant other than moving water up.", answer: "It helps keep the plant cool" },
      ],
      pyqExampleId: "df629fdb-e523-4aa3-80cf-a1cc3d0b4a74",
      traps: [
        {
          title: "Only one force named",
          body: "A full answer names BOTH root pressure and transpiration pull, and says which one works mainly at night and which mainly by day.",
        },
        {
          title: "Water pumped up",
          body: "Nothing in a plant pumps water. Xylem moves it by physical forces; it is phloem that uses energy from ATP.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtslp-two-pipelines",
      name: "Xylem and phloem compared",
      intuition:
        "A plant runs two separate pipelines. One carries water and minerals one way, upward from the soil. The other carries food from the leaves to wherever it is used or stored, up or down.",
      definition:
        "- **Xylem** carries **water and dissolved minerals** from the roots to the leaves.\n" +
        "- **Phloem** carries the soluble products of photosynthesis, and also amino acids, from the leaves to other parts. This is called **translocation**.\n" +
        "- Translocation happens in the **sieve tubes** with the help of **companion cells**, both upward and downward, to storage organs (roots, fruits, seeds) and to growing parts.\n" +
        "- Phloem uses energy from **ATP**: food such as sucrose is loaded into it, water follows, and the pressure built up moves the food along.",
      table: {
        columns: ["Point", "Xylem", "Phloem"],
        rows: [
          { cells: ["Carries", "Water and minerals", "Food (sucrose), amino acids"] },
          { cells: ["Direction", "Upward only, roots to leaves", "Upward and downward"] },
          { cells: ["Cells", "Vessels and tracheids", "Sieve tubes and companion cells"] },
          { cells: ["Energy", "Physical forces, no ATP", "Uses ATP"] },
        ],
      },
      practiceSet: [
        { prompt: "What is translocation?", answer: "The transport of soluble products of photosynthesis in the phloem" },
        { prompt: "In which cells of phloem does translocation take place?", answer: "Sieve tubes, helped by companion cells" },
        { prompt: "Which tissue carries sugar from a leaf to a growing fruit?", answer: "Phloem" },
      ],
      pyqExampleId: "7414ffb6-fe39-4267-b387-770f4bff4019",
      traps: [
        {
          title: "Xylem for food",
          body: "Food and amino acids travel in the PHLOEM. An MCQ on xylem offers \"transport of food\" and \"transport of amino acid\" as traps; xylem carries water.",
        },
        {
          title: "Phloem one way only",
          body: "Xylem flows up only, but phloem moves food both up and down, to wherever it is needed.",
        },
      ],
    },
  ],
};
