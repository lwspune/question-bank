import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_GS_WELFARE_NOTE: SubtopicNote = {
  subtopicName: "Inclusion, Welfare and Mission Schemes",
  title: "Inclusion, Welfare and Mission Schemes",
  oneLineDefinition:
    "Jan Dhan accounts, the pension and insurance schemes of 2015, and the welfare missions for women, sanitation and innovation, with the dates, ages and limits the options test.",
  whyItMatters:
    "Fourteen questions in the bank: six on Jan Dhan, pension and insurance, eight on welfare missions and NITI Aayog.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscggswe-inclusion",
      name: "Jan Dhan, pension and insurance",
      intuition: "The 2014-15 inclusion schemes come as a set: a bank account first (जन-धन योजना), then pension and insurance on top of it.",
      definition:
        "- **Pradhan Mantri Jan-Dhan Yojana**: launched **28 August 2014**; a savings account with **accident insurance**, **life insurance** and an **overdraft**; it entered the **Guinness Book**. From **14 August 2018** the overdraft limit, the insurance cover and the age limit were all **raised**.\n" +
        "- **Atal Pension Yojana**: from **1 June 2015**; join between **18 and 40**, contribute **20 years or more**.\n" +
        "- **PM Suraksha Bima Yojana** (accident insurance, launched 9 May 2015): ages **18 to 70**. **PM Jeevan Jyoti Bima Yojana** also began on 1 June 2015, not 1 August.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Jan Dhan: ₹1 lakh insurance; overdraft; Guinness record; more women's accounts", "All four"], pyqExampleId: "7e2b9592-68ee-4be8-bb48-daecbc7468c0" },
          { cells: ["Jan Dhan: 28 Aug 2014; savings account; insurance; overdraft", "All correct"], pyqExampleId: "e063d5a5-2379-400f-80c9-29fe6cc8531b" },
          { cells: ["Three Jan Dhan enhancements from 14 Aug 2018", "Overdraft, insurance and age limit all raised"], pyqExampleId: "45cf5200-bd11-4d53-be82-f135bb00f199" },
          { cells: ["False about Atal Pension Yojana", "Would be launched on 1 January 2016"], pyqExampleId: "5e49f950-fb5f-4e58-bd9a-2e2082614947" },
          { cells: ["APY from 1 June 2015; PMJJBY from 1 August 2015", "Only the first"], pyqExampleId: "709a4fec-b982-4c4a-8de7-5ef17f66e1d7" },
          { cells: ["Age group of PM Suraksha Bima Yojana", "18 to 70"], pyqExampleId: "9e7b2d0c-f4ae-4287-8980-cf7dc6b15419" },
        ],
      },
      pyqExampleId: "45cf5200-bd11-4d53-be82-f135bb00f199",
      selfCheckExample: {
        prompt: "Between what ages can a person join the Atal Pension Yojana?",
        steps: ["It needs at least 20 years of contribution before the pension at 60.", "So the last joining age is 40."],
        answer: "18 to 40.",
      },
      practiceSet: [{ prompt: "When was the PM Jan-Dhan Yojana launched?", answer: "28 August 2014" }],
      traps: [
        {
          title: "Two upper ages",
          body: "**APY** closes at **40** (joining age); **PMSBY** covers up to **70**.",
        },
        {
          title: "June, not August",
          body: "APY and PMJJBY both started on **1 June 2015**; the 1 August date is the false line.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggswe-missions",
      name: "Welfare missions and NITI Aayog",
      intuition: "Name each mission by the one group or goal it serves.",
      definition:
        "- **Ujjwala**: LPG connections for **five crore** women of BPL families. **Beti Bachao Beti Padhao** (2015): **gender equality and girls' education**. **Mission Shakti**: **women's empowerment** and safety.\n" +
        "- **Majhi Ladki Bahin Yojana** (Maharashtra): family income **under ₹2.5 lakh** a year.\n" +
        "- **Swachh Bharat Abhiyan** began in 2014 on **Mahatma Gandhi's** birth anniversary (2 October).\n" +
        "- **Atal Innovation Mission**: a central initiative under NITI Aayog for innovation and entrepreneurship. **PM Vishwakarma** is a central scheme; the **Handicrafts Development Corporation** dates from **1958**.\n" +
        "- NITI Aayog in 2015: Vice-Chairman **Arvind Panagariya**, CEO **Sindhushree Khullar**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Scheme for LPG to five crore BPL women", "Ujjwala"], pyqExampleId: "a06bb1e7-2996-493e-9e54-031f705cfc0a" },
          { cells: ["Aim of Beti Bachao Beti Padhao", "Gender equality and girls' education"], pyqExampleId: "1a9ddd9c-f139-4239-bbd3-f3b5a3314398" },
          { cells: ["'Mission Shakti' is related to", "Women empowerment"], pyqExampleId: "5b49223d-55e3-464e-a7cc-07086c8f0400" },
          { cells: ["Income limit for Majhi Ladki Bahin Yojana", "Less than ₹2.5 lakh"], pyqExampleId: "a3b2fbd4-b44d-4c25-9d87-5ab6846cf85e" },
          { cells: ["Birth anniversary on which Swachh Bharat began", "Mahatma Gandhi"], pyqExampleId: "ec8781fe-3299-490a-925c-1f6878251842" },
          { cells: ["AIM a central initiative; builds an innovation ecosystem", "Both correct"], pyqExampleId: "8896d661-56fb-4447-83fa-da658b1f5aae" },
          { cells: ["Handicrafts corporation 1958; PM Vishwakarma central", "Both correct"], pyqExampleId: "885166c3-07af-4913-860b-b5da42411f7c" },
          { cells: ["NITI Aayog VC, CEO, ex-officio, special invitee (2015)", "Panagariya, Khullar, Prabhu, Gadkari"], pyqExampleId: "500361b4-0a42-4015-8267-6861d5affdc1" },
        ],
      },
      pyqExampleId: "1a9ddd9c-f139-4239-bbd3-f3b5a3314398",
      selfCheckExample: {
        prompt: "Which scheme gives LPG connections to women of poor families?",
        steps: ["Its name means 'bright'.", "It is not UJALA, the LED bulb scheme."],
        answer: "Pradhan Mantri Ujjwala Yojana.",
      },
      practiceSet: [{ prompt: "What income limit applies to Majhi Ladki Bahin Yojana?", answer: "Family income below ₹2.5 lakh a year" }],
      traps: [
        {
          title: "Ujala is bulbs",
          body: "**UJALA** distributes LED bulbs; **Ujjwala** gives LPG connections.",
        },
        {
          title: "Not employment",
          body: "Beti Bachao Beti Padhao is about girls' survival and schooling, not women's jobs.",
        },
      ],
    },
  ],
};
