import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_AG_FARMING_NOTE: SubtopicNote = {
  subtopicName: "Types of Farming",
  title: "Types of Farming: Subsistence, Commercial and Plantation",
  oneLineDefinition:
    "Indian farming ranges from subsistence farming, where a family grows food for itself, to commercial farming for the market, and plantation farming is the commercial kind that grows one crop on a large estate.",
  whyItMatters:
    "2 questions, both from the 2025 paper and both on plantations: an MCQ on which crops are plantation crops, and a short answer defining plantation agriculture with an example.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxag-farm-kinds",
      name: "Subsistence and commercial farming",
      intuition:
        "Ask one question about any farm: who eats the harvest? If the family that grew it eats it, the farm is a subsistence farm. If it goes to the market to be sold, the farm is a commercial farm.",
      definition:
        "- **Primitive subsistence farming:** small patches of land, simple tools such as the **hoe, dao and digging sticks**, and family or community labour. It depends on the monsoon and the natural fertility of the soil, so output is low. Its slash and burn form is called **jhumming** in the north-eastern states.\n" +
        "- **Intensive subsistence farming:** found where many people live on little land. It is **labour-intensive** and uses heavy doses of biochemical inputs and irrigation to get more from each small plot.\n" +
        "- **Commercial farming:** uses **HYV seeds, chemical fertilisers, insecticides and pesticides** to get high output, and the crop is grown **for sale**.\n" +
        "- The same crop can be commercial in one state and subsistence in another: rice is commercial in **Punjab and Haryana** but subsistence in **Odisha**.",
      authoredExample: {
        prompt: "A farmer in a hill village clears a patch of forest, burns it, sows grain with a hoe and later moves to a new patch. Name this type of farming and give two of its features.",
        steps: [
          "Clearing and burning a patch, then moving on, is slash and burn farming: primitive subsistence farming.",
          "Feature 1: it is done on small patches with simple tools like the hoe and dao, by the family.",
          "Feature 2: it depends on the monsoon and the soil's natural fertility, so the yield is low.",
        ],
        answer: "Primitive subsistence (slash and burn) farming: small patches with simple tools, and low yield that depends on the monsoon",
      },
      selfCheckExample: {
        prompt: "Rice in Punjab is sold in the market, while rice in Odisha is mostly eaten by the farmer's family. What type of farming is each?",
        steps: [
          "Grown for sale with modern inputs: commercial farming.",
          "Grown to feed the family: subsistence farming.",
        ],
        answer: "Punjab: commercial farming; Odisha: subsistence farming",
      },
      practiceSet: [
        { prompt: "Name two tools used in primitive subsistence farming.", answer: "The hoe and the dao (or digging sticks)" },
        { prompt: "What is slash and burn farming called in the north-eastern states?", answer: "Jhumming" },
        { prompt: "Name two modern inputs used in commercial farming.", answer: "HYV seeds and chemical fertilisers (or insecticides, pesticides)" },
      ],
      traps: [
        {
          title: "Using fertiliser makes a farm commercial",
          body: "Intensive subsistence farming also uses biochemical inputs and irrigation. A farm is commercial when its crop is grown for sale.",
        },
        {
          title: "Subsistence means one crop",
          body: "Subsistence farming grows food crops for the family. Growing a single crop on a large area is plantation farming.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxag-plantation",
      name: "Plantation agriculture",
      intuition:
        "A tea garden is a farm and a factory side by side. Bushes cover the hill, workers pick the leaves, and the leaves are processed close by and sent to market. That link between field and industry is what makes a plantation.",
      definition:
        "- **Plantation** is a type of **commercial farming** in which a **single crop** is grown over a **large area**.\n" +
        "- It joins agriculture and industry: all the produce is used as **raw material** in its own industry.\n" +
        "- It needs **capital-intensive inputs** and the work of **migrant labourers**.\n" +
        "- The crop is grown for the market, so a good **network of transport and communication** must link the estates, the processing industries and the markets.\n" +
        "- India's important plantation crops: **tea, coffee, rubber, sugarcane and banana**.",
      table: {
        columns: ["Plantation crop", "Where in India"],
        rows: [
          { cells: ["Tea", "Assam and North Bengal"], noteAmber: "Board 2025 asked for a definition of plantation agriculture with an example.", pyqExampleId: "eca1a273-467c-4dbe-a9cc-01012a41633c" },
          { cells: ["Coffee", "Karnataka"] },
          { cells: ["Rubber", "Kerala, Tamil Nadu, Karnataka, Andaman and Nicobar Islands, Garo hills of Meghalaya"] },
          { cells: ["Sugarcane", "Uttar Pradesh, Maharashtra, Karnataka, Tamil Nadu, Bihar"] },
          { cells: ["Banana", "Kerala, Mizoram, Maharashtra, Tamil Nadu"], noteAmber: "Board 2025 asked which of tea, rubber and sugarcane is a plantation crop: all of them.", pyqExampleId: "20b4a15e-f71e-4352-b542-992020967cbc" },
        ],
        caption: "A definition answer gives three things: one crop, a large area, and produce grown for sale or industry. Then add one crop with its state.",
      },
      selfCheckExample: {
        prompt: "Give two reasons why a rubber estate is called a plantation.",
        steps: [
          "A single crop, rubber, is grown over a large area.",
          "All the latex goes as raw material to industry, using large capital and hired labour.",
        ],
        answer: "One crop on a large area, and the produce goes to industry as raw material",
      },
      practiceSet: [
        { prompt: "Plantation farming is a kind of which farming?", answer: "Commercial farming" },
        { prompt: "Which state is known for coffee plantations?", answer: "Karnataka" },
        { prompt: "Why does a plantation need good roads and transport?", answer: "Its produce must reach processing industries and markets" },
      ],
      pyqExampleId: "eca1a273-467c-4dbe-a9cc-01012a41633c",
      traps: [
        {
          title: "Picking only one crop when all are right",
          body: "Tea, coffee, rubber, sugarcane and banana are all plantation crops. When the options list several of them, look for \"all of these\".",
        },
        {
          title: "A definition with no example",
          body: "\"With an example\" carries a mark of its own. Name a crop and its state, such as tea in Assam.",
        },
        {
          title: "Family labour on a plantation",
          body: "Plantations work with migrant labourers and heavy capital. Family labour belongs to primitive subsistence farming.",
        },
      ],
    },
  ],
};
