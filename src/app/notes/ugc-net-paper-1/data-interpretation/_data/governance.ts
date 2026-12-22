import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_DI_GOVERNANCE_NOTE: SubtopicNote = {
  subtopicName: "Data and governance",
  title: "Data and governance",
  oneLineDefinition:
    "The issues that come with holding data: keeping it secure and private, keeping it accurate and of good quality, and matching records that belong together.",
  whyItMatters:
    "1 question, from the 4 September 2024 Shift 2 paper. It shows the \"I'm not a robot\" box that many websites ask you to tick and asks which data issue it deals with.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugndigo-issues",
      name: "Data issues and what each one is about",
      intuition:
        "Ask what a measure guards against. A check that keeps out bots or intruders is about security; a check that the values are right is about accuracy or quality.",
      definition:
        "- **Security:** keeping data and systems safe from unauthorised access, misuse and automated attack, through passwords, encryption, one-time passwords and CAPTCHA.\n" +
        "- **Privacy:** who may collect personal data, and what it may be used for, which rests on the person's consent.\n" +
        "- **Accuracy:** each recorded value is correct.\n" +
        "- **Quality:** the data are fit for use: accurate, complete, consistent and up to date.\n" +
        "- **Matching:** linking records from different sources that refer to the same person or thing.\n" +
        "- **CAPTCHA** stands for Completely Automated Public Turing test to tell Computers and Humans Apart. The \"I'm not a robot\" box is one.",
      table: {
        columns: ["Issue", "The question it asks", "Example"],
        rows: [
          {
            cells: ["Security", "Is the system safe from intruders and bots?", "A CAPTCHA box, a password, encryption"],
            noteAmber: "4 September 2024, Shift 2: the \"I'm not a robot\" box is a security measure.",
          },
          { cells: ["Privacy", "Is personal data collected and used with consent?", "A consent box before an app stores your location"] },
          { cells: ["Accuracy", "Is each value correct?", "A date of birth typed wrongly"] },
          { cells: ["Quality", "Is the data complete, consistent and current?", "A mailing list with blank and outdated addresses"] },
          { cells: ["Matching", "Do two records describe the same person?", "Linking a hospital record with an insurance record"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A bank sends a one-time password to your phone before it allows a money transfer. Which data issue does this address, and why is it not an accuracy measure?",
        steps: [
          "The password checks that the person acting is the account holder, which keeps intruders out: security.",
          "It says nothing about whether the amounts or account details entered are correct, so it is not about accuracy.",
        ],
        answer: "Security; it checks who is acting, not whether the data are right",
      },
      practiceSet: [
        { prompt: "What does a CAPTCHA tell apart?", answer: "Human users from automated programs (bots)" },
        { prompt: "Two lists record one person as \"R. Sharma\" and \"Ravi Sharma\". Which data issue is this?", answer: "Matching" },
        { prompt: "A survey file has many blank fields. Which data issue is this?", answer: "Quality (the data are incomplete)" },
        { prompt: "Asking a user's consent before storing their location deals with which issue?", answer: "Privacy" },
      ],
      pyqExampleId: "b2a77539-432a-4e18-bf81-63767a6f8c2a",
      traps: [
        {
          title: "A check on the user is not a check on the data",
          body:
            "CAPTCHA boxes and passwords decide who gets in, so they are security measures. They do nothing to make the entered data accurate or of good quality, which is why those options are wrong.",
        },
      ],
    },
  ],
};
