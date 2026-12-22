import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_PGS_EXECUTIVE_NOTE: SubtopicNote = {
  subtopicName: "Union and State Executive",
  title: "Union and State Executive",
  oneLineDefinition:
    "The President and Vice-President by Article, the Prime Minister and the three ranks of the Council of Ministers, and the Governor with the State Council of Ministers, including the 2025 ruling on Bills.",
  whyItMatters:
    "Fourteen questions in the bank, the biggest page of the chapter. RRB mixes plain Article questions with statement questions about ministers and Governors, and two of them name the person who held a Governor's post, so learn those with their years.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbpgsex-president",
      name: "President and Vice-President",
      intuition:
        "Part V opens with the head of the Union, and his Articles follow a story: the office, the election, the qualifications, the removal and the powers. The Vice-President's four Articles come straight after, in the same order.",
      definition:
        "The President:\n" +
        "- **Art 52** creates the office; **Art 54**: elected by the elected members of both Houses of Parliament and of the State Legislative Assemblies.\n" +
        "- **Art 58**: a citizen of at least **35 years**, qualified to be a Lok Sabha member.\n" +
        "- **Art 61**: impeachment for **violation of the Constitution**. The charge may be brought in **either House**; the other House investigates it, and each House must pass it by **two-thirds of its total membership**.\n" +
        "- **Art 72**: power to pardon. **Art 341** and **Art 342**: he notifies the lists of **Scheduled Castes** and **Scheduled Tribes** of each State and Union Territory.\n\n" +
        "The Vice-President: **Art 63** creates the office, **Art 64** makes him **ex officio Chairman of the Rajya Sabha**, **Art 65** lets him act as President during a vacancy or absence, and **Art 66** is his election, by an electoral college of **all members of both Houses of Parliament** (nominated members included, State Assemblies left out).",
      table: {
        columns: ["Article", "Subject"],
        rows: [
          { cells: ["52", "There shall be a President of India"] },
          { cells: ["54", "Election of the President"] },
          { cells: ["58", "Qualifications for the President"] },
          { cells: ["61", "Impeachment of the President"], pyqExampleId: "1e6cb2e8-8b07-42bb-b43b-5cbc14a5195d" },
          { cells: ["63 to 66", "The Vice-President: office, Rajya Sabha chair, acting President, election"], pyqExampleId: "648a9d76-c231-41c1-8982-fe1b615ef890" },
          { cells: ["72", "Power to grant pardons"] },
          { cells: ["341", "Scheduled Castes notified by the President"], pyqExampleId: "08c26747-54d4-46b6-b994-e7d51061144f" },
          { cells: ["342", "Scheduled Tribes notified by the President"] },
        ],
      },
      pyqExampleId: "648a9d76-c231-41c1-8982-fe1b615ef890",
      selfCheckExample: {
        prompt: "A charge to impeach the President is brought in the Rajya Sabha. Which House investigates it, and what majority must each House give?",
        steps: [
          "Under Article 61 the House that did not bring the charge investigates it, so here the Lok Sabha.",
          "Each House must pass the resolution by two-thirds of its total membership.",
        ],
        answer: "The Lok Sabha investigates; two-thirds of the total membership in each House.",
      },
      practiceSet: [
        { prompt: "Which Article lets the President notify the Scheduled Tribes of a State?", answer: "Article 342" },
        { prompt: "What is the minimum age to be elected President of India?", answer: "35 years" },
        { prompt: "Which Article gives the President the power to grant pardons?", answer: "Article 72" },
        { prompt: "Who elects the Vice-President of India?", answer: "An electoral college of all members of both Houses of Parliament" },
        { prompt: "On what ground can the President be impeached?", answer: "Violation of the Constitution" },
      ],
      traps: [
        {
          title: "341 for Castes, 342 for Tribes",
          body: "**Article 341** is the **Scheduled Castes** list and **Article 342** the **Scheduled Tribes** list. Both are notified by the **President**, not by Parliament or a Governor.",
        },
        {
          title: "State Assemblies do not vote for the Vice-President",
          body: "The **President's** electoral college includes the elected members of the **State Assemblies**. The **Vice-President's** does not: only the members of the **two Houses of Parliament** vote, nominated members included.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpgsex-ministers",
      name: "Prime Minister and Council of Ministers",
      intuition:
        "The President acts on the advice of a team of ministers led by the Prime Minister. The team has three ranks, and only the top rank forms the Cabinet, the body where the real decisions are taken.",
      definition:
        "The rules:\n" +
        "- **Art 74**: a Council of Ministers headed by the Prime Minister aids and advises the President.\n" +
        "- **Art 75**: the President appoints the Prime Minister, and the other ministers on the Prime Minister's advice. He administers their **oaths of office and secrecy**. The Council is **collectively responsible to the Lok Sabha**.\n" +
        "- The whole Council, Prime Minister included, may not be more than **15 percent** of the Lok Sabha (the **91st Amendment, 2003**).\n" +
        "- Ministers hold office during the President's pleasure, but in practice a Prime Minister who keeps a **Lok Sabha majority** cannot be dismissed. One who **loses** it must resign or may be dismissed.\n" +
        "- The **Cabinet** is the supreme decision-making body of the executive. **Cabinet committees** split its work: the Prime Minister chairs most of them (Appointments, Economic Affairs, Political Affairs, Security, Investment and Growth), but not **Parliamentary Affairs** or **Accommodation**, which other senior ministers chair.",
      table: {
        columns: ["Rank", "What the minister does"],
        rows: [
          { cells: ["Cabinet Minister", "Heads a major ministry such as Home, Defence or Finance and sits in the Cabinet"], pyqExampleId: "f600e7cc-f3c9-47ac-a770-e0377588dba7" },
          { cells: ["Minister of State with independent charge", "Runs a ministry alone, with no Cabinet Minister above; joins a Cabinet meeting only when invited"], pyqExampleId: "46adcc9a-2561-4cd5-b178-b4efb5f0240a" },
          { cells: ["Minister of State", "Works under a Cabinet Minister in the same ministry"] },
          { cells: ["Deputy Minister", "The third rank; helps the senior ministers and is not in the Cabinet"], pyqExampleId: "be8c69a6-63c8-41b7-838d-896fbb340326" },
        ],
      },
      pyqExampleId: "92cff055-7a02-4ec8-8513-87f3b4d0a261",
      selfCheckExample: {
        prompt: "A Minister of State with independent charge of a ministry wants to attend a Cabinet meeting. When may she do so?",
        steps: [
          "A Minister of State, even with independent charge, is not a member of the Cabinet.",
          "She attends only when invited, for a matter of her own ministry.",
        ],
        answer: "Only when she is invited, on a matter concerning her ministry.",
      },
      practiceSet: [
        { prompt: "To which House is the Union Council of Ministers collectively responsible?", answer: "The Lok Sabha" },
        { prompt: "What is the largest the Union Council of Ministers may be, as a share of the Lok Sabha?", answer: "15 percent, the Prime Minister included" },
        { prompt: "Which amendment set the 15 percent limit on the Council of Ministers?", answer: "The 91st Amendment, 2003" },
        { prompt: "Who chairs the Cabinet Committee on Security?", answer: "The Prime Minister" },
        { prompt: "Which rank of Union minister comes below a Minister of State?", answer: "Deputy Minister" },
      ],
      traps: [
        {
          title: "Responsible to the Lok Sabha only",
          body: "Collective responsibility runs to the **Lok Sabha**. A vote in the **Rajya Sabha** cannot bring a government down.",
        },
        {
          title: "Council of Ministers is bigger than the Cabinet",
          body: "The **Council of Ministers** has all three ranks. The **Cabinet** is only its **Cabinet Ministers**, a much smaller group.",
        },
        {
          title: "The Prime Minister does not chair Parliamentary Affairs",
          body: "The Prime Minister chairs the committees on **Appointments**, **Economic Affairs**, **Political Affairs**, **Security** and **Investment and Growth**. The committees on **Parliamentary Affairs** and on **Accommodation** have other senior ministers as chairmen.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpgsex-governor",
      name: "Governor and the State Council of Ministers",
      intuition:
        "A State copies the Union: the Governor plays the President's part and the Chief Minister the Prime Minister's. Their Articles run from 153 to 167, in the same order as the Union ones.",
      definition:
        "The Articles:\n" +
        "- **Art 153**: a Governor for each State. **Art 155**: appointed by the **President**. **Art 157**: a citizen of at least **35 years**.\n" +
        "- **Art 156**: holds office during the **President's pleasure**, may resign by writing to the President, and otherwise serves **five years**.\n" +
        "- **Art 163**: a Council of Ministers headed by the **Chief Minister** aids and advises the Governor, except where he acts in his discretion.\n" +
        "- **Art 164**: the Governor appoints the Chief Minister and, on his advice, the other ministers; under **164(3)** he gives them their oaths. **Art 165**: the **Advocate-General**. **Art 167**: the Chief Minister must tell the Governor every decision of the Council.\n" +
        "- **Art 200**: on a State Bill the Governor may assent, withhold assent, return it or reserve it for the President. In **April 2025** (State of Tamil Nadu v. Governor of Tamil Nadu) the Supreme Court held that he must act within a reasonable time: a Governor has **no pocket veto**.\n\n" +
        "People asked by name: **Thawar Chand Gehlot** became the **19th Governor of Karnataka** in **July 2021**. **C. P. Radhakrishnan** was Governor of **Jharkhand** from February 2023 to July 2024, became Governor of **Maharashtra** on 31 July 2024, and left that post on being elected **Vice-President** in September 2025.",
      table: {
        columns: ["Article", "Subject"],
        rows: [
          { cells: ["155", "Appointment of the Governor by the President"] },
          { cells: ["156", "Term of office of the Governor"], pyqExampleId: "d4523b9a-567d-4ee7-9cf7-6fa9cda06dfe" },
          { cells: ["157", "Qualifications for Governor"] },
          { cells: ["163", "Council of Ministers to aid and advise the Governor"] },
          { cells: ["165", "Advocate-General for the State"] },
          { cells: ["167", "Duties of the Chief Minister towards the Governor"] },
          { cells: ["200", "Governor's assent to Bills"], pyqExampleId: "d7f8b183-259a-4d73-a928-d7f22c75142d" },
        ],
      },
      pyqExampleId: "d4523b9a-567d-4ee7-9cf7-6fa9cda06dfe",
      selfCheckExample: {
        prompt: "Under which Article and clause does a Governor give State ministers their oaths of office and secrecy?",
        steps: [
          "Article 164 deals with the Chief Minister and the other ministers.",
          "Its clause (3) has the Governor administer their oaths.",
        ],
        answer: "Article 164(3).",
      },
      practiceSet: [
        { prompt: "Who appoints the Governor of a State?", answer: "The President" },
        { prompt: "What is the minimum age to be appointed Governor of a State?", answer: "35 years" },
        { prompt: "Which Article creates the post of Advocate-General of a State?", answer: "Article 165" },
        { prompt: "In which year did the Supreme Court rule, in the Tamil Nadu case, that a Governor has no pocket veto?", answer: "2025" },
        { prompt: "Who became the 19th Governor of Karnataka in July 2021?", answer: "Thawar Chand Gehlot" },
      ],
      traps: [
        {
          title: "Article 165 is the Advocate-General",
          body: "**Article 165** is the State's **Advocate-General**. The oath to ministers is in **Article 164(3)**, and the Governor's own oath in Article 159.",
        },
        {
          title: "Five years is the outer limit, not a guarantee",
          body: "A Governor serves **during the President's pleasure** (Article 156), so he can be removed before five years end. He resigns by writing to the **President**.",
        },
        {
          title: "Check the year before calling a Governor current",
          body: "**C. P. Radhakrishnan** left the Maharashtra post on becoming **Vice-President** in **September 2025**. A question set earlier may still call him Governor.",
        },
      ],
    },
  ],
};
