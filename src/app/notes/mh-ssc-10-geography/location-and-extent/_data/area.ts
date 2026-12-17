import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_LE_AREA_NOTE: SubtopicNote = {
  subtopicName: "Area, Shape and Standard Time",
  title: "Area, Shape and Standard Time: Size, Peninsula and the 82°30′ E Meridian",
  oneLineDefinition:
    "Brazil is the fifth largest country in the world by area and much larger than India; India's southern part is a peninsula, and its single standard time is set by the 82°30′ E meridian.",
  whyItMatters:
    "Eleven questions, nine of them from board papers: the Indian Standard Time meridian (2022 and twice in 2025) and its lead over Greenwich (2024), Brazil's rank in area (2025), India's north to south and east to west distances read from a printed map (2025), the largest state (2022) and the smallest state (2026). The standard time facts sit in the book's chapter on transport and communication, so revise them with this page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssyle-ist",
      name: "Indian Standard Time",
      intuition:
        "The sun rises about two hours earlier in India's far east than in its far west. Rather than run many clocks, India sets one time for the whole country, taken from a meridian near its middle.",
      definition:
        "From the book's chapter on transport and communication:\n" +
        "- India too has a large **longitudinal extent**. The difference in time between its two extreme points is **2 hours, or 120 minutes**.\n" +
        "- India has **only one standard time zone**.\n" +
        "- The **82.5° E (82°30′ E) longitude** is the **Indian Standard Time (IST)**. It passes through **Allahabad**.\n" +
        "- IST is **ahead by 5 hours 30 minutes** of the **Greenwich Meridian Time (GMT)**, because India lies east of Greenwich.\n\n" +
        "**Brazil, for comparison:** because of its very large longitudinal extent it has **four time zones**, and it is **behind** GMT by 2, 3, 4 or 5 hours, because it lies west of Greenwich.\n\n" +
        "On figure 2.1 the 82°30′ longitude is marked at the top of the map, running through the middle of India.",
      table: {
        columns: ["Point", "India", "Brazil"],
        rows: [
          { cells: ["Standard meridian", "82°30′ E, through Allahabad", "Four time zones"], pyqExampleId: "b7aec747-e6a1-41c3-b124-6ff6e901c2e7", noteAmber: "Board 2022 and 2025 asked which longitude is IST." },
          { cells: ["Number of time zones", "One", "Four"] },
          { cells: ["Difference from GMT", "Ahead by 5 hours 30 minutes", "Behind by 2, 3, 4 or 5 hours"], pyqExampleId: "487ead37-60c5-48fe-af94-4140f17a9d60", noteAmber: "Board 2024 asked this as a fill in the blank." },
          { cells: ["Time difference between extreme points", "2 hours (120 minutes)", "Large, hence four zones"] },
        ],
      },
      pyqExampleId: "487ead37-60c5-48fe-af94-4140f17a9d60",
      selfCheckExample: {
        prompt: "Why does India have one standard time while Brazil has four time zones?",
        steps: [
          "The time difference between India's extreme points is only 2 hours, so one standard time based on 82°30′ E serves the whole country.",
          "Brazil's longitudinal extent is very large, so it is divided into four time zones.",
        ],
        answer: "India's time difference end to end is small; Brazil's longitudinal extent is very large.",
      },
      practiceSet: [
        { prompt: "Through which city does the Indian Standard Time meridian pass?", answer: "Allahabad" },
        { prompt: "Is Brazil ahead of or behind GMT, and why?", answer: "Behind, by 2, 3, 4 or 5 hours, because it lies west of Greenwich" },
        { prompt: "What is the difference in time between India's two extreme points?", answer: "2 hours, or 120 minutes" },
      ],
      traps: [
        {
          title: "Ahead, not behind",
          body: "India lies **east** of Greenwich, so IST is **ahead** of GMT. Brazil lies west, so its time is **behind** GMT. Swapping the two words loses the mark even with the right number.",
        },
        {
          title: "The book's city is Allahabad",
          body: "Write the city the book names for the 82°30′ E meridian: **Allahabad**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssyle-size",
      name: "Size of the two countries",
      intuition:
        "Lay the two maps at the same scale and Brazil swallows India: it stretches about 39 degrees each way against India's 29.",
      definition:
        "- **Brazil is fifth in the world with respect to area.** It occupies **5.6% of the world's total land** (the book's chapter on population).\n" +
        "- **India occupies only 2.41 per cent of the land area of the world** (the same chapter).\n" +
        "- So **Brazil is the larger country**, and it also has the larger latitudinal and longitudinal extent.\n\n" +
        "**Asked by the board but not stated in the book:**\n" +
        "- The 2025 map of India's location and extent printed India's **north to south distance as 3,200 km** and its **east to west distance as 3,000 km**. In a map reading question, read the values off the map printed in the paper.\n" +
        "- **Rajasthan** is India's largest state by area (asked in 2022) and **Goa** its smallest state (asked in 2026). The present book does not cover these, so give them little time.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Brazil's rank in area", "Fifth in the world"], pyqExampleId: "85e70ef7-2cd8-461b-97f9-d6addfcad046", noteAmber: "Board 2025 asked this as a fill in the blank." },
          { cells: ["Share of the world's land", "Brazil 5.6%; India 2.41%"] },
          { cells: ["The larger country", "Brazil"] },
          { cells: ["India, north to south (2025 board map)", "3,200 km"], pyqExampleId: "a6abb0b9-3456-433c-b0cc-6271509a20ae", noteAmber: "Board 2025, read from the printed map." },
          { cells: ["India, east to west (2025 board map)", "3,000 km"], pyqExampleId: "afc2fa7b-4593-4249-b993-9e5628845d2b" },
          { cells: ["Largest state of India by area", "Rajasthan"], pyqExampleId: "a13cf428-ea9d-4933-9522-ade632a4466e", noteAmber: "Board 2022; not in the present book." },
          { cells: ["Smallest state of India", "Goa"], pyqExampleId: "05572d71-c46b-4ab7-9223-6acfa3901a0f", noteAmber: "Board 2026; not in the present book." },
        ],
      },
      pyqExampleId: "85e70ef7-2cd8-461b-97f9-d6addfcad046",
      selfCheckExample: {
        prompt: "Which is the larger country, India or Brazil? Give one fact from the book that shows it.",
        steps: [
          "Brazil occupies 5.6% of the world's land, India only 2.41 per cent.",
          "Brazil's latitudinal and longitudinal extents (about 39°) are also larger than India's (about 29°).",
        ],
        answer: "Brazil, which occupies 5.6% of the world's land against India's 2.41 per cent.",
      },
      practiceSet: [
        { prompt: "What share of the world's land area does India occupy?", answer: "2.41 per cent" },
        { prompt: "Which country has the larger latitudinal extent, India or Brazil?", answer: "Brazil" },
      ],
      traps: [
        {
          title: "Read a printed map, do not guess",
          body: "When the paper prints a map with distances or degree values, the answer is on that map. Copy the value shown, with its unit (km or degrees).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssyle-peninsula",
      name: "Shape of India: the peninsula",
      intuition:
        "Look at India's map: the south narrows to a point with water on the left, the right and below. Land with water on three sides is a peninsula.",
      definition:
        "- **The area lying to the south of the North Indian Plains and tapering towards the Indian Ocean is called the Indian Peninsula** (the book's next chapter).\n" +
        "- On figure 2.1 it has the **Arabian Sea to the west**, the **Bay of Bengal to the east** and the **Indian Ocean to the south**.\n" +
        "- So the **southern part of India is called a peninsula**: water on three sides, land on the fourth.\n\n" +
        "**Choosing the outline of India's coast:** pick the shape in which the land **narrows downwards to a point** with sea on both sides and below. Brazil's coast is different: its land **bulges eastwards** into the Atlantic.",
      table: {
        columns: ["Side of the peninsula", "Water body"],
        rows: [
          { cells: ["West", "Arabian Sea"], pyqExampleId: "1475873f-2db9-4ea4-9599-50ae282aa841" },
          { cells: ["East", "Bay of Bengal"] },
          { cells: ["South", "Indian Ocean"], pyqExampleId: "195a3927-b143-41ae-8737-ef9a239f14aa" },
        ],
      },
      pyqExampleId: "1475873f-2db9-4ea4-9599-50ae282aa841",
      selfCheckExample: {
        prompt: "What is a peninsula? Name the three water bodies around the Indian Peninsula.",
        steps: [
          "A peninsula is land with water on three sides that tapers towards the sea.",
          "India's has the Arabian Sea on the west, the Bay of Bengal on the east and the Indian Ocean on the south.",
        ],
        answer: "Land with water on three sides; Arabian Sea, Bay of Bengal, Indian Ocean.",
      },
      practiceSet: [
        { prompt: "Towards which water body does the Indian Peninsula taper?", answer: "The Indian Ocean" },
        { prompt: "How does the shape of Brazil's coast differ from India's peninsula?", answer: "Brazil's land bulges eastwards into the Atlantic; India's narrows southwards to a point" },
      ],
      traps: [
        {
          title: "Peninsula means three sides of water",
          body: "Land with sea on **one** side only is just a coast. The southern part of India is a peninsula because it has sea on **three** sides.",
        },
      ],
    },
  ],
};
