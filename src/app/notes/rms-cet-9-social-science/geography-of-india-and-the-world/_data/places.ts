import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_GW_PLACES_NOTE: SubtopicNote = {
  subtopicName: "India and the World",
  title: "India and the World",
  oneLineDefinition:
    "India's great rivers rise in the Himalayas, the Western Ghats or the central hills, and the world map is learnt through its canals, deserts, island countries and nicknamed cities.",
  whyItMatters:
    "All nine questions of the chapter are on this page: four on India (where the Narmada, Krishna and Indus rise, the top salt state) and five on the world (a canal, deserts, the largest archipelago, the Manchester of Japan).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9gwpl-india",
      name: "Rivers and states of India",
      intuition:
        "India tilts east: most peninsular rivers rise in the Western Ghats and cross the country to the Bay of Bengal. Two big ones, the Narmada and the Tapi, flow the other way, west through rift valleys to the Arabian Sea. The Himalayan rivers rise in snow and glaciers, some beyond India's border in Tibet.",
      definition:
        "- **Himalayan rivers**: **Indus** rises in **Tibet** near Lake Mansarovar; **Ganga** at **Gangotri** glacier (as the Bhagirathi); **Brahmaputra** in Tibet (as the Tsangpo).\n" +
        "- **East-flowing peninsular rivers** (to the Bay of Bengal): **Godavari** (rises at Trimbakeshwar near Nashik), **Krishna** (near **Mahabaleshwar**, Western Ghats), **Kaveri** (Brahmagiri hills, Karnataka), Mahanadi.\n" +
        "- **West-flowing** (to the Arabian Sea): **Narmada** rises at **Amarkantak** (Madhya Pradesh); **Tapi** at Multai (Madhya Pradesh).\n" +
        "- States first in: **salt, Gujarat**; tea, Assam; coffee, Karnataka; sugarcane, Uttar Pradesh.",
      table: {
        columns: ["River", "Rises at", "Falls into"],
        rows: [
          { cells: ["Ganga", "Gangotri glacier", "Bay of Bengal"] },
          { cells: ["Godavari", "Trimbakeshwar, near Nashik", "Bay of Bengal"] },
          { cells: ["Kaveri", "Brahmagiri hills", "Bay of Bengal"] },
          { cells: ["Tapi", "Multai", "Arabian Sea"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why do the Narmada and Tapi not form deltas?",
        steps: ["They flow fast through narrow rift valleys and carry little silt to the sea."],
        answer: "They form estuaries instead, flowing through rift valleys into the Arabian Sea",
      },
      practiceSet: [
        { prompt: "Which river is called the Dakshin Ganga?", answer: "Godavari" },
        { prompt: "Where does the Ganga rise?", answer: "Gangotri glacier" },
        { prompt: "Which state is the largest producer of tea in India?", answer: "Assam" },
        { prompt: "Name a river that flows west into the Arabian Sea.", answer: "Narmada (or Tapi)" },
      ],
      pyqExampleId: "a0ae9dc7-2852-4534-a968-ef7b32c77c3f",
      traps: [
        {
          title: "Delta or estuary",
          body: "The big east-flowing rivers build deltas on the Bay of Bengal; the west-flowing ones end in estuaries. Knowing the direction tells you which.",
        },
        {
          title: "Inside India or across the border",
          body: "Several Himalayan rivers rise outside India and only enter it later. A question on the source wants where the river begins, not where it first enters India.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9gwpl-world",
      name: "World places and nicknames",
      intuition:
        "World geography questions at this level are a short list of famous facts: which canal joins which seas, which desert is on which continent, which country is made of islands, which city has which nickname. A small table learnt well covers most of them.",
      definition:
        "- Canals: **Suez** (Mediterranean and **Red Sea**), **Panama** (**Atlantic and Pacific**), **Kiel** (**North Sea and Baltic Sea**, Germany).\n" +
        "- Deserts: **Sahara** (North Africa, largest hot desert), **Kalahari** (southern Africa), **Gobi** (Mongolia and China), **Patagonia** (Argentina), **Thar** (India and Pakistan), Great Victoria (Australia). **Europe** has no large desert.\n" +
        "- **Archipelago**: a group of islands. **Indonesia** (over 17,000 islands) is the largest archipelago country; the Philippines and Japan are others.\n" +
        "- Nicknames: **Osaka**, Manchester of Japan; Ahmedabad, Manchester of India; Japan, Land of the Rising Sun; Norway, Land of the Midnight Sun.",
      table: {
        columns: ["Nickname", "Place"],
        rows: [
          { cells: ["Land of the Rising Sun", "Japan"] },
          { cells: ["Land of the Midnight Sun", "Norway"] },
          { cells: ["Roof of the World", "Pamir Knot (Tibet plateau)"] },
          { cells: ["Dark Continent", "Africa"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which canal shortened the sea route from Europe to India?",
        steps: ["Ships no longer had to go round Africa."],
        answer: "The Suez Canal",
      },
      practiceSet: [
        { prompt: "Which canal joins the Atlantic and Pacific Oceans?", answer: "Panama Canal" },
        { prompt: "In which continent is the Gobi Desert?", answer: "Asia" },
        { prompt: "Which country is called the Land of the Midnight Sun?", answer: "Norway" },
        { prompt: "What is a group of islands called?", answer: "An archipelago" },
      ],
      pyqExampleId: "e9277f44-656e-4227-b9ac-5ef2633f178a",
      traps: [
        {
          title: "Africa's two deserts",
          body: "North Africa and southern Africa each have a famous desert. Check which part of the continent the question names.",
        },
        {
          title: "Manchester has several twins",
          body: "Cities known for cotton mills in many countries borrow the name. Read the country in the question before choosing a city.",
        },
      ],
    },
  ],
};
