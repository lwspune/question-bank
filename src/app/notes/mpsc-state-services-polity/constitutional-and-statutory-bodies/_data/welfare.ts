import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_CB_WELFARE_NOTE: SubtopicNote = {
  subtopicName: "Human Rights and Welfare Commissions",
  title: "Human Rights and Welfare Commissions",
  oneLineDefinition:
    "The National Human Rights Commission and the committee that picks its Chairman, the Commissions for Scheduled Castes, Scheduled Tribes and Backward Classes, and the commissions for women, minorities and children.",
  whyItMatters:
    "Ten questions in the bank: three on human rights commissions, three on the Scheduled Caste, Tribe and Backward Classes commissions, four on women, minorities and children.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscscbwe-nhrc",
      name: "Human Rights Commissions",
      intuition: "The National Human Rights Commission (मानवी हक्क आयोग) is statutory; its Chairman is picked by a committee of six.",
      definition:
        "- Set up under the **Protection of Human Rights Act, 1993**, which replaced an ordinance of **28 September 1993**.\n" +
        "- Chairman and members are appointed by the **President** on a committee of six: the **Prime Minister** (chair), the **Speaker**, the **Deputy Chairman of the Rajya Sabha**, the **Leaders of the Opposition** in both Houses and the **Union Home Minister**.\n" +
        "- The **Chairman of the Rajya Sabha** is not on it.\n" +
        "- The **Jammu and Kashmir State Human Rights Commission** ceased to exist on **31 October 2019**, when the Reorganisation Act took effect.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Who recommends NHRC appointments (six listed)", "All six"], pyqExampleId: "7f1a0fae-3b4c-44b7-8b39-ddf0ba455ad4" },
          { cells: ["Not on the NHRC selection committee", "The Chairman of the Rajya Sabha"], pyqExampleId: "c67119f1-446c-4b8a-987c-9a8776ad13ec" },
          { cells: ["Date the J&K State Human Rights Commission ceased", "31 October 2019"], pyqExampleId: "789a7463-280e-4cd8-8c65-ad82914937d7" },
        ],
      },
      pyqExampleId: "c67119f1-446c-4b8a-987c-9a8776ad13ec",
      selfCheckExample: {
        prompt: "Which Rajya Sabha officer sits on the NHRC selection committee?",
        steps: ["The Chairman of the Rajya Sabha is the Vice-President.", "The House's other presiding officer is a member."],
        answer: "The Deputy Chairman.",
      },
      practiceSet: [{ prompt: "Who chairs the NHRC selection committee?", answer: "The Prime Minister" }],
      traps: [
        {
          title: "Deputy, not Chairman",
          body: "The committee has the Rajya Sabha's **Deputy Chairman**, never its Chairman.",
        },
        {
          title: "September ordinance",
          body: "The NHRC ordinance came on **28 September 1993**, not 27 December.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscscbwe-classes",
      name: "Scheduled Castes, Tribes and Backward Classes",
      intuition: "Three constitutional commissions in three consecutive articles: 338, 338A and 338B.",
      definition:
        "- **Article 338**: **National Commission for Scheduled Castes**. The 65th Amendment (1990) had made it a joint SC and ST commission under the same article.\n" +
        "- **Article 338A**: **National Commission for Scheduled Tribes**, a constitutional body that came into existence in **2004**. It inquires into complaints and advises on tribal welfare.\n" +
        "- **Article 338B**: **National Commission for Backward Classes**: inquires into complaints about the rights of socially and educationally backward classes, advises on their development, and other welfare functions.\n" +
        "- Neighbouring articles: **335** SC and ST claims in services, **336 and 337** Anglo-Indians, **339** control of the Union over Scheduled Areas.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Article constituting the National Commission for Scheduled Castes", "Article 338"], pyqExampleId: "581da817-c88e-4386-a7be-4667e741e066" },
          { cells: ["NCST: constitutional, 2004; complaints; literacy; tribal women", "All of the above"], pyqExampleId: "f823bd9f-9478-490d-8c56-b3a959414652" },
          { cells: ["Duties of the National Commission for Backward Classes", "All three listed"], pyqExampleId: "702a4543-2ffa-4258-bb4d-4abca1128761" },
        ],
      },
      pyqExampleId: "581da817-c88e-4386-a7be-4667e741e066",
      selfCheckExample: {
        prompt: "Which article provides for the National Commission for Scheduled Tribes?",
        steps: ["Scheduled Castes are Article 338.", "The Tribes commission was added just after it."],
        answer: "Article 338A.",
      },
      practiceSet: [{ prompt: "Which article provides for the National Commission for Backward Classes?", answer: "Article 338B" }],
      traps: [
        {
          title: "338, not 339",
          body: "The joint SC and ST commission was under **Article 338**; Article 339 is about Scheduled Areas.",
        },
        {
          title: "Backward Classes are constitutional",
          body: "Since Article 338B, the **NCBC** is a constitutional body, not a statutory one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscscbwe-statutory",
      name: "Women, minorities and children",
      intuition: "These commissions come from Acts; the Act's year and the year the body began are asked separately.",
      definition:
        "- **National Commission for Women** (महिला आयोग): **Act of 1990**, set up on **31 January 1992**; first chairperson **Jayanti Patnaik**.\n" +
        "- **National Commission for Minorities**: **Act of 1992**.\n" +
        "- **National Commission for Protection of Child Rights**: Commissions for Protection of Child Rights **Act, 2005**; began work in **2007**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["First chairperson of the National Commission for Women", "Jayanti Patnaik"], pyqExampleId: "ba594b7b-245f-4920-9c61-d84e7523a118" },
          { cells: ["Year the National Commission for Women was established", "1992"], pyqExampleId: "978b89b4-4be7-4cb8-9b49-5fa7a99ed3ac" },
          { cells: ["Year the NCPCR was established", "2007"], pyqExampleId: "2aa10b6b-cf4b-4aa6-acac-dc21060e740d" },
          { cells: ["SC and ST commission under 339; NCW Act 1990; NCM Act 1992; NHRC ordinance 27 Dec 1993", "Second and third"], pyqExampleId: "bac6b129-367e-4fef-a4ef-6a684843fee6" },
        ],
      },
      pyqExampleId: "bac6b129-367e-4fef-a4ef-6a684843fee6",
      selfCheckExample: {
        prompt: "Under which year's Act was the National Commission for Women set up?",
        steps: ["The Commission itself began in 1992.", "Its Act came two years earlier."],
        answer: "1990.",
      },
      practiceSet: [{ prompt: "In which year did the NCPCR begin work?", answer: "2007" }],
      traps: [
        {
          title: "Act year or start year",
          body: "The NCW's **Act** is 1990 but the **Commission** dates from 1992; the NCPCR's Act is 2005, the body 2007.",
        },
        {
          title: "Statutory, not constitutional",
          body: "The commissions for women, minorities and children rest on **Acts**, unlike the SC, ST and Backward Classes commissions.",
        },
      ],
    },
  ],
};
