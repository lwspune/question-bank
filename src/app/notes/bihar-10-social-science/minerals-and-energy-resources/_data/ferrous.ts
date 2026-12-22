import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_ME_FERROUS_NOTE: SubtopicNote = {
  subtopicName: "Ferrous and Non-ferrous Minerals",
  title: "Ferrous and Non-ferrous Minerals",
  oneLineDefinition:
    "Ferrous minerals such as iron ore and manganese contain iron; non-ferrous minerals such as copper and bauxite do not, and India is short of most of them.",
  whyItMatters:
    "1 question. The 2024 paper asked, as an MCQ, which state leads in bauxite. The paper tests the leading state or mine of each metal, so learn each one with its place.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxme-metal-minerals",
      name: "Iron ore, manganese, copper and bauxite",
      intuition:
        "Sort the metals into two boxes. The iron box (ferrous) is full: India has plenty and even exports it. The other box (non-ferrous) is thin: India has little copper and must buy it. For each metal, keep one state and one mine in your head.",
      definition:
        "- **Ferrous minerals** give about three-fourths of the value of India's metallic mineral production. India exports a good amount after meeting its own needs.\n" +
        "- **Magnetite** is the finest iron ore, up to 70 per cent iron, and is magnetic. **Hematite** is used in the largest quantity, with 50 to 60 per cent iron.\n" +
        "- Four iron ore belts: Odisha-Jharkhand, Durg-Bastar-Chandrapur, Ballari-Chitradurga-Chikkamagaluru-Tumakuru, and Maharashtra-Goa.\n" +
        "- **Manganese** goes into steel and ferro-manganese alloy, bleaching powder, insecticides and paints.\n" +
        "- **Non-ferrous minerals** (copper, bauxite, lead, zinc, gold): India's reserves and production are not satisfactory.\n" +
        "- **Bauxite** is a clay-like substance from which alumina and then aluminium are made. Aluminium is strong like iron yet very light, and conducts well.",
      table: {
        columns: ["Mineral", "Main areas", "Key fact"],
        rows: [
          {
            cells: [
              "Iron ore",
              "Odisha, Chhattisgarh, Karnataka, Jharkhand",
              "Bailadila (Chhattisgarh) ore goes to Japan and South Korea via Visakhapatnam",
            ],
          },
          {
            cells: ["Manganese", "Madhya Pradesh had the largest share in 2018 to 19", "About 10 kg is used in one tonne of steel"],
          },
          {
            cells: [
              "Copper",
              "Balaghat (Madhya Pradesh), Khetri (Rajasthan), Singhbhum (Jharkhand)",
              "India is critically short of copper; used in electric cables and electronics",
            ],
          },
          {
            cells: [
              "Bauxite",
              "Amarkantak plateau, Maikal hills, Bilaspur-Katni plateau; Odisha leads",
              "Panchpatmali deposits in Koraput district, Odisha, are the most important",
            ],
            noteAmber: "Board 2024 asked which state leads in bauxite: Odisha.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why is aluminium an important metal?",
        steps: [
          "It has the strength of metals such as iron.",
          "It is extremely light.",
          "It is a good conductor and very malleable.",
        ],
        answer: "Because it combines the strength of iron with great lightness, good conductivity and malleability.",
      },
      practiceSet: [
        { prompt: "Which is the finest iron ore?", answer: "Magnetite, with up to 70 per cent iron" },
        { prompt: "Name the copper mines of Rajasthan.", answer: "Khetri mines" },
        { prompt: "In which district of Chhattisgarh are the Bailadila hills?", answer: "Bastar district" },
      ],
      pyqExampleId: "ebbacd07-3807-4ed1-89e9-f7f7c0ce79de",
      traps: [
        {
          title: "Bauxite placed in Jharkhand or Gujarat",
          body: "Odisha leads in bauxite, with the Panchpatmali deposits of Koraput. Jharkhand is known for iron ore at Gua and Noamundi and for mica.",
        },
        {
          title: "Calling copper a ferrous mineral",
          body: "Ferrous means containing iron. Copper, bauxite, lead and zinc are non-ferrous; iron ore and manganese are ferrous.",
        },
      ],
    },
  ],
};
