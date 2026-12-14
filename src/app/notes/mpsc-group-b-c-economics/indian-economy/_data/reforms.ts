import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IE_REFORMS_NOTE: SubtopicNote = {
  subtopicName: "Economic Reforms and the WTO",
  title: "Economic Reforms and the WTO",
  oneLineDefinition:
    "The 1991 reforms (liberalisation, privatisation, globalisation) and their steps, and the World Trade Organization: its start, its principles, TRIPS and TRIMs, and its ministerial conferences.",
  whyItMatters:
    "Nineteen questions in the bank: nine on the 1991 reforms and ten on the WTO.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgiere-reforms",
      name: "The 1991 reforms",
      intuition: "Liberalisation (उदारीकरण), privatisation (खाजगीकरण) and globalisation (जागतिकीकरण) arrived together in July 1991.",
      definition:
        "- The **New Economic Policy** was declared in **July 1991** by the government of **P. V. Narasimha Rao**. It had two parts: **macroeconomic stabilisation** and **structural reforms**.\n" +
        "- **Liberalisation**: freedom for business from excessive state control; removal of trade barriers.\n" +
        "- **Privatisation** leads to denationalisation, joint ventures and liquidation. **Globalisation** speeds capital flows and deepens interdependence.\n" +
        "- Order of steps: **devaluation** of the rupee (1991), then **convertibility**, then the **Patent (Amendment) Act**. The 1992-93 budget's dual exchange rate converted **40 per cent** at the official rate and **60 per cent** at the market rate.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Leader of the 1991 reform government", "P. V. Narasimha Rao"], pyqExampleId: "c1d1ec7f-036f-4a29-9c15-df2937fdf366" },
          { cells: ["Freedom for business from excessive control", "Liberalisation"], pyqExampleId: "406afa8d-e819-4e7d-91b5-3743c47da957" },
          { cells: ["When India declared the New Economic Policy", "July 1991"], pyqExampleId: "e2e400a9-d6b9-4bd7-9dd6-a10d3fbc1f04" },
          { cells: ["Parts of the 1991 reforms", "Stabilisation and structural reforms"], pyqExampleId: "fa874675-bb20-4c41-a690-8007c3114056" },
          { cells: ["Globalisation: faster capital flows; more interdependence", "Both correct"], pyqExampleId: "86d8a567-5aa3-4bd1-ba7e-2b06d5daeade" },
          { cells: ["Liberalisation: trade barriers gone; state control reduced; strict laws", "First two"], pyqExampleId: "90291f50-4a8e-479a-80db-9c308ace9808" },
          { cells: ["Privatisation leads to", "Denationalisation, joint ventures, liquidation"], pyqExampleId: "1290eb76-ba73-4520-91ee-b21319939ee2" },
          { cells: ["Devaluation, convertibility, patent amendment in order", "(b), (a), (c)"], pyqExampleId: "8a6d7953-1f76-4363-8a29-3fb7966da220" },
          { cells: ["1992-93 dual exchange rate; 40% official, 60% market", "Both correct"], pyqExampleId: "795c96a1-f46e-4f4f-97c5-6d699b6052f3" },
        ],
      },
      pyqExampleId: "fa874675-bb20-4c41-a690-8007c3114056",
      selfCheckExample: {
        prompt: "Which came first in India's opening up: rupee convertibility or devaluation?",
        steps: ["The 1991 crisis forced an immediate cut in the rupee's value.", "Convertibility followed in steps."],
        answer: "Devaluation.",
      },
      practiceSet: [{ prompt: "Who was Prime Minister when the 1991 reforms began?", answer: "P. V. Narasimha Rao" }],
      traps: [
        {
          title: "PM, not Finance Minister",
          body: "Manmohan Singh was Finance Minister; the government was **led by P. V. Narasimha Rao**.",
        },
        {
          title: "No population plank",
          body: "Population control was never part of the 1991 reform package.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgiere-wto",
      name: "The WTO",
      intuition: "The WTO (जागतिक व्यापार संघटना) replaced GATT on 1 January 1995, with India a founder member.",
      definition:
        "- The WTO began on **1 January 1995**, replacing **GATT**; **India is a founder member** (joined the same day). It works to remove trade restrictions.\n" +
        "- Its core principle is **non-discrimination**, through **Most Favoured Nation** treatment and national treatment.\n" +
        "- **TRIMs** give foreign investors **national treatment**; patents and trademarks fall under **TRIPS**, where India felt the most strain.\n" +
        "- Ministerial conferences have met at **Singapore** and **Doha**, never at **New Delhi** or **Uruguay**. **NAMA** is Non-Agricultural Market Access.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Incorrect: WTO 1 Jan 1995; removes restrictions; India a founder", "None"], pyqExampleId: "6d2e2e01-b26d-4138-8c97-15381e358e82" },
          { cells: ["Principle the WTO agreements rest on", "Non-discrimination"], pyqExampleId: "44d25483-dd66-476c-b87b-6600f794aa51" },
          { cells: ["Where India suffers most from the WTO", "TRIPS"], pyqExampleId: "196329ed-5378-4157-a469-d14c5abb83d4" },
          { cells: ["MFN stands for", "Most Favoured Nation"], pyqExampleId: "65937cfc-2f57-409c-b4cc-25082cea08fa" },
          { cells: ["TRIMs give national treatment; TRIMs cover patents", "Only the first"], pyqExampleId: "7b27b438-7dfc-4c71-9dd7-3be27d005080" },
          { cells: ["WTO in force 1 Jan 1995; India joined 31 Dec 1995", "Only the first"], pyqExampleId: "c1386284-577b-4972-af90-d6d7445ea10b" },
          { cells: ["Date the WTO came into existence", "1 January 1995"], pyqExampleId: "1ff17615-6fed-44cb-ba53-96dae33c0391" },
          { cells: ["Where no Ministerial Conference has been held", "New Delhi and Uruguay"], pyqExampleId: "358a09eb-3282-4740-9b50-094696b34c38" },
          { cells: ["Foreign investors get national investors' rights under", "TRIMs"], pyqExampleId: "8ecbab10-2921-4014-97c4-b1665158c06d" },
        ],
      },
      pyqExampleId: "6d2e2e01-b26d-4138-8c97-15381e358e82",
      selfCheckExample: {
        prompt: "Under which WTO agreement are patents protected?",
        steps: ["TRIMs covers investment.", "Intellectual property has its own agreement."],
        answer: "TRIPS.",
      },
      practiceSet: [{ prompt: "What did the WTO replace?", answer: "GATT" }],
      traps: [
        {
          title: "India joined on day one",
          body: "India is a **founder** member from **1 January 1995**; 31 December 1995 is the decoy.",
        },
        {
          title: "Uruguay was a round",
          body: "The **Uruguay Round** was a GATT negotiation, not a WTO Ministerial Conference.",
        },
      ],
    },
  ],
};
