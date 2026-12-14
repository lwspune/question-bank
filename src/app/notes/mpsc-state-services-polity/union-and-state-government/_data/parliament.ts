import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_UG_PARLIAMENT_NOTE: SubtopicNote = {
  subtopicName: "Parliament's Officers and Members",
  title: "Parliament's Officers and Members",
  oneLineDefinition:
    "The Speaker, Deputy Speaker and panel of Chairpersons, who presides over a joint sitting, rules on double membership and nominated members, the first Lok Sabha, whips and the Prime Minister's membership.",
  whyItMatters:
    "Ten questions in the bank: four on the presiding officers, six on members, the whip and the Secretary General.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsugpa-officers",
      name: "Presiding officers",
      intuition: "The Speaker must be a member, is removed only by the House, and presides even at joint sittings.",
      definition:
        "- The **Speaker** must be a **member** when elected, holds office until the next House, not at the President's pleasure, and is removed by a majority of **all the then members**.\n" +
        "- Salary charged on the **Consolidated Fund**; votes only to break a **tie**; ranks below the Deputy Prime Minister in precedence.\n" +
        "- **Joint sitting** (संयुक्त बैठक): the **Speaker** presides, then the **Deputy Speaker**, then the **Deputy Chairman of the Rajya Sabha**; the Chairman of the Rajya Sabha never does.\n" +
        "- **Panel of Chairpersons**: **nominated by the Speaker**; it cannot preside when the Speaker's post is **vacant** (a member appointed by the President does), and when all are merely absent the **House** chooses.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Presides over a joint sitting if Speaker and Deputy are absent", "Deputy Chairman of the Rajya Sabha"], pyqExampleId: "b482ea6c-76d8-4273-8ffb-b90723dabef6" },
          { cells: ["Speaker at the President's pleasure; need not be a member; presides at joint sittings", "Only the third"], pyqExampleId: "0a293450-fa07-44e7-be0c-61df710ce396" },
          { cells: ["Panel elected; presides when posts vacant; President appoints when all absent", "None correct"], pyqExampleId: "af807c7d-a4e0-4253-b516-ab0adc766894" },
          { cells: ["Speaker: Consolidated Fund; tie vote; removal by present and voting; above Deputy PM", "First two"], pyqExampleId: "6c94d9da-2819-46e6-922c-094e8fb76872" },
        ],
      },
      pyqExampleId: "b482ea6c-76d8-4273-8ffb-b90723dabef6",
      selfCheckExample: {
        prompt: "What majority removes the Speaker?",
        steps: ["It is a resolution of the Lok Sabha itself.", "It counts all members, not only those voting."],
        answer: "A majority of all the then members of the House.",
      },
      practiceSet: [{ prompt: "Who nominates the panel of Chairpersons?", answer: "The Speaker" }],
      traps: [
        {
          title: "Never the Vice-President",
          body: "The Rajya Sabha **Chairman** does not preside over a joint sitting; its **Deputy Chairman** may.",
        },
        {
          title: "Vacant is not absent",
          body: "When the Speaker's post is **vacant**, a member appointed by the **President** acts. When the officers are only **absent**, the **House** picks who presides.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsugpa-members",
      name: "Members, whips and the Secretary General",
      intuition: "Membership rules decide which seat goes when a person wins two.",
      definition:
        "- Elected to **both Houses**: choose within **10 days**, or the **Rajya Sabha** seat falls vacant. Elected to **two seats in one House**: choose one, or **both** fall vacant. A sitting member elected to the other House loses the **first** seat.\n" +
        "- **Nominated members**: the Rajya Sabha has 12; the Lok Sabha **had** two Anglo-Indians (Article 331). They may become **ministers**, vote for the Vice-President but not the President.\n" +
        "- In India a **non-member** can be Prime Minister for six months; in Britain the Prime Minister sits in the **Commons**.\n" +
        "- **First Lok Sabha**: constituted **17 April 1952**, first session **13 May 1952**, dissolved 4 April 1957; **G. V. Mavalankar** was its Speaker.\n" +
        "- The **whip** (प्रतोद), from Britain, enforces party discipline but cannot direct a vote in a **presidential election**. The **Secretary General** is the members' 'friend, philosopher and guide'.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Not correct about double membership", "Both seats fall vacant if no choice between Houses"], pyqExampleId: "a1762a46-e32d-4ef8-9b6f-d4dbdcc9677a" },
          { cells: ["Nominated members: RS only; Anglo-Indians in RS; can be ministers; vote for President", "Only 'can be ministers'"], pyqExampleId: "a1d6bb4f-eaef-49c2-b8ea-4aaef25fbf1e" },
          { cells: ["First Lok Sabha: 17 April 1952; 13 May 1952; 1 April 1957; Mavalankar Deputy Speaker", "First two"], pyqExampleId: "aafe1ad2-4ef3-444a-b466-8796d6407e00" },
          { cells: ["'Friend, philosopher and guide' of MPs", "Secretary General"], pyqExampleId: "65e61bb2-1b22-40c7-b9ad-c48b0a816957" },
          { cells: ["Whip: discipline; British origin; chief and additional whips; no say in presidential votes", "All four"], pyqExampleId: "bd8d635e-be09-4b8d-8f78-27e63c60e61a" },
          { cells: ["British PM must be in the Commons; Indian PM may be a non-member", "Both correct"], pyqExampleId: "163943fc-9d62-4665-9b53-816fa10e790d" },
        ],
      },
      pyqExampleId: "a1762a46-e32d-4ef8-9b6f-d4dbdcc9677a",
      selfCheckExample: {
        prompt: "A person elected to both Houses does not choose within 10 days. Which seat is lost?",
        steps: ["The rule protects the Lok Sabha seat.", "The other House's seat goes."],
        answer: "The Rajya Sabha seat.",
      },
      practiceSet: [{ prompt: "Who was the first Speaker of the Lok Sabha?", answer: "G. V. Mavalankar" }],
      traps: [
        {
          title: "One seat, not both",
          body: "Between **two Houses**, silence costs only the **Rajya Sabha** seat. Between two seats in **one** House, silence costs **both**.",
        },
        {
          title: "Anglo-Indians were in the Lok Sabha",
          body: "Article 331 nominated Anglo-Indians to the **Lok Sabha**, never the Rajya Sabha.",
        },
      ],
    },
  ],
};
