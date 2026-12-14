import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_GI_CLIMATE_NOTE: SubtopicNote = {
  subtopicName: "Climate, Soils and Forests",
  title: "Climate, Soils and Forests",
  oneLineDefinition:
    "What makes India's monsoon, the winter north-east winds, two schemes of climatic regions, the main soils and their crops, and India's forests.",
  whyItMatters:
    "Twelve questions in the bank, five of them on the monsoon and climatic regions. The soil questions ask which statement is untrue, and often none is.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsgicl-climate",
      name: "Monsoon and climatic regions",
      intuition:
        "In summer the wind blows from the sea on to the hot land; in winter it turns and blows from the north-east.",
      definition:
        "- The monsoon comes from three things together: India's **large land mass**, the **sea on three sides** and the **jet stream** in the 30° to 40° belt.\n" +
        "- In winter the **north-east monsoon** blows from the land towards the sea and rains on the Tamil Nadu coast.\n" +
        "- In **Trewartha's** scheme the interior peninsula, from Maharashtra south to Karnataka and Andhra Pradesh, is **Tropical Savanna** with a dry winter.\n" +
        "- **R.L. Singh** (1971) divided India into **ten** climatic regions.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Causes of the monsoon", "Land mass, sea on three sides, jet stream"], pyqExampleId: "20b3144b-57fa-4496-a57c-88f5fbbc1d74" },
          { cells: ["Winds from the north-east on the map", "North-east monsoon"], pyqExampleId: "0d83a235-b645-4273-bf3a-9f18ed364454" },
          { cells: ["Trewartha region of the interior peninsula", "Tropical Savanna (dry winter)"], pyqExampleId: "e293942d-7c53-4c40-ad3a-851fb8f0d5dd" },
          { cells: ["R.L. Singh's climatic regions", "Ten"], pyqExampleId: "0f6267f3-17d5-428c-95fc-362f3a96e83c" },
        ],
      },
      pyqExampleId: "e293942d-7c53-4c40-ad3a-851fb8f0d5dd",
      selfCheckExample: {
        prompt: "Which way do the winds blow in India in winter?",
        steps: ["The land cools faster than the sea.", "Air flows from the cold land in the north-east towards the sea."],
        answer: "From the north-east: the north-east monsoon.",
      },
      practiceSet: [
        { prompt: "Into how many climatic regions did R.L. Singh divide India?", answer: "Ten" },
        { prompt: "Which coast gets rain from the north-east monsoon?", answer: "The Tamil Nadu coast" },
      ],
      traps: [
        {
          title: "All three causes",
          body: "Options give one cause alone, or the land and the sea together. The jet stream is the third cause, so the answer is **all three**.",
        },
        {
          title: "Savanna, not semi-arid",
          body: "The shaded belt covers the whole interior peninsula. Semi-arid is only the rain-shadow strip; the belt is **Tropical Savanna**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsgicl-soils",
      name: "Soils and their crops",
      intuition:
        "Each soil is matched to the crop it suits, and laterite is the soil left behind when heavy rain washes the rest away.",
      definition:
        "- **Alluvial soil** (गाळाची मृदा) is the most widespread and very fertile. Old alluvium is **Bangar**, new is **Khadar**, and Khadar is more fertile. It has enough potash, phosphoric acid and lime, and suits sugarcane, paddy, wheat and pulses.\n" +
        "- Crops: mountain soil, **apple**; black soil (काळी मृदा), **cotton**; desert soil, **cereals**; laterite (जांभी मृदा), **cashew**.\n" +
        "- **Laterite** holds the most iron and bauxite: rain washes the silica out and leaves iron and aluminium.\n" +
        "- **Rajasthan** has the largest area under soil erosion.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Untrue statement about alluvial soil", "None"], pyqExampleId: "afe33e7d-362f-499e-af34-e9b58a72d925" },
          { cells: ["Mountain soil; black soil", "Apple; cotton"], pyqExampleId: "b84a808e-efa7-4faa-9721-3be4c9da1fde" },
          { cells: ["Desert soil; laterite soil", "Cereals; cashew"], pyqExampleId: "b84a808e-efa7-4faa-9721-3be4c9da1fde" },
          { cells: ["Most iron and bauxite", "Laterite soil"], pyqExampleId: "feaabfd6-0cd0-4f62-8580-4a27caba34c2" },
          { cells: ["Largest area under soil erosion", "Rajasthan"], pyqExampleId: "5ef3b1a1-013c-45cf-a82f-adffbded9178" },
        ],
      },
      pyqExampleId: "b84a808e-efa7-4faa-9721-3be4c9da1fde",
      selfCheckExample: {
        prompt: "Which is more fertile, Khadar or Bangar?",
        steps: ["Khadar is the new alluvium laid down by floods every year.", "Bangar is older and has lost some of its richness."],
        answer: "Khadar.",
      },
      practiceSet: [
        { prompt: "Which soil suits cashew?", answer: "Laterite soil" },
        { prompt: "What is old alluvium called?", answer: "Bangar" },
      ],
      traps: [
        {
          title: "Every alluvial statement is true",
          body: "Six statements, and options name one as untrue. All six are true, so the answer is **None**.",
        },
        {
          title: "Laterite, not red soil",
          body: "Red soil also has iron, but the **maximum** of iron and bauxite is in **laterite**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsgicl-forests",
      name: "Forests",
      intuition:
        "An evergreen forest has so many kinds of tree that each kind is scattered; a deciduous forest has fewer kinds, growing close together.",
      definition:
        "- **Tropical evergreen forests** (सदाहरित वने): many species, so trees of one species, such as **rosewood**, are scattered.\n" +
        "- **Tropical deciduous forests**: fewer species, and trees such as **teak** grow close together, which makes them easy to use.\n" +
        "- Forest area in 2009, largest first: **Madhya Pradesh**, **Arunachal Pradesh**, **Chhattisgarh**, **Maharashtra**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Rosewood in evergreen forest; teak in deciduous", "Both statements true"], pyqExampleId: "8138499e-b4dc-48ce-b683-99868f6e30b8" },
          { cells: ["Forest area 2009, largest first", "Madhya Pradesh, Arunachal, Chhattisgarh, Maharashtra"], pyqExampleId: "48c7b128-d0a8-4d80-bb8a-37120d029a28" },
        ],
      },
      pyqExampleId: "48c7b128-d0a8-4d80-bb8a-37120d029a28",
      selfCheckExample: {
        prompt: "Which state had the largest forest area in 2009?",
        steps: ["Madhya Pradesh has about 77,700 sq km of forest.", "No other state comes close."],
        answer: "Madhya Pradesh.",
      },
      practiceSet: [{ prompt: "Which forest has its trees of one species close together, like teak?", answer: "Tropical deciduous forest" }],
      traps: [
        {
          title: "Arunachal is second, not Chhattisgarh",
          body: "Options put Chhattisgarh after Madhya Pradesh. **Arunachal Pradesh** comes second; Maharashtra is last of the four.",
        },
        {
          title: "Both forest statements are true",
          body: "Scattered rosewood and clustered teak are both correct descriptions, so the answer is **both**.",
        },
      ],
    },
  ],
};
