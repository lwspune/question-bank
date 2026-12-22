import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_MI_AGRO_NOTE: SubtopicNote = {
  subtopicName: "Agro-based Industries",
  title: "Agro-based Industries: Textiles, Jute and Their Centres",
  oneLineDefinition:
    "Agro-based industries take their raw material from farms: cotton, jute, silk and woollen textiles, sugar and edible oil, and India leads the world in raw jute and jute goods.",
  whyItMatters:
    "3 questions. The 2023 MCQ asked which country is the largest producer of raw jute and jute goods, and the 2025 paper set a map question, with an OR, on woollen textile centres and sea ports.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxmi-jute-textiles",
      name: "Textiles and jute: the key facts",
      intuition:
        "A farm grows the fibre, a mill turns it into cloth or sacks. Because the raw material comes from agriculture, these are called agro-based industries, and they keep both farmers and factory workers in work.",
      definition:
        "- An industry is **agro-based** when its raw material is grown on farms. The book's list: **cotton, jute, silk and woollen textiles, sugar and edible oil**, also rubber, tea and coffee.\n" +
        "- **Textiles** earn foreign exchange, give jobs to many and add a large share of industrial output. No other Indian industry covers the **whole value chain** on its own, from the fibre right up to the finished, high-value product; the book calls it **self-reliant**.\n" +
        "- The **first successful cotton textile mill** was set up in **Mumbai in 1854**.\n" +
        "- **Jute:** India is the **largest producer of raw jute and jute goods** and the **second largest exporter, after Bangladesh**. Most mills lie in **West Bengal**, in a narrow belt along the **Hugli** river.\n" +
        "- The first jute mill was set up at **Rishra**, near Kolkata, in **1855**. After Partition in 1947 the mills stayed in India, but **three-fourths** of the jute-growing area went to Bangladesh.\n" +
        "- **Why the Hugli basin:** nearby jute-growing areas, cheap water transport, a good rail, road and water network, plenty of water for processing, cheap labour, and Kolkata's banking, insurance and port facilities.",
      table: {
        columns: ["Industry", "Key fact"],
        rows: [
          { cells: ["Cotton textiles", "First successful mill in Mumbai; spinning centred in Maharashtra, Gujarat and Tamil Nadu"] },
          {
            cells: ["Jute textiles", "India is the largest producer of raw jute and jute goods"],
            noteAmber: "Board 2023 asked this as an MCQ. India, not Bangladesh: Bangladesh leads only in exports.",
            pyqExampleId: "77531c4f-fa00-40fd-9964-81aaa648159e",
          },
          { cells: ["Sugar", "India is second in sugar and first in gur and khandsari"] },
        ],
        caption: "Jute is also called the golden fibre.",
      },
      selfCheckExample: {
        prompt: "Give two reasons why most jute mills are located along the Hugli river.",
        steps: [
          "The jute-growing areas are close by, and water transport is cheap.",
          "There is plenty of water to process raw jute, and cheap labour from West Bengal and nearby states.",
        ],
        answer: "Nearness to jute-growing areas with cheap water transport, and plenty of water and cheap labour",
      },
      practiceSet: [
        { prompt: "Which country is the largest exporter of jute goods?", answer: "Bangladesh" },
        { prompt: "Where and when was the first jute mill in India set up?", answer: "At Rishra, near Kolkata, in 1855" },
        { prompt: "Name two industries based on agricultural raw materials.", answer: "Any two: cotton, jute, silk or woollen textiles, sugar, edible oil" },
        { prompt: "Which industry is the only one in India complete in the value chain?", answer: "The textile industry" },
      ],
      pyqExampleId: "77531c4f-fa00-40fd-9964-81aaa648159e",
      traps: [
        {
          title: "Bangladesh as the largest producer",
          body: "India is the largest producer of raw jute and jute goods. Bangladesh is ahead of India only as an exporter.",
        },
        {
          title: "Placing jute mills in Mumbai",
          body: "Mumbai is linked with cotton textiles. Jute mills crowd along the Hugli river in West Bengal.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxmi-locate-words",
      name: "Locating textile centres and ports in words",
      intuition:
        "On an outline map you mark a dot. In words you do the same job: name the state, then a landmark that fixes the place, such as a coast, a gulf or a river.",
      definition:
        "- A map question here is answered **in words**: for each place give the **state** and one **landmark** (a coast, a gulf, a river, a border).\n" +
        "- **Woollen centres the paper named:** **Ludhiana** (Punjab), **Amritsar** (north-west Punjab, near the border with Pakistan), **Jamnagar** (Saurashtra, Gujarat, on the Gulf of Kachchh) and **Ahmedabad** (Gujarat, on the Sabarmati).\n" +
        "- **West coast ports:** **Marmagao** (Goa), the premier iron ore exporting port; **Kochchi** (Kerala), the extreme south-western port.\n" +
        "- **East coast ports:** **Tuticorin** (Tamil Nadu), the extreme south-eastern port; **Haldia** (West Bengal), on the Hugli below Kolkata, the subsidiary of Kolkata port.\n" +
        "- Group places by coast: west coast from north to south is Kandla, Mumbai, Marmagao, New Mangalore, Kochchi; east coast from south to north is Tuticorin, Chennai, Vishakhapatnam, Paradwip, Haldia, Kolkata.",
      authoredExample: {
        prompt: "Describe in words where these lie: (a) Surat, a cotton textile centre; (b) New Mangalore port; (c) Paradwip port.",
        steps: [
          "(a) Surat: in southern Gujarat, on the Tapi river near the Gulf of Khambhat.",
          "(b) New Mangalore: on the west coast, in Karnataka, between Goa and Kerala.",
          "(c) Paradwip: on the east coast, in Odisha, on the Bay of Bengal.",
        ],
        answer: "(a) southern Gujarat, on the Tapi; (b) west coast, Karnataka; (c) east coast, Odisha",
      },
      selfCheckExample: {
        prompt: "Which of these ports are on the west coast: Kochchi, Haldia, Marmagao, Tuticorin?",
        steps: [
          "Kochchi is in Kerala and Marmagao in Goa, both on the Arabian Sea.",
          "Haldia (West Bengal) and Tuticorin (Tamil Nadu) face the Bay of Bengal.",
        ],
        answer: "Kochchi and Marmagao",
      },
      practiceSet: [
        { prompt: "In which state is Marmagao port?", answer: "Goa" },
        { prompt: "Which port is the extreme south-eastern port of India?", answer: "Tuticorin, in Tamil Nadu" },
        { prompt: "On which river does Haldia port stand?", answer: "The Hugli, downstream from Kolkata" },
      ],
      pyqExampleId: "1f234497-daef-4114-b0b7-15e04f95586a",
      traps: [
        {
          title: "Naming only the state",
          body: "\"Gujarat\" alone is weak for Jamnagar. Add the landmark: on the Gulf of Kachchh in Saurashtra.",
        },
        {
          title: "Putting Kochchi on the east coast",
          body: "Kochchi is on the south-west coast in Kerala. Tuticorin is the one at the south-eastern tip.",
        },
      ],
    },
  ],
};
