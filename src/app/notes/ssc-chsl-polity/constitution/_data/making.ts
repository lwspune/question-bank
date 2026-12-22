import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_PCO_MAKING_NOTE: SubtopicNote = {
  subtopicName: "Making and Features of the Constitution",
  title: "Making and Features of the Constitution",
  oneLineDefinition:
    "Who did what in the Constituent Assembly, which country gave which feature, what the Preamble's words mean, and what the Schedules and the citizenship Articles hold.",
  whyItMatters:
    "Nine questions in the bank: six from the 2024 shifts and three from the 2025 shifts, seven of them EASY. Five ask about a Preamble word, a Schedule or the citizenship Articles, three ask where a feature was borrowed from, and one asks who advised the Assembly. Each is one fact, so these are the fastest marks in Polity.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslpcoma-assembly",
      name: "The Constituent Assembly",
      intuition:
        "Assembly questions nearly always ask who held which job. Four or five names cover them, and SSC offers the others as decoys, so tie each person to exactly one role.",
      definition:
        "The Assembly was formed in 1946 under the **Cabinet Mission Plan**. Its people and dates:\n" +
        "- **9 December 1946**: the first sitting, chaired by the oldest member, **Sachchidananda Sinha**, as temporary President.\n" +
        "- **11 December 1946**: **Dr. Rajendra Prasad** was elected the Assembly's permanent **President**.\n" +
        "- **13 December 1946**: **Jawaharlal Nehru** moved the **Objectives Resolution**, the idea behind the Preamble.\n" +
        "- **Sir B. N. Rau**, the **Constitutional Advisor**, prepared the first draft.\n" +
        "- **29 August 1947**: the **Drafting Committee** was set up with **Dr. B. R. Ambedkar** as its chairman.\n" +
        "- The Constitution was adopted on **26 November 1949** and came into force on **26 January 1950**.",
      table: {
        columns: ["Person or date", "Role"],
        rows: [
          { cells: ["Sachchidananda Sinha", "Temporary President at the first sitting"] },
          { cells: ["Dr. Rajendra Prasad", "President of the Assembly"] },
          { cells: ["Sir B. N. Rau", "Constitutional Advisor; first draft"], pyqExampleId: "8d9454ac-6c38-4b13-a501-9788c442efc9" },
          { cells: ["Dr. B. R. Ambedkar", "Chairman of the Drafting Committee"] },
          { cells: ["Jawaharlal Nehru", "Moved the Objectives Resolution"] },
          { cells: ["26 November 1949", "Constitution adopted (Constitution Day)"] },
          { cells: ["26 January 1950", "Constitution in force (Republic Day)"] },
        ],
      },
      pyqExampleId: "8d9454ac-6c38-4b13-a501-9788c442efc9",
      selfCheckExample: {
        prompt: "The Constituent Assembly had a temporary President at its first sitting and a permanent one elected two days later. Name both.",
        steps: [
          "The first sitting, on 9 December 1946, was chaired by the oldest member, Sachchidananda Sinha.",
          "On 11 December 1946 the Assembly elected Dr. Rajendra Prasad as its permanent President.",
        ],
        answer: "Sachchidananda Sinha (temporary) and Dr. Rajendra Prasad (permanent).",
      },
      practiceSet: [
        { prompt: "Who chaired the Drafting Committee of the Constituent Assembly?", answer: "Dr. B. R. Ambedkar" },
        { prompt: "Who moved the Objectives Resolution in the Constituent Assembly?", answer: "Jawaharlal Nehru, on 13 December 1946" },
        { prompt: "Under which 1946 plan was the Constituent Assembly of India formed?", answer: "The Cabinet Mission Plan" },
        { prompt: "On which date did the Constitution of India come into force?", answer: "26 January 1950" },
        { prompt: "Which day of the year is observed as Constitution Day in India?", answer: "26 November, the day the Constitution was adopted in 1949" },
      ],
      traps: [
        {
          title: "The advisor is not the chairman",
          body: "**B. N. Rau** advised the Assembly and wrote the first draft. **B. R. Ambedkar** chaired the Drafting Committee that worked on it. A question on the Constitutional Advisor wants Rau.",
        },
        {
          title: "Prasad presided, Nehru moved the resolution",
          body: "**Rajendra Prasad** was the President of the Assembly. **Nehru** moved the Objectives Resolution. Neither of them chaired the Drafting Committee.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslpcoma-borrowed",
      name: "Borrowed features",
      intuition:
        "The makers took ideas that already worked in other constitutions. SSC names a feature and asks the country, or names a country and asks for its feature, so learn every pair in both directions.",
      definition:
        "Where each feature came from:\n" +
        "- **USA**: **Fundamental Rights**, **judicial review**, the independence of the judiciary, impeachment of the President, removal of Supreme Court and High Court judges, the office of Vice-President.\n" +
        "- **Britain**: parliamentary government, the **rule of law**, **single citizenship**, the law-making procedure, the cabinet system.\n" +
        "- **Ireland**: the **Directive Principles**, nomination of members to the Rajya Sabha, the method of electing the President.\n" +
        "- **Australia**: the **Concurrent List**, freedom of trade, commerce and intercourse, the **joint sitting** of the two Houses.\n" +
        "- **Canada**: a federation with a **strong Centre**, residuary powers with the Centre, Governors appointed by the Centre, the **advisory jurisdiction** of the Supreme Court.\n" +
        "- **South Africa**: the **procedure for amending** the Constitution, the election of Rajya Sabha members.\n" +
        "- **USSR**: **Fundamental Duties**. **France**: the republic, and liberty, equality and fraternity.\n" +
        "- **Germany (Weimar)**: suspending Fundamental Rights during an emergency. **Japan**: procedure established by law.",
      table: {
        columns: ["Country", "Features India took"],
        rows: [
          { cells: ["USA", "Fundamental Rights; judicial review; independent judiciary"], pyqExampleId: "765e7a18-ae0f-48be-bf46-bc41d872f060" },
          { cells: ["Britain", "Parliamentary system; rule of law; single citizenship"] },
          { cells: ["Ireland", "Directive Principles; Rajya Sabha nominations"] },
          { cells: ["Australia", "Concurrent List; joint sitting; freedom of trade"], pyqExampleId: "7f0b7887-0503-45f3-94b2-0d1e05462817" },
          { cells: ["Canada", "Strong Centre; residuary powers; advisory jurisdiction"] },
          { cells: ["South Africa", "Amendment procedure; election of Rajya Sabha members"] },
          { cells: ["USSR", "Fundamental Duties"] },
          { cells: ["France", "Republic; liberty, equality, fraternity"] },
          { cells: ["Germany (Weimar)", "Suspension of rights in an emergency"] },
          { cells: ["Japan", "Procedure established by law"] },
        ],
      },
      pyqExampleId: "7f0b7887-0503-45f3-94b2-0d1e05462817",
      selfCheckExample: {
        prompt: "Give the source country of each of these four features: judicial review, single citizenship, Fundamental Duties and the Directive Principles.",
        steps: [
          "Judicial review came from the USA, along with the Fundamental Rights.",
          "Single citizenship came from Britain, with the parliamentary system.",
          "The Fundamental Duties came from the USSR, and the Directive Principles from Ireland.",
        ],
        answer: "USA, Britain, USSR and Ireland, in that order.",
      },
      practiceSet: [
        { prompt: "From which country did India take the procedure for amending its Constitution?", answer: "South Africa" },
        { prompt: "Which country's constitution gave India the idea of a federation with a strong Centre?", answer: "Canada" },
        { prompt: "From which country did India borrow the Fundamental Duties?", answer: "The USSR" },
        { prompt: "Which country gave India the idea of procedure established by law?", answer: "Japan" },
        { prompt: "From which country did India borrow the rule of law?", answer: "Britain" },
      ],
      traps: [
        {
          title: "Rights from the USA, Duties from the USSR",
          body: "The **Fundamental Rights** came from the **USA**. The **Fundamental Duties** came from the **USSR**. SSC swaps the two countries.",
        },
        {
          title: "Concurrent List is Australian, the strong Centre is Canadian",
          body: "Both are parts of the federal scheme, so they are set against each other. The **Concurrent List** came from **Australia**; a **federation with a strong Centre** came from **Canada**.",
        },
        {
          title: "Directive Principles are Irish",
          body: "The **Directive Principles** came from the constitution of **Ireland**, not from the USSR or the USA.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslpcoma-preamble",
      name: "The Preamble and secularism",
      intuition:
        "The Preamble is one sentence, and SSC tests its exact words. If a word is not in that sentence, such as federal or unitary, the option built on it is wrong.",
      definition:
        "The Preamble declares India a **Sovereign, Socialist, Secular, Democratic Republic**, in that order.\n" +
        "- **Socialist**, **Secular** and **Integrity** (in the unity and integrity of the Nation) were added by the **42nd Amendment, 1976**. Up to 2025 it is the only amendment the Preamble has had.\n" +
        "- It promises **Justice** (social, economic and political), **Liberty**, **Equality** and **Fraternity**.\n" +
        "- It grew out of Nehru's **Objectives Resolution**. In the **Berubari case (1960)** the Supreme Court said the Preamble was not a part of the Constitution; in the **Kesavananda Bharati case (1973)** it held that it is.\n\n" +
        "Indian **secularism** means the State has **no religion of its own** and does not promote or favour any religion; it treats all faiths equally. Articles **25 to 28** guarantee the freedom of religion. A secular State is **not an atheist** State: every person stays free to follow a faith.\n\n" +
        "The Preamble never uses the words **federal** or **unitary**. Article 1 calls India a **Union of States**.",
      table: {
        columns: ["Word in the Preamble", "What it means"],
        rows: [
          { cells: ["Sovereign", "India answers to no outside authority"] },
          { cells: ["Socialist", "Added in 1976; aims to reduce inequality"] },
          { cells: ["Secular", "No State religion; all faiths treated equally"], pyqExampleId: "346e6b0a-0ce6-4e1a-96cb-ddb1b5147847" },
          { cells: ["Democratic", "Government by elected representatives"] },
          { cells: ["Republic", "The head of State is elected, not hereditary"] },
        ],
      },
      pyqExampleId: "de23a822-530d-486d-aa7c-90b796951c58",
      selfCheckExample: {
        prompt: "Which three words did the 42nd Amendment of 1976 add to the Preamble?",
        steps: [
          "It added Socialist and Secular to the description of India.",
          "It changed unity of the Nation to unity and integrity of the Nation.",
        ],
        answer: "Socialist, Secular and Integrity.",
      },
      practiceSet: [
        { prompt: "Which word in the Preamble tells you that India's head of State is elected and not hereditary?", answer: "Republic" },
        { prompt: "Which Articles of the Constitution guarantee the freedom of religion?", answer: "Articles 25 to 28" },
        { prompt: "In which case did the Supreme Court hold that the Preamble is a part of the Constitution?", answer: "The Kesavananda Bharati case (1973)" },
        { prompt: "What does Article 1 of the Constitution call India?", answer: "A Union of States" },
        { prompt: "Which resolution, moved by Nehru, gave the ideas on which the Preamble is based?", answer: "The Objectives Resolution" },
      ],
      traps: [
        {
          title: "Secular does not mean atheist",
          body: "A **secular** State keeps no religion of its own and favours none, but its people are free to follow any faith. An **atheist** State would reject religion, which India does not.",
        },
        {
          title: "Federal is not a Preamble word",
          body: "The Preamble says **Sovereign, Socialist, Secular, Democratic Republic**. It never says federal or unitary; Article 1 uses **Union of States**.",
        },
        {
          title: "Berubari said no, Kesavananda said yes",
          body: "In **Berubari (1960)** the Court held the Preamble was not a part of the Constitution. **Kesavananda Bharati (1973)** reversed that, and it is the ruling that stands.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslpcoma-schedules",
      name: "Schedules, language Articles and citizenship",
      intuition:
        "SSC asks where a thing sits: which Schedule, which Part, which Article. Learn the Schedules by number with one word each, the language Articles and the citizenship Articles, and the decoy numbers fall away.",
      definition:
        "The original Constitution had **8 Schedules**; there have been **12** since the 74th Amendment, 1992:\n" +
        "- **First**: States and Union Territories. **Second**: salaries of high offices. **Third**: forms of **oaths**. **Fourth**: **Rajya Sabha seats** for each State.\n" +
        "- **Fifth**: **Scheduled Areas** and Scheduled Tribes. **Sixth**: tribal areas of **Assam, Meghalaya, Tripura and Mizoram**.\n" +
        "- **Seventh**: the **Union, State and Concurrent Lists**. **Eighth**: the recognised **languages**.\n" +
        "- **Ninth**: added by the First Amendment, 1951. **Tenth**: **anti-defection** (52nd Amendment). **Eleventh**: **panchayats**, 29 subjects (73rd). **Twelfth**: **municipalities**, 18 subjects (74th).\n\n" +
        "The **Eighth Schedule** began with 14 languages and has held **22** since the **92nd Amendment, 2003**, which added Bodo, Dogri, Maithili and Santhali. In July 2023 Odisha's cabinet approved seeking a place in it for **Kui**, the Dravidian language of the Kondh tribe.\n\n" +
        "Language Articles (Part XVII, Articles **343 to 351**): **343** makes Hindi in Devanagari the official language of the Union; **344** sets up the Official Language Commission; **351** directs the Union to develop Hindi. Both **344(1)** and **351** refer to the **Eighth Schedule**.\n\n" +
        "Citizenship (**Part II**, Articles **5 to 11**): **Article 9** ends the Indian citizenship of anyone who takes another country's citizenship by choice. **Article 11** gives **Parliament** the power to regulate citizenship by law; it passed the **Citizenship Act, 1955**.",
      table: {
        columns: ["Part or Schedule", "What it holds"],
        rows: [
          { cells: ["Part II", "Citizenship, Articles 5 to 11"], pyqExampleId: "195c51bc-6a46-40ad-9e77-24f907e676df" },
          { cells: ["Part XVII", "Official language, Articles 343 to 351"] },
          { cells: ["Third Schedule", "Forms of oaths and affirmations"] },
          { cells: ["Fourth Schedule", "Rajya Sabha seats of each State"] },
          { cells: ["Fifth Schedule", "Scheduled Areas and Scheduled Tribes"] },
          { cells: ["Sixth Schedule", "Tribal areas of four north-eastern States"] },
          { cells: ["Seventh Schedule", "Union, State and Concurrent Lists"] },
          { cells: ["Eighth Schedule", "22 recognised languages"], pyqExampleId: "75b9d83f-1889-4fa9-99c3-6e9f7e92a9fe" },
          { cells: ["Tenth Schedule", "Anti-defection law"] },
          { cells: ["Eleventh Schedule", "Panchayats, 29 subjects"] },
          { cells: ["Twelfth Schedule", "Municipalities, 18 subjects"] },
        ],
      },
      pyqExampleId: "e205b589-6194-4f55-90e3-e7003b92cbaa",
      selfCheckExample: {
        prompt: "Which two Schedules came from the 73rd and 74th Amendments of 1992, and how many subjects does each list?",
        steps: [
          "The 73rd Amendment added the Eleventh Schedule, with 29 subjects for panchayats.",
          "The 74th Amendment added the Twelfth Schedule, with 18 subjects for municipalities.",
        ],
        answer: "The Eleventh Schedule (panchayats, 29 subjects) and the Twelfth Schedule (municipalities, 18 subjects).",
      },
      practiceSet: [
        { prompt: "Which Schedule of the Constitution contains the anti-defection law?", answer: "The Tenth Schedule" },
        { prompt: "Which law did Parliament pass in 1955 to regulate citizenship in India?", answer: "The Citizenship Act, 1955" },
        { prompt: "Which Article makes Hindi in the Devanagari script the official language of the Union?", answer: "Article 343" },
        { prompt: "Which four languages did the 92nd Amendment add to the Eighth Schedule?", answer: "Bodo, Dogri, Maithili and Santhali" },
        { prompt: "Which Schedule of the Constitution lists the forms of oaths and affirmations?", answer: "The Third Schedule" },
      ],
      traps: [
        {
          title: "Fifth for Scheduled Areas, Sixth for the North-East",
          body: "The **Fifth Schedule** covers Scheduled Areas across India. The **Sixth** covers the tribal areas of **Assam, Meghalaya, Tripura and Mizoram** only.",
        },
        {
          title: "Seventh is the Lists, Eighth is the languages",
          body: "The **three Lists** are in the **Seventh Schedule**. The **languages** are in the **Eighth**. An Article on language points to the Eighth.",
        },
        {
          title: "Citizenship law is Parliament's",
          body: "**Article 11** gives the power to regulate citizenship to **Parliament**, not to the President, a Governor or the Supreme Court.",
        },
      ],
    },
  ],
};
