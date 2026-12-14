import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_GI_AGRICULTURE_NOTE: SubtopicNote = {
  subtopicName: "Agriculture, Minerals and Energy",
  title: "Agriculture, Minerals and Energy",
  oneLineDefinition:
    "Livestock breeds, the local names of shifting cultivation, India's golden fibre, where tank irrigation is greatest, and where oil, salt and wind power come from.",
  whyItMatters:
    "Seventeen questions in the bank, ten of them on minerals and energy. Learn the breeds and shifting-cultivation names as two short matches.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscggiag-farming",
      name: "Crops, breeds and farming",
      intuition:
        "Farming questions are pairings: an animal with its breed, a region with its name for shifting cultivation.",
      definition:
        "- Breeds: **Gir** cattle, **Mehsana** buffalo, **Jamunapari** goat, **Gaddi** sheep.\n" +
        "- Shifting cultivation: **Kumari** (Western Ghats), **Jhum** (Meghalaya), **Penda** (Madhya Pradesh), **Podu** (Odisha).\n" +
        "- **Jute** is the golden fibre (सुवर्ण तंतू).\n" +
        "- **Andhra Pradesh** leads in **tank irrigation**.\n" +
        "- Jowar and bajra are rare in the **Eastern Himalaya** because of rugged land and **high rainfall**.",
      table: {
        columns: ["Item", "Answer"],
        rows: [
          { cells: ["Cattle; buffalo", "Gir; Mehsana"], pyqExampleId: "8d69d1f2-108c-42af-b49b-d7b128ae9d99" },
          { cells: ["Goat; sheep", "Jamunapari; Gaddi"], pyqExampleId: "8d69d1f2-108c-42af-b49b-d7b128ae9d99" },
          { cells: ["Kumari; Jhum", "Western Ghats; Meghalaya"], pyqExampleId: "dc316f9d-2804-44ea-9c32-4f19da0462df" },
          { cells: ["Penda; Podu", "Madhya Pradesh; Odisha"], pyqExampleId: "dc316f9d-2804-44ea-9c32-4f19da0462df" },
          { cells: ["Golden fibre", "Jute"], pyqExampleId: "12d77b11-57f7-406a-92c4-86ccd8345050" },
          { cells: ["Most tank irrigation", "Andhra Pradesh"], pyqExampleId: "75e021b1-35c9-449f-9ecd-a3e881c3bb64" },
          { cells: ["No jowar, bajra in the Eastern Himalaya", "Rugged land, high rainfall"], pyqExampleId: "4a0ad326-e7d9-47b4-987c-f708c6494443" },
        ],
      },
      pyqExampleId: "dc316f9d-2804-44ea-9c32-4f19da0462df",
      selfCheckExample: {
        prompt: "What is shifting cultivation called in Meghalaya?",
        steps: [
          "The north-east uses one name for it across the hill states.",
          "That name is Jhum.",
        ],
        answer: "Jhum.",
      },
      practiceSet: [
        { prompt: "Gaddi is a breed of which animal?", answer: "Sheep" },
        { prompt: "Which crop is called the golden fibre?", answer: "Jute" },
        { prompt: "Which state leads in tank irrigation?", answer: "Andhra Pradesh" },
      ],
      traps: [
        {
          title: "Mehsana is buffalo, Gir is cattle",
          body: "The breed match swaps these two Gujarat names. **Gir** is cattle; **Mehsana** is buffalo.",
        },
        {
          title: "Cotton is white gold, jute is golden",
          body: "**Jute** is the golden fibre; cotton is called white gold.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggiag-minerals",
      name: "Minerals and energy",
      intuition:
        "Each mineral question names one region or state: the desert holds salts, Assam holds oil, the windy south coast leads in wind power.",
      definition:
        "- Western Rajasthan (Jaisalmer, Barmer, Jodhpur, Bikaner): **limestone, gypsum and salts**.\n" +
        "- **Assam** has the largest **mineral oil** reserves of any state and produces oil and natural gas.\n" +
        "- **Tamil Nadu** leads in **wind** power.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Minerals of western Rajasthan", "Limestone, gypsum, salts"], pyqExampleId: "44a9f2cd-2dcc-420c-9d8f-6d5a96bdacdd" },
          { cells: ["Largest mineral oil reserves", "Assam"], pyqExampleId: "2f28a9a5-f729-440a-81e9-4376d9ea297c" },
          { cells: ["State producing oil and gas", "Assam"], pyqExampleId: "f6a60f77-c7e1-49b2-9f57-c88b7cbe43a3" },
          { cells: ["Leader in wind power", "Tamil Nadu"], pyqExampleId: "338773c1-641b-4c24-ac41-1c29fe871d7a" },
        ],
      },
      pyqExampleId: "44a9f2cd-2dcc-420c-9d8f-6d5a96bdacdd",
      selfCheckExample: {
        prompt: "Which minerals are found in Jaisalmer, Barmer, Jodhpur and Bikaner?",
        steps: [
          "These are desert districts on old sea and lake beds.",
          "Such beds leave limestone, gypsum and salts.",
        ],
        answer: "Limestone, gypsum and salts.",
      },
      practiceSet: [
        { prompt: "Which state leads in wind power?", answer: "Tamil Nadu" },
        { prompt: "Which state has the largest mineral oil reserves?", answer: "Assam" },
      ],
      traps: [
        {
          title: "Tamil Nadu, not Maharashtra",
          body: "Maharashtra and Karnataka have wind farms too, but **Tamil Nadu** leads.",
        },
        {
          title: "Assam is oil, not coal or iron",
          body: "Options ask Assam's largest reserve. It is **mineral oil**; its coal and iron are small.",
        },
      ],
    },
  ],
};
