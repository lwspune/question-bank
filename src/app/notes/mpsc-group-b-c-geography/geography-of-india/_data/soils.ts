import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_GI_SOILS_NOTE: SubtopicNote = {
  subtopicName: "Soils, Forests and Wildlife",
  title: "Soils, Forests and Wildlife",
  oneLineDefinition:
    "India's main soils and what each is good for, the marks of an evergreen forest, and which state holds each national park.",
  whyItMatters:
    "Fifteen questions in the bank, nine of them on soils. The soil questions test a property or a crop, so learn each soil with both.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscggiso-soils",
      name: "Soils of India",
      intuition:
        "Each soil is named by its colour or its origin, and that tells you its chemistry: river silt, lava, iron, or rock leached by heavy rain.",
      definition:
        "- **Alluvial** soil (गाळाची मृदा) covers the **largest** area.\n" +
        "- **Regur** or black soil holds **water** well, so it suits **cotton**.\n" +
        "- **Red** soil has **little humus** and is red from **iron** oxides, not aluminium.\n" +
        "- **Laterite** forms in humid, high-rainfall areas; it has little organic matter and carries **aluminium and manganese** compounds.\n" +
        "- Saline and alkaline soil is also called **Chopan** (चोपन मृदा); local names include Reh, Kallar and Usar.\n" +
        "- Soil **erosion** comes from deforestation, loss of grassland, shifting cultivation and wrong farming methods.",
      table: {
        columns: ["Soil or question", "Answer"],
        rows: [
          { cells: ["Largest area", "Alluvial"], pyqExampleId: "dff5731b-52ff-485a-81d3-86436e30f2ce" },
          { cells: ["Holds water; suits", "Regur; cotton"], pyqExampleId: "45137c24-a803-4873-8bec-a36227be3d97" },
          { cells: ["Little humus, iron-red", "Red soil"], pyqExampleId: "5210e2d9-9a0c-4ed6-897e-801a89d7756a" },
          { cells: ["Humid, heavy rain, Al and Mn compounds", "Laterite"], pyqExampleId: "4c96de0a-d474-40f9-b9da-23df106cc82d" },
          { cells: ["Another name for saline soil", "Chopan"], pyqExampleId: "a0feee7d-303b-48d9-8d09-b834d745a2e0" },
          { cells: ["Causes of erosion", "All four: forests, grassland, shifting cultivation, bad methods"], pyqExampleId: "2b10bd64-c6fb-4dfb-a390-e4270a9a3a2d" },
        ],
      },
      pyqExampleId: "4c96de0a-d474-40f9-b9da-23df106cc82d",
      selfCheckExample: {
        prompt: "Red soil is red because of which oxide?",
        steps: [
          "The red colour comes from iron spread through the soil.",
          "Aluminium oxide is white, so it cannot give the colour.",
        ],
        answer: "Iron oxide.",
      },
      practiceSet: [
        { prompt: "Which soil covers the largest area of India?", answer: "Alluvial soil" },
        { prompt: "Which crop does black soil suit best?", answer: "Cotton" },
        { prompt: "Give another name for saline and alkaline soil.", answer: "Chopan (or Reh, Kallar, Usar)" },
      ],
      traps: [
        {
          title: "Red soil: iron, not aluminium",
          body: "A statement says red soil is red from **aluminium** oxide and is rich in humus. Both parts are false.",
        },
        {
          title: "Regur is cotton soil",
          body: "Options offer rubber, coffee and jute. Black soil's water-holding makes it the **cotton** soil.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggiso-forests",
      name: "Forests and trees",
      intuition:
        "An evergreen forest never sheds all its leaves at once; its many species grow mixed, never in pure stands.",
      definition:
        "- Tropical **evergreen** forest: **very dense**, **hard and durable** timber, **no pure stands** of one tree.\n" +
        "- Its trees do **not** shed their leaves every year.\n" +
        "- **Kattha** comes from the **khair** tree.",
      table: {
        columns: ["Feature", "Answer"],
        rows: [
          { cells: ["Evergreen forest density", "Very dense"], pyqExampleId: "02457be8-4b7b-4663-982f-1c173cf91768" },
          { cells: ["Evergreen timber", "Hard and durable"], pyqExampleId: "02457be8-4b7b-4663-982f-1c173cf91768" },
          { cells: ["Pure stands?", "No, species are mixed"], pyqExampleId: "02457be8-4b7b-4663-982f-1c173cf91768" },
          { cells: ["Kattha from", "Khair"], pyqExampleId: "5edb5e9e-d297-448b-955f-9d1be9ba5606" },
        ],
      },
      pyqExampleId: "02457be8-4b7b-4663-982f-1c173cf91768",
      selfCheckExample: {
        prompt: "Which of these is not a feature of tropical evergreen forest: dense growth, annual leaf fall, hard timber, mixed species?",
        steps: [
          "Dense growth, hard timber and mixed species all fit.",
          "Annual leaf fall marks deciduous forest.",
        ],
        answer: "Annual leaf fall.",
      },
      practiceSet: [
        { prompt: "Which tree gives kattha?", answer: "Khair" },
        { prompt: "Do evergreen forests have pure stands?", answer: "No" },
      ],
      traps: [
        {
          title: "Evergreen trees do not shed leaves annually",
          body: "The statement that the trees **shed their leaves every year** describes deciduous forest; leave it out.",
        },
        {
          title: "Khair, not acacia",
          body: "Khair is an acacia, but the paper wants the tree's own name: **khair**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggiso-parks",
      name: "National parks by state",
      intuition:
        "Each park question is a pairing; one wrong state in a list of four is the usual trap.",
      definition:
        "- **Kanha**: Madhya Pradesh. **Manas**: Assam. **Simlipal**: **Odisha**, not Jharkhand. **Bandipur**: Karnataka.\n" +
        "- **Pench** tiger reserve spans **Maharashtra and Madhya Pradesh**.\n" +
        "- **Orang** national park (राष्ट्रीय उद्यान), once Rajiv Gandhi Orang, is in **Assam**.",
      table: {
        columns: ["Park", "State"],
        rows: [
          { cells: ["Kanha", "Madhya Pradesh"], pyqExampleId: "bde6f6d5-2c63-489f-93c0-924a66ffe22a" },
          { cells: ["Manas", "Assam"], pyqExampleId: "bde6f6d5-2c63-489f-93c0-924a66ffe22a" },
          { cells: ["Bandipur", "Karnataka"], pyqExampleId: "bde6f6d5-2c63-489f-93c0-924a66ffe22a" },
          { cells: ["Simlipal", "Odisha"], pyqExampleId: "bde6f6d5-2c63-489f-93c0-924a66ffe22a" },
          { cells: ["Pench", "Maharashtra and Madhya Pradesh"], pyqExampleId: "52d77008-0ed0-4d41-b95d-bcff11599ae8" },
          { cells: ["Orang", "Assam"], pyqExampleId: "c5f304c0-68c7-4ceb-b409-5866d39e0c5a" },
        ],
      },
      pyqExampleId: "52d77008-0ed0-4d41-b95d-bcff11599ae8",
      selfCheckExample: {
        prompt: "Which two states share the Pench tiger reserve?",
        steps: [
          "The Pench river forms part of the border of Maharashtra and Madhya Pradesh.",
          "The reserve lies on both sides of it.",
        ],
        answer: "Maharashtra and Madhya Pradesh.",
      },
      practiceSet: [
        { prompt: "In which state is Simlipal?", answer: "Odisha" },
        { prompt: "In which state is Orang national park?", answer: "Assam" },
      ],
      traps: [
        {
          title: "Simlipal is Odisha",
          body: "The pairing **Simlipal: Jharkhand** is the wrong one in the list.",
        },
        {
          title: "Pench is not Chhattisgarh",
          body: "Options pair Pench with Chhattisgarh or Karnataka. It is **Maharashtra and Madhya Pradesh**.",
        },
      ],
    },
  ],
};
