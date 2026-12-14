import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_WG_PHYSICAL_NOTE: SubtopicNote = {
  subtopicName: "Seas, Rivers, Plateaus and Winds",
  title: "Seas, Rivers, Plateaus and Winds",
  oneLineDefinition:
    "Gulfs and the seas they open on, ocean trenches, rivers and lakes of the Americas, the plateaus of each continent, and the local winds of Africa.",
  whyItMatters:
    "Nine questions in the bank, five of them on rivers, lakes, plateaus and winds. Most are match-the-pairs with one item for each ocean or continent.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscswgph-seas",
      name: "Gulfs and trenches",
      intuition:
        "Each gulf opens on one sea or ocean, and each ocean has one trench the papers name.",
      definition:
        "- **Gulf of Tonkin**: the China Sea. **Persian Gulf**: the Indian Ocean. **Gulf of Aqaba**: the Red Sea. **Gulf of Ob**: the Arctic Ocean.\n" +
        "- Trenches: **Mariana**, Pacific; **Puerto Rico**, Atlantic; **Java**, Indian Ocean; **Eurasian**, Arctic.",
      table: {
        columns: ["Gulf or trench", "Sea or ocean"],
        rows: [
          { cells: ["Gulf of Tonkin; Persian Gulf", "China Sea; Indian Ocean"], pyqExampleId: "b0c7b1ca-8906-494e-b964-77f08d285b5c" },
          { cells: ["Gulf of Aqaba; Gulf of Ob", "Red Sea; Arctic Ocean"], pyqExampleId: "b0c7b1ca-8906-494e-b964-77f08d285b5c" },
          { cells: ["Mariana; Puerto Rico Trench", "Pacific; Atlantic"], pyqExampleId: "fe307b68-e2d8-4e0f-9feb-95ab7ef23b2c" },
          { cells: ["Java; Eurasian Trench", "Indian; Arctic"], pyqExampleId: "fe307b68-e2d8-4e0f-9feb-95ab7ef23b2c" },
        ],
      },
      pyqExampleId: "fe307b68-e2d8-4e0f-9feb-95ab7ef23b2c",
      selfCheckExample: {
        prompt: "In which ocean is the Puerto Rico Trench?",
        steps: ["Puerto Rico is in the Caribbean.", "The trench lies on its Atlantic side."],
        answer: "The Atlantic Ocean.",
      },
      practiceSet: [
        { prompt: "On which sea is the Gulf of Aqaba?", answer: "The Red Sea" },
        { prompt: "Which ocean holds the Java Trench?", answer: "The Indian Ocean" },
      ],
      traps: [
        {
          title: "The Gulf of Ob is Arctic",
          body: "Options give the Gulf of Ob to the Red Sea or the Indian Ocean. It is in Siberia, on the **Arctic Ocean**.",
        },
        {
          title: "Java is the Indian Ocean",
          body: "Java lies in South-East Asia, but its trench faces the **Indian Ocean**, not the Pacific.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscswgph-land",
      name: "Rivers, lakes, plateaus and winds",
      intuition:
        "One fact per feature: the river that crosses a desert, the lake on a border, the continent of each plateau, the region of each wind.",
      definition:
        "- The **Colorado** crosses an extensive desert before reaching the sea. The **Mississippi** is the longest river in the United States.\n" +
        "- **Lake Titicaca**, the highest lake, lies between **Peru and Bolivia**.\n" +
        "- Plateaus: **Columbia**, North America; **Bolivian**, South America; **Massif Central**, Europe; **Yunnan**, Asia.\n" +
        "- African winds: **Sirocco** from the Sahara to the Mediterranean; **Khamsin** in Egypt; **Harmattan** to the West African coast; **Berg** in South Africa.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["River crossing a desert to the sea", "Colorado"], pyqExampleId: "cad2399e-6ff0-4ada-9f20-5e031ec2a6fc" },
          { cells: ["Longest river in the United States", "Mississippi"], pyqExampleId: "668d778e-4aef-47e2-b072-ccaa73d8d488" },
          { cells: ["Lake Titicaca lies between", "Peru and Bolivia"], pyqExampleId: "604a2c52-d6a3-41c7-82f3-e782a2281126" },
          { cells: ["Columbia; Bolivian plateau", "North America; South America"], pyqExampleId: "3078e9b8-50d3-4367-9dcd-27f3ae634c96" },
          { cells: ["Massif Central; Yunnan", "Europe; Asia"], pyqExampleId: "3078e9b8-50d3-4367-9dcd-27f3ae634c96" },
          { cells: ["Sirocco, Khamsin, Harmattan, Berg on the map", "1, 2, 3, 4"], pyqExampleId: "01bf1fad-7318-42d0-9c7c-872166d96315" },
        ],
      },
      pyqExampleId: "3078e9b8-50d3-4367-9dcd-27f3ae634c96",
      selfCheckExample: {
        prompt: "Which African wind blows in South Africa?",
        steps: ["The Sirocco, Khamsin and Harmattan are all Saharan winds.", "The hot, dry wind of South Africa is the Berg."],
        answer: "The Berg.",
      },
      practiceSet: [
        { prompt: "On which continent is the Yunnan plateau?", answer: "Asia" },
        { prompt: "Between which two countries is Lake Titicaca?", answer: "Peru and Bolivia" },
      ],
      traps: [
        {
          title: "Colorado, not Mississippi",
          body: "The Mississippi is the longest US river, but it flows through farmland. The **Colorado** crosses the desert.",
        },
        {
          title: "Titicaca is not Chile",
          body: "Options put Chile beside Bolivia or Argentina. The lake lies on the **Peru-Bolivia** border.",
        },
      ],
    },
  ],
};
