import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_GB_FARMING_NOTE: SubtopicNote = {
  subtopicName: "Agriculture of Bihar",
  title: "Agriculture of Bihar",
  oneLineDefinition:
    "Agriculture is the main source of livelihood in Bihar; the fertile Ganga plain grows rice, wheat, maize and pulses, the wet north-east grows jute, and Bihar is a large producer of vegetables, litchi and makhana.",
  whyItMatters:
    "3 questions, all MCQs: the district that grows the most jute (2024), the main source of livelihood in Bihar (2025) and Bihar's rank in vegetable production (2025). Learn each crop with the district or region where it grows.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxgb-crops",
      name: "Bihar's farming and where each crop grows",
      intuition:
        "Rivers from the Himalayas lay down fresh silt on the plains of Bihar every year, so the soil is rich. That is why most families in Bihar live by farming, and why the crop changes as you move from the dry south-west to the wet north-east.",
      definition:
        "- **Agriculture is the main source of livelihood** in Bihar: about three-quarters of its workers depend on farming.\n" +
        "- The state lies on the fertile **alluvial plain of the Ganga**, cut into north Bihar and south Bihar by the river.\n" +
        "- **Food crops:** rice is the main crop; wheat, maize and pulses are also grown widely.\n" +
        "- **Jute** needs heat and heavy rain, so it grows in the **north-east**: Purnea is the largest producer, followed by Katihar, Araria and Kishanganj.\n" +
        "- **Sugarcane** is grown mainly in north Bihar, especially West Champaran.\n" +
        "- **Fruits and special crops:** Muzaffarpur is famous for **litchi**, and the Mithila region (Darbhanga, Madhubani) for **makhana**.\n" +
        "- **Vegetables:** Bihar is one of the leading vegetable producers of India. Potato, onion, brinjal and cauliflower are the main ones. Its rank changes from year to year.",
      table: {
        columns: ["Crop", "Main area in Bihar", "Why there"],
        rows: [
          { cells: ["Rice", "Across the plain; Rohtas, watered by the Sone canals, is called the rice bowl of Bihar", "Needs plenty of water and heat"] },
          {
            cells: ["Jute", "Purnea, Katihar, Araria, Kishanganj", "Hot, wet north-east"],
            noteAmber: "Board 2024 asked which district is the largest producer of jute: Purnea, not Gaya, Bhojpur or Kaimur.",
          },
          { cells: ["Sugarcane", "West Champaran and other north Bihar districts", "Fertile alluvium and canal water"] },
          { cells: ["Litchi", "Muzaffarpur", "Its climate and soil suit the litchi tree"] },
          { cells: ["Makhana", "Darbhanga and Madhubani", "Ponds and wetlands of Mithila"] },
        ],
      },
      practiceSet: [
        { prompt: "Which fruit is Muzaffarpur famous for?", answer: "Litchi" },
        { prompt: "Name two districts of north-east Bihar where jute is grown.", answer: "Any two of Purnea, Katihar, Araria and Kishanganj" },
        { prompt: "Which crop is grown in the ponds of the Mithila region?", answer: "Makhana" },
      ],
      pyqExampleId: "7d3fdb14-7dfa-440c-9cf4-e75055057dae",
      traps: [
        {
          title: "Jute placed in the dry south-west",
          body: "Gaya, Bhojpur and Kaimur are in south and south-west Bihar, which is drier. Jute needs heavy rain, so it grows in the north-east, with Purnea at the top.",
        },
        {
          title: "Industry chosen as the main livelihood",
          body: "Bihar has few large industries. Most of its people live by agriculture, so the answer to the main source of livelihood is agriculture, not industry or trade.",
        },
      ],
    },
  ],
};
