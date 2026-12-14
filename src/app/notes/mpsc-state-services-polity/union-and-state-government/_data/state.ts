import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_UG_STATE_NOTE: SubtopicNote = {
  subtopicName: "Governor, Chief Minister and State Legislature",
  title: "Governor, Chief Minister and State Legislature",
  oneLineDefinition:
    "The Governor's appointment, removal and reserved bills, the Chief Minister and Article 164, the Advocate General's pay, and the Legislative Council: its creation, members and Maharashtra's own.",
  whyItMatters:
    "Thirteen questions in the bank: five on the Governor, three on the Chief Minister and his government, five on the state legislature.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsugst-governor",
      name: "The Governor",
      intuition: "The Governor (राज्यपाल) is appointed, not elected, and serves at the President's pleasure.",
      definition:
        "- The **Draft Constitution** proposed a **directly elected** Governor; India chose the **Canadian** model of appointment instead. The 42nd Amendment bound the **President** to ministerial advice, but not the Governor.\n" +
        "- One person may be Governor of **two or more** states; a Governor cannot be an MP; the Constitution lays down **no removal procedure**.\n" +
        "- **Reserved bills** (Article 200, 201): the President may assent, withhold, or have the bill returned; the legislature reconsiders within **six months**, and the President is **not bound** even then. **No time limit** binds the President.\n" +
        "- **Maharashtra's Governor** has special responsibility for development boards under **Article 371(2)**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Elected Governor in the draft; Canadian model; 42nd binds President only", "All three"], pyqExampleId: "baf55fd0-85ac-4bbc-8b51-8b42c3aaf5cc" },
          { cells: ["Correct about the Governor", "No removal procedure is laid down"], pyqExampleId: "6d919311-fed1-4476-9791-f63ad7955b37" },
          { cells: ["Reserved bill: assent or withhold; return; three months and must assent; six months", "First two"], pyqExampleId: "800ab4ee-1a5b-479b-876e-549f08f74876" },
          { cells: ["True of Maharashtra's Governor", "Special responsibility under Article 371(2)"], pyqExampleId: "ea9bbc3c-fd23-47e5-b6fc-336f714a9618" },
          { cells: ["Not correct about reserved bills", "The President must assent once passed again"], pyqExampleId: "8f24eeaf-b984-497a-a9a8-bbb83f066dd3" },
        ],
      },
      pyqExampleId: "800ab4ee-1a5b-479b-876e-549f08f74876",
      selfCheckExample: {
        prompt: "Within how long must a state legislature reconsider a bill the President has returned?",
        steps: ["Article 201 sets the period.", "It is half a year."],
        answer: "Six months.",
      },
      practiceSet: [{ prompt: "Can one person be Governor of two states at once?", answer: "Yes" }],
      traps: [
        {
          title: "Not bound for state bills",
          body: "For a reserved **state** bill passed again, the President may still withhold assent.",
        },
        {
          title: "Chancellor, not appointer",
          body: "The Governor **is** the Chancellor of state universities; he does not appoint Chancellors.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsugst-cm",
      name: "Chief Minister and Council of Ministers",
      intuition: "The ministry answers to the Assembly; lose its confidence and it goes.",
      definition:
        "- **Article 164**: the Governor appoints the **Chief Minister**, and other ministers on his advice; the Council is **collectively responsible** to the **Assembly**; a non-member minister must join the legislature within **six months**.\n" +
        "- The Chief Minister goes on a **no-confidence motion** in the Assembly, or under **President's Rule** after the Governor's report. The Council or the Rajya Sabha cannot remove him.\n" +
        "- The **Governor** fixes the **Advocate General**'s pay (Article 165).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["The Chief Minister can be removed if", "Constitutional breakdown, or Assembly no-confidence"], pyqExampleId: "9dab68ac-e437-4c5a-b5c9-58733e62d2a8" },
          { cells: ["Not in Article 164", "The Council is not collectively responsible"], pyqExampleId: "d5f78da9-66bd-4db7-8710-0d9b8801bcaf" },
          { cells: ["Fixes the Advocate General's remuneration", "Governor"], pyqExampleId: "cf977ac5-6277-47f8-bed9-5c0e0c0b89bc" },
        ],
      },
      pyqExampleId: "9dab68ac-e437-4c5a-b5c9-58733e62d2a8",
      selfCheckExample: {
        prompt: "To which House is the state Council of Ministers collectively responsible?",
        steps: ["Article 164 names one House.", "It is the directly elected one."],
        answer: "The Legislative Assembly.",
      },
      practiceSet: [{ prompt: "How long can a non-member stay a state minister?", answer: "Six months" }],
      traps: [
        {
          title: "Assembly alone",
          body: "A no-confidence motion needs only the **Assembly**, not both Houses.",
        },
        {
          title: "Governor, not Assembly",
          body: "The Advocate General's pay is fixed by the **Governor**, not voted by the Assembly.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsugst-legislature",
      name: "State legislature",
      intuition: "The Legislative Council (विधान परिषद) is permanent and mostly indirectly elected; Parliament can create or abolish it.",
      definition:
        "- **Article 169**: Parliament creates or abolishes a Council on the **Assembly's resolution**.\n" +
        "- The Council is **permanent**; a third retire every two years. Most members are **indirectly elected**, about a sixth **nominated**; **one-twelfth** are elected by **graduates**. Its Chairman is elected by its members, not the Governor.\n" +
        "- **Odisha**'s Assembly asked for a Council in **2018**.\n" +
        "- **Article 210**: business in **Marathi, Hindi or English**.\n" +
        "- **Maharashtra's Legislative Council** (from the Bombay Council of 1937) completed **50 years in 1987**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Languages of business in the Legislative Assembly", "Marathi, Hindi or English"], pyqExampleId: "86f36d42-2bd7-4133-adee-fd0580146108" },
          { cells: ["Odisha resolution; five states with Councils; Kerala, Gujarat pending; one-twelfth graduates", "First and last"], pyqExampleId: "ca8f7319-62e2-478d-8bb4-0e8b617edaa1" },
          { cells: ["Year Maharashtra's Legislative Council completed 50 years", "1987"], pyqExampleId: "71c74f63-da26-4347-a5db-3d98eb7d4c4a" },
          { cells: ["Permanent; Governor its chairman; mostly indirectly elected", "First and third"], pyqExampleId: "f9a46833-9620-40dd-a97d-5d75497472a0" },
          { cells: ["Article to create or abolish a Council", "Article 169"], pyqExampleId: "9fbf8b71-ad24-4385-8c1c-0a1b668d3bdf" },
        ],
      },
      pyqExampleId: "f9a46833-9620-40dd-a97d-5d75497472a0",
      selfCheckExample: {
        prompt: "What share of a Legislative Council is elected by registered graduates?",
        steps: ["Teachers elect the same share.", "It is a twelfth."],
        answer: "One-twelfth.",
      },
      practiceSet: [{ prompt: "Who presides over the Legislative Council?", answer: "Its elected Chairman" }],
      traps: [
        {
          title: "No Governor in the chair",
          body: "The Governor is not the Council's chairman; its members elect one.",
        },
        {
          title: "More than five",
          body: "In 2019 seven states and Jammu and Kashmir had Councils, so 'five states' was wrong.",
        },
      ],
    },
  ],
};
