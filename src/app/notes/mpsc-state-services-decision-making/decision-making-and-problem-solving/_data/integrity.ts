import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_DM_INTEGRITY_NOTE: SubtopicNote = {
  subtopicName: "Integrity under Pressure",
  title: "Integrity under Pressure",
  oneLineDefinition:
    "Situations where a senior, a friend, a family member or your own interest pushes you to bend a rule, hide the truth or dodge a duty.",
  whyItMatters:
    "These questions test whether you follow the rules when following them costs you a promotion, a friendship or comfort. MPSC gives full marks to the option that keeps both the rule and the people concerned in mind.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsdmin-rules",
      name: "Follow the rules even when it costs you",
      intuition:
        "Ask what the rule says and do that, whatever the pressure. Then protect the person affected by telling them what is going on.",
      definition:
        "- **Full marks:** act **as per rules** and use the **proper channel** (योग्य मार्गाने): allot the quarter as per norms, ask a job seeker to apply in the normal way.\n" +
        "- A report that shows wrongdoing goes **first to the higher authority**, with time to act, before anything is made public.\n" +
        "- **Part marks:** a polite refusal that does nothing more, or giving in because of the pressure.\n" +
        "- **Zero:** taking the money, or leaving the person waiting with no decision.",
      table: {
        columns: ["Situation", "Full marks", "Zero marks"],
        rows: [
          { cells: ["Your senior hints that you should deny a quarter to a reserved-category employee; your promotion is due", "Allot the quarter as per rules and tell the employee in what situation you decided", "Take no decision and keep asking her to wait"], pyqExampleId: "91fc7262-cbf7-4b08-9c5b-174ffdd85097" },
          { cells: ["A friend asks a senior executive to appoint his brother; the wife suggests taking money for a small job", "Ask the brother to apply through the proper channel", "Accept the money"], pyqExampleId: "41912cfc-cb9f-49c5-9e5d-97e2b74e46ec" },
          { cells: ["Officials threaten your NGO over an audit showing that power units break pollution norms", "Submit the report to the higher authority and give them time to investigate and correct", "Make it public at once, ignoring the threat"], pyqExampleId: "8564339a-522d-4420-91ed-1bfd7ecc5d56" },
        ],
      },
      pyqExampleId: "91fc7262-cbf7-4b08-9c5b-174ffdd85097",
      selfCheckExample: {
        prompt: "As a hostel warden you are told by a trustee to give a room to his nephew ahead of the waiting list. What is the full-marks reply?",
        steps: [
          "The rule is the waiting list.",
          "Refusing alone is part marks; the full answer also keeps the process open.",
        ],
        answer: "Allot rooms by the waiting list, and tell the trustee politely that his nephew can apply and will get a room in his turn.",
      },
      practiceSet: [
        { prompt: "Where does a report of wrongdoing go before it goes to the public?", answer: "To the higher authority, with time to act" },
        { prompt: "What do you tell a friend who wants a job for his brother through you?", answer: "That he should apply through the proper channel" },
      ],
      traps: [
        {
          title: "The brave option is not always full marks",
          body: "Going public at once 'without caring about the threat' sounds courageous, but MPSC gives it zero. Use the system first.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsdmin-fair",
      name: "Be fair and truthful, not loyal to a person",
      intuition:
        "When a senior, an expert or a friend is involved, give the true account and an unbiased process. Do not protect them, and do not attack them either.",
      definition:
        "- **Full marks:** an impartial account (नि:पक्षपाती वर्णन), plus a step that prevents the same mistake next time.\n" +
        "- Where a selection looks biased, ask **the same committee** to go through the list again with an unbiased approach.\n" +
        "- Where a friend competes with you, look for the option in which **both** of you can gain.\n" +
        "- **Zero:** pretending not to know, keeping quiet and exposing someone later, or withdrawing from the contest.",
      table: {
        columns: ["Situation", "Full marks", "Zero marks"],
        rows: [
          { cells: ["A committee asks you about your boss's failed decision; she wants you to defend her", "Give a fair account and promise that your team will voice its critical views in future", "Claim you know nothing, to save her and your relationship"], pyqExampleId: "09b508ff-bab5-439c-9f75-10ed0b970001" },
          { cells: ["Many shortlisted artists come from institutes linked to the expert member of the committee", "Ask all members to go through the original list again and shortlist freshly without bias", "Stay silent this year and publish his misdeeds later"], pyqExampleId: "74550017-4996-4d33-8a77-52c084c4bf9c" },
          { cells: ["You and a needy friend compete for one scholarship", "Ask the committee to let both share the award if selected, and help her if needed", "Skip the interview so that she gets it"], pyqExampleId: "52e11288-aa26-41c1-8cb1-c21271eda4d6" },
        ],
      },
      pyqExampleId: "09b508ff-bab5-439c-9f75-10ed0b970001",
      selfCheckExample: {
        prompt: "Your team leader wrote a wrong figure in a report and an auditor asks you about it. Which is better: (a) say you did not see the report, (b) state the correct figure and suggest a cross-check for future reports?",
        steps: ["(a) hides the truth to protect a person: zero.", "(b) is truthful and prevents a repeat."],
        answer: "(b).",
      },
      practiceSet: [
        { prompt: "What should an unfair-looking shortlist lead to, in MPSC's key?", answer: "A fresh, unbiased shortlisting by the same committee" },
      ],
      traps: [
        {
          title: "Sacrifice is not full marks",
          body: "Giving up your own interview for a friend looks generous, but MPSC gives it zero. The full-marks option is fair to both of you.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsdmin-duty",
      name: "Take up the duty; keep work and pleasure apart",
      intuition:
        "When work lands on you, take it. When a pleasant plan clashes with duty, put the duty first and keep the pleasure for later.",
      definition:
        "- **Full marks:** accept the extra work without argument when the project must finish on time.\n" +
        "- **Part marks:** accept only on conditions, or refuse because you are busy.\n" +
        "- **Zero:** push the work onto a colleague.\n" +
        "- A trip during an official programme waits until the programme is over.",
      table: {
        columns: ["Situation", "Full marks", "Zero marks"],
        rows: [
          { cells: ["An ailing colleague's project is given to you on top of your own work", "Accept it without argument, as it must finish on time", "Suggest another colleague who, you say, has less work"], pyqExampleId: "3dd87e8f-5aa9-42a7-a3a0-3c8e4fd20e7b" },
          { cells: ["Team members want the host office to arrange a temple trip 300 km away during a workshop", "Suggest the visit after the workshop, not during it", "Ask them to arrange it with the host office"], pyqExampleId: "bf68389e-5aa8-448a-99f8-59729d4e3025" },
        ],
      },
      pyqExampleId: "3dd87e8f-5aa9-42a7-a3a0-3c8e4fd20e7b",
      selfCheckExample: {
        prompt: "During an election-duty training, colleagues plan to skip the afternoon session for a film. What do you do?",
        steps: ["The training is the duty.", "The film can wait for the evening."],
        answer: "Attend the session and suggest the film after the training ends.",
      },
      practiceSet: [
        { prompt: "Accepting extra work 'only if manpower is given' earns what?", answer: "Part marks (1.5)" },
      ],
      traps: [
        {
          title: "Passing work on politely",
          body: "Naming a colleague who is 'more competent and less busy' sounds helpful. It is the zero option.",
        },
      ],
    },
  ],
};
