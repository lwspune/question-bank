import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_CB_BODIES_NOTE: SubtopicNote = {
  subtopicName: "Information Commission, Lokpal and Other Bodies",
  title: "Information Commission, Lokpal and Other Bodies",
  oneLineDefinition:
    "The Central Information Commission and its selection committee, which bodies are non-constitutional, the Lokpal, the Inter-State Council, Parliament's Official Language committee, security forces and higher education regulators.",
  whyItMatters:
    "Nine questions in the bank: four on the Central Information Commission and non-constitutional bodies, five on single bodies asked once each.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscscbbo-information",
      name: "Central Information Commission",
      intuition: "The Information Commission (माहिती आयोग) comes from the RTI Act, so it is statutory, not constitutional.",
      definition:
        "- Set up by the **Right to Information Act, 2005**: one **Chief Information Commissioner** and up to **ten** Information Commissioners.\n" +
        "- Appointed by the **President** on a committee of the **Prime Minister** (chair), the **Leader of the Opposition in the Lok Sabha** and a **Union Cabinet Minister** nominated by the Prime Minister.\n" +
        "- Age limit **65**. Commissioners are **not eligible for reappointment**, but an Information Commissioner may become the Chief.\n" +
        "- **Non-constitutional** bodies: **NITI Aayog** (an executive resolution) and the **CIC** (an Act). The **State Finance Commission** (Article 243I) and the **NCBC** (Article 338B) are constitutional.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Correct about the CIC: constitutional; Home Minister's committee; age 70; no reappointment", "Only the last"], pyqExampleId: "db316b82-b740-4214-a01f-d546cc0c1030" },
          { cells: ["Members of the committee recommending the CIC", "PM, Lok Sabha LoP, a Cabinet Minister"], pyqExampleId: "29ac62ab-401b-4e5e-b363-e4d4d9f73bb1" },
          { cells: ["Maximum number of Information Commissioners", "Ten"], pyqExampleId: "52494b3b-16e2-4974-a7cd-ec9affbdd867" },
          { cells: ["Non-constitutional: NITI Aayog, State Finance Commission, NCBC, CIC", "NITI Aayog and the CIC"], pyqExampleId: "11e6cf2e-6f0a-42f2-a0e3-765eb6c67c48" },
        ],
      },
      pyqExampleId: "29ac62ab-401b-4e5e-b363-e4d4d9f73bb1",
      selfCheckExample: {
        prompt: "Is the Speaker on the committee that recommends the Chief Information Commissioner?",
        steps: ["The committee has three members.", "They are the PM, the Lok Sabha LoP and a minister."],
        answer: "No.",
      },
      practiceSet: [{ prompt: "Who chairs the committee that recommends the CIC?", answer: "The Prime Minister" }],
      traps: [
        {
          title: "Ten, not five",
          body: "The RTI Act allows up to **ten** Information Commissioners besides the Chief.",
        },
        {
          title: "PM, not Home Minister",
          body: "The **Prime Minister** heads the CIC committee; the Rajya Sabha's Leader of the Opposition is not on it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscscbbo-others",
      name: "Lokpal and other bodies",
      intuition: "Single bodies asked once each: know what each was set up for.",
      definition:
        "- **Lokpal and Lokayukta** (लोकपाल, लोकायुक्त): modelled on the **Scandinavian Ombudsman**; they investigate complaints against public functionaries.\n" +
        "- **Inter-State Council** (आंतरराज्य परिषद): **Article 263**; the **President** may establish it, and one was set up in **1990**.\n" +
        "- **Committee of Parliament on Official Language**: reviews the progress of **Hindi** in the Union's official work and recommends how to increase it.\n" +
        "- **Security forces**: the **SPG** guards the **Prime Minister**, not sites; the **Rapid Action Force** is a wing of the **CRPF**; Maharashtra created its **ATS** in **2004**.\n" +
        "- **Higher education**: the **UGC** is not the only regulator; the National Knowledge Commission (Sam Pitroda, 2005) proposed an independent regulator, and the Centre proposed a single body, **HEERA**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Lokpal and Lokayukta resemble", "The Ombudsman in Scandinavia"], pyqExampleId: "141588d0-7252-4ddd-a386-7f6d609e6730" },
          { cells: ["Inter-State Council: Article 263; President establishes; never set up", "First two"], pyqExampleId: "ef826671-b2a7-49ad-893a-49152290fb1e" },
          { cells: ["Main objective of the Official Language committee", "Reviewing the use of Hindi"], pyqExampleId: "7dc2730b-8d9f-4ee2-9ded-6c7ac8d6fcdf" },
          { cells: ["Incorrect statement about security forces", "SPG guards particular sites"], pyqExampleId: "e839aed9-6ceb-4691-8ceb-e9d57bfc56e4" },
        ],
      },
      pyqExampleId: "ef826671-b2a7-49ad-893a-49152290fb1e",
      selfCheckExample: {
        prompt: "Has an Inter-State Council ever been set up under Article 263?",
        steps: ["The Sarkaria Commission recommended one.", "The President acted on it."],
        answer: "Yes, in 1990.",
      },
      practiceSet: [{ prompt: "Which force is the Rapid Action Force part of?", answer: "The CRPF" }],
      traps: [
        {
          title: "The power has been used",
          body: "The statement that the President never set up an Inter-State Council is **false**.",
        },
        {
          title: "Hindi, not new states",
          body: "The Official Language committee reviews **Hindi**; linguistic states and endangered languages are not its work.",
        },
      ],
    },
  ],
};
