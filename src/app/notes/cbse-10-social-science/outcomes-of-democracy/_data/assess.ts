import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_OD_ASSESS_NOTE: SubtopicNote = {
  subtopicName: "How Do We Assess Democracy's Outcomes",
  title: "How Do We Assess Democracy's Outcomes",
  oneLineDefinition:
    "Democracy is judged by what we can fairly expect of it and by its actual record, remembering that it only creates the conditions for citizens to achieve their goals.",
  whyItMatters:
    "29 questions, 28 of them from board papers of 2022 to 2026. The board asked why democracy is better than other forms, about its values, its worldwide support and why its examination never ends.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxod-yardsticks",
      name: "How to judge a democracy",
      intuition:
        "A school can give you teachers and books, but it cannot write your exam. Democracy is like that: it sets up conditions, and people have to use them.",
      definition:
        "- Over a hundred countries claim and practise some kind of democratic politics: constitutions, elections, parties and rights. Their societies, economies and cultures differ a lot.\n" +
        "- Democracy is **just a form of government**. It cannot by itself solve every social, economic and political problem.\n" +
        "- It can only **create conditions** for achieving something. Citizens must use those conditions.\n" +
        "- People face a dilemma: democracy is seen as good **in principle** but often felt to be not so good **in practice**.\n" +
        "**Five things to examine:** quality of government, economic well-being, inequality, social differences and conflict, and freedom and dignity.",
      formula: {
        label: "Judging one outcome",
        latex: "\\text{What we expect} \\rightarrow \\text{What the record shows} \\rightarrow \\text{Verdict}",
      },
      authoredExample: {
        prompt: "Test this claim: \"A country that has become democratic will soon be free of poverty.\" Answer in three points.",
        steps: [
          "Expectation: we may fairly hope that democracy will reduce poverty, since the poor are many and have a vote.",
          "Record: democratic governments have often not been as keen on poverty as one would expect.",
          "Verdict: democracy only creates conditions. The claim is too strong, though the poor can use their voice to press for action.",
        ],
        answer: "The claim goes too far: democracy makes action on poverty possible but does not guarantee it.",
      },
      selfCheckExample: {
        prompt: "A man says democracy has failed because unemployment is high in his country. What mistake is he making?",
        steps: [
          "Democracy is a form of government that creates conditions.",
          "One unmet expectation does not show that the idea itself has failed.",
        ],
        answer: "He expects democracy to solve every problem by itself and blames the idea when one is unsolved.",
      },
      practiceSet: [
        { prompt: "Name four features that most democracies have in common.", answer: "Formal constitutions, elections, political parties and guaranteed rights of citizens." },
        { prompt: "What is the first step towards thinking carefully about the outcomes of democracy?", answer: "To recognise that it is just a form of government that creates conditions." },
      ],
      pyqExampleId: "90b5dc21-7e34-46c0-a29c-35d1b8c814e7",
      traps: [
        {
          title: "Agreeing that democracy solves every problem",
          body: "If a statement says democracy can address all problems, do not simply support it. Say it gives the means to raise and act on problems, and that citizens must use them.",
        },
        {
          title: "Picking majority rule as an outcome",
          body: "Free and fair elections, dignity of the individual and equality before law are what democracy is judged on. Majority rule on its own is the odd one out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxod-better-form",
      name: "Why democracy is better than other forms of government",
      intuition:
        "Set democracy beside rule by a king, a general or a religious leader and ask what an ordinary person gets from each. Five answers come up every time.",
      definition:
        "Most people back democracy against rule by a monarch, the military or religious leaders. A five-mark answer can use one row below for each mark, with an example or a contrast with dictatorship.",
      table: {
        columns: ["Reason", "Contrast with a dictatorship"],
        rows: [
          {
            cells: ["Promotes equality among citizens", "A dictator and those close to him stand above everyone else"],
            noteAmber: "Board 2022 asked why democratic governments are better than other forms.",
            pyqExampleId: "4e575b30-fe81-4175-9fb9-6040cabb7824",
          },
          { cells: ["Enhances the dignity of the individual", "Subjects are expected to obey, not to be respected as equals"] },
          { cells: ["Improves the quality of decision making", "An order is quick, but it is not discussed and may not be accepted"] },
          { cells: ["Provides a method to resolve conflicts", "Differences are often ignored or suppressed"] },
          { cells: ["Allows room to correct mistakes", "Errors are hard to question and rulers hard to remove"] },
        ],
      },
      selfCheckExample: {
        prompt: "A new tax rule turns out badly. Which advantage of democracy helps here?",
        steps: ["The rule can be debated, criticised and changed, and voters can act on it.", "This is room to correct mistakes."],
        answer: "It allows room to correct mistakes.",
      },
      practiceSet: [
        { prompt: "Name three kinds of non-democratic rule that people are asked to compare democracy with.", answer: "Rule by a monarch, by the military and by religious leaders." },
        { prompt: "What dilemma do people face about democracy?", answer: "It seems good in principle, but its practice often disappoints." },
      ],
      pyqExampleId: "4e575b30-fe81-4175-9fb9-6040cabb7824",
      traps: [
        {
          title: "Praising democracy without comparing",
          body: "A question that asks why it is better than other forms needs the comparison. Add what is missing under a dictatorship in at least some points.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxod-values",
      name: "The values of democracy",
      intuition:
        "A value is something worth keeping even when it brings no quick profit. Ask what democracy protects that money cannot buy.",
      definition:
        "- **Equality:** one vote of equal value and equality before the law.\n" +
        "- **Dignity and freedom** of the individual, including women and disadvantaged castes.\n" +
        "- **Accountability:** rulers chosen by the people and answerable to them.\n" +
        "- **Accommodation of diversity:** differences settled by negotiation.\n" +
        "- **Openness to correction:** mistakes can be seen and set right.\n" +
        "These are the deep values to which democracy appeals.",
      formula: {
        label: "One value point",
        latex: "\\text{Value} + \\text{One line on how democracy protects it}",
      },
      authoredExample: {
        prompt: "Show with three examples from daily life that democracy protects equality.",
        steps: [
          "At the polling booth a rich factory owner and a labourer each cast one vote of the same value.",
          "In a court, the same law applies to a minister and to a shopkeeper.",
          "A woman from a disadvantaged caste has the same right to contest an election as anyone else.",
        ],
        answer: "Equal votes, equality before the law and an equal right to contest show democracy's commitment to equality.",
      },
      selfCheckExample: {
        prompt: "Which value is seen when two language groups agree to share posts in a government?",
        steps: ["The groups settle a difference by negotiation and both get a place.", "This is accommodation of diversity."],
        answer: "Accommodation of social diversity.",
      },
      practiceSet: [
        { prompt: "Which value is at work when a government withdraws a faulty order after public criticism?", answer: "Openness to correcting mistakes." },
        { prompt: "Which value is protected when every citizen may speak against a policy?", answer: "Freedom of the individual." },
      ],
      pyqExampleId: "c90d92bf-2b17-4a63-91f9-ed8effd1bff0",
      traps: [
        {
          title: "Listing features in place of values",
          body: "Elections and parties are features. The values behind them are equality, freedom, dignity, accountability and respect for diversity.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxod-support",
      name: "Democracy's ability to generate its own support",
      intuition:
        "People who have used a vote and seen it count do not want to give it up. That loyalty is itself something democracy has produced.",
      definition:
        "- Democracy enjoys **overwhelming support** all over the world, both in countries with democratic regimes and in countries without them.\n" +
        "- People wish to be ruled by representatives elected by them, and believe democracy is suitable for their own country.\n" +
        "- Its ability to generate this support is an outcome that cannot be ignored.\n" +
        "Survey figures for South Asia help an examples-based answer.",
      table: {
        columns: ["What the survey measured", "South Asia", "India"],
        rows: [
          {
            cells: ["Support rule by leaders elected by the people", "94 per cent", "95 per cent"],
            noteAmber: "Board 2024 asked you to explain support as an outcome of democracy.",
            pyqExampleId: "2754700e-567a-4246-93dc-ac6b79da51c4",
          },
          { cells: ["Find democracy suitable for their country", "88 per cent", "92 per cent"] },
          { cells: ["Say their vote makes a difference", "65 per cent", "67 per cent"] },
        ],
      },
      selfCheckExample: {
        prompt: "In which South Asian country in the survey was democracy not preferred over dictatorship by most people?",
        steps: ["Most countries surveyed preferred democracy.", "Pakistan was the exception."],
        answer: "Pakistan.",
      },
      practiceSet: [
        { prompt: "Which form of government is the most widely supported in the world today?", answer: "Democracy." },
        { prompt: "Name the five South Asian countries covered by the survey.", answer: "Bangladesh, India, Nepal, Pakistan and Sri Lanka." },
      ],
      pyqExampleId: "2754700e-567a-4246-93dc-ac6b79da51c4",
      traps: [
        {
          title: "Support only from people already in democracies",
          body: "The support is found in countries with democratic regimes and also in countries without them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxod-never-ends",
      name: "Why the examination of democracy never ends",
      intuition:
        "Get a road to your village and next you will want a bus on it. Each success raises the bar for the next.",
      definition:
        "- As democracy passes one test, it **produces another test**.\n" +
        "- People who receive some benefits ask for more and want democracy to be even better.\n" +
        "- So when asked how it works, they bring up **more expectations and many complaints**.\n" +
        "- The complaints show that people are aware, expect more and look critically at those in power.\n" +
        "- Public dissatisfaction changes people from **subjects into citizens**.",
      formula: {
        label: "Cycle",
        latex: "\\text{Benefit} \\rightarrow \\text{Higher expectation} \\rightarrow \\text{Complaint} \\rightarrow \\text{Better democracy}",
      },
      authoredExample: {
        prompt: "A town gets piped water. A year later people protest about the timing of the supply. What does this show about democracy?",
        steps: [
          "An earlier demand has been met, so one test has been passed.",
          "People now expect more: water at convenient hours.",
          "Their protest shows awareness and a readiness to question those in power, which is a mark of citizens.",
        ],
        answer: "The new complaint shows rising expectations and aware citizens, so it is a sign of democracy at work.",
      },
      selfCheckExample: {
        prompt: "Why would a complete lack of public complaint be a doubtful sign in a democracy?",
        steps: ["Complaints show that people expect something and feel free to say so.", "Silence may mean they expect nothing or cannot speak."],
        answer: "Because complaints show awareness and freedom; their absence may mean people have stopped expecting or fear speaking.",
      },
      practiceSet: [
        { prompt: "What do people look at critically once they become aware in a democracy?", answer: "Power holders and the high and the mighty." },
        { prompt: "What do most individuals today believe about their vote?", answer: "That it makes a difference to how the government is run and to their own interest." },
      ],
      pyqExampleId: "fa1014f9-02ea-479d-9db1-899da838a88c",
      traps: [
        {
          title: "Reading complaints as failure",
          body: "Examiners want the opposite reading. Complaints show a successful democratic project in which people behave as citizens.",
        },
      ],
    },
  ],
};
