import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_GI_INDUSTRY_NOTE: SubtopicNote = {
  subtopicName: "Industry and Transport",
  title: "Industry and Transport",
  oneLineDefinition:
    "India's steel plants and their states, its first industries, cement and sugar centres, and its railway zones, ports and highways.",
  whyItMatters:
    "Seventeen questions in the bank: eight on industry and nine on transport. Most are pairings of a plant, zone or port with its place.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscggiin-industry",
      name: "Industries and their places",
      intuition:
        "Heavy industry clusters on the coal and iron of the Chota Nagpur plateau; the rest of the questions pin one industry to one town.",
      definition:
        "- Steel: **Bokaro** (then Bihar, now Jharkhand), **Durgapur** (West Bengal), **Rourkela** (Odisha), **Bhadravati** (Karnataka), **Bhilai** (**Chhattisgarh**).\n" +
        "- The **Chota Nagpur** plateau is the **Ruhr of India** (भारताचे ऱ्हूर).\n" +
        "- Firsts: the aircraft industry began at **Bangalore in 1940** (later HAL); the first fertilizer plant was at **Sindri**. India's first modern steel plant was **not** Durgapur.\n" +
        "- **Dalmianagar** (south Bihar): cement, paper and plywood. **Muzaffarpur** (Bihar): sugar. **Noonmati** refinery: **Assam**.\n" +
        "- Cement centres north to south: **Dalmia Dadri, Khetri, Sawai Madhopur, Chittorgarh**.",
      table: {
        columns: ["Place", "Industry or state"],
        rows: [
          { cells: ["Bokaro; Durgapur", "Bihar (now Jharkhand); West Bengal"], pyqExampleId: "c77bd2d5-0922-4b89-9b62-1787b34b5766" },
          { cells: ["Rourkela; Bhadravati", "Odisha; Karnataka"], pyqExampleId: "c77bd2d5-0922-4b89-9b62-1787b34b5766" },
          { cells: ["Bhilai", "Chhattisgarh"], pyqExampleId: "9bcd7234-2b8b-4ead-aa5e-f96ea8606784" },
          { cells: ["Ruhr of India", "Chota Nagpur plateau"], pyqExampleId: "4b03aceb-224a-490b-b969-ae2a86265819" },
          { cells: ["Aircraft 1940; first fertilizer", "Bangalore; Sindri"], pyqExampleId: "6763aad2-b87b-424d-ae25-3860558ae2bf" },
          { cells: ["Dalmianagar", "Cement, paper, plywood"], pyqExampleId: "b60f3e51-f9f7-4831-b2dd-dd10c052412a" },
          { cells: ["Muzaffarpur sugar", "Bihar"], pyqExampleId: "ab388418-f3e0-482a-a619-d934eedac499" },
          { cells: ["Noonmati refinery", "Assam"], pyqExampleId: "73774d8b-7e75-4519-816e-b55aaa746e92" },
          { cells: ["Cement, north to south", "Dalmia Dadri, Khetri, Sawai Madhopur, Chittorgarh"], pyqExampleId: "46d4c833-67f0-4e32-bb48-2f1ecc262954" },
        ],
      },
      pyqExampleId: "c77bd2d5-0922-4b89-9b62-1787b34b5766",
      selfCheckExample: {
        prompt: "Which region of India is called its Ruhr?",
        steps: [
          "The German Ruhr is a coal and steel region.",
          "India's coal and steel towns, Jamshedpur, Bokaro and Dhanbad, sit on the Chota Nagpur plateau.",
        ],
        answer: "The Chota Nagpur plateau industrial region.",
      },
      practiceSet: [
        { prompt: "In which state is the Bhilai steel plant?", answer: "Chhattisgarh" },
        { prompt: "Where was India's first fertilizer plant?", answer: "Sindri" },
        { prompt: "In which state is the Noonmati refinery?", answer: "Assam" },
      ],
      traps: [
        {
          title: "Bhilai is Chhattisgarh, not Madhya Pradesh",
          body: "Bhilai was in Madhya Pradesh before 2000; the paper now wants **Chhattisgarh**.",
        },
        {
          title: "Durgapur was not the first",
          body: "A statement calls Durgapur India's **first** modern steel plant. That statement is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggiin-transport",
      name: "Railways, ports and highways",
      intuition:
        "Zone questions pair a railway zone with its headquarters city, which is often not the biggest city of the zone.",
      definition:
        "- Railway zones and headquarters: **Western**, Churchgate (Mumbai); **East Central**, **Hajipur**; **East Coast**, **Bhubaneswar**; **North Central**, Allahabad; **North Eastern**, **Gorakhpur**.\n" +
        "- **Kandla** is Gujarat's major port, on the **west** coast.\n" +
        "- **NH 44** is the longest national highway.\n" +
        "- The **North-South corridor** passes Jammu, Nagpur and Hyderabad, not Bijapur.\n" +
        "- **Ro-Ro** (trucks carried on trains) began on the **Konkan Railway**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Western; East Central", "Churchgate; Hajipur"], pyqExampleId: "ec009c16-c21d-44e5-90c6-8870c8f5fd20" },
          { cells: ["East Coast; North Central", "Bhubaneswar; Allahabad"], pyqExampleId: "ec009c16-c21d-44e5-90c6-8870c8f5fd20" },
          { cells: ["North Eastern zone", "Gorakhpur"], pyqExampleId: "549c7d66-c809-40c4-8b66-9fbd1655b50b" },
          { cells: ["Major port of Gujarat", "Kandla"], pyqExampleId: "5fbd527f-3d0b-43a0-8ffa-0807ce337422" },
          { cells: ["West coast port among Chennai, Haldia, Kandla, Kolkata", "Kandla"], pyqExampleId: "b9363cd0-f806-4588-8977-90ade6bf4432" },
          { cells: ["Longest national highway", "NH 44"], pyqExampleId: "8a69d0f0-2f13-405c-947d-d23625eaf6bc" },
          { cells: ["Not on the North-South corridor", "Bijapur"], pyqExampleId: "3b47cde8-3833-4352-b86e-0ec66ea0dc36" },
          { cells: ["First Ro-Ro service", "Konkan Railway"], pyqExampleId: "d6664d64-a1fc-4d10-bea6-3ac3adab70f2" },
        ],
      },
      pyqExampleId: "ec009c16-c21d-44e5-90c6-8870c8f5fd20",
      selfCheckExample: {
        prompt: "Where is the headquarters of the North-Eastern railway zone?",
        steps: [
          "Guwahati is the headquarters of a different zone, the Northeast Frontier Railway.",
          "The North-Eastern zone is run from Gorakhpur.",
        ],
        answer: "Gorakhpur.",
      },
      practiceSet: [
        { prompt: "Which is India's longest national highway?", answer: "NH 44" },
        { prompt: "On which railway did Ro-Ro begin?", answer: "The Konkan Railway" },
        { prompt: "Where is the East Central zone's headquarters?", answer: "Hajipur" },
      ],
      traps: [
        {
          title: "North-Eastern is Gorakhpur, not Guwahati",
          body: "**Guwahati** heads the Northeast **Frontier** Railway. The North-**Eastern** zone is **Gorakhpur**.",
        },
        {
          title: "NH 44, not NH 1",
          body: "Old numbering made NH 7 the longest. Under the new numbering it is **NH 44**, Srinagar to Kanyakumari.",
        },
      ],
    },
  ],
};
