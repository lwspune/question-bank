import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BC_PROTECTED_NOTE: SubtopicNote = {
  subtopicName: "Protected Areas",
  title: "Protected Areas",
  oneLineDefinition:
    "The three zones of a biosphere reserve, when the reserves were set up, India's first national park, and which park lies in which state.",
  whyItMatters:
    "Seven questions in the bank, four of them matching parks to states or countries. Learn each park with its state.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsbcpr-reserves",
      name: "Biosphere reserves",
      intuition:
        "A biosphere reserve (जीवावरण राखीव क्षेत्र) protects a core and lets people live and work in the land around it.",
      definition:
        "- Three zones: the **core zone** (मध्यवर्ती भाग), strictly protected; the **buffer zone** around it; and the outer **transition zone** (संक्रमण भाग), where people live and farm.\n" +
        "- India's first was **Nilgiri** (1986). **Sundarban** followed in 1989, **Kachchh** in 2008 and **Panna** in 2011.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Zones of a biosphere reserve", "Core, buffer and transition"], pyqExampleId: "e32319e3-0641-427c-baae-d013d4ede796" },
          { cells: ["Match Nilgiri, Sundarban, Kutch, Panna with years", "1986, 1989, 2008, 2011"], pyqExampleId: "a5da819b-7496-4a28-949c-6ad642513b65" },
        ],
      },
      pyqExampleId: "e32319e3-0641-427c-baae-d013d4ede796",
      selfCheckExample: {
        prompt: "In which zone of a biosphere reserve may a village farm?",
        steps: [
          "The core zone is left untouched.",
          "The buffer zone allows only research and limited use.",
          "Farming and settlement belong to the outer zone.",
        ],
        answer: "The transition zone.",
      },
      practiceSet: [{ prompt: "Which was India's first biosphere reserve?", answer: "Nilgiri" }],
      traps: [
        {
          title: "There is no micro-ecological zone",
          body: "The options add a **micro-ecological zone**. The three zones are core, buffer and **transition**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsbcpr-parks",
      name: "National parks and sanctuaries",
      intuition: "Most park questions are matches with a state, so learn each park with its state.",
      definition:
        "- India's first **national park** (राष्ट्रीय उद्यान) is **Jim Corbett** (1936, Uttarakhand), first named Hailey National Park.\n" +
        "- Parks: **Bandipur**, Karnataka; **Keoladeo**, Rajasthan; **Indravati**, Chhattisgarh; **Manas**, Assam; **Namdapha**, Arunachal Pradesh; **Simlipal**, Odisha; **Dudhwa**, Uttar Pradesh.\n" +
        "- Sanctuaries (अभयारण्य): **Radhanagari**, Maharashtra; **Bhagwan Mahavir**, Goa; **Pulicat**, Andhra Pradesh; **Jaldapara**, West Bengal.\n" +
        "- Abroad: **Galapagos**, Ecuador; **Grand Canyon**, USA; **Great Barrier Reef**, Australia.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["First national park of India", "Jim Corbett"], pyqExampleId: "6ef40e07-59d5-47b8-b811-0ea84bc16c57" },
          { cells: ["Match Bandipur, Keoladeo, Indravati, Manas with states", "Karnataka, Rajasthan, Chhattisgarh, Assam"], pyqExampleId: "1a365d82-ec11-49f5-922f-e19a07b03b46" },
          { cells: ["Match Andhra Pradesh, Maharashtra, West Bengal, Goa with sanctuaries", "Pulicat, Radhanagari, Jaldapara, Bhagwan Mahavir"], pyqExampleId: "2f0c7882-38ec-4c55-bd36-d301e25c0ed6" },
          { cells: ["Match India, Ecuador, USA, Australia with parks", "Jim Corbett, Galapagos, Grand Canyon, Great Barrier Reef"], pyqExampleId: "6a6502fb-90e0-4672-875c-a93e0b7c0cbd" },
        ],
      },
      pyqExampleId: "1a365d82-ec11-49f5-922f-e19a07b03b46",
      selfCheckExample: {
        prompt: "In which state is the Tadoba Andhari Tiger Reserve?",
        steps: ["Tadoba lies in Chandrapur district.", "Chandrapur is in the Vidarbha region of Maharashtra."],
        answer: "Maharashtra.",
      },
      practiceSet: [{ prompt: "In which state is Kaziranga National Park?", answer: "Assam" }],
      traps: [
        {
          title: "Dudhwa is in Uttar Pradesh",
          body: "Dudhwa lies on the Nepal border in **Uttar Pradesh**, not in Uttarakhand, which holds Jim Corbett.",
        },
        {
          title: "Radhanagari is Maharashtra's",
          body: "**Radhanagari** (Kolhapur) is in Maharashtra; **Bhagwan Mahavir** is in Goa.",
        },
      ],
    },
  ],
};
