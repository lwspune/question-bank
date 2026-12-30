import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_PP_REFORM_NOTE: SubtopicNote = {
  subtopicName: "How Can Parties be Reformed",
  title: "How Can Parties be Reformed",
  oneLineDefinition:
    "Parties can be reformed by law and court orders, by new rules that are still only suggestions, and by pressure and participation from citizens.",
  whyItMatters:
    "9 questions, six of them from board papers of 2022 to 2026. The board asked about reforms already made, reforms you would suggest and why public participation matters.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxpp-steps-taken",
      name: "Reforms already made, and who made each",
      intuition:
        "Three different bodies have acted: Parliament changed the Constitution, the Supreme Court passed an order and so did the Election Commission. Keep the three apart.",
      definition:
        "Each reform answers one problem: changing sides for gain, money and crime among candidates, and weak organisation inside parties.",
      table: {
        columns: ["Step", "Taken by", "Effect and limit"],
        rows: [
          {
            cells: [
              "An MLA or MP who changes parties loses the seat",
              "Constitutional amendment (anti-defection law)",
              "Defection has come down, but dissent inside parties has become harder",
            ],
            noteAmber: "Board 2023 asked for three efforts to reform parties.",
            pyqExampleId: "3f2de930-9241-46e9-bb97-3fd99a6d0d7a",
          },
          {
            cells: [
              "Every candidate files an affidavit on property and pending criminal cases",
              "Supreme Court order",
              "Much information is public, but there is no system to check it",
            ],
          },
          {
            cells: [
              "Parties must hold organisational elections and file income tax returns",
              "Election Commission order",
              "Parties have begun to comply, but it is sometimes a mere formality",
            ],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A voter wants to know whether a candidate has criminal cases pending. Which reform helps, and which body ordered it?",
        steps: ["Candidates must file an affidavit with their property and pending criminal cases.", "The order came from the Supreme Court."],
        answer: "The candidate's affidavit, made compulsory by a Supreme Court order.",
      },
      practiceSet: [
        { prompt: "Why did many representatives defect before the law was changed?", answer: "To become ministers or for cash rewards." },
        { prompt: "What is an affidavit?", answer: "A signed document in which a person makes a sworn statement about personal information." },
        { prompt: "Name one unwanted result of the anti-defection law.", answer: "MPs and MLAs must accept what party leaders decide, so dissent is harder." },
      ],
      pyqExampleId: "3f2de930-9241-46e9-bb97-3fd99a6d0d7a",
      traps: [
        {
          title: "Giving every step to the Election Commission",
          body: "The affidavit came from the Supreme Court and the anti-defection rule from a constitutional amendment. The Commission ordered organisational elections and income tax returns.",
        },
        {
          title: "Claiming a quota for women already exists for party tickets",
          body: "A minimum of about one-third of tickets for women is only a suggestion. It is not a rule that parties must follow.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxpp-suggestions",
      name: "Suggested reforms and the part citizens play",
      intuition:
        "Parties will not happily pass a law that ties their own hands. So reform also needs people who push from outside and people who join from inside.",
      definition:
        "**Suggestions not yet accepted:**\n" +
        "- A law to regulate the internal affairs of parties: keep a register of members, follow their own constitution, have an independent authority to judge disputes and hold open elections to the highest posts.\n" +
        "- About one-third of tickets to women, and a quota for women in decision-making bodies.\n" +
        "- **State funding of elections**, in kind (petrol, paper, telephone) or in cash on the basis of votes won last time.\n" +
        "**Caution:** too much regulation can be counter-productive, as parties would find ways to cheat the law.\n" +
        "**Other two ways:** pressure through petitions, publicity and agitations by citizens, pressure groups, movements and the media; and people who want change joining parties. The quality of democracy depends on the degree of public participation.",
      formula: {
        label: "Reform answer",
        latex: "\\text{Problem} \\rightarrow \\text{Reform} \\rightarrow \\text{How it helps}",
      },
      authoredExample: {
        prompt: "A speaker says, \"Pass one very strict law that controls every act of parties and politics will be clean.\" Do you agree? Answer in three points.",
        steps: [
          "Only partly. A law can help, for example by making parties keep a list of members and follow their own constitution.",
          "Too much regulation can backfire, because parties would look for ways to cheat the law, and they will not agree to pass a law they dislike.",
          "Reform also needs pressure from citizens and the media, and people who want change should join parties.",
        ],
        answer: "A law alone is not enough: it must be sensible, and backed by public pressure and participation.",
      },
      selfCheckExample: {
        prompt: "Name two groups, other than parties themselves, that can press parties to reform.",
        steps: ["Pressure can come from outside the parties.", "Pressure groups, movements, the media and ordinary citizens can all apply it."],
        answer: "Any two of pressure groups, movements, the media and ordinary citizens.",
      },
      practiceSet: [
        { prompt: "Give one danger of over-regulating political parties.", answer: "Parties would be forced to find ways to cheat the law." },
        { prompt: "Why is it hard to reform politics by only criticising it from outside?", answer: "Because without taking part, citizens cannot change how parties work. Bad politics is solved by more and better politics." },
      ],
      pyqExampleId: "72ec8975-43cd-4244-85b6-8e01da7fd77b",
      traps: [
        {
          title: "Suggesting what is already done",
          body: "When asked to suggest reforms, do not offer the anti-defection law as a new idea. Give proposals such as internal elections by law, tickets for women or state funding.",
        },
        {
          title: "An opinion with no reason",
          body: "In the passage question on a new party, say clearly what you think and support it with the challenges and reforms of this chapter.",
        },
      ],
    },
  ],
};
