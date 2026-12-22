import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_OF_RURAL_NOTE: SubtopicNote = {
  subtopicName: "Rural Credit Institutions",
  title: "Rural Credit Institutions",
  oneLineDefinition:
    "Cooperative societies, land development banks, regional rural banks and NABARD give farmers and rural workers cheaper credit than the moneylender.",
  whyItMatters:
    "5 questions, all MCQs. The 2024 paper asked the basic elements of a cooperative and the year of the Cooperative Credit Societies Act; 2025 asked which body gives long-term loans and what has a three-tier structure; 2026 asked whom Regional Rural Banks serve.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxof-cooperatives",
      name: "Cooperative credit societies",
      intuition:
        "A cooperative is a group of ordinary people who pool their small savings and lend to each other, so no member has to go to the moneylender. Each member has one vote, whatever his share.",
      definition:
        "- **Basic elements of a cooperative:** mutual cooperation, voluntary and open membership, and democratic control (one member, one vote).\n" +
        "- The **Cooperative Credit Societies Act of 1904** began the cooperative movement in India; the **1912** Act widened it to other kinds of cooperatives.\n" +
        "- **Three-tier structure of short-term cooperative credit:** the primary agricultural credit society in the village, the central cooperative bank at the district, and the state cooperative bank at the top.\n" +
        "- Primary agricultural credit societies give **short-term** loans for seeds, fertiliser and other farm needs.\n" +
        "- Other three-tier bodies the paper links with this: Panchayati Raj (village, block, district) and the consumer courts under the Consumer Protection Act (district, state, national).",
      table: {
        columns: ["Three-tier body", "Lowest level", "Middle level", "Top level"],
        rows: [
          {
            cells: ["Cooperative credit", "Primary agricultural credit society", "Central cooperative bank", "State cooperative bank"],
            noteAmber: "Board 2025 asked which has a three-tier structure: all three bodies in this table.",
          },
          { cells: ["Panchayati Raj", "Village", "Block", "District"] },
          { cells: ["Consumer courts", "District", "State", "National"] },
        ],
      },
      selfCheckExample: {
        prompt: "What does one member, one vote mean in a cooperative?",
        steps: [
          "Every member has a single vote in running the society.",
          "A member with a bigger share does not get more votes, so control stays democratic.",
        ],
        answer: "Each member has equal say, whatever the size of his share: the society is run democratically.",
      },
      practiceSet: [
        { prompt: "Which Act began the cooperative movement in India?", answer: "The Cooperative Credit Societies Act of 1904" },
        { prompt: "What is the village level of cooperative credit called?", answer: "The primary agricultural credit society" },
        { prompt: "Do primary agricultural credit societies give short-term or long-term loans?", answer: "Short-term loans" },
      ],
      pyqExampleId: "d19a92db-65ba-4640-905a-8e79fb56ef31",
      traps: [
        {
          title: "Picking one element of a cooperative",
          body: "Mutual cooperation, voluntary membership and democratic working are all basic elements. When all three are offered, choose \"all of these\".",
        },
        {
          title: "The 1912 Act as the start",
          body: "The movement began with the Cooperative Credit Societies Act of 1904. The 1912 Act only widened it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxof-rural-banks",
      name: "Land development banks, Regional Rural Banks and NABARD",
      intuition:
        "Match the bank to the length of the loan and to the borrower. A long loan against land for a well or a tractor comes from a land development bank; cheap loans for small farmers and artisans come from a Regional Rural Bank; NABARD stands behind them all.",
      definition:
        "- **Land Development Banks** give farmers **long-term** loans against the mortgage of land, for buying land, sinking wells and buying machinery.\n" +
        "- **Regional Rural Banks** were set up from **1975** to give cheap credit to **small and marginal farmers**, landless labourers and rural artisans.\n" +
        "- **NABARD** (National Bank for Agriculture and Rural Development), set up in 1982, is the apex bank for rural credit. It refinances the banks that lend to farmers.\n" +
        "- These bodies were set up to free rural people from the high interest of moneylenders.",
      table: {
        columns: ["Institution", "Kind of loan", "For whom"],
        rows: [
          { cells: ["Primary agricultural credit society", "Short term", "Farmers of the village"] },
          { cells: ["Land Development Bank", "Long term, against land", "Farmers buying land, wells, machinery"] },
          {
            cells: ["Regional Rural Bank", "Cheap credit", "Small and marginal farmers, landless labourers, artisans"],
            noteAmber: "Board 2026 asked whom Regional Rural Banks serve: marginal and small farmers.",
          },
          { cells: ["NABARD", "Refinance to other banks", "The apex bank for rural credit"] },
        ],
      },
      selfCheckExample: {
        prompt: "A farmer wants a loan for twelve years to dig a tube well. Which institution suits him, and why?",
        steps: [
          "A twelve-year loan is a long-term loan.",
          "Land development banks give long-term loans against the mortgage of land for wells and machinery.",
        ],
        answer: "A land development bank, because it gives long-term loans for such work.",
      },
      practiceSet: [
        { prompt: "What is the full form of NABARD?", answer: "National Bank for Agriculture and Rural Development" },
        { prompt: "Against what do land development banks give loans?", answer: "Against the mortgage of land" },
      ],
      pyqExampleId: "e99c9fa1-eba0-4521-a574-7e8a3f8902b5",
      traps: [
        {
          title: "Primary society for long-term loans",
          body: "Primary agricultural credit societies give short-term loans. Long-term loans come from land development banks.",
        },
        {
          title: "Regional Rural Banks for industry",
          body: "Regional Rural Banks were set up for small and marginal farmers and the rural poor, not for industrial houses.",
        },
      ],
    },
  ],
};
