import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_GB_WILDLIFE_NOTE: SubtopicNote = {
  subtopicName: "Forests and Wildlife of Bihar",
  title: "Forests and Wildlife of Bihar",
  oneLineDefinition:
    "Bihar has little forest left, mostly along its northern and southern edges; it protects wildlife in the Valmiki tiger reserve and in sanctuaries such as Kusheshwar Sthan, Kanwar Lake and Vikramshila, but it has no biosphere reserve.",
  whyItMatters:
    "2 questions, both MCQs: where the Kusheshwar Sthan sanctuary is (2025) and which biosphere reserve lies in Bihar (2026). Both test whether you can tie a protected area to its district or its state.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxgb-sanctuaries",
      name: "Protected areas of Bihar, and reserves that are not in Bihar",
      intuition:
        "Most of Bihar's plain has been farmed for centuries, so forests survive only at the edges: the Himalayan foothills in the north-west and the plateau hills in the south. Wildlife lives where those forests and the big wetlands remain.",
      definition:
        "- Bihar's forests cover only a **small share** of its land. They are found mainly in **West Champaran** (the Himalayan foothills) and in the hills of south Bihar such as Kaimur, Rohtas, Gaya, Munger and Jamui.\n" +
        "- **Valmiki National Park and Tiger Reserve** in West Champaran is Bihar's only tiger reserve.\n" +
        "- **Bird sanctuaries:** Kusheshwar Sthan in **Darbhanga**, and Kanwar Lake in **Begusarai**, known for migratory birds in winter.\n" +
        "- **Vikramshila Gangetic Dolphin Sanctuary** near **Bhagalpur** protects the river dolphin of the Ganga.\n" +
        "- **Bhimbandh** sanctuary is in **Munger**.\n" +
        "- A **biosphere reserve** is a large protected area that keeps a whole natural region with its people and wildlife. **Bihar has none.** Sundarban is in West Bengal, Manas in Assam and Simlipal in Odisha.",
      table: {
        columns: ["Protected area", "Where", "Known for"],
        rows: [
          { cells: ["Valmiki National Park and Tiger Reserve", "West Champaran", "Tigers; Bihar's only tiger reserve"] },
          {
            cells: ["Kusheshwar Sthan sanctuary", "Darbhanga", "Migratory birds"],
            noteAmber: "Board 2025 asked where Kusheshwar Sthan sanctuary is: Darbhanga. Morena is in Madhya Pradesh and Nandan Kanan in Odisha.",
          },
          { cells: ["Kanwar Lake", "Begusarai", "Wetland birds"] },
          { cells: ["Vikramshila Gangetic Dolphin Sanctuary", "Bhagalpur", "The Ganga river dolphin"] },
          {
            cells: ["Sundarban, Manas, Simlipal biosphere reserves", "West Bengal, Assam, Odisha", "None of them is in Bihar"],
            noteAmber: "Board 2026 asked which of Sundarban, Manas and Simlipal is in Bihar: none of these.",
          },
        ],
      },
      practiceSet: [
        { prompt: "In which district of Bihar is the Valmiki tiger reserve?", answer: "West Champaran" },
        { prompt: "Which animal does the Vikramshila sanctuary near Bhagalpur protect?", answer: "The Gangetic river dolphin" },
        { prompt: "In which district is Kanwar Lake?", answer: "Begusarai" },
      ],
      pyqExampleId: "384799f5-295a-41ad-9f69-2422696df7f3",
      traps: [
        {
          title: "Picking a famous reserve just because it is in the east",
          body: "Sundarban (West Bengal), Manas (Assam) and Simlipal (Odisha) are in eastern India, but none lies in Bihar. When no option fits, choose None of these.",
        },
        {
          title: "Kusheshwar Sthan placed in Bhagalpur",
          body: "Bhagalpur has the Vikramshila dolphin sanctuary. Kusheshwar Sthan, the bird sanctuary, is in Darbhanga.",
        },
      ],
    },
  ],
};
