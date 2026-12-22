import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_PGS_EXECUTIVE_NOTE: SubtopicNote = {
  subtopicName: "Executive and Parliament",
  title: "Executive and Parliament",
  oneLineDefinition:
    "The President and Vice-President, the Council of Ministers and the Governor, and how Parliament meets and passes a Money Bill, each tied to its Article.",
  whyItMatters:
    "Nine questions in the bank, eight of them from the 2025 shifts. Three are on the President and Vice-President, two on ministers and a Governor, and four on Parliament: its sessions, Money Bills and a committee chair. Six of the nine ask a number (an Article, a term or a time limit), so learn each number with its office.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslpgsex-president",
      name: "President and Vice-President",
      intuition:
        "The President's Articles run from 52 to 62 and the Vice-President's from 63 to 71. If you know where each block starts, a decoy Article from the wrong block falls away at once.",
      definition:
        "The President:\n" +
        "- **Article 52**: there shall be a President of India.\n" +
        "- **Article 54**: elected by an electoral college of the **elected** members of both Houses of Parliament and of the state Legislative Assemblies (Delhi and Puducherry included).\n" +
        "- **Article 56**: holds office for **five years**; **Article 57**: eligible for re-election.\n" +
        "- **Article 58**: must be a **citizen**, at least **35** years old, qualified to be a member of the **Lok Sabha**, and must **not hold an office of profit** under the Union, a state or a local authority.\n" +
        "- **Article 61**: removed by impeachment for violation of the Constitution. **Article 72**: power to pardon.\n\n" +
        "The Vice-President:\n" +
        "- **Article 63**: there shall be a Vice-President of India. **Article 64**: ex officio **Chairman of the Rajya Sabha**.\n" +
        "- **Article 65**: acts as President when that office falls vacant. **Article 66**: elected by the members of both Houses of Parliament; must be qualified to be a member of the **Rajya Sabha**.\n" +
        "- **Article 67**: holds office for **five years**.",
      table: {
        columns: ["Article", "What it says"],
        rows: [
          { cells: ["52", "There shall be a President"] },
          { cells: ["54", "Election by an electoral college"] },
          { cells: ["56", "President's term is five years"], pyqExampleId: "f6d9771c-8fe3-442f-aa5a-c943263e5bb3" },
          { cells: ["58", "Qualifications for President"], pyqExampleId: "38158097-2aff-48f5-b668-d069006f3bb5" },
          { cells: ["61", "Impeachment of the President"] },
          { cells: ["63", "There shall be a Vice-President"], pyqExampleId: "ca28852d-cbf0-4cc8-a7fe-00e86dc5a837" },
          { cells: ["64", "Vice-President chairs the Rajya Sabha"] },
          { cells: ["66", "Election of the Vice-President"] },
          { cells: ["72", "President's power to pardon"] },
        ],
      },
      pyqExampleId: "ca28852d-cbf0-4cc8-a7fe-00e86dc5a837",
      selfCheckExample: {
        prompt: "Article 58 lists the conditions a person must meet to be elected President of India. What are they?",
        steps: [
          "The person must be a citizen of India and at least 35 years old.",
          "The person must be qualified to be elected a member of the Lok Sabha.",
          "The person must not hold any office of profit under the Union, a state or a local authority.",
        ],
        answer: "Citizen, 35 or older, qualified for the Lok Sabha, and holding no office of profit.",
      },
      practiceSet: [
        { prompt: "Which Article creates the office of President of India?", answer: "Article 52" },
        { prompt: "Who is the ex officio Chairman of the Rajya Sabha?", answer: "The Vice-President of India" },
        { prompt: "Under which Article can the President grant a pardon?", answer: "Article 72" },
        { prompt: "For how many years does the Vice-President of India hold office?", answer: "Five years (Article 67)" },
        { prompt: "Membership of which House must a candidate for Vice-President be qualified for?", answer: "The Rajya Sabha" },
      ],
      traps: [
        {
          title: "Article 52 is the President, Article 63 the Vice-President",
          body: "**Article 52** creates the office of **President** and **Article 63** that of **Vice-President**. Articles 62 and 68 are only about when an election to fill a vacancy is held.",
        },
        {
          title: "An office of profit rules a candidate out",
          body: "Holding an **office of profit** is a **disqualification** for President, not a qualification. A statement that says the candidate must hold one is false.",
        },
        {
          title: "Lok Sabha for the President, Rajya Sabha for the Vice-President",
          body: "A presidential candidate must be qualified for the **Lok Sabha**; a vice-presidential candidate for the **Rajya Sabha**, the House the Vice-President chairs.",
        },
        {
          title: "Nominated members do not vote for the President",
          body: "Only the **elected** members of Parliament and the state Assemblies elect the **President**. The **Vice-President** is elected by **all** members of both Houses, nominated ones included.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslpgsex-ministers",
      name: "Ministers and Governors",
      intuition:
        "The Union and the states copy each other. The President works on the advice of the Union ministers, and the Governor on the advice of the state ministers, and the same time limits apply at both levels.",
      definition:
        "The Union Council of Ministers:\n" +
        "- **Article 74**: a Council of Ministers with the **Prime Minister** at its head aids and advises the President.\n" +
        "- **Article 75(1)**: the President appoints the Prime Minister, and the other ministers on the Prime Minister's advice.\n" +
        "- **Article 75(1A)**: the total number of ministers may not exceed **15%** of the Lok Sabha's strength.\n" +
        "- **Article 75(3)**: the Council is collectively responsible to the **Lok Sabha**.\n" +
        "- **Article 75(5)**: a minister who is not a member of either House for **six consecutive months** stops being a minister at the end of that period.\n\n" +
        "The Governor:\n" +
        "- **Article 153**: there shall be a Governor for each state. **Article 155**: appointed by the **President**.\n" +
        "- **Article 156**: holds office during the pleasure of the President, for a term of **five years**. **Article 157**: a citizen, at least **35** years old.\n" +
        "- **Article 161**: power to pardon. **Article 163**: the state Council of Ministers aids and advises the Governor. **Article 164**: the Governor appoints the **Chief Minister**, and the six-month rule applies to state ministers too.\n" +
        "- Governors change in reshuffles: in **February 2023** Shiv Pratap Shukla was appointed Governor of **Himachal Pradesh**.",
      table: {
        columns: ["Article", "Rule"],
        rows: [
          { cells: ["74", "Ministers aid and advise the President"] },
          { cells: ["75(1A)", "Ministers at most 15% of the Lok Sabha"] },
          { cells: ["75(3)", "Collectively responsible to the Lok Sabha"] },
          { cells: ["75(5)", "Six consecutive months without a seat"], pyqExampleId: "64365d7b-9e87-460a-9231-41d85e90881a" },
          { cells: ["155", "President appoints the Governor"], pyqExampleId: "20a165f3-4ba8-436a-ba8d-6352200b331a" },
          { cells: ["156", "Governor serves at the President's pleasure"] },
          { cells: ["161", "Governor's power to pardon"] },
          { cells: ["164", "Governor appoints the Chief Minister"] },
        ],
      },
      pyqExampleId: "64365d7b-9e87-460a-9231-41d85e90881a",
      selfCheckExample: {
        prompt: "Who appoints the Governor of a state, under which Article, and for how long does the Governor normally serve?",
        steps: [
          "Article 155: the President appoints the Governor.",
          "Article 156: the Governor holds office during the President's pleasure, for a term of five years.",
        ],
        answer: "The President, under Article 155, for a five-year term held at the President's pleasure.",
      },
      practiceSet: [
        { prompt: "At most what share of the Lok Sabha's strength may the Union Council of Ministers be?", answer: "15%" },
        { prompt: "To which House is the Union Council of Ministers collectively responsible?", answer: "The Lok Sabha" },
        { prompt: "What is the minimum age to be appointed Governor of a state?", answer: "35 years" },
        { prompt: "Who appoints the Chief Minister of a state?", answer: "The Governor" },
        { prompt: "Which Article gives the Governor the power to pardon?", answer: "Article 161" },
      ],
      traps: [
        {
          title: "The limit is six consecutive months",
          body: "A minister without a seat in Parliament may serve for **six consecutive months**, not three or twelve. A state minister without a seat in the state legislature gets the same six months.",
        },
        {
          title: "A Governor is appointed, not elected",
          body: "The **President** appoints the Governor under **Article 155**. No House votes on it, and the Governor serves at the President's **pleasure**.",
        },
        {
          title: "Responsible to the Lok Sabha only",
          body: "The Union Council of Ministers is collectively responsible to the **Lok Sabha**, the elected House. It is not answerable in the same way to the Rajya Sabha.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslpgsex-parliament",
      name: "Sessions, Money Bills and committees",
      intuition:
        "Parliament questions ask a gap, a time limit or an Article. The money Articles sit in a row from 109 to 117, so learn them as a short list and the decoys sort themselves out.",
      definition:
        "- **Article 79**: Parliament is the **President** and the two Houses, the **Rajya Sabha** and the **Lok Sabha**.\n" +
        "- **Article 80**: the Rajya Sabha has at most **250** members, **12** of them nominated by the President. **Article 83**: it is never dissolved; **one-third** of its members retire every second year. The Lok Sabha runs for **five years** unless dissolved sooner.\n" +
        "- **Article 85**: the President summons each House, and **six months** may not pass between the last sitting of one session and the first sitting of the next. So Parliament meets at least twice a year.\n" +
        "- **Article 110** defines a **Money Bill**, and the **Speaker** of the Lok Sabha decides whether a Bill is one. It is introduced only in the **Lok Sabha**.\n" +
        "- **Article 109**: the Rajya Sabha must return a Money Bill within **14 days**, with or without recommendations, which the Lok Sabha may reject. If it does not, the Bill is deemed passed.\n" +
        "- **Article 112**: the **Annual Financial Statement** (the Budget). **Article 117**: Financial Bills. **Article 108**: a joint sitting, which is never held on a Money Bill.\n" +
        "- Committees: the **Estimates Committee** has **30** members, all from the **Lok Sabha**, and its chairperson is appointed by the **Speaker**. In the 18th Lok Sabha it was chaired by **Sanjay Jaiswal** (2024-25 and 2025-26). The **Public Accounts Committee** has **22** members (15 from the Lok Sabha, 7 from the Rajya Sabha).",
      table: {
        columns: ["Rule", "Fact"],
        rows: [
          { cells: ["Longest gap between sessions", "Six months (Article 85)"], pyqExampleId: "0b6445b0-bdf1-49a5-9e8e-913e14071bde" },
          { cells: ["Money Bill defined", "Article 110"], pyqExampleId: "eff4643d-d16f-432f-9030-1b6d0aa44762" },
          { cells: ["Rajya Sabha must return a Money Bill", "Within 14 days (Article 109)"], pyqExampleId: "f84760b7-6ffe-4398-86f7-a0f0e1ea8e2c" },
          { cells: ["Who certifies a Money Bill", "Speaker of the Lok Sabha"] },
          { cells: ["Budget", "Annual Financial Statement (Article 112)"] },
          { cells: ["Estimates Committee", "30 members, all from the Lok Sabha"], pyqExampleId: "035ee815-b81d-4976-865e-45e4bca30a29" },
          { cells: ["Public Accounts Committee", "22 members, 15 plus 7"] },
          { cells: ["Members nominated to the Rajya Sabha", "12"] },
        ],
      },
      pyqExampleId: "f84760b7-6ffe-4398-86f7-a0f0e1ea8e2c",
      selfCheckExample: {
        prompt: "A Bill is sent to the Rajya Sabha and nobody is sure whether it is a Money Bill. Who decides, and in which House can a Money Bill be introduced?",
        steps: [
          "Article 110 leaves the question to the Speaker of the Lok Sabha, whose decision is final.",
          "A Money Bill can be introduced only in the Lok Sabha.",
        ],
        answer: "The Speaker of the Lok Sabha decides; it is introduced only in the Lok Sabha.",
      },
      practiceSet: [
        { prompt: "What does Article 112 of the Constitution call the Union Budget?", answer: "The Annual Financial Statement" },
        { prompt: "How many members does the Estimates Committee have, and from which House do they come?", answer: "30, all from the Lok Sabha" },
        { prompt: "What fraction of the Rajya Sabha's members retires every second year?", answer: "One-third" },
        { prompt: "How many members can the President nominate to the Rajya Sabha?", answer: "12" },
        { prompt: "Which Article provides for a joint sitting of the two Houses?", answer: "Article 108" },
      ],
      traps: [
        {
          title: "Fourteen days, not a month",
          body: "The Rajya Sabha has **14 days** to return a Money Bill. It can only make **recommendations**, and the Lok Sabha is free to reject them.",
        },
        {
          title: "Article 110 defines, Article 109 is the procedure",
          body: "**Article 110** says what a Money Bill is. **Article 109** sets the special procedure, and **Article 117** covers Financial Bills, which are a different thing.",
        },
        {
          title: "No joint sitting on a Money Bill",
          body: "A deadlock on an ordinary Bill can go to a joint sitting under Article 108. A **Money Bill** never needs one, because the Lok Sabha's view wins after 14 days.",
        },
        {
          title: "The Estimates Committee is a Lok Sabha committee",
          body: "All 30 members of the **Estimates Committee** come from the **Lok Sabha**. The **Public Accounts Committee** has members from **both** Houses.",
        },
      ],
    },
  ],
};
