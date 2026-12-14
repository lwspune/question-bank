import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IC_AMENDMENTS_NOTE: SubtopicNote = {
  subtopicName: "Amendments, Lists and Languages",
  title: "Amendments, Lists and Languages",
  oneLineDefinition:
    "How the Constitution is amended and the amendments MPSC asks about, the Schedules and the Union, State and Concurrent Lists, and the official-language articles of Part XVII.",
  whyItMatters:
    "Seventeen questions in the bank: five on amendments, six on Schedules and Lists, six on languages. Each is a match of a number with what it holds.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgicam-amendments",
      name: "Amendments",
      intuition: "An amendment (घटनादुरुस्ती) is learnt as a number and one change; keep a short list in order.",
      definition:
        "- **Article 368**: a special majority in each House. Some need **ratification by half the states**: the **President's election**, **states' representation in Parliament**, the **Seventh Schedule**, the courts and Article 368 itself. Abolishing a **Legislative Council** is not one of them.\n" +
        "- **10th (1961)**: Dadra and Nagar Haveli a Union Territory. **21st (1967)**: Sindhi a scheduled language.\n" +
        "- **41st (1976)**: State PSC members retire at **62**, not 60. **44th (1978)**: courts again hear disputes on the election of the President and Vice-President.\n" +
        "- **52nd (1985)**: **anti-defection law** (Tenth Schedule). **61st (1989)**: voting age **21 to 18**.\n" +
        "- **73rd (1992)**: three-tier **Panchayati Raj**. **101st (2016)**: **GST**. **103rd (2019)**: up to **10 per cent** for economically weaker sections in education and jobs.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Amendment needing half the states: President's election, representation, Seventh Schedule, abolishing a Council", "First three"], pyqExampleId: "d89dc3dd-ed1b-4976-96d5-52edb3dfbfab" },
          { cells: ["10th, 21st, 52nd, 101st", "Dadra and Nagar Haveli, Sindhi, anti-defection, GST"], pyqExampleId: "75e42afd-faec-46e3-b3a4-6b600089d2e5" },
          { cells: ["Amendment that brought the anti-defection law", "52nd"], pyqExampleId: "a9c0a622-8501-44dc-8190-9b237899c540" },
          { cells: ["61st, 44th, 41st, 73rd", "Voting age, elections in courts, PSC retirement, Panchayati Raj"], pyqExampleId: "94b95211-be6b-4f1d-8fcc-095f4a1adfd7" },
        ],
      },
      pyqExampleId: "a9c0a622-8501-44dc-8190-9b237899c540",
      selfCheckExample: {
        prompt: "Which amendment lowered the voting age from 21 to 18?",
        steps: ["It was passed in 1988 and came into force in 1989.", "It falls between the 52nd and the 73rd."],
        answer: "The 61st.",
      },
      practiceSet: [{ prompt: "Which amendment introduced GST?", answer: "The 101st (2016)" }],
      traps: [
        {
          title: "A Council needs no ratification",
          body: "Abolishing a Legislative Council is done by an ordinary law under **Article 169**, so it needs no state ratification.",
        },
        {
          title: "52nd, not 42nd",
          body: "The **anti-defection** law came with the **52nd**. The 42nd (1976) is the mini-constitution.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgicam-lists",
      name: "Schedules and the three Lists",
      intuition: "The Seventh Schedule (परिशिष्ट) splits law-making into three lists; learn the odd entries MPSC picks.",
      definition:
        "- **Seventh Schedule**: the **Union**, **State** and **Concurrent** (समवर्ती सूची) Lists.\n" +
        "- **Union**: **banking**, **post office savings bank**, **stock exchanges**, pilgrimages **outside India**, setting standards of weights and measures.\n" +
        "- **State**: **public health**, relief of the **disabled and unemployable**, **tolls**, other pilgrimages.\n" +
        "- **Concurrent**: **forests**, **electricity**, **marriage, divorce and adoption**, **trade unions**, **contracts**, **bankruptcy and insolvency**, education.\n" +
        "- **Article 253**: Parliament can make any law to carry out a **treaty**, for any part of India, **without any state's consent**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Not correctly matched", "Stock exchange, Concurrent List"], pyqExampleId: "573f9895-fcc3-4317-8220-63ba43d64167" },
          { cells: ["In the Concurrent List: electricity, marriage, standards of weights, trade unions", "All but standards of weights"], pyqExampleId: "f1d08c87-8d90-4293-9030-29d93bac815d" },
          { cells: ["Correctly matched: disabled State; savings bank Union; banking Union; all pilgrimages State", "First three"], pyqExampleId: "ca1fe008-1010-4c77-92e9-8776bf2b06be" },
          { cells: ["Not in the Concurrent List: contracts, forests, tolls, bankruptcy", "Only tolls"], pyqExampleId: "4cbfa7ce-9180-42f0-b747-b14ca71d5ed8" },
          { cells: ["Schedule dividing powers between Centre and states", "Seventh"], pyqExampleId: "4ab15ef6-8fca-474c-ae26-6f51e9fb4d43" },
          { cells: ["Parliament makes laws for treaties", "Without the consent of any state"], pyqExampleId: "1ec79c12-bb14-4404-bfe8-a549158639e7" },
        ],
      },
      pyqExampleId: "573f9895-fcc3-4317-8220-63ba43d64167",
      selfCheckExample: {
        prompt: "Is police in the Union, State or Concurrent List?",
        steps: ["Law and order is run by each state.", "Police and public order sit together in one list."],
        answer: "The State List.",
      },
      practiceSet: [{ prompt: "Which list has trade unions?", answer: "The Concurrent List" }],
      traps: [
        {
          title: "Pilgrimages are split",
          body: "Pilgrimages **outside India** are a Union subject. 'All pilgrimages, all places, State List' is wrong.",
        },
        {
          title: "Weights and measures are split too",
          body: "**Setting standards** is Union. The rest of weights and measures is State. Neither part is Concurrent.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgicam-languages",
      name: "Official language",
      intuition: "Part XVII runs from 343 to 351, Union first, then states, then courts, then Hindi.",
      definition:
        "- **Part XVII, Articles 343 to 351** (nine articles): **343** official language of the Union (Hindi in Devanagari); **345** official language of a **state**; **348** language of the **Supreme Court, High Courts** and of Acts and Bills; **349** special procedure for language laws; **350A** primary education in the mother tongue; **351** directive to **develop Hindi**.\n" +
        "- The **Eighth Schedule** lists **22 languages**. **Konkani, Manipuri and Nepali** came with the **71st Amendment (1992)**; the **92nd (2003)** added Bodo, Dogri, Maithili and Santhali.\n" +
        "- The **Munshi-Ayyangar formula (1949)** was the compromise on the **official language**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Incorrectly matched among 343, 345, 348, 351", "345 and 348"], pyqExampleId: "926de9f7-fc09-44fe-b12d-9696286193a2" },
          { cells: ["The nine articles of Part XVII", "343 to 351"], pyqExampleId: "23f404ea-2dde-486b-8104-92936476c92d" },
          { cells: ["22 languages now; Konkani and Nepali by the 92nd", "Only the first"], pyqExampleId: "01364480-666e-4ce9-85ba-c42dd0cc0f1d" },
          { cells: ["Schedule listing the official languages", "Eighth"], pyqExampleId: "13637f76-2bd0-4e08-b0b3-e263a228710c" },
          { cells: ["Article 349 is about", "Special procedure for laws on language"], pyqExampleId: "ecc6f0fd-c15c-4900-8336-f05258eaf3b8" },
          { cells: ["The Munshi-Ayyangar formula is about", "Language"], pyqExampleId: "303cde77-c5b7-42ee-84a3-04e08ea88120" },
        ],
      },
      pyqExampleId: "926de9f7-fc09-44fe-b12d-9696286193a2",
      selfCheckExample: {
        prompt: "Which article provides for teaching in the mother tongue at the primary stage?",
        steps: ["It sits between 350 and 351.", "It carries a letter after the number."],
        answer: "Article 350A.",
      },
      practiceSet: [{ prompt: "How many languages are in the Eighth Schedule?", answer: "22" }],
      traps: [
        {
          title: "345 is the state, 348 the courts",
          body: "The paper swapped them: **345** is a state's official language, **348** is the language of the courts and laws.",
        },
        {
          title: "71st, not 92nd",
          body: "Konkani and Nepali came with the **71st** (1992). The 92nd added Bodo, Dogri, Maithili and Santhali.",
        },
      ],
    },
  ],
};
