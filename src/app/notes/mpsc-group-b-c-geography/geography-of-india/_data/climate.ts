import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_GI_CLIMATE_NOTE: SubtopicNote = {
  subtopicName: "Climate and Monsoon",
  title: "Climate and Monsoon",
  oneLineDefinition:
    "What drives India's monsoon, the winter pressure pattern, the climate types of the west coast, and the names of India's local winds.",
  whyItMatters:
    "Eight questions in the bank, two of them on why the monsoon blows. Two more ask the climate type of the west coast under Koppen or Trewartha.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscggicl-monsoon",
      name: "Why the monsoon blows",
      intuition:
        "In summer the vast land heats faster than the sea around it, pulling moist sea air in; the jet stream sets the timing.",
      definition:
        "- Monsoon (मान्सून) factors: the **wide land mass**, the **sea on three sides** and the **jet stream** in the **30° to 40° N** belt. All three count.\n" +
        "- In **winter**, north India is cold, so its air pressure is **high**; the warmer peninsula has **lower** pressure.\n" +
        "- **Loo**: the hot, dry, dusty wind of western and north-western India in summer.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Causes of the monsoon", "Land mass, sea on three sides, jet stream"], pyqExampleId: "20022036-b64f-4e95-a35d-3c742d06eaed" },
          { cells: ["Jet stream belt", "30° to 40° N"], pyqExampleId: "bbf7879b-8083-4e19-8198-aabce22ba93a" },
          { cells: ["Winter pressure, north India", "High"], pyqExampleId: "6161f7e7-0225-45a3-8146-fbd3caefe18e" },
          { cells: ["Winter pressure, peninsula", "Lower"], pyqExampleId: "6161f7e7-0225-45a3-8146-fbd3caefe18e" },
          { cells: ["Hot dry wind of the north-west", "Loo"], pyqExampleId: "fd41be98-1fe5-4fdd-a87f-ddaf9caa5f66" },
        ],
      },
      pyqExampleId: "20022036-b64f-4e95-a35d-3c742d06eaed",
      selfCheckExample: {
        prompt: "In winter, is air pressure higher over north India or over the peninsula?",
        steps: [
          "North India is far colder in winter, and cold air is dense.",
          "Dense air means high pressure; the warmer peninsula has lower pressure.",
        ],
        answer: "Over north India.",
      },
      practiceSet: [
        { prompt: "Name the hot dusty wind of north-west India.", answer: "Loo" },
        { prompt: "In which latitude belt does the jet stream help start the monsoon?", answer: "30° to 40° N" },
      ],
      traps: [
        {
          title: "All of the above",
          body: "Each of land mass, sea and jet stream is a cause. Picking one of them alone loses the mark.",
        },
        {
          title: "Loo, not Norwester",
          body: "The **Norwester** (Kalbaisakhi) is a thunderstorm of the east. The hot dry wind of the north-west is the **Loo**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggicl-types",
      name: "Climate types of the west coast",
      intuition:
        "Both classifications give the west coast the same answer: a heavy-rain monsoon climate with a short dry season.",
      definition:
        "- **Trewartha**: the western coastal plain and **Tripura** have a **tropical monsoon** climate.\n" +
        "- **Koppen**: the west coast south of Mumbai is **Amw**, monsoon type with a short dry winter.\n" +
        "- **As** is monsoon with a dry summer; **Aw** is savanna; **BShw** is semi-arid steppe.",
      table: {
        columns: ["Classification", "West coast type"],
        rows: [
          { cells: ["Trewartha", "Tropical monsoon"], pyqExampleId: "d47ef1db-2bfc-449e-b8be-d2ecfa8dc61d" },
          { cells: ["Koppen", "Amw"], pyqExampleId: "c955059a-1ddb-4c02-a78f-4e47b420a883" },
        ],
      },
      pyqExampleId: "c955059a-1ddb-4c02-a78f-4e47b420a883",
      selfCheckExample: {
        prompt: "Why is the west coast south of Mumbai not Koppen's As type?",
        steps: [
          "As has a dry summer.",
          "This coast is wettest in summer, from the south-west monsoon, and dry only for a short winter spell.",
        ],
        answer: "Because its dry season is a short winter, which is Amw.",
      },
      practiceSet: [
        { prompt: "Under Trewartha, which climate does Tripura have?", answer: "Tropical monsoon" },
        { prompt: "What does Koppen's Aw mean?", answer: "Tropical savanna" },
      ],
      traps: [
        {
          title: "Amw, not As",
          body: "The **s** in As stands for a dry summer. The west coast has a dry **winter**, so it is **Amw**.",
        },
        {
          title: "Humid sub-tropical is the northern plains",
          body: "Trewartha's humid sub-tropical type belongs to the northern plains, not to the west coast or Tripura.",
        },
      ],
    },
  ],
};
