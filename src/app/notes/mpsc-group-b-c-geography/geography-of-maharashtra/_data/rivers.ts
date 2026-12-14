import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_GM_RIVERS_NOTE: SubtopicNote = {
  subtopicName: "Rivers and Basins",
  title: "Rivers and Basins",
  oneLineDefinition:
    "The great east-flowing basins and the west-flowing Tapi, where rivers meet, and which tributary belongs to which river.",
  whyItMatters:
    "Twenty-three questions in the bank, on the basins, their tributaries and where rivers meet. Learn each main river with its tributaries, and each confluence with its place.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscggmri-basins",
      name: "The basins and their meeting points",
      intuition:
        "Most of the plateau drains east to the Bay of Bengal through the Godavari and the Krishna; the Tapi alone flows west.",
      definition:
        "- The **Godavari** is the **longest** river of Maharashtra, and its basin is the **largest** on the plateau.\n" +
        "- The **Tapi** flows **west** through a **rift valley** (खचदरी) between the Satpuda and the hills to its south.\n" +
        "- The **Wardha** and the **Wainganga** meet to form the **Pranhita**.\n" +
        "- The **Mula** and the **Pravara** join and meet the Godavari at **Nevasa** (Pravara Sangam).\n" +
        "- **Narsobawadi** stands where the **Panchganga** meets the **Krishna**.\n" +
        "- The **Panchganga** is formed by five rivers, **Kasari, Kumbhi, Tulshi, Bhogawati** and **Saraswati**, and is the **lifeline of Kolhapur**.",
      table: {
        columns: ["Subject", "Fact"],
        rows: [
          { cells: ["Longest river; largest basin", "Godavari"], pyqExampleId: "61a36ef8-a603-41bb-ae9b-723f30b5b5ae" },
          { cells: ["Flows through a rift valley", "Tapi"], pyqExampleId: "42540187-7fa1-4cee-9ee4-4578121b0576" },
          { cells: ["Wardha + Wainganga", "Pranhita"], pyqExampleId: "1561fc9e-b92d-41f1-adad-4122a2b590b4" },
          { cells: ["Mula + Pravara join the Godavari", "Nevasa"], pyqExampleId: "ccf6f4e4-3217-4cb3-abea-559445a00bd0" },
          { cells: ["Panchganga meets the Krishna", "Narsobawadi"], pyqExampleId: "12d17ae7-d3bd-4858-909e-32190d7ca850" },
          { cells: ["Lifeline of Kolhapur", "Panchganga"], pyqExampleId: "e5f9f070-9097-4590-a2f5-308c649ffa2f" },
        ],
      },
      pyqExampleId: "12d17ae7-d3bd-4858-909e-32190d7ca850",
      selfCheckExample: {
        prompt: "Which two rivers together form the Pranhita?",
        steps: [
          "The Wainganga comes down from the north-east and the Wardha from the north-west.",
          "They meet in the south-east of Vidarbha and flow on as the Pranhita, into the Godavari.",
        ],
        answer: "The Wardha and the Wainganga.",
      },
      practiceSet: [
        { prompt: "Which is the longest river of Maharashtra?", answer: "The Godavari" },
        { prompt: "Which river of Maharashtra flows through a rift valley?", answer: "The Tapi" },
        { prompt: "Which river is called the lifeline of Kolhapur?", answer: "The Panchganga" },
      ],
      traps: [
        {
          title: "Godavari, not Krishna, is longest",
          body: "The **Krishna** is a great river too, but the **longest** river in Maharashtra, with the **largest** basin, is the **Godavari**.",
        },
        {
          title: "Bhatsa is a Konkan river",
          body: "**Terna**, **Pravara** and **Manjra** are Godavari rivers. **Bhatsa** flows west in the Konkan, so it is the odd one out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggmri-tributaries",
      name: "Rivers and their tributaries",
      intuition:
        "A tributary (उपनदी) match is settled by knowing which basin each smaller river drains into.",
      definition:
        "- **Tapi**: Panzara, Girna, Aner, Bori, and the **Purna** (whose tributary is the **Nalganga**). The **Dudhna** is **not** a Tapi river.\n" +
        "- **Godavari**: Pravara, Sindphana (with the **Bindusara**) and Manjra (with the **Terna**, the **Tawarja** and the **Gharni**).\n" +
        "- **Bhima**: Indrayani and Ghod. **Krishna**: Panchganga, Koyna and Warna.\n" +
        "- **Wardha**: the **Nirguda**, which flows past Wani.\n" +
        "- Rivers and towns: **Panzara**, Dhule; **Kayadhu**, Hingoli; **Dham**, Pavnar; **Godavari**, Gangakhed.",
      table: {
        columns: ["Main river", "Tributary"],
        rows: [
          { cells: ["Tapi", "Panzara, Aner, Bori"], pyqExampleId: "6fee3f21-2382-4172-9660-b76534aaa460" },
          { cells: ["Purna", "Nalganga"], pyqExampleId: "0dc68e97-c534-4448-9709-51c9f244f6bf" },
          { cells: ["Godavari", "Pravara"], pyqExampleId: "6fee3f21-2382-4172-9660-b76534aaa460" },
          { cells: ["Sindphana; Manjra", "Bindusara; Gharni, Tawarja"], pyqExampleId: "0dc68e97-c534-4448-9709-51c9f244f6bf" },
          { cells: ["Bhima", "Indrayani, Ghod"], pyqExampleId: "2859c3bb-4c00-4ab5-b9f9-527eb13bece8" },
          { cells: ["Krishna", "Panchganga"], pyqExampleId: "6fee3f21-2382-4172-9660-b76534aaa460" },
          { cells: ["Wardha", "Nirguda"], pyqExampleId: "146b2de4-d10d-4dd8-a4f4-8e8228cb684b" },
          { cells: ["Panzara, Kayadhu, Dham", "Dhule, Hingoli, Pavnar"], pyqExampleId: "ec9fb109-cb7d-42c9-aba6-6d0dcd33fe5c" },
        ],
      },
      pyqExampleId: "6fee3f21-2382-4172-9660-b76534aaa460",
      selfCheckExample: {
        prompt: "Which of the Purna, Panzara, Dudhna and Girna is not a tributary of the Tapi?",
        steps: [
          "The Purna joins the Tapi, and the Panzara and the Girna come up to it from Khandesh.",
          "The Dudhna drains Marathwada into the Godavari system.",
        ],
        answer: "The Dudhna.",
      },
      practiceSet: [
        { prompt: "Of which river is the Indrayani a tributary?", answer: "The Bhima" },
        { prompt: "Of which river is the Nirguda a tributary?", answer: "The Wardha" },
        { prompt: "On which river does Dhule stand?", answer: "The Panzara" },
      ],
      traps: [
        {
          title: "Indrayani is Bhima, Pravara is Godavari",
          body: "Both rise in the Sahyadri near Pune and Nashik. **Indrayani** joins the **Bhima**; **Pravara** joins the **Godavari**.",
        },
        {
          title: "Panchganga is a Krishna river",
          body: "The **Panchganga** is offered against the Tapi or the Bhima. It joins the **Krishna** at Narsobawadi.",
        },
      ],
    },
  ],
};
