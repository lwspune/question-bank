import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_GM_CLIMATE_NOTE: SubtopicNote = {
  subtopicName: "Climate and Rainfall",
  title: "Climate and Rainfall",
  oneLineDefinition:
    "How the south-west monsoon falls on the Sahyadri, where the rain shadow lies, which hill stations are wettest, and where Maharashtra is hottest.",
  whyItMatters:
    "Fifteen questions in the bank, ten of them on rainfall. Learn the windward and rain-shadow sides of the Sahyadri, the rainfall order of the hill stations, and the hottest region.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscggmcl-rainfall",
      name: "The monsoon and the rain shadow",
      intuition:
        "The south-west monsoon winds (मोसमी वारे) drop their rain on the Konkan and the Sahyadri, and the land just east of the range lies in a rain shadow (पर्जन्य छाया).",
      definition:
        "- The **windward** western slopes of the Sahyadri get the **most** rain; the **south** Konkan gets more than the north Konkan.\n" +
        "- Hill stations by rainfall: **Amboli** first, then **Mahabaleshwar**, **Matheran** and **Lonavala**.\n" +
        "- East of the range lies the **rain-shadow** belt of **western Maharashtra**: districts such as **Pune**, **Ahmednagar**, **Solapur** and **Dhule**.\n" +
        "- North-eastern Maharashtra also gets its rain from the **south-west** monsoon, not from a north-east monsoon.\n" +
        "- On **26 July 2005** Mumbai received more than **900 mm** of rain in a day.",
      table: {
        columns: ["Subject", "Fact"],
        rows: [
          { cells: ["Wettest side of the Sahyadri", "Windward western slopes"], pyqExampleId: "8ba2950f-f1bc-4f19-ae2d-40cc78a23bcb" },
          { cells: ["South or north Konkan wetter?", "South Konkan"], pyqExampleId: "8dc33409-13db-4902-ad20-a193d5240457" },
          { cells: ["Rain-shadow districts", "Pune, Ahmednagar, Solapur, Dhule"], pyqExampleId: "c6e81e28-0a5c-4b61-9c40-f5c1eb8c93de" },
          { cells: ["Rain-shadow division", "Western Maharashtra"], pyqExampleId: "451191b7-8c4e-4334-ab86-65c5367c5056" },
          { cells: ["Hill stations, wettest first", "Amboli, Mahabaleshwar, Matheran, Lonavala"], pyqExampleId: "21d5932f-6aa8-470f-8b59-edbd07a9b63a" },
        ],
      },
      pyqExampleId: "c6e81e28-0a5c-4b61-9c40-f5c1eb8c93de",
      selfCheckExample: {
        prompt: "Which of these pairs lie in the rain shadow: Parbhani and Ratnagiri, Dhule and Solapur, or Ahmednagar and Pune?",
        steps: [
          "Ratnagiri is on the windward Konkan coast, so the first pair is out.",
          "Dhule, Solapur, Ahmednagar and Pune all lie east of the Sahyadri in its rain shadow.",
        ],
        answer: "Dhule and Solapur, and Ahmednagar and Pune.",
      },
      practiceSet: [
        { prompt: "Which division of Maharashtra lies in the rain shadow?", answer: "Western Maharashtra" },
        { prompt: "Which is the wettest hill station of the four: Lonavala, Amboli, Matheran, Mahabaleshwar?", answer: "Amboli" },
        { prompt: "Which part of the Konkan gets more rain, north or south?", answer: "The south" },
      ],
      traps: [
        {
          title: "Windward gets more, not less",
          body: "A statement says the **windward** Sahyadri slopes get **less** rain. That is false: they get the **most**.",
        },
        {
          title: "No north-east monsoon rain in Vidarbha",
          body: "North-eastern Maharashtra is far from the Konkan, but its rain still comes from the **south-west** monsoon.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggmcl-temperature",
      name: "Temperature and climate types",
      intuition:
        "The sea keeps the Konkan's temperature even; the plateau, far from the sea, swings between hot summers and cool winters.",
      definition:
        "- The **Konkan** climate is **hot and humid**, with an **even** (equable) temperature; it is not cold or dry.\n" +
        "- The **plateau** climate is **dry** and **extreme**: hot summers, cool winters.\n" +
        "- The highest May temperatures are in **eastern Vidarbha** (Chandrapur, Brahmapuri).\n" +
        "- The **Sahyadri** and the **Satpuda** are the landforms that most shape the state's climate.",
      table: {
        columns: ["Region or factor", "Climate"],
        rows: [
          { cells: ["Konkan", "Hot, humid, even"], pyqExampleId: "4fafd229-0847-41a4-be44-1e630dc34b1b" },
          { cells: ["Plateau", "Dry, extreme"], pyqExampleId: "4fafd229-0847-41a4-be44-1e630dc34b1b" },
          { cells: ["Hottest in May", "Eastern Vidarbha"], pyqExampleId: "e3d2e2e1-00c0-4434-b4e5-4735396f43a8" },
          { cells: ["Main landform factor", "Sahyadri and Satpuda"], pyqExampleId: "b4d9f33f-3aef-4152-83da-e19fb9763459" },
        ],
      },
      pyqExampleId: "e3d2e2e1-00c0-4434-b4e5-4735396f43a8",
      selfCheckExample: {
        prompt: "Which region of Maharashtra records the highest average temperature in May?",
        steps: [
          "The coast is kept cooler by the sea, and western Maharashtra is higher.",
          "Eastern Vidarbha lies on low plains far from the sea, so it is hottest.",
        ],
        answer: "Eastern Vidarbha.",
      },
      practiceSet: [
        { prompt: "Describe the Konkan climate in three words.", answer: "Hot, humid, even" },
        { prompt: "Name a town of eastern Vidarbha known for May heat.", answer: "Chandrapur or Brahmapuri" },
        { prompt: "Which two ranges most shape Maharashtra's climate?", answer: "The Sahyadri and the Satpuda" },
      ],
      traps: [
        {
          title: "Konkan is humid and even, plateau is dry and extreme",
          body: "The paper swaps the words: \"Konkan cold, uneven, dry\" and \"plateau hot, even, humid\" are **both false**.",
        },
        {
          title: "Eastern Vidarbha, not Marathwada",
          body: "**Marathwada** is hot and dry too, but the **highest** May temperatures are recorded in **eastern Vidarbha**.",
        },
      ],
    },
  ],
};
