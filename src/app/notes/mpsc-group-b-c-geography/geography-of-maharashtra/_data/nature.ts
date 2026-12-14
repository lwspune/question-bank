import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_GM_NATURE_NOTE: SubtopicNote = {
  subtopicName: "Soils, Forests and Wildlife",
  title: "Soils, Forests and Wildlife of Maharashtra",
  oneLineDefinition:
    "Which soil lies where in Maharashtra, what grows in its evergreen forests, and which district holds each national park and sanctuary.",
  whyItMatters:
    "Twelve questions in the bank, four of them on parks and sanctuaries. A short table of soils and protected areas covers most of them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscggmna-soils",
      name: "Soils of Maharashtra",
      intuition:
        "The soil follows the rock and the rain: lava basalt weathers to black soil on the plateau, and heavy coastal rain leaches the Konkan rock to laterite.",
      definition:
        "- **Black cotton soil** (काळी मृदा) covers the **plateau**; it forms from **basalt**.\n" +
        "- **Laterite** (जांभा मृदा) is the soil of the **Konkan**, mainly **Ratnagiri** and **Sindhudurg**.\n" +
        "- **Reddish brown** soil lies in **eastern Vidarbha**.\n" +
        "- **Coarse, shallow** soil lies on the **eastern side of the Sahyadri**.\n" +
        "- The first scientific soil classification of Maharashtra was made in **1938** by **Dr Basu and Dr Sirur**.",
      table: {
        columns: ["Soil", "Where"],
        rows: [
          { cells: ["Black cotton", "Plateau"], pyqExampleId: "e703adcd-7406-4e6b-bfb4-c9aab93cdf3a" },
          { cells: ["Laterite (जांभा)", "Ratnagiri and Sindhudurg, the Konkan"], pyqExampleId: "638d33d6-4311-43a2-bcec-a62572827699" },
          { cells: ["Reddish brown", "Eastern Vidarbha"], pyqExampleId: "e703adcd-7406-4e6b-bfb4-c9aab93cdf3a" },
          { cells: ["Coarse, shallow", "East of the Sahyadri"], pyqExampleId: "e703adcd-7406-4e6b-bfb4-c9aab93cdf3a" },
          { cells: ["First classification, 1938", "Dr Basu and Dr Sirur"], pyqExampleId: "62c8e035-8259-4030-9b35-9e9bfbcb5b7e" },
        ],
      },
      pyqExampleId: "e703adcd-7406-4e6b-bfb4-c9aab93cdf3a",
      selfCheckExample: {
        prompt: "In which two districts is laterite soil mainly found?",
        steps: [
          "Laterite forms where heavy rain leaches the rock, which is the south Konkan.",
          "The south Konkan districts are Ratnagiri and Sindhudurg.",
        ],
        answer: "Ratnagiri and Sindhudurg.",
      },
      practiceSet: [
        { prompt: "Which soil covers the Maharashtra plateau?", answer: "Black cotton soil" },
        { prompt: "Which soil lies in eastern Vidarbha?", answer: "Reddish brown soil" },
        { prompt: "Who classified Maharashtra's soils in 1938?", answer: "Dr Basu and Dr Sirur" },
      ],
      traps: [
        {
          title: "Laterite is Konkan, not Vidarbha",
          body: "Options pair laterite with Chandrapur and Gadchiroli. Laterite in this question is **Ratnagiri and Sindhudurg**.",
        },
        {
          title: "Dokuchaev is not the answer",
          body: "Dokuchaev founded soil science in Russia. The **1938 Maharashtra** classification was by **Basu and Sirur**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggmna-forests",
      name: "Evergreen forests",
      intuition:
        "Where the rain is heaviest, on the western slopes of the Sahyadri, the forest stays green all year.",
      definition:
        "- **Tropical evergreen** forests (सदाहरित वने) grow on the **western slopes** of the Sahyadri.\n" +
        "- Their trees have **broad leaves**.\n" +
        "- Typical trees: **Nagchampa**, **white cedar**, **jackfruit**, **kavasi**.\n" +
        "- **Palas**, **shisham** and **khair** are trees of dry deciduous forest, not evergreen forest.",
      table: {
        columns: ["Feature", "Evergreen forest"],
        rows: [
          { cells: ["Where", "Western slopes of the Sahyadri"], pyqExampleId: "d85d037e-7b0d-4578-91b8-5eaeb51fa731" },
          { cells: ["Leaves", "Broad"], pyqExampleId: "d85d037e-7b0d-4578-91b8-5eaeb51fa731" },
          { cells: ["Trees", "Nagchampa, white cedar, jackfruit, kavasi"], pyqExampleId: "278ff3d2-b63f-4860-95af-900d4cdc78bb" },
          { cells: ["Not evergreen", "Palas, shisham, khair"], pyqExampleId: "d85d037e-7b0d-4578-91b8-5eaeb51fa731" },
        ],
      },
      pyqExampleId: "278ff3d2-b63f-4860-95af-900d4cdc78bb",
      selfCheckExample: {
        prompt: "In which forest type are Nagchampa, white cedar and jackfruit found?",
        steps: [
          "These are tall, broad-leaved trees of the wettest slopes.",
          "The wettest slopes carry tropical evergreen forest.",
        ],
        answer: "Tropical evergreen forest.",
      },
      practiceSet: [
        { prompt: "Where do tropical evergreen forests grow in Maharashtra?", answer: "On the western slopes of the Sahyadri" },
        { prompt: "Is palas an evergreen tree?", answer: "No, it belongs to deciduous forest" },
      ],
      traps: [
        {
          title: "Palas, shisham, khair are not evergreen",
          body: "A statement lists **palas, shisham and khair** as evergreen trees. That is the **incorrect** statement.",
        },
        {
          title: "Tropical, not sub-tropical",
          body: "The options offer **sub-tropical evergreen** and **semi evergreen**. Nagchampa and white cedar belong to **tropical evergreen** forest.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggmna-wildlife",
      name: "National parks and sanctuaries",
      intuition:
        "Most of Maharashtra's national parks lie in the forested east, in Vidarbha; the sanctuaries are spread across the state.",
      definition:
        "- National parks (राष्ट्रीय उद्यान): **Tadoba** (Chandrapur), **Pench** (Nagpur), **Navegaon** (Gondia), **Gugamal** (Amravati).\n" +
        "- **Gugamal** is the national park inside the **Melghat** tiger reserve.\n" +
        "- Sanctuaries (अभयारण्य): **Tansa** (Thane), **Yawal** (Jalgaon), **Nagzira** (Gondia), **Nannaj** or Maldhok (Solapur).\n" +
        "- **Nannaj** protects the **Great Indian Bustard**, called **Maldhok** in Marathi.",
      table: {
        columns: ["Park or sanctuary", "District"],
        rows: [
          { cells: ["Tadoba", "Chandrapur"], pyqExampleId: "697a995f-984c-4416-b4f2-36b0b2a482a7" },
          { cells: ["Pench", "Nagpur"], pyqExampleId: "697a995f-984c-4416-b4f2-36b0b2a482a7" },
          { cells: ["Navegaon", "Gondia"], pyqExampleId: "697a995f-984c-4416-b4f2-36b0b2a482a7" },
          { cells: ["Gugamal (Melghat)", "Amravati"], pyqExampleId: "89246916-2c6e-463b-8c9e-cd4b4e37664f" },
          { cells: ["Tansa", "Thane"], pyqExampleId: "4a2b973b-6f1a-432d-b07c-36a036c9d5b2" },
          { cells: ["Yawal", "Jalgaon"], pyqExampleId: "4a2b973b-6f1a-432d-b07c-36a036c9d5b2" },
          { cells: ["Nagzira", "Gondia"], pyqExampleId: "4a2b973b-6f1a-432d-b07c-36a036c9d5b2" },
          { cells: ["Nannaj (Maldhok)", "Solapur"], pyqExampleId: "d0d27b2f-6589-4b67-a2c0-fb7702dd49dd" },
        ],
      },
      pyqExampleId: "697a995f-984c-4416-b4f2-36b0b2a482a7",
      selfCheckExample: {
        prompt: "Which bird is the Nannaj sanctuary in Solapur known for?",
        steps: [
          "Nannaj is the Great Indian Bustard sanctuary.",
          "The Great Indian Bustard is called Maldhok in Marathi.",
        ],
        answer: "The Maldhok (Great Indian Bustard).",
      },
      practiceSet: [
        { prompt: "Which national park lies inside the Melghat tiger reserve?", answer: "Gugamal" },
        { prompt: "In which district is the Tansa sanctuary?", answer: "Thane" },
        { prompt: "Which district holds Tadoba?", answer: "Chandrapur" },
      ],
      traps: [
        {
          title: "Two parks in Gondia",
          body: "Both **Navegaon** and **Nagzira** are in **Gondia**. Do not give one of them to Bhandara or Nagpur.",
        },
        {
          title: "Pench is Nagpur, Gugamal is Amravati",
          body: "Pairing tables swap these two. **Pench** goes with **Nagpur**, **Gugamal** with **Amravati**.",
        },
      ],
    },
  ],
};
