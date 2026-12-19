import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_PE_FISHING_NOTE: SubtopicNote = {
  subtopicName: "Fishing",
  title: "Fishing: Factors and Fishing Grounds",
  oneLineDefinition:
    "The physical and human factors that make a fishing ground, and the great fishing grounds of the world, from the Grand Bank to the North-West Pacific.",
  whyItMatters:
    "Eighteen questions, six from board papers: the ideal location for fishing as a choice (2025, 2026), a note on factors affecting fishing (2025), and the Dogger Bank (2024), China (2025) and the Grand Bank (2026) on the map.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgpe-fishing-factors",
      name: "Factors affecting fishing",
      intuition:
        "Fish gather where shallow water meets mixing currents and plenty of plankton. People fish there most when they have the skill, the need and the ports.",
      definition:
        "Fishing began as a subsistence activity and is now a major primary activity of coastal areas. It depends on **physical** and **human** factors.\n\n" +
        "**Physical factors**\n" +
        "- A wide **continental shelf** with **shallow water**, less than 200 metres deep, as in the North-West Pacific near the Sea of Okhotsk.\n" +
        "- **Confluence of warm and cold currents**, which brings abundant **plankton**, so fishing banks develop. The warm **Kuroshio** meets the cold **Oyashio** near **Japan**.\n" +
        "- A **broken coastline** gives excellent ports.\n" +
        "- **Cold climate** in temperate regions helps preserve fish; tropical countries need refrigeration.\n" +
        "- Nearby **forests** provide wood for ship building.\n\n" +
        "**Human factors**\n" +
        "- **Traditional skills**, as of the Japanese and Chinese.\n" +
        "- A **large population**, lack of land and no other protein food make island countries like **Japan** and the **Philippines** depend on fish.\n" +
        "- **No alternative occupation**, and the use of **technology**.",
      table: {
        columns: ["Factor", "Kind", "Example"],
        rows: [
          { cells: ["Shallow continental shelf", "Physical", "North-West Pacific"] },
          { cells: ["Warm and cold currents meet, plankton grows", "Physical", "Kuroshio and Oyashio near Japan"], pyqExampleId: "cd8e87bf-b2b2-4862-a8c3-31de9f690218" },
          { cells: ["Cold climate preserves fish", "Physical", "Temperate regions"], pyqExampleId: "da503cb7-c37c-45df-a9c1-83dfb3c14f62" },
          { cells: ["Fish is the staple food", "Human", "Japan, Philippines"] },
        ],
      },
      pyqExampleId: "04008f09-0a45-4aff-aaea-35bbfcdcec62",
      selfCheckExample: {
        prompt: "Why do tropical countries need refrigeration for their fish catch?",
        steps: ["Temperate fishing grounds have a natural advantage the tropics lack."],
        answer: "Their hot climate does not preserve fish, unlike the cold climate of temperate regions.",
      },
      practiceSet: [
        { prompt: "Which two currents meet near Japan?", answer: "The warm Kuroshio and the cold Oyashio" },
        { prompt: "How does a broken coastline help fishing?", answer: "It provides excellent ports" },
        { prompt: "Why do island countries depend on fish?", answer: "A large population, lack of land and no other protein food" },
      ],
      traps: [
        {
          title: "Hot climate is the wrong answer",
          body: "In the ideal-location choice, reject any option with a **hot climate** or **rugged coasts**: the ideal is shallow seas, meeting currents, plankton and a **cold** climate.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgpe-fishing-grounds",
      name: "Fishing grounds of the world",
      intuition:
        "Most fishing symbols on the map hug the shallow shelves of the northern oceans, where cold and warm waters meet.",
      definition:
        "Most of the world's fishing is in the **Pacific Ocean**, above all the **North-West Pacific** off Japan and China. **China** is the leading fishing country of Asia.\n\n" +
        "- **Grand Bank**: off the **north-eastern coast of North America**.\n" +
        "- **Dogger Bank**: in the **North Sea**, North-East Atlantic.\n" +
        "- **South America**: mostly along the **western coast**; also in the **South-West Atlantic** off the eastern coast of the south.\n" +
        "- **Australia**: in the **south-east**.\n" +
        "- **Africa**: more on the **western** coast than the eastern, and the **southern coast of Greenland** is also fished commercially, because cold and warm waters meet there and plankton is plentiful.",
      table: {
        columns: ["Fishing ground", "Location"],
        rows: [
          { cells: ["Grand Bank", "North-east coast of North America"] },
          { cells: ["Dogger Bank", "North Sea, North-East Atlantic"], pyqExampleId: "9d0d65ff-f7bb-49de-a113-50e14c9e907d" },
          { cells: ["North-West Pacific", "Off Japan and China"], pyqExampleId: "4de225e3-8b81-4b42-9fe8-9f1b9a907e18" },
          { cells: ["South-West Atlantic", "Off the east coast of southern South America"], pyqExampleId: "0b23d083-7a27-4cc4-8761-751310993b93" },
        ],
      },
      pyqExampleId: "be3a704b-c56c-4446-98d7-30ed2dec3c8f",
      selfCheckExample: {
        prompt: "In which ocean is most of the world's fishing carried out?",
        steps: ["Look for the largest cluster of fishing symbols."],
        answer: "The Pacific Ocean, mainly its north-west.",
      },
      practiceSet: [
        { prompt: "In which sea is the Dogger Bank?", answer: "The North Sea" },
        { prompt: "Along which coast of South America is fishing mostly practised?", answer: "The western coast" },
        { prompt: "In which part of Australia has fishing developed?", answer: "The south-east" },
      ],
      traps: [
        {
          title: "Grand Bank and Dogger Bank",
          body: "The **Grand Bank** is on the **American** side of the North Atlantic; the **Dogger Bank** is on the **European** side, in the North Sea. Swapping them loses a map mark.",
        },
      ],
    },
  ],
};
