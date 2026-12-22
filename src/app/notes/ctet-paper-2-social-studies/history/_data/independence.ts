import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_HI_INDEPENDENCE_NOTE: SubtopicNote = {
  subtopicName: "India After Independence",
  title: "India After Independence",
  oneLineDefinition:
    "After 1947 the new nation wrote a Constitution that made all citizens equal before law, and then redrew its states, mostly on the basis of language, from Andhra in 1953 to the general reorganisation of 1956 and the divisions of Bombay (1960) and Punjab (1966).",
  whyItMatters:
    "6 questions, one each from the August 2023, January 2024, July 2024, 15 December 2024, 7 February 2026 and 1 March 2026 papers. The papers ask on what basis states were reorganised in 1956, why the demand for linguistic states grew, the years in which Andhra, Gujarat and Haryana came into being, what 'erstwhile princely states' meant, and why some Indians are still 'more equal than others'.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xhiin-states",
      name: "Linguistic states",
      intuition:
        "People who speak one language want to be governed in it. The Congress had promised this before Independence, and when it hesitated afterwards, the people of each language pressed until the map was redrawn.",
      definition:
        "- In the **1920s** the **Congress promised** that once India was free, **each major linguistic group would have its own province**. After Independence it **took no steps to honour the promise**: **Nehru and Patel** were against linguistic states, fearing that they would divide the new nation after Partition.\n" +
        "- Speakers of **Kannada, Malayalam and Marathi** had all looked forward to their own state. The **strongest protest** came from the **Telugu speakers** of the Telugu-speaking districts of the old **Madras Presidency**.\n" +
        "- **Potti Sriramulu**, a Gandhian, went on a hunger fast for a separate Andhra state and **died after 58 days** in December 1952. The protests that followed forced the government's hand: the state of **Andhra** (later Andhra Pradesh) came into being on **1 October 1953**.\n" +
        "- A **States Reorganisation Commission** was then set up, and in **1956** state boundaries were redrawn mainly on the basis of **language** (linguistic and cultural unity).\n" +
        "- Later divisions: in **1960** the bilingual state of **Bombay** was divided into **Maharashtra** (Marathi) and **Gujarat** (Gujarati); in **1966** **Punjab** was divided into **Punjab** (Punjabi) and **Haryana** (Haryanvi or Hindi).\n" +
        "- Until 1956 the former princely states, joined to India after 1947, were grouped and run as units of their own; the reorganisation of 1956 ended that category.",
      table: {
        columns: ["Year", "Change"],
        rows: [
          { cells: ["1920s", "Congress promises a province for each major language group"] },
          { cells: ["December 1952", "Potti Sriramulu dies after a 58-day fast"] },
          { cells: ["1953", "The state of Andhra (later Andhra Pradesh) is formed"] },
          {
            cells: ["1956", "States reorganised mainly on the basis of language"],
            pyqExampleId: "1d276049-b3e5-423e-8e2a-6b7cffa7a695",
            noteAmber: "Paper II, 15 December 2024: the basis was linguistic and cultural unity.",
          },
          { cells: ["1960", "Bombay divided into Maharashtra and Gujarat"] },
          { cells: ["1966", "Punjab divided into Punjab and Haryana"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Put in order: (P) Potti Sriramulu dies after his fast, (Q) the Congress promises a province for each major language group, (R) the state of Andhra is formed, (S) the general reorganisation of states.",
        steps: [
          "The promise came in the 1920s and Sriramulu died in December 1952.",
          "Andhra was formed in 1953 and the general reorganisation came in 1956.",
        ],
        answer: "Q, P, R, S",
      },
      practiceSet: [
        { prompt: "Which language group made the strongest protest for its own state?", answer: "The Telugu speakers" },
        { prompt: "Who died after a hunger fast for a separate Andhra state?", answer: "Potti Sriramulu" },
        { prompt: "On what main basis were states redrawn in 1956?", answer: "Language" },
        { prompt: "In which year did the state of Andhra come into being?", answer: "1953" },
      ],
      pyqExampleId: "da1204c9-2387-417f-ba6d-c4d10d3a8bd5",
      traps: [
        {
          title: "A later event cannot explain an earlier one",
          body: "Punjab's division in 1966 cannot be the reason for Bombay's division in 1960. Both are true, but they are separate examples of linguistic reorganisation.",
        },
        {
          title: "Telugu speakers, not Tamil speakers",
          body: "The strongest protest came from Telugu speakers. A statement naming Tamil speakers in the Telugu districts is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xhiin-ideals",
      name: "The Constitution's ideals and the gap that remains",
      intuition:
        "A Constitution can promise equality on paper in one day. Making it real in every village takes much longer.",
      definition:
        "- The **Constitution of India** came into effect on **26 January 1950**. **Dr B. R. Ambedkar** chaired its drafting committee.\n" +
        "- It gave **universal adult franchise**: every Indian above a certain age could vote. It guaranteed **equality before law** to all citizens, whatever their caste or religion.\n" +
        "- It abolished **untouchability** and allowed seats and jobs to be **reserved** for the poorest and most disadvantaged castes and tribes.\n" +
        "- Yet, **despite the constitutional recognition of equality before law, some Indians are 'more equal' than others**: wealth, caste and gender still give some people more power. The ideals set out in the Constitution have **not yet been fulfilled**.",
      table: {
        columns: ["Ideal", "What it means"],
        rows: [
          { cells: ["Universal adult franchise", "Every adult citizen can vote"] },
          { cells: ["Equality before law", "The same law for every citizen"] },
          { cells: ["End of untouchability", "Untouchability abolished by the Constitution"] },
          { cells: ["Reservation", "Seats and jobs kept for the most disadvantaged castes and tribes"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "In a village, the law says a landless labourer and the big landlord are equal, but the police listen only to the landlord. What does this show about the Constitution's ideals?",
        steps: [
          "On paper both men are equal before law.",
          "In practice the landlord's wealth gives him more power, so the ideal of equality is not yet fulfilled.",
        ],
        answer: "The ideal of equality before law has not yet been fully realised",
      },
      practiceSet: [
        { prompt: "On which date did the Constitution come into effect?", answer: "26 January 1950" },
        { prompt: "Who chaired the Constitution's drafting committee?", answer: "Dr B. R. Ambedkar" },
        { prompt: "What does universal adult franchise mean?", answer: "Every adult citizen has the right to vote." },
        { prompt: "Name one practice the Constitution abolished.", answer: "Untouchability" },
      ],
      pyqExampleId: "d1d545d2-24f6-41e8-9927-6a9889044fb6",
      traps: [
        {
          title: "The reason here does explain",
          body: "When the gap between equality on paper and inequality in life is asked as Assertion and Reason, the unfulfilled ideals ARE the reason. Choose 'R explains A'.",
        },
      ],
    },
  ],
};
