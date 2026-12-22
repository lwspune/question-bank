import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_GP_MAP_NOTE: SubtopicNote = {
  subtopicName: "Map Work",
  title: "India's Position and the Map Question",
  oneLineDefinition:
    "India lies wholly in the northern and eastern hemispheres; the map question asks you to mark its key lines of latitude and longitude, and its coasts, rivers, dams, ports and cities, on an outline map.",
  whyItMatters:
    "4 questions, one map question of 5 marks in every paper from 2023 to 2026. In 2023 and 2024 you drew the outline map and marked four items; in 2025 and 2026 you marked any five on a printed map. The Standard Meridian or the Tropic of Cancer came every year, and Vishakhapatnam came three times.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxgp-lines",
      name: "India's position and its two key lines",
      intuition:
        "Two lines cross India and both are asked again and again. The Tropic of Cancer runs west to east across the middle of the country. The Standard Meridian runs north to south and gives India its one standard time.",
      definition:
        "- **Latitudes:** India lies between **8°4′ N and 37°6′ N**. It is wholly in the **northern hemisphere**.\n" +
        "- **Longitudes:** India lies between **68°7′ E and 97°25′ E**. It is wholly in the **eastern hemisphere**.\n" +
        "- **Tropic of Cancer (23°30′ N)** runs west to east and divides India into two almost equal halves. It passes through **eight states**: Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura and Mizoram.\n" +
        "- **Standard Meridian (82°30′ E)** runs north to south through **Mirzapur** near Prayagraj in Uttar Pradesh. **Indian Standard Time** is the time on this line, 5 hours 30 minutes ahead of Greenwich.\n" +
        "- **Size:** India covers about **32.87 lakh sq km**, about 2.4 per cent of the world's land, and is the **seventh largest** country. It measures about 3,214 km from north to south and 2,933 km from east to west.\n" +
        "- **Southern tip:** Kanyakumari is the tip of the mainland; **Indira Point** in the Nicobar Islands is the southernmost point of India.",
      table: {
        columns: ["Line or point", "Value", "How it runs on the map"],
        rows: [
          { cells: ["Tropic of Cancer", "23°30′ N", "West to east across the middle of India, from Gujarat to Mizoram"] },
          {
            cells: ["Standard Meridian", "82°30′ E", "North to south through Mirzapur in Uttar Pradesh"],
            noteAmber: "Board 2023 and 2025 asked you to mark this line. Draw it from north to south and label it.",
            pyqExampleId: "488f6463-a617-43b9-8390-f6087456e96d",
          },
          { cells: ["Extent of latitude", "8°4′ N to 37°6′ N", "From the southern tip to the far north"] },
          { cells: ["Extent of longitude", "68°7′ E to 97°25′ E", "From Gujarat in the west to Arunachal Pradesh in the east"] },
          { cells: ["Southern tip of the mainland", "Kanyakumari", "The point where the mainland ends, in Tamil Nadu"] },
        ],
        caption: "A latitude is drawn west to east; a longitude is drawn north to south.",
      },
      practiceSet: [
        { prompt: "Name the line of latitude that divides India into two almost equal halves.", answer: "The Tropic of Cancer" },
        { prompt: "Through which town does the Standard Meridian of India pass?", answer: "Mirzapur, in Uttar Pradesh" },
        { prompt: "How far ahead of Greenwich time is Indian Standard Time?", answer: "5 hours 30 minutes" },
        { prompt: "What is the southernmost point of India?", answer: "Indira Point, in the Nicobar Islands" },
      ],
      selfCheckExample: {
        prompt: "The Tropic of Cancer (23°30′ N) is to be marked on a map of India. Name the states it crosses, from west to east.",
        steps: [
          "It enters India in the west, in Gujarat.",
          "It then crosses Rajasthan, Madhya Pradesh, Chhattisgarh and Jharkhand.",
          "It ends in the east through West Bengal, Tripura and Mizoram.",
        ],
        answer: "Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura and Mizoram (eight states)",
      },
      pyqExampleId: "488f6463-a617-43b9-8390-f6087456e96d",
      traps: [
        {
          title: "Drawing the two lines the wrong way",
          body: "The Tropic of Cancer is a latitude, so it runs west to east. The Standard Meridian is a longitude, so it runs north to south. Swapping them loses the mark.",
        },
        {
          title: "Reading minutes as decimals",
          body: "In 68°7′ E, the 7′ means 7 minutes, not 0.7 of a degree. Sixty minutes make one degree, so 30 minutes is half a degree. That is why the papers print the same line either with 30′ or with a half.",
        },
        {
          title: "Calling Kanyakumari the southernmost point of India",
          body: "Kanyakumari is the southern tip of the mainland. The southernmost point of the whole country is Indira Point in the Nicobar Islands.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxgp-places",
      name: "Places the map question asks",
      intuition:
        "The map question mixes places from many chapters: coasts, rivers, dams, ports, mines and cities. Learn each with two facts: what it is, and which state or coast it lies in.",
      definition:
        "- **Coasts:** the **Malabar Coast** is the south-western coast, along Kerala. The **Coromandel Coast** is the south-eastern coast, along Tamil Nadu.\n" +
        "- **Ports:** **Kochi** is on the west coast in Kerala. **Vishakhapatnam** is on the east coast in Andhra Pradesh.\n" +
        "- **River:** the **Narmada** rises at **Amarkantak** in Madhya Pradesh and flows west between the **Vindhya and Satpura** ranges into the **Gulf of Khambhat**.\n" +
        "- **Dams:** Koyna, Hirakud, Rana Pratap Sagar and Bhakra Nangal, each on its own river (see the table).\n" +
        "- **Industry and energy:** Bhadravathi and Durgapur (iron and steel), Kalpakkam (atomic power), Bombay High (oil).",
      table: {
        columns: ["Place", "What it is", "Where it lies"],
        rows: [
          { cells: ["Kochi", "Port", "West coast, Kerala"] },
          { cells: ["Vishakhapatnam", "Port", "East coast, Andhra Pradesh"] },
          { cells: ["Koyna", "Dam and hydro-electric project on the Koyna river", "Satara district, Maharashtra, in the Western Ghats"] },
          {
            cells: ["Hirakud", "Dam on the Mahanadi", "Near Sambalpur, Odisha"],
            pyqExampleId: "a93d522d-68b3-4994-8b0d-e83db0dd4d44",
          },
          { cells: ["Rana Pratap Sagar", "Dam on the Chambal", "Near Rawatbhata, Rajasthan"] },
          {
            cells: ["Bhakra Nangal", "Dam on the Sutlej", "Himachal Pradesh and Punjab"],
            noteAmber: "Board 2026 gave ten places, including this dam, Bombay High, Kalpakkam and Shillong, and asked you to mark any five.",
            pyqExampleId: "e00cd3ce-39f4-43c5-9ab4-4c081e04fe12",
          },
          { cells: ["Amritsar", "City", "Punjab, in the north-west near the Pakistan border"] },
          { cells: ["Kanyakumari", "Southern tip of the mainland", "Tamil Nadu"] },
          { cells: ["Indira Gandhi International Airport", "Airport", "New Delhi"] },
          { cells: ["Bhadravathi", "Iron and steel centre", "Shivamogga district, Karnataka"] },
          { cells: ["Durgapur", "Iron and steel centre", "West Bengal"] },
          { cells: ["Kalpakkam", "Atomic power station", "Coast of Tamil Nadu, near Chennai"] },
          { cells: ["Bombay High", "Oil field", "In the Arabian Sea, off Mumbai"] },
          { cells: ["Shillong", "Capital of Meghalaya", "North-east India"] },
        ],
        caption: "Learn the pairs: a dam with its river, a port with its coast, an industry with its state.",
      },
      practiceSet: [
        { prompt: "On which coast of India is Kochi?", answer: "The west coast, in Kerala" },
        { prompt: "On which river is the Rana Pratap Sagar dam?", answer: "The Chambal" },
        { prompt: "Where does the River Narmada rise?", answer: "At Amarkantak, in Madhya Pradesh" },
        { prompt: "Along which state does the Malabar Coast run?", answer: "Kerala" },
      ],
      selfCheckExample: {
        prompt: "Which dam stands on the Mahanadi river near Sambalpur, and in which state is it?",
        steps: ["The Mahanadi flows east through Odisha.", "The dam built on it near Sambalpur is Hirakud."],
        answer: "Hirakud, in Odisha",
      },
      pyqExampleId: "e00cd3ce-39f4-43c5-9ab4-4c081e04fe12",
      traps: [
        {
          title: "Swapping the Malabar and Coromandel coasts",
          body: "Malabar is the west coast, along Kerala. Coromandel is the east coast, along Tamil Nadu. Remember: Malabar with the Arabian Sea, Coromandel with the Bay of Bengal.",
        },
        {
          title: "Putting Vishakhapatnam on the west coast",
          body: "Vishakhapatnam is a port on the east coast, in Andhra Pradesh. Kochi is the west coast port.",
        },
        {
          title: "Marking Bombay High on land",
          body: "Bombay High is an oil field in the Arabian Sea, off the coast of Mumbai. Mark it in the sea, not on the city.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxgp-method",
      name: "How to answer the map question",
      intuition:
        "Each item carries one mark. The examiner looks for two things: the place is in the right spot, and it is named. A line is drawn across the map; a river is drawn as a line; a city, port or dam is a dot with its name.",
      definition:
        "- **Read the list first** and choose the items you are surest of when the paper says mark any five.\n" +
        "- **Lines** of latitude or longitude: draw them right across India and write the name and the value beside them.\n" +
        "- **Rivers:** draw the course from the source to the sea, with an arrow for the direction of flow.\n" +
        "- **Places** (cities, ports, dams, mines): put a dot at the right spot and write the name next to it.\n" +
        "- **Coasts:** shade or bracket the stretch of coast and write its name.\n" +
        "- When the paper says **draw an outline map**, the outline itself carries one mark.",
      formula: {
        label: "One mark for each item",
        latex: "\\text{Right place} + \\text{Clear name} = \\text{1 mark per item}",
      },
      authoredExample: {
        prompt: "How would you mark the River Narmada and the port of Kochi on an outline map of India?",
        steps: [
          "Narmada: start at Amarkantak in Madhya Pradesh.",
          "Draw the river flowing west between the Vindhya and Satpura ranges, and end it at the Gulf of Khambhat. Add an arrow pointing west and write Narmada.",
          "Kochi: put a dot on the west coast in Kerala and write Kochi beside it.",
        ],
        answer: "Narmada as a line from Amarkantak west to the Gulf of Khambhat, and Kochi as a named dot on the Kerala coast",
      },
      selfCheckExample: {
        prompt: "A map question lists seven places and says mark any five. How many marks can you get, and what should you do first?",
        steps: [
          "Each item carries one mark, so five items give five marks.",
          "First read all seven and pick the five you can place surely.",
        ],
        answer: "Five marks; first choose the five places you know best",
      },
      practiceSet: [
        { prompt: "How should a port be shown on an outline map?", answer: "As a dot at the right spot on the coast, with its name" },
        { prompt: "How should a line of longitude be drawn on a map of India?", answer: "From north to south across the country, with its name and value" },
      ],
      traps: [
        {
          title: "Marking without naming",
          body: "A dot with no name does not get the mark. Write the name of every item beside it.",
        },
        {
          title: "Marking more items than asked",
          body: "When the paper says mark any five, mark five well. Extra items earn nothing and take time.",
        },
      ],
    },
  ],
};
