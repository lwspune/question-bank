import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_GI_LOCATION_NOTE: SubtopicNote = {
  subtopicName: "Location, Extent and Neighbours",
  title: "Location, Extent and Neighbours",
  oneLineDefinition:
    "India's size and extremes, the channels between its islands, its largest and smallest units, and which states touch which neighbouring country.",
  whyItMatters:
    "Eleven questions in the bank, three of them on India's neighbours and borders. Learn the few figures below exactly and the border states one country at a time.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscggilo-extent",
      name: "Extent, extremes and islands",
      intuition:
        "India is almost as long from north to south as it is wide from east to west, and that east-west spread gives a two-hour gap in local time.",
      definition:
        "- Length north to south: **3,214 km**; east to west: **2,933 km**.\n" +
        "- The southernmost point is **Indira Point** on Great Nicobar, at **6° 45′ N**.\n" +
        "- Saurashtra (about 70° E) and Arunachal Pradesh (about 97° E) differ by about **2 hours** of local time: 1° of longitude is 4 minutes.\n" +
        "- The **Nine Degree Channel** (नऊ अंश चॅनल) separates the **Laccadive** islands from **Minicoy**; the **Eight Degree Channel** separates Minicoy from the Maldives.\n" +
        "- **Lakshadweep** is the **smallest** Union Territory; its capital is **Kavaratti**.\n" +
        "- **Rajasthan** is the largest state by area.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Length north to south", "3,214 km"], pyqExampleId: "0d7de915-26e3-4705-8a12-1b2a6675c63f" },
          { cells: ["Southernmost point, 6° 45′ N", "Indira Point"], pyqExampleId: "619b7b67-df2d-463d-8b72-448c26856373" },
          { cells: ["Local time, Saurashtra to Arunachal", "About 2 hours"], pyqExampleId: "181c3a5f-b0a1-4f73-ab0f-5c3ad1e24082" },
          { cells: ["Laccadive and Minicoy separated by", "Nine Degree Channel"], pyqExampleId: "a45650e2-4561-4962-a542-ab1975b0e899" },
          { cells: ["Capital of Lakshadweep", "Kavaratti, not Agatti"], pyqExampleId: "144d3c2c-e8eb-4e89-8efd-00daeb735f60" },
          { cells: ["Largest state by area", "Rajasthan"], pyqExampleId: "a2331be4-25fe-46e6-8d1b-bd1c7ac3f2b1" },
        ],
      },
      pyqExampleId: "181c3a5f-b0a1-4f73-ab0f-5c3ad1e24082",
      selfCheckExample: {
        prompt: "Two places of India lie at 68° E and 98° E. About how far apart are their local times?",
        steps: [
          "The gap is 30 degrees of longitude.",
          "Each degree is 4 minutes of local time, so 30 × 4 = 120 minutes.",
        ],
        answer: "About 2 hours.",
      },
      practiceSet: [
        { prompt: "Which channel separates Minicoy from the Maldives?", answer: "The Eight Degree Channel" },
        { prompt: "Which is India's smallest Union Territory by area?", answer: "Lakshadweep" },
        { prompt: "What is India's east-west extent?", answer: "2,933 km" },
      ],
      traps: [
        {
          title: "Nine Degree, not Eight Degree",
          body: "**Nine** Degree Channel: Laccadive to Minicoy. **Eight** Degree Channel: Minicoy to the Maldives. The options swap them.",
        },
        {
          title: "Lakshadweep is the smallest, not the second smallest",
          body: "A statement calls it the **second** smallest UT and makes **Agatti** its capital. Both are false: smallest, capital **Kavaratti**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggilo-neighbours",
      name: "Borders and neighbours",
      intuition:
        "Most border questions ask which state touches which country; learn each neighbour with its row of Indian states.",
      definition:
        "- India's **longest** land border is with **Bangladesh**.\n" +
        "- **Mizoram** borders **two** countries: Myanmar and Bangladesh. Tripura borders only Bangladesh; Manipur and Nagaland only Myanmar.\n" +
        "- States on the **Nepal** border: **Uttarakhand, Uttar Pradesh, Bihar, West Bengal, Sikkim**. Manipur is not one.\n" +
        "- Nepal is **landlocked** between China and India; **Bhutan does not border Nepal** (Sikkim lies between).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Longest border", "Bangladesh"], pyqExampleId: "e96fa03a-d649-4b1b-9e64-12791461c7c9" },
          { cells: ["State touching two countries", "Mizoram"], pyqExampleId: "39fc5df0-dc57-4116-ba47-a11dec87a3f4" },
          { cells: ["Not on the Nepal border", "Manipur"], pyqExampleId: "817e1d6e-7f07-447a-9962-4d68ab5a73cf" },
          { cells: ["Does Bhutan border Nepal?", "No"], pyqExampleId: "817e1d6e-7f07-447a-9962-4d68ab5a73cf" },
        ],
      },
      pyqExampleId: "39fc5df0-dc57-4116-ba47-a11dec87a3f4",
      selfCheckExample: {
        prompt: "Which of Tripura, Manipur, Mizoram and Nagaland borders two countries?",
        steps: [
          "Tripura borders only Bangladesh; Manipur and Nagaland border only Myanmar.",
          "Mizoram has Myanmar on its east and Bangladesh on its west.",
        ],
        answer: "Mizoram.",
      },
      practiceSet: [
        { prompt: "With which country does India have its longest border?", answer: "Bangladesh" },
        { prompt: "Name the five states on the Nepal border.", answer: "Uttarakhand, Uttar Pradesh, Bihar, West Bengal, Sikkim" },
      ],
      traps: [
        {
          title: "Manipur does not touch Nepal",
          body: "The list of Nepal-border states slips in **Manipur**. The fifth state is **Sikkim**.",
        },
        {
          title: "Bangladesh, not Pakistan",
          body: "The Pakistan border feels long, but the **Bangladesh** border is the longest.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggilo-places",
      name: "Tourist places by state",
      intuition:
        "A matching table pairs four northern states with two places each; one place per state is enough to fix the whole match.",
      definition:
        "- **Jammu and Kashmir**: Avantipur, Alchi gompa; **Pahalgam** in Anantnag district, on the **Lidder**.\n" +
        "- **Pahalgam** is the base for the **Amarnath** yatra, not Vaishno Devi (that route goes through Katra).\n" +
        "- **Himachal Pradesh**: Triloknath, Naina Devi.\n" +
        "- **Punjab**: Tarn Taran, Baba Bakala.\n" +
        "- **Haryana**: Ambala, Badkhal lake.",
      table: {
        columns: ["State", "Places"],
        rows: [
          { cells: ["Jammu and Kashmir", "Avantipur, Alchi gompa"], pyqExampleId: "33e6ca56-dbef-4fda-bbda-d8a9d28ab69b" },
          { cells: ["Himachal Pradesh", "Triloknath, Naina Devi"], pyqExampleId: "33e6ca56-dbef-4fda-bbda-d8a9d28ab69b" },
          { cells: ["Punjab", "Tarn Taran, Baba Bakala"], pyqExampleId: "33e6ca56-dbef-4fda-bbda-d8a9d28ab69b" },
          { cells: ["Haryana", "Ambala, Badkhal lake"], pyqExampleId: "33e6ca56-dbef-4fda-bbda-d8a9d28ab69b" },
          { cells: ["Pahalgam", "Anantnag; Lidder; Amarnath base"], pyqExampleId: "0b90f208-b403-47bb-8898-c6efce964f8a" },
        ],
      },
      pyqExampleId: "0b90f208-b403-47bb-8898-c6efce964f8a",
      selfCheckExample: {
        prompt: "Is Pahalgam a transit camp on the way to Vaishno Devi?",
        steps: [
          "Pahalgam is in Anantnag district on the Lidder river.",
          "It is the base for the Amarnath yatra; the Vaishno Devi route runs through Katra.",
        ],
        answer: "No; it is the Amarnath base camp.",
      },
      practiceSet: [
        { prompt: "In which state is Triloknath?", answer: "Himachal Pradesh" },
        { prompt: "In which district is Pahalgam?", answer: "Anantnag" },
      ],
      traps: [
        {
          title: "Tarn Taran is Punjab, Ambala is Haryana",
          body: "These two neighbouring states are the ones the options swap.",
        },
        {
          title: "Amarnath, not Vaishno Devi",
          body: "A statement makes Pahalgam a stop for **Vaishno Devi**. That is the false one.",
        },
      ],
    },
  ],
};
