import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_LE_EXTENT_NOTE: SubtopicNote = {
  subtopicName: "Latitudinal and Longitudinal Extent",
  title: "Latitudinal and Longitudinal Extent: Where India and Brazil Lie on the Globe",
  oneLineDefinition:
    "India lies wholly in the northern and eastern hemispheres between 8°4′ N and 37°6′ N, while Brazil lies mostly in the southern and wholly in the western hemisphere between 5°15′ N and 33°45′ S.",
  whyItMatters:
    "Twenty-four questions, sixteen of them from board papers: which hemisphere each country lies in (2020, 2022, 2025), marking the Equator on Brazil (2024, 2026) and the Tropic of Cancer on India (2022, 2026), the wrong pair on the Tropic (2024), the 2025 map of India's location and extent, Rameshwaram as the southern tip (2026), a short note on India's location and extent (2024) and the extent of both countries in detail (2026). Learn the four extreme values of each country exactly.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssyle-hemispheres",
      name: "Hemispheres and position in the continent",
      intuition:
        "The Equator cuts the globe into north and south; the Prime Meridian cuts it into east and west. India sits entirely on one side of both lines. The Equator runs across Brazil, so Brazil sits on both sides of it.",
      definition:
        "**India:** located in the **northern and eastern hemispheres** of the Earth, in the **southern part of the Asian continent**.\n\n" +
        "**Brazil:** **some part lies in the northern hemisphere, while most of it lies in the southern hemisphere**. It lies in the **western hemisphere**, in the **northern part of the South American continent** (in the book's words).\n\n" +
        "**Reading the maps (figures 2.1 and 2.2):**\n" +
        "- The **Equator (0°)** runs across the **northern part of Brazil**, close to the mouth of the Amazon. Only Brazil's northern edge lies north of it.\n" +
        "- The **Tropic of Capricorn (23°30′ S)** crosses **southern Brazil**.\n" +
        "- India lies wholly north of the Equator, and the **Tropic of Cancer (23°30′ N)** runs through its middle.\n\n" +
        "To mark the Equator on an outline map of Brazil, draw a straight east to west line across the north of the country, a little below its northern boundary, label it 'Equator 0°' and show the line in the index.",
      table: {
        columns: ["Point", "India", "Brazil"],
        rows: [
          { cells: ["North or south of the Equator", "Wholly north (northern hemisphere)", "Mostly south, a small part north"], pyqExampleId: "7cfa4ac3-46b3-4431-b6f5-b8eb4239f508", noteAmber: "Board 2020 asked where Brazil mainly lies; 2025 asked which country is in both hemispheres." },
          { cells: ["East or west of the Prime Meridian", "Eastern hemisphere", "Western hemisphere"], pyqExampleId: "1e452e8a-a41b-48c2-a702-325cad885655", noteAmber: "Board 2022: India is in the northern and eastern hemispheres." },
          { cells: ["Position in its continent", "Southern part of Asia", "Northern part of South America"] },
          { cells: ["Line through the north", "None: all of India is north of the Equator", "The Equator"], pyqExampleId: "0b381160-a2af-40d2-ad11-820e54de11e3", noteAmber: "Board 2024 and 2026 asked to mark the Equator on Brazil." },
        ],
      },
      pyqExampleId: "1e452e8a-a41b-48c2-a702-325cad885655",
      selfCheckExample: {
        prompt: "Out of India and Brazil, which country lies in both the northern and the southern hemispheres? Give a reason.",
        steps: [
          "The Equator divides the northern and southern hemispheres.",
          "The Equator passes through the northern part of Brazil, while all of India lies north of it.",
        ],
        answer: "Brazil, because the Equator crosses its northern part.",
      },
      practiceSet: [
        { prompt: "In which hemisphere, east or west, does Brazil lie?", answer: "The western hemisphere" },
        { prompt: "In which part of the Asian continent does India lie?", answer: "The southern part" },
        { prompt: "Right or wrong: The Equator passes through the southern part of Brazil.", answer: "Wrong. It passes through the northern part of Brazil." },
      ],
      traps: [
        {
          title: "Brazil is in both, India in one",
          body: "Do not say India lies in both hemispheres. India is **wholly** in the northern hemisphere; it is **Brazil** that has land on both sides of the Equator.",
        },
        {
          title: "Equator in the north of Brazil, not the middle",
          body: "On the outline map, the Equator goes across the **northern** part of Brazil, near the mouth of the Amazon. A line drawn through the middle of the country is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssyle-extent",
      name: "Latitudinal and longitudinal extent",
      intuition:
        "Extent is how far a country stretches between its extreme lines. If both lines are on the same side of the Equator (or the Prime Meridian), subtract; if they are on opposite sides, add.",
      definition:
        "**The values the book asks you to fill in from figures 2.1 and 2.2:**\n" +
        "- **India (mainland):** \\(8^\\circ 4'\\) N to \\(37^\\circ 6'\\) N latitudes, and \\(68^\\circ 7'\\) E to \\(97^\\circ 25'\\) E longitudes.\n" +
        "- **Brazil (mainland):** \\(5^\\circ 15'\\) N to \\(33^\\circ 45'\\) S latitudes, and \\(34^\\circ 47'\\) W to \\(73^\\circ 48'\\) W longitudes.\n\n" +
        "**How to work out the extent:**\n" +
        "- Both values north (or both south, both east, both west): **subtract** the smaller from the larger.\n" +
        "- One value north and one south: **add** them, because the Equator lies between.\n" +
        "- \\(1^\\circ = 60'\\), so borrow 60 minutes when the minutes do not subtract.\n\n" +
        "**Result:** India stretches about **29°** both ways; Brazil about **39°** both ways. So **Brazil has the larger latitudinal and longitudinal extent**, and it is the larger country.\n\n" +
        "**A short note on India's location and extent** should give: the hemispheres, the position in Asia, the four extreme values, Indira Point at \\(6^\\circ 45'\\) N, the Tropic of Cancer through the middle, and the neighbours and seas.",
      formula: {
        label: "Extent between two extreme lines",
        latex: "\\text{same side: } a-b \\qquad \\text{opposite sides of the Equator: } a + b",
        symbols: [
          { symbol: "\\(a\\)", meaning: "the larger extreme value (or the northern value)" },
          { symbol: "\\(b\\)", meaning: "the smaller extreme value (or the southern value)" },
        ],
      },
      authoredExample: {
        prompt: "Brazil's mainland lies between 34°47′ W and 73°48′ W. Find its longitudinal extent.",
        steps: [
          "Both values are west of the Prime Meridian, so subtract.",
          "\\(73^\\circ 48' -34^\\circ 47' = 39^\\circ 1'\\)",
        ],
        answer: "About 39° of longitude.",
      },
      selfCheckExample: {
        prompt: "Brazil's mainland lies between 5°15′ N and 33°45′ S. Find its latitudinal extent.",
        steps: [
          "One value is north and one is south, so the Equator lies between them: add.",
          "\\(5^\\circ 15' + 33^\\circ 45' = 38^\\circ 60' = 39^\\circ 0'\\)",
        ],
        answer: "39° of latitude.",
      },
      practiceSet: [
        { prompt: "India's mainland lies between 68°7′ E and 97°25′ E. Find its longitudinal extent.", answer: "\\(97^\\circ 25' -68^\\circ 7' = 29^\\circ 18'\\), about 29°" },
        { prompt: "India's mainland lies between 8°4′ N and 37°6′ N. Find its latitudinal extent.", answer: "\\(37^\\circ 6' -8^\\circ 4' = 29^\\circ 2'\\), about 29°" },
        { prompt: "Right or wrong: The longitudinal extent of India is more than that of Brazil.", answer: "Wrong. Brazil's (about 39°) is more than India's (about 29°)." },
      ],
      pyqExampleId: "6e214553-71b3-455c-9ad1-6ee0f7ca2f24",
      traps: [
        {
          title: "Adding where you must subtract",
          body: "India's two latitude values are both north, so subtract them. Add only when the values lie on opposite sides of the Equator, as Brazil's latitudes do.",
        },
        {
          title: "Mixing up the minutes",
          body: "The minutes in the book's blanks matter: India begins at \\(8^\\circ 4'\\) N and Brazil at \\(5^\\circ 15'\\) N. Writing \\(5^\\circ 16'\\) or \\(73^\\circ 59'\\) for Brazil is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssyle-cancer",
      name: "The Tropic of Cancer through the middle of India",
      intuition:
        "The Tropic of Cancer is the farthest north the sun ever shines straight down. Because it cuts across the middle of India, half the country lies in the tropics.",
      definition:
        "- The **Tropic of Cancer (23°30′ N)** passes through the **middle of India**, from **Gujarat** in the west, across **Madhya Pradesh, Jharkhand and West Bengal**, to **Tripura and Mizoram** in the east.\n" +
        "- The **sunrays are perpendicular up to the Tropic of Cancer**, and because it passes through the middle of the country, **India is considered to be in the tropical region** (the book's chapter on climate).\n" +
        "- The **Tropic of Capricorn (23°30′ S)** is in the southern hemisphere. It crosses southern Brazil and does **not** pass through India at all.\n\n" +
        "To mark the Tropic of Cancer on an outline map of India, draw a straight east to west line across the middle of the country at 23°30′ N, label it and show the line in the index.",
      table: {
        columns: ["Line", "Value", "Where it lies"],
        rows: [
          { cells: ["Tropic of Cancer", "23°30′ N", "Through the middle of India"], pyqExampleId: "dde31995-753e-41cb-9d95-8fe76ced5dcd", noteAmber: "Board 2022 and 2026 asked to mark it on India." },
          { cells: ["Equator", "0°", "Across the northern part of Brazil"] },
          { cells: ["Tropic of Capricorn", "23°30′ S", "Across southern Brazil; never through India"], pyqExampleId: "f5b153f3-743b-46dd-aa11-b3cf8d3b856d", noteAmber: "Board 2024: 'Centre of India, Tropic of Capricorn' was the wrong pair." },
          { cells: ["Limit of vertical sunrays in India", "23°30′ N", "The Tropic of Cancer"], pyqExampleId: "f3d503d7-25d7-4543-ae51-fc1376b00a49", noteAmber: "Board 2026 asked this as a fill in the blank." },
        ],
      },
      pyqExampleId: "f5b153f3-743b-46dd-aa11-b3cf8d3b856d",
      selfCheckExample: {
        prompt: "Why is India considered to be in the tropical region?",
        steps: [
          "The sunrays are perpendicular up to the Tropic of Cancer.",
          "The Tropic of Cancer passes through the middle of India.",
        ],
        answer: "Because the Tropic of Cancer passes through the middle of India.",
      },
      practiceSet: [
        { prompt: "Which latitude passes through the middle of India, and what is its value?", answer: "The Tropic of Cancer, 23°30′ N" },
        { prompt: "Right or wrong: The Tropic of Capricorn passes through Brazil.", answer: "Right. It crosses southern Brazil." },
        { prompt: "Name two states of India through which the Tropic of Cancer passes.", answer: "Any two: Gujarat, Madhya Pradesh, Jharkhand, West Bengal, Tripura, Mizoram" },
      ],
      traps: [
        {
          title: "Cancer for India, Capricorn for Brazil",
          body: "The line through the middle of India is the Tropic of **Cancer**. The Tropic of **Capricorn** lies in the southern hemisphere and crosses Brazil. Mixing the two is the commonest slip in this chapter.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssyle-southmost",
      name: "Indira Point, the southernmost tip",
      intuition:
        "India's land does not end where the mainland ends. The islands in the Bay of Bengal reach farther south, so the southernmost tip of India is on an island.",
      definition:
        "- **Indira Point is the southernmost tip of India. It is located on the 6°45′ N parallel.**\n" +
        "- It lies in the **Andaman and Nicobar Islands**, at the southern end of **Great Nicobar** (figure 3.1).\n" +
        "- The **mainland** of India begins at \\(8^\\circ 4'\\) N, at its southern tip near **Cape Comorin (Kanyakumari)**. That is the end of the mainland, not of India.\n" +
        "- Lakshadweep, Port Blair and Rameshwaram are not the southernmost point.",
      table: {
        columns: ["Place", "What it is"],
        rows: [
          { cells: ["Indira Point (6°45′ N)", "Southernmost tip of India, in the Nicobar Islands"], pyqExampleId: "22adac3d-1ddc-4f6a-abf8-d1ed65c6c05a", noteAmber: "Board 2025 asked the southernmost point on a printed map, in two sittings." },
          { cells: ["Kanyakumari (8°4′ N)", "Southern tip of the mainland only"] },
          { cells: ["Rameshwaram", "Not the southernmost tip of India"], pyqExampleId: "174e775e-78a2-46a9-a2b8-e7ceb472b66d", noteAmber: "Board 2026: right or wrong (wrong)." },
        ],
      },
      pyqExampleId: "174e775e-78a2-46a9-a2b8-e7ceb472b66d",
      selfCheckExample: {
        prompt: "Kanyakumari or Indira Point: which is farther south, and on which parallel does it lie?",
        steps: [
          "The mainland begins at 8°4′ N, near Kanyakumari.",
          "Indira Point lies on the 6°45′ N parallel, which is farther south.",
        ],
        answer: "Indira Point, on the 6°45′ N parallel.",
      },
      practiceSet: [
        { prompt: "In which island group does Indira Point lie?", answer: "The Andaman and Nicobar Islands (Great Nicobar)" },
        { prompt: "Right or wrong: Kanyakumari is the southernmost point of India.", answer: "Wrong. Indira Point is; Kanyakumari is the southern tip of the mainland." },
      ],
      traps: [
        {
          title: "Mainland tip is not the southernmost tip",
          body: "Kanyakumari ends the **mainland**. The southernmost tip of **India** is **Indira Point**, on the 6°45′ N parallel in the Nicobar Islands.",
        },
      ],
    },
  ],
};
