import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_PGS_UNION_NOTE: SubtopicNote = {
  subtopicName: "Union Executive and Constitutional Bodies",
  title: "Union Executive and Constitutional Bodies",
  oneLineDefinition:
    "What the President can and cannot do, the three kinds of veto, the Council of Ministers under Articles 74 and 75, and the bodies the Constitution itself creates, such as the Election Commission and the Finance Commission.",
  whyItMatters:
    "Seventeen questions in the bank come from this page, spread over 14 different shifts, and 13 of them are EASY. RRB asks it in two ways: it names an Article and wants the power, or it names a power and wants the office that holds it. Both are one-line recall once the tables below are learnt.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrupgsun-powers",
      name: "Powers of the President",
      intuition:
        "The President is the formal head of the Union. Every big executive act carries his name, but he acts on the advice of the ministers. So RRB tests the list of things done in his name, and the few things that look like his job but belong to someone else.",
      definition:
        "Learn the President's Articles as a short chain:\n" +
        "- **Art 52**: there shall be a President. **Art 53**: the executive power of the Union is vested in him.\n" +
        "- **Art 60**: his oath, taken before the **Chief Justice of India**, is to **preserve, protect and defend** the Constitution and the law.\n" +
        "- **Art 72**: he can grant **pardons, reprieves, respites and remissions** of punishment.\n" +
        "- **Art 75**: he appoints the **Prime Minister**, and the other ministers on the Prime Minister's advice.\n" +
        "- **Art 85**: he **summons and prorogues** both Houses and can **dissolve the Lok Sabha**.\n" +
        "- **Art 123**: he can issue **ordinances** when Parliament is not in session.\n\n" +
        "What he does **not** do: he does not preside over the Rajya Sabha. The **Vice-President** is its ex officio Chairman (**Art 64**).",
      table: {
        columns: ["Article", "Power or duty of the President"],
        rows: [
          { cells: ["53", "Executive power of the Union vests in him"] },
          { cells: ["60", "Oath to preserve, protect and defend the Constitution"], pyqExampleId: "5e787046-4b44-4360-b5a9-c26e3a613492" },
          { cells: ["72", "Pardons, reprieves, respites and remissions"], pyqExampleId: "1ea78751-2cd3-4c2a-9123-6297b0a44c1f" },
          { cells: ["75", "Appoints the Prime Minister and, on his advice, other ministers"] },
          { cells: ["85", "Summons and prorogues Parliament, dissolves the Lok Sabha"] },
          { cells: ["123", "Issues ordinances during a recess of Parliament"] },
        ],
      },
      pyqExampleId: "774a702b-06b9-4ae0-bbea-89fcbbd3d625",
      selfCheckExample: {
        prompt: "A list reads: (1) commuting a death sentence, (2) chairing a sitting of the Rajya Sabha, (3) issuing an ordinance in a recess. Which item is not a power of the President, and who does it?",
        steps: [
          "Commuting a sentence is a remission or pardon under Article 72, so it is the President's.",
          "An ordinance in a recess is Article 123, also the President's.",
          "The Rajya Sabha is chaired by its ex officio Chairman, the Vice-President (Article 64).",
        ],
        answer: "Item 2. The Vice-President chairs the Rajya Sabha.",
      },
      practiceSet: [
        { prompt: "Before whom does the President of India take his oath of office?", answer: "The Chief Justice of India (Article 60)" },
        { prompt: "Which Article vests the executive power of the Union in the President?", answer: "Article 53" },
        { prompt: "Which Article lets the President summon and prorogue the Houses of Parliament?", answer: "Article 85" },
        { prompt: "Which Article gives the President the power to issue ordinances?", answer: "Article 123" },
      ],
      traps: [
        {
          title: "Article 72 is pardons; Article 74 is advice",
          body: "The pardoning power sits in **Article 72**. **Article 74** is the Council of Ministers that advises the President, and **Article 75** is the appointment of ministers. Options often place these three side by side.",
        },
        {
          title: "The President does not run the Rajya Sabha",
          body: "Summoning and proroguing Parliament is the President's job, but the person who **presides** over the Rajya Sabha is the **Vice-President**, its ex officio Chairman.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupgsun-veto",
      name: "The President's vetoes",
      intuition:
        "When Parliament sends a Bill, the President has three ways to say no, and each has its own name. The names describe what happens to the Bill: it dies, it goes back once, or it simply waits on his desk.",
      definition:
        "Article 111 deals with the President's assent to Bills. The three vetoes:\n" +
        "- **Absolute veto**: he withholds assent and the Bill ends.\n" +
        "- **Suspensive veto**: he returns an ordinary Bill for reconsideration, **only once**. If Parliament passes it again, with or without changes, he must sign.\n" +
        "- **Pocket veto**: he does nothing at all. Article 111 sets **no time limit**, so the Bill stays pending. President **Zail Singh** used it on the **Indian Post Office (Amendment) Bill, 1986**.\n\n" +
        "Limits: a **Money Bill** cannot be returned for reconsideration, and a **Constitution Amendment Bill** must be signed (24th Amendment, 1971).",
      table: {
        columns: ["Veto", "What the President does", "Remember"],
        rows: [
          { cells: ["Absolute", "Withholds assent", "The Bill does not become law"] },
          { cells: ["Suspensive", "Returns the Bill once", "Not allowed for a Money Bill"], pyqExampleId: "7f3f70b3-8c44-4bdf-850b-ba1451b70aa5" },
          { cells: ["Pocket", "Keeps the Bill pending", "No time limit in Article 111; Zail Singh, 1986"] },
        ],
      },
      pyqExampleId: "477e591f-0b5b-464c-bfae-c1aa16f2d526",
      selfCheckExample: {
        prompt: "Parliament passes an ordinary Bill. The President sends it back with a note, and both Houses pass it again unchanged. Can he send it back a second time?",
        steps: [
          "Sending a Bill back is the suspensive veto under Article 111.",
          "It can be used only once for a Bill.",
          "After the second passage the President must give his assent.",
        ],
        answer: "No. He must now sign it.",
      },
      practiceSet: [
        { prompt: "What is the President's veto called when he withholds assent and the Bill ends?", answer: "The absolute veto" },
        { prompt: "Which President used the pocket veto on the Indian Post Office (Amendment) Bill, 1986?", answer: "Zail Singh" },
        { prompt: "Can the President return a Money Bill to Parliament for reconsideration?", answer: "No" },
        { prompt: "Which Article of the Constitution deals with the President's assent to Bills?", answer: "Article 111" },
      ],
      traps: [
        {
          title: "Returning a Bill is the suspensive veto, not the pocket veto",
          body: "If the President **sends the Bill back**, it is the **suspensive** veto. The **pocket** veto means he neither signs, rejects nor returns it.",
        },
        {
          title: "Once, not twice",
          body: "An ordinary Bill can be returned for reconsideration **only once**. After Parliament passes it again, assent is compulsory.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupgsun-ministers",
      name: "Council of Ministers",
      intuition:
        "The President is the head of the executive, but the Prime Minister is the head of the team that actually governs. Articles 74 and 75 set up that team, and Article 74 also shields its advice from the courts.",
      definition:
        "The Articles:\n" +
        "- **Art 74(1)**: a **Council of Ministers** with the **Prime Minister at its head** aids and advises the President.\n" +
        "- **Art 74(2)**: no court may inquire **whether any advice, or what advice**, the ministers gave the President.\n" +
        "- **Art 75**: the President appoints the Prime Minister, and other ministers on his advice. **Art 75(1A)** (91st Amendment, 2003) caps the Council at **15%** of the Lok Sabha's total strength.\n" +
        "- **Art 78**: the Prime Minister must keep the President informed of the Council's decisions.",
      table: {
        columns: ["Article", "What it says"],
        rows: [
          { cells: ["74(1)", "Council of Ministers, headed by the Prime Minister, advises the President"], pyqExampleId: "c62ec5bf-1dcb-410f-a1f0-859daf34f245" },
          { cells: ["74(2)", "Advice given to the President cannot be inquired into in any court"] },
          { cells: ["75(1A)", "Council of Ministers capped at 15% of the Lok Sabha"] },
          { cells: ["78", "Prime Minister keeps the President informed"] },
        ],
      },
      pyqExampleId: "c598f4ad-c44b-4c39-80f8-05a78fdf6e22",
      selfCheckExample: {
        prompt: "The Lok Sabha has 543 members. What is the largest Council of Ministers the Constitution allows, counting the Prime Minister?",
        steps: [
          "Article 75(1A) caps the Council at 15% of the total strength of the Lok Sabha.",
          "15% of 543 is 81.45.",
          "The number of ministers must not exceed this, so the most is 81.",
        ],
        answer: "81 ministers, including the Prime Minister.",
      },
      practiceSet: [
        { prompt: "Who is the head of the Union Council of Ministers?", answer: "The Prime Minister" },
        { prompt: "Which Article requires the Prime Minister to keep the President informed of decisions?", answer: "Article 78" },
        { prompt: "Which amendment capped the size of the Council of Ministers at 15%?", answer: "The 91st Amendment, 2003" },
      ],
      traps: [
        {
          title: "Head of the executive is not head of the Council",
          body: "The **President** heads the Union executive. The **Prime Minister** heads the Council of Ministers. A question on the Council wants the Prime Minister.",
        },
        {
          title: "The court bar is in Article 74, not Article 78",
          body: "The rule that courts cannot ask what advice was given is **Article 74(2)**. Article 78 is about the Prime Minister informing the President.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupgsun-bodies",
      name: "Bodies and officers the Constitution creates",
      intuition:
        "A body named in the Constitution is a constitutional body; one made by an ordinary Act of Parliament is a statutory body; one made by a Cabinet order is neither. RRB asks which kind a body is, which Article creates it, and who appoints or removes its members.",
      definition:
        "The ones RRB asks about:\n" +
        "- **Election Commission** (**Art 324**): a **constitutional** body that runs elections to Parliament, the State legislatures and the offices of President and Vice-President.\n" +
        "- **Finance Commission** (**Art 280**): set up by the President **every five years** or earlier. It recommends how taxes are shared and, under **Art 280(3)(b)**, the principles for **grants-in-aid** to States from the Consolidated Fund of India.\n" +
        "- **State Public Service Commission**: members are **appointed by the Governor** (Art 316) but **removed only by the President** (Art 317).\n" +
        "- **Attorney General of India** (**Art 76**): the Union's top law officer, appointed by the President. A State's is the **Advocate General** (Art 165).\n" +
        "- **Special Officer for Linguistic Minorities** (**Art 350B**): added by the **7th Amendment, 1956**, appointed by the President.\n\n" +
        "Not constitutional: the old **Planning Commission** and **NITI Aayog** (set up in 2015) were created by Cabinet resolutions.",
      table: {
        columns: ["Body or officer", "Article", "Key fact"],
        rows: [
          { cells: ["Election Commission", "324", "Constitutional body that conducts elections"], pyqExampleId: "11a2f07c-796f-4c61-bb29-4bc3d3eba697" },
          { cells: ["Finance Commission", "280", "Every five years; grants-in-aid principles"], pyqExampleId: "302c907d-f9c3-458e-a072-d40cdfc5170f" },
          { cells: ["State PSC members", "316 and 317", "Governor appoints, President removes"], pyqExampleId: "7aa8c37c-2152-49a2-9481-bbce20d809ea" },
          { cells: ["Attorney General", "76", "Highest law officer of the Union"], pyqExampleId: "9ba940dd-68ae-4f8f-aab7-3bb6a03578a5" },
          { cells: ["Advocate General", "165", "Highest law officer of a State"] },
          { cells: ["Special Officer for Linguistic Minorities", "350B", "Added by the 7th Amendment, 1956"], pyqExampleId: "05cd6229-6c9b-404c-bb60-3f2afc364e2a" },
        ],
      },
      pyqExampleId: "e13f707e-ffa8-4904-b259-8bf52c612c5f",
      selfCheckExample: {
        prompt: "A member of the Maharashtra Public Service Commission is accused of misbehaviour. Who appointed him, and who alone can remove him?",
        steps: [
          "Members of a State Public Service Commission are appointed by the Governor of that State (Article 316).",
          "Removal is reserved for the President (Article 317). The Governor may only suspend the member while the matter is decided.",
        ],
        answer: "The Governor of Maharashtra appointed him; only the President can remove him.",
      },
      practiceSet: [
        { prompt: "Which Article provides for the Attorney General of India?", answer: "Article 76" },
        { prompt: "How often must the President set up a Finance Commission?", answer: "Every five years, or earlier if needed" },
        { prompt: "Which amendment added Article 350B on the Special Officer for Linguistic Minorities?", answer: "The 7th Amendment, 1956" },
        { prompt: "Is NITI Aayog a constitutional body?", answer: "No. It was set up by a Cabinet resolution in 2015" },
        { prompt: "Who is the highest law officer of a State?", answer: "The Advocate General (Article 165)" },
      ],
      traps: [
        {
          title: "A State PSC member is not removed by the Governor",
          body: "The **Governor appoints** a State PSC member, but only the **President** can remove one. The Governor can only suspend.",
        },
        {
          title: "NITI Aayog is not the Finance Commission",
          body: "Grants-in-aid principles under the Constitution come from the **Finance Commission** (Article 280). NITI Aayog and the Planning Commission were never constitutional bodies.",
        },
        {
          title: "Article 350B, not 338A",
          body: "The Special Officer for Linguistic Minorities is **Article 350B**. **Article 338A** is the National Commission for Scheduled Tribes.",
        },
      ],
    },
  ],
};
