import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_CL_FACTORS_NOTE: SubtopicNote = {
  subtopicName: "Factors Affecting Climate",
  title: "Factors Affecting Climate: Latitude, Relief, Winds and the Sea",
  oneLineDefinition:
    "Brazil's climate is set by its vast latitudinal extent, the trade winds, its escarpment and highlands and the nearness of the sea; India's by the Tropic of Cancer, the Himalayas and the Indian Ocean.",
  whyItMatters:
    "Twelve questions, nine of them from board papers: why snowfall does not always occur in Brazil (2020, 2024 and 2026), the importance of the Himalayas and the Indian Ocean (a short note in 2024, a long answer in 2025 and 2026), the winds the Himalayas block (2025), whether India and Brazil have the same seasons (2025) and why cyclones are rare in Brazil (2024). The Himalayas and Indian Ocean answer is the chapter's favourite long question.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssycl-brazil-factors",
      name: "What shapes Brazil's climate",
      intuition:
        "Brazil is huge from north to south, so one part sits on the equator while another reaches past the Tropic of Capricorn. Add highlands that end in a steep escarpment near the coast and the Atlantic beside it, and you get many climates in one country.",
      definition:
        "**Latitudinal extent:** because of the vast latitudinal extent of Brazil, it experiences a wide range of variations in climate. Near the **equator** it is **hot**, while a **temperate** type of climate is found near the **Tropic of Capricorn**.\n\n" +
        "**The equator:** most of Brazil lies in the **tropical zone**, and the equator passes through the **northern part** of the country, so the temperature is more there. The northern part is hot; temperatures in the southern part are comparatively lower.\n\n" +
        "**Winds:** Brazil gets rainfall from the **South-East Trade winds** and the **North-East Trade winds**.\n\n" +
        "**Relief:** parts of the Brazilian highlands extend up to the northern coast. The **escarpments** obstruct the winds blowing from the sea and cause **orographic** rainfall in the coastal region. The climate is **cooler in the Highlands**.\n\n" +
        "**Nearness to the sea:** because of the proximity to the sea, the coast experiences a **mild and humid** climate.\n\n" +
        "**Position with respect to the equator:** India lies north of the equator (the Tropic of Cancer passes through its middle), while most of Brazil lies **south** of the equator. So the two countries do **not** have the same seasons at the same time.",
      table: {
        columns: ["Factor", "Its effect on Brazil's climate"],
        rows: [
          { cells: ["Vast latitudinal extent", "Hot near the equator, temperate near the Tropic of Capricorn"] },
          { cells: ["Equator through the north", "Northern part hot; southern part comparatively cooler"] },
          { cells: ["South-East and North-East Trade winds", "Bring Brazil its rainfall"] },
          { cells: ["Escarpment of the highlands near the coast", "Orographic rain on the coast, very little rain beyond it"] },
          { cells: ["Altitude of the Highlands", "Cooler climate in the Highlands"] },
          { cells: ["Nearness to the sea", "Mild and humid climate on the coast"] },
          { cells: ["Most of Brazil south of the equator", "Seasons come at opposite times to India's"], pyqExampleId: "8c671594-e60a-402e-a745-3d6af00aba71", noteAmber: "Board 2025 asked if India and Brazil have the same seasons at the same time (Wrong)." },
        ],
      },
      pyqExampleId: "8c671594-e60a-402e-a745-3d6af00aba71",
      selfCheckExample: {
        prompt: "Both the Amazon valley and the Brazilian Highlands lie in the tropical zone. Why is the climate of the Highlands cooler?",
        steps: [
          "Latitude alone would make both places hot.",
          "The Highlands stand at a greater altitude, and the book says the climate is cooler in the Highlands.",
        ],
        answer: "Because of their altitude: the Highlands are higher than the Amazon valley, so their climate is cooler.",
      },
      practiceSet: [
        { prompt: "Name the two winds that bring rainfall to Brazil.", answer: "The South-East Trade winds and the North-East Trade winds" },
        { prompt: "Near which line of latitude is a temperate climate found in Brazil?", answer: "The Tropic of Capricorn" },
        { prompt: "What type of climate does the coast of Brazil have, and why?", answer: "Mild and humid, because of its proximity to the sea" },
        { prompt: "Which type of rainfall do the escarpments cause in the coastal region of Brazil?", answer: "Orographic rainfall" },
      ],
      traps: [
        {
          title: "Brazil has no monsoon",
          body: "Brazil's rain comes from the **South-East and North-East Trade winds**. The monsoon winds belong to India. Writing \"monsoon\" for Brazil loses the mark.",
        },
        {
          title: "Opposite seasons, not the same",
          body: "India is north of the equator and most of Brazil is south of it, so when India has summer, Brazil has winter. A right or wrong item claiming the same seasons is **Wrong**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssycl-snowfall",
      name: "Why snowfall is rare in Brazil",
      intuition:
        "Snow needs very cold air. Brazil sits mostly in the hot tropics, so cold enough air reaches it only once in many years, and only in the far south.",
      definition:
        "- Brazil is a **tropical country**. Most of it lies in the tropical zone and the equator passes through its northern part, so it **normally does not receive snowfall**.\n" +
        "- In **exceptional conditions**, **southern polar air masses** reach the **southern part** of Brazil. This causes snowfall there.\n" +
        "- Snowfall has been recorded in Brazil only in **1879, 1957 and 1985**.\n\n" +
        "**Compare India:** in winter, temperatures drop to **minus 40° Celsius** in Jammu and Kashmir and parts of the mountainous regions of the Himalayas, and the book shows snowfall in India among its pictures of the two countries' climates.",
      table: {
        columns: ["Point", "Fact from the book"],
        rows: [
          { cells: ["Type of country", "Tropical; normally no snowfall"], pyqExampleId: "438f3b66-1757-4700-bec6-fa2e2446e8b3", noteAmber: "Board 2020, 2024 and 2026 asked the reason as a geographical reason." },
          { cells: ["What brings snow", "Southern polar air masses reaching southern Brazil"] },
          { cells: ["Where it can snow", "The southern part of Brazil only"] },
          { cells: ["Years snowfall was recorded", "1879, 1957 and 1985"] },
        ],
      },
      pyqExampleId: "438f3b66-1757-4700-bec6-fa2e2446e8b3",
      selfCheckExample: {
        prompt: "A student writes: \"Snow falls in southern Brazil every winter.\" Correct the sentence.",
        steps: [
          "Brazil normally does not receive snowfall.",
          "Snow falls in the south only in exceptional conditions, when southern polar air masses reach it.",
        ],
        answer: "Snow falls in southern Brazil only in exceptional conditions, when southern polar air masses reach it; it has been recorded only in 1879, 1957 and 1985.",
      },
      practiceSet: [
        { prompt: "In which three years has snowfall been recorded in Brazil?", answer: "1879, 1957 and 1985" },
        { prompt: "Which air masses cause snowfall in Brazil?", answer: "Southern polar air masses" },
        { prompt: "To what temperature do winters drop in Jammu and Kashmir?", answer: "Minus 40° Celsius" },
      ],
      traps: [
        {
          title: "Say \"exceptional\", not \"never\"",
          body: "Brazil is not snow-free for ever: snow has fallen in its **southern part** in **1879, 1957 and 1985**. Write that it normally does not snow, and name the polar air masses for the exception.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssycl-himalayas-ocean",
      name: "The Himalayas and the Indian Ocean",
      intuition:
        "The Himalayas are a wall on India's north and the Indian Ocean is a huge store of moisture on its south. Between them they decide how cold India gets and where its rain comes from.",
      definition:
        "The **Indian Ocean** and the **Himalayan ranges** exert a great influence on the climate of India and the origin of the **monsoons**.\n\n" +
        "**Importance of the Himalayas:**\n" +
        "- **Very cold winds** blowing from the north are **obstructed** by the Himalayas.\n" +
        "- The monsoon winds move towards the Himalayas, their moisture-carrying capacity increases, and **orographic** rainfall occurs because of the natural obstruction of the Himalayas.\n" +
        "- The **South-West Monsoons retreat** from the **Shiwalik and Himachal** ranges of the Himalayas; there the retreating journey starts.\n\n" +
        "**Importance of the Indian Ocean:**\n" +
        "- Because of high temperatures in summer, **low pressure** areas develop in the **Punjab plains** and the **Thar desert** of Rajasthan.\n" +
        "- This attracts winds from the **high pressure** region in the **Indian Ocean**, which start blowing towards the mainland of India. These **moisture-laden** winds bring rainfall.\n" +
        "- While retreating, the winds blow from the **north-east towards the Indian Ocean** and bring rainfall again to some parts of the **Peninsula**.",
      table: {
        columns: ["Feature", "What it does for India's climate"],
        rows: [
          { cells: ["Himalayas", "Block the very cold winds from the north"], pyqExampleId: "cd948631-35b5-4bd5-a263-c1dcb94ec3c3", noteAmber: "Board 2025 asked: the Himalayas block the ____ winds (very cold)." },
          { cells: ["Himalayas", "Force the monsoon winds to rise, giving orographic rain"] },
          { cells: ["Shiwalik and Himachal ranges", "Turn the South-West Monsoons back: the retreat begins"] },
          { cells: ["Indian Ocean", "High pressure region from which moisture-laden winds blow to the low pressure of the Punjab plains and the Thar"], pyqExampleId: "6bf7c502-085b-41dd-904b-adbeb23ad3f0", noteAmber: "Board 2025 and 2026 asked this in detail." },
          { cells: ["Indian Ocean", "Retreating winds blowing towards it bring rain again to parts of the Peninsula"] },
        ],
      },
      pyqExampleId: "6bf7c502-085b-41dd-904b-adbeb23ad3f0",
      selfCheckExample: {
        prompt: "From which two ranges of the Himalayas do the South-West Monsoons retreat?",
        steps: [
          "The monsoon winds reach the Himalayas and are turned back.",
          "The book names the ranges from which they retreat.",
        ],
        answer: "The Shiwalik and the Himachal ranges.",
      },
      practiceSet: [
        { prompt: "Where do low pressure areas develop in India in summer?", answer: "In the Punjab plains and the Thar desert of Rajasthan" },
        { prompt: "From where do the moisture-laden winds that bring India's rain blow?", answer: "From the high pressure region in the Indian Ocean" },
        { prompt: "Which type of rainfall do the Himalayas cause?", answer: "Orographic rainfall" },
      ],
      traps: [
        {
          title: "Two halves, both needed",
          body: "\"Explain the importance of the Himalayas and the Indian Ocean\" needs points on **both**. Three on the Himalayas (cold winds, orographic rain, retreat) and three on the ocean (low pressure draws its winds, moisture-laden rain, retreating rain on the Peninsula) make a full answer.",
        },
        {
          title: "Low pressure on land, high over the ocean",
          body: "In summer the **land** (Punjab plains, Thar desert) has **low** pressure and the **Indian Ocean** has **high** pressure. Winds blow from high to low, so they come **from** the ocean. Swapping the two reverses the whole answer.",
        },
      ],
    },
  ],
};
