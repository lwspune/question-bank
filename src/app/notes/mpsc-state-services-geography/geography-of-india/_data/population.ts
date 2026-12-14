import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_GI_POPULATION_NOTE: SubtopicNote = {
  subtopicName: "Population and Census 2011",
  title: "Population and Census 2011",
  oneLineDefinition:
    "India's Census 2011 figures: its share of the world, growth, literacy, sex ratio, death rates, religion and tribes, and its biggest cities.",
  whyItMatters:
    "Fifteen questions in the bank, thirteen of them on Census 2011. The options sit close together, so learn the exact figures below.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsgipo-census",
      name: "Census 2011 figures",
      intuition:
        "A handful of numbers answer most of these: India's world share, one shrinking state, literacy and the sex ratios of four southern states.",
      definition:
        "- India had about **17.5%** of the world's people.\n" +
        "- **Nagaland** was the only state whose population **fell** (2001-2011).\n" +
        "- Female literacy rose from **53.7%** to **65.5%**. Rajasthan's literacy was **66.11%**; Bihar's, **61.8%**, was the lowest.\n" +
        "- Sex ratio (लिंग-गुणोत्तर): **Kerala 1,084**, **Puducherry 1,037**, **Tamil Nadu 996**, **Andhra Pradesh 993**. Of Karnataka, Maharashtra, Kerala and Madhya Pradesh, **Maharashtra** had the lowest **child** sex ratio.\n" +
        "- Death rate per 1,000: **15** (1981), **11** (1991), **8** (2001), **7** (2011).\n" +
        "- Over 90% Hindu: **Himachal Pradesh, Madhya Pradesh, Chhattisgarh**. Highest Scheduled Tribe share among union territories: **Lakshadweep**, about 95%.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["India's share of the world", "17.5%"], pyqExampleId: "428f82f8-ef17-406b-8c8b-346c816104dd" },
          { cells: ["State with negative growth", "Nagaland"], pyqExampleId: "102181a4-5f08-4980-bf48-6b3e415abf39" },
          { cells: ["Female literacy, 2001 to 2011", "53.7% to 65.5%"], pyqExampleId: "b82c4d9f-9e84-4bbc-956e-b4e0223589a8" },
          { cells: ["Rajasthan's literacy", "66.11%"], pyqExampleId: "63689f2f-a441-44ff-88cb-ce44b5dd8c42" },
          { cells: ["Kerala; Puducherry sex ratio", "1,084; 1,037"], pyqExampleId: "da451c49-ca8d-4c07-809b-5c95c668be6b" },
          { cells: ["Tamil Nadu; Andhra Pradesh sex ratio", "996; 993"], pyqExampleId: "da451c49-ca8d-4c07-809b-5c95c668be6b" },
          { cells: ["Lowest child sex ratio of the four", "Maharashtra"], pyqExampleId: "18088c2b-c3dc-4622-9b37-1f9befb1bd15" },
          { cells: ["Death rate 1981, 1991, 2001, 2011", "15, 11, 8, 7"], pyqExampleId: "09c24a18-241b-4dcc-a9ce-33ab91c83309" },
          { cells: ["Over 90% Hindu", "Himachal, Madhya Pradesh, Chhattisgarh"], pyqExampleId: "b818388f-d629-4e4d-937e-01f95a8da420" },
          { cells: ["Union territory with most Scheduled Tribes", "Lakshadweep"], pyqExampleId: "fabf8847-c91f-49ac-b3e9-250351028d16" },
        ],
      },
      pyqExampleId: "da451c49-ca8d-4c07-809b-5c95c668be6b",
      selfCheckExample: {
        prompt: "Which state's population fell between 2001 and 2011?",
        steps: ["Every other state grew in that decade.", "Nagaland's count dropped."],
        answer: "Nagaland.",
      },
      practiceSet: [
        { prompt: "What share of the world's people lived in India in 2011?", answer: "About 17.5%" },
        { prompt: "What was India's death rate per 1,000 in 2011?", answer: "7" },
      ],
      traps: [
        {
          title: "Kerala 1,084, Puducherry 1,037",
          body: "Both are above 1,000, so options swap them. **Kerala** has the higher figure.",
        },
        {
          title: "66.11% is Rajasthan, 61.8% is Bihar",
          body: "The question asks for Rajasthan's rate; 61.8% is Bihar's, the lowest of all states, and sits in the options as a decoy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsgipo-cities",
      name: "Cities and tribes",
      intuition:
        "Read whether the question means the city itself or the whole urban agglomeration: the order changes.",
      definition:
        "- **53** cities had over a million people.\n" +
        "- Largest cities proper: **Mumbai, Delhi, Bengaluru, Hyderabad, Ahmedabad**; Kolkata and Chennai are smaller than Ahmedabad.\n" +
        "- As agglomerations: **Greater Mumbai 18.4 million**, **Delhi 16.3**, **Kolkata 14.1**, **Chennai 8.7**.\n" +
        "- **Mumbai, Delhi and Kolkata** together held about **13%** of India's urban people.\n" +
        "- Tribes: **Angami**, Nagaland; **Kota**, the Nilgiris (Tamil Nadu); **Munda**, Jharkhand; **Chutiya**, Assam.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Million-plus cities", "53"], pyqExampleId: "94dfcd6f-1aa7-4e64-af54-01367ac9de51" },
          { cells: ["Five largest cities, in order", "Mumbai, Delhi, Bengaluru, Hyderabad, Ahmedabad"], pyqExampleId: "421bf3ca-71f9-4cc9-80d6-b69f64d610c3" },
          { cells: ["Greater Mumbai; Delhi", "18.4; 16.3 million"], pyqExampleId: "17af9bcc-cc0b-4e99-a43f-2e219bc43129" },
          { cells: ["Kolkata; Chennai", "14.1; 8.7 million"], pyqExampleId: "17af9bcc-cc0b-4e99-a43f-2e219bc43129" },
          { cells: ["Cities with 13% of urban India", "Mumbai, Kolkata, Delhi"], pyqExampleId: "d7070df5-66f7-48a2-928d-1d5552f87205" },
          { cells: ["Angami; Kota", "Nagaland; Nilgiris"], pyqExampleId: "d5e52c38-e657-4feb-8dd0-a6f0856ca426" },
          { cells: ["Munda; Chutiya", "Jharkhand; Assam"], pyqExampleId: "d5e52c38-e657-4feb-8dd0-a6f0856ca426" },
        ],
      },
      pyqExampleId: "17af9bcc-cc0b-4e99-a43f-2e219bc43129",
      selfCheckExample: {
        prompt: "Which agglomeration was bigger in 2011, Delhi or Kolkata?",
        steps: ["Delhi had about 16.3 million.", "Kolkata had about 14.1 million."],
        answer: "Delhi.",
      },
      practiceSet: [
        { prompt: "How many million-plus cities did India have in 2011?", answer: "53" },
        { prompt: "In which state do the Angami live?", answer: "Nagaland" },
      ],
      traps: [
        {
          title: "City or agglomeration",
          body: "As agglomerations Kolkata is third. As cities proper, **Bengaluru, Hyderabad and Ahmedabad** come after Mumbai and Delhi, ahead of Kolkata and Chennai.",
        },
        {
          title: "Chennai is not in the 13%",
          body: "Mumbai, Delhi and Kolkata make about 13%. Swapping Kolkata for Chennai gives about 11.5%.",
        },
      ],
    },
  ],
};
