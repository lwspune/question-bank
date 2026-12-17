import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_EP_REFORMS_NOTE: SubtopicNote = {
  subtopicName: "Electoral Reforms",
  title: "Electoral Reforms: Suggestions, EVMs, NOTA and VVPAT",
  oneLineDefinition:
    "Elections are a continuous process, so they keep improving: the book suggests reforms on women, criminal candidates and expenses, and describes the move from ballot boxes to EVMs with NOTA and VVPAT.",
  whyItMatters:
    "One question, from the 2026 board paper: what efforts are undertaken to bring transparency in the political process. Learn the suggested reforms and the gains of the EVM in the book's words.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sspep-reforms",
      name: "Reforms and the journey to EVMs",
      intuition:
        "The future of democracy depends on elections, so every weakness in them is worth fixing. Some fixes are rules for parties and candidates; others came with new machines.",
      definition:
        "**Electoral reforms:** elections are a **continuous process** and the **future of democracy depends on elections**. The process becomes reliable when it is improved. The book suggests:\n" +
        "- Parties should give **50% candidature to women** and try to ensure they get elected.\n" +
        "- Parties should **not give candidature** to candidates with a **criminal background**, and should follow the courts' decisions on this.\n" +
        "- The **Government should take care of election expenses**, so that misuse and mismanagement of money stop.\n" +
        "- The **Representation of the People Act** should be amended so that candidates with a criminal background cannot contest.\n\n" +
        "**From ballot boxes to EVMs:** the first election was held in **1951-52** with **ballot boxes**. The use of **EVM machines** started in the **1990s**. Their gains:\n" +
        "- A voter who does not want any candidate can choose **'None of the above' (NOTA)**.\n" +
        "- It has become easy for **disabled people (Divyanga)** to vote.\n" +
        "- Less paper means **fewer trees cut**, which protects the environment.\n" +
        "- Results can be **declared early**.\n\n" +
        "**VVPAT:** an expert committee set up by the Election Commission on **8th October 2010** decided to add a **Voter Verified Paper Audit Trail** to EVMs, with the support of all parties. Voters can **verify** that their vote is registered properly; its purpose is to **stop malpractices**.\n\n" +
        "The book also asks why candidates must give the Commission **information about their property**.",
      table: {
        columns: ["Reform or step", "What it does"],
        rows: [
          { cells: ["50% candidature to women", "Increases women's participation in politics"] },
          { cells: ["No tickets to criminal candidates", "Keeps criminals out of elections"] },
          { cells: ["Government bears election expenses", "Stops misuse and mismanagement of money"] },
          { cells: ["Amend the Representation of the People Act", "Bars candidates with criminal background"] },
          { cells: ["EVM with NOTA", "Voter can reject all candidates; early results; easy for the disabled"] },
          { cells: ["VVPAT", "Voter verifies the vote is registered properly; stops malpractices"] },
        ],
      },
      pyqExampleId: "026ee83c-4055-49d4-914c-a925dc852cd6",
      selfCheckExample: {
        prompt: "Give three gains of using EVM machines instead of ballot boxes.",
        steps: [
          "The EVM gives the option of None of the above.",
          "It has made voting easy for disabled people.",
          "It saves paper and trees, and lets results be declared early.",
        ],
        answer: "Any three: the NOTA option, easy voting for the disabled, fewer trees cut for paper, early declaration of results.",
      },
      practiceSet: [
        { prompt: "From which decade did the use of EVM machines start?", answer: "The 1990s" },
        { prompt: "What does NOTA stand for?", answer: "None of the above" },
        { prompt: "What can a voter verify because of VVPAT?", answer: "Whether the vote cast is registered properly" },
        { prompt: "Which Act does the book suggest amending to keep out candidates with criminal background?", answer: "The Representation of the People Act" },
      ],
      traps: [
        {
          title: "VVPAT is not NOTA",
          body: "**NOTA** lets a voter reject every candidate. **VVPAT** lets a voter check that the vote was registered properly. Do not mix them up in a reason or a short note.",
        },
      ],
    },
  ],
};
