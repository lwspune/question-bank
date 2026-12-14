import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IC_LEGISLATURE_NOTE: SubtopicNote = {
  subtopicName: "State Legislature",
  title: "State Legislature",
  oneLineDefinition:
    "Articles 168 to 171 on the state legislature, the size and reserved seats of Assemblies, the six states with a Legislative Council and how a Council is made, and money bills.",
  whyItMatters:
    "Thirteen questions in the bank: six on the Assembly, five on the Legislative Council, two on bills. Maharashtra's own Council makes this a favourite.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgicle-assembly",
      name: "The Legislative Assembly",
      intuition: "Article 168 sets up the legislature; Article 170 sizes the Assembly (विधानसभा).",
      definition:
        "- **Article 168**: each state has a legislature of the **Governor** and one or two Houses; with two, they are the **Legislative Council** and the **Legislative Assembly**; with one, it is the Assembly.\n" +
        "- **Article 170**: the Assembly has **not more than 500 and not fewer than 60** members, directly elected.\n" +
        "- Article 171 is the Council, 172 the duration, 173 the qualifications.\n" +
        "- Seats for Scheduled Tribes: **Maharashtra 25** of 288; **Arunachal Pradesh 59 of 60**; **Nagaland 59 of 60** (not all).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Maximum members of an Assembly", "500"], pyqExampleId: "f4d1cb7d-27b5-494e-835f-ab93a41ccec4" },
          { cells: ["Article on the state legislature", "Article 168"], pyqExampleId: "ba1f4f40-fe13-45bd-ae7f-bfd9eb198294" },
          { cells: ["Article that provides for the Legislative Assembly", "Article 170"], pyqExampleId: "f626526b-7138-4da3-aa89-edaf37b7b7b7" },
          { cells: ["Article constituting an Assembly in each state", "Article 170"], pyqExampleId: "e3ebb93d-0319-43b7-9ced-c9749eae0244" },
          { cells: ["Not in Article 168", "The 60 to 500 size of the Assembly"], pyqExampleId: "3878b802-9eea-4137-8873-f1f1537c9729" },
          { cells: ["Maharashtra 29 ST; Arunachal 59 of 60; Nagaland all; UP none: correct", "Arunachal and UP"], pyqExampleId: "ad703934-0e56-4cf3-8e28-7f4d6c87dc3a" },
        ],
      },
      pyqExampleId: "3878b802-9eea-4137-8873-f1f1537c9729",
      selfCheckExample: {
        prompt: "What is the smallest size the Constitution allows for an Assembly, as a rule?",
        steps: ["Article 170 gives a range.", "The upper limit is 500."],
        answer: "60 members (a few small states have fewer by special law).",
      },
      practiceSet: [{ prompt: "Which article deals with the Legislative Council's composition?", answer: "Article 171" }],
      traps: [
        {
          title: "168 is not the size",
          body: "Article 168 only sets up the legislature. The **60 to 500** size is in **Article 170**.",
        },
        {
          title: "Nagaland is 59 of 60",
          body: "Nearly all Nagaland seats are reserved for STs, but **not all**: 59 of 60.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgicle-council",
      name: "The Legislative Council",
      intuition: "The Council (विधान परिषद) is optional: the state asks, Parliament makes or ends it by an ordinary law.",
      definition:
        "- **Article 169**: Parliament creates or abolishes a Council **by an ordinary law**, after the Assembly passes a resolution by a **majority of its total members and two-thirds of those present and voting**.\n" +
        "- Make-up: **one-third** elected by MLAs, one-third by local bodies, **one-twelfth** by graduates, one-twelfth by teachers, **one-sixth nominated** by the Governor. Quorum is **one-tenth**.\n" +
        "- **Six states** have a Council: **Andhra Pradesh, Bihar, Karnataka, Maharashtra, Telangana, Uttar Pradesh**. Kerala and Rajasthan do not.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Graduates, elected by MLAs, nominated, quorum", "1/12, 1/3, 1/6, 1/10"], pyqExampleId: "5441536a-2a32-40f0-97ce-ae8800c0c85f" },
          { cells: ["Parliament abolishes a Council on the recommendation of", "The State Legislative Assembly"], pyqExampleId: "2fffbd12-42f3-40ee-a7ac-9cc4013e0061" },
          { cells: ["Creating a Council: Assembly two-thirds; Parliament two-thirds", "Only the Assembly's"], pyqExampleId: "5eb10a18-5b67-4444-954f-b98e563b0827" },
          { cells: ["States with no Vidhan Parishad among Bihar, Karnataka, Kerala, Rajasthan", "Kerala and Rajasthan"], pyqExampleId: "e980fadb-0d8e-4ffb-888f-dc413a9341d3" },
          { cells: ["States with a bicameral legislature", "AP, Bihar, Karnataka, Maharashtra, Telangana, UP"], pyqExampleId: "0a4e3cd9-c284-46c9-991d-be5433396249" },
        ],
      },
      pyqExampleId: "0a4e3cd9-c284-46c9-991d-be5433396249",
      selfCheckExample: {
        prompt: "Does abolishing a state's Legislative Council need a constitutional amendment under Article 368?",
        steps: ["Article 169 lets Parliament act by an ordinary law.", "Such a law is not treated as an amendment of the Constitution."],
        answer: "No.",
      },
      practiceSet: [{ prompt: "What share of a Council is nominated by the Governor?", answer: "One-sixth" }],
      traps: [
        {
          title: "The Assembly needs two-thirds, Parliament does not",
          body: "The special majority is the **Assembly's**. Parliament then passes an **ordinary** law.",
        },
        {
          title: "Graduates and nominees",
          body: "Graduates elect **one-twelfth**; the Governor nominates **one-sixth**. MPSC swaps these fractions.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgicle-bills",
      name: "Bills in the state legislature",
      intuition: "Any member can bring an ordinary bill; a money bill (धन विधेयक) belongs to the government.",
      definition:
        "- An **ordinary bill** can be introduced by a **minister or a private member**.\n" +
        "- A **money bill** is introduced **only in the Assembly**, **only by a minister**, and **only on the Governor's recommendation**.\n" +
        "- The **Speaker** decides whether a bill is a money bill.\n" +
        "- A state legislature has **no joint sitting** for any bill.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Money bill: private member; Governor's recommendation; Governor decides; joint sitting", "Only the recommendation"], pyqExampleId: "d3253cd5-cf3d-4357-8fae-0f4275e4b6ef" },
          { cells: ["Ordinary bills by minister or member; money bills by minister or member", "Only the first"], pyqExampleId: "9ced50c9-b910-4a2e-81e4-8852d306f1e6" },
        ],
      },
      pyqExampleId: "d3253cd5-cf3d-4357-8fae-0f4275e4b6ef",
      selfCheckExample: {
        prompt: "Can a money bill be introduced in a state's Legislative Council?",
        steps: ["The Council is the upper House.", "Money bills start only in the House elected directly by the people."],
        answer: "No, only in the Legislative Assembly.",
      },
      practiceSet: [{ prompt: "Who certifies a money bill in a state?", answer: "The Speaker of the Legislative Assembly" }],
      traps: [
        {
          title: "Speaker, not Governor",
          body: "The Governor recommends a money bill, but the **Speaker** decides whether a bill is one.",
        },
        {
          title: "No joint sitting in states",
          body: "Joint sittings exist only in Parliament. A deadlock in a state is never settled that way.",
        },
      ],
    },
  ],
};
