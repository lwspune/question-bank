import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_ROR_DAYS_NOTE: SubtopicNote = {
  subtopicName: "Weekly Schedules",
  title: "Weekly Schedules",
  oneLineDefinition:
    "Six or seven people, each with an event such as an exam, interview or flight on a different day of one week, placed from clues about who comes before or after whom and how many come between.",
  whyItMatters:
    "Twenty questions in the bank, one of them EASY. Eighteen use a full week from Monday to Sunday and two a week from Monday to Saturday. A week is a row of days, so the row method carries over: number Monday 1 to Sunday 7 and every clue becomes a small sum.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrorda-line",
      name: "Number the days, then count",
      intuition:
        "Days are places in a line that starts on Monday. Call Monday 1 and Sunday 7, and 'only two people have exams between R and T' just says their day numbers differ by 3.",
      definition:
        "- **Number the days:** Monday 1, Tuesday 2, Wednesday 3, Thursday 4, Friday 5, Saturday 6, Sunday 7. In a Monday to Saturday week, the last day is 6.\n" +
        "- **First day** is 1 and **last day** is 7. The \\(m\\)th last day is day \\(8 - m\\), so the third last day is Friday.\n" +
        "- **Only \\(k\\) before X:** day \\(k + 1\\). **Only \\(k\\) after X:** day \\(7 - k\\).\n" +
        "- **Only \\(k\\) between X and Y:** day numbers differ by \\(k + 1\\). Try both sides and strike a day below 1 or above 7.\n" +
        "- **Five between in a seven-day week** can only be Monday and Sunday.\n" +
        "- **The week does not wrap:** Sunday is not followed by Monday inside the puzzle.",
      formula: {
        label: "Day from a count",
        latex: "\\text{only } k \\text{ before} \\Rightarrow k + 1 \\qquad \\text{only } k \\text{ after} \\Rightarrow 7 - k \\qquad m\\text{th last} \\Rightarrow 8 - m",
        symbols: [
          { symbol: "k", meaning: "people with events before, or after, the person" },
          { symbol: "m", meaning: "the place counted back from the last day" },
        ],
      },
      authoredExample: {
        prompt:
          "Each of A, B, C, D, E, F and G has a meeting on a different day of one week, Monday to Sunday. Only four people have meetings after C. Only one person has a meeting between C and E. E's meeting is not on Monday. Only three people have meetings between E and G. B's meeting is on the second last day of the week. A's meeting is not on Sunday. How many people have meetings between G and B?",
        steps: [
          "C is on day \\(7 - 4 = 3\\), Wednesday. E is on day 1 or 5; not Monday, so Friday (5).",
          "G is on day \\(5 - 4 = 1\\), Monday (day 9 does not exist). B is on day \\(8 - 2 = 6\\), Saturday.",
          "Tuesday and Sunday are left; A is not on Sunday, so A is on Tuesday and D on Sunday.",
          "Between G (day 1) and B (day 6) are days 2 to 5.",
        ],
        answer: "4",
      },
      selfCheckExample: {
        prompt:
          "Each of P, Q, R, S, T, U and V has a class on a different day of one week, Monday to Sunday. Only two people have classes before T. Only five people have classes between U and V, and U's class is before V's. Only one person has a class between T and S, and S's class is after T's. R's class is on the day after S's. Q's class is not on Tuesday. Who has the class on Thursday?",
        steps: [
          "T is on day 3. Five between puts U on Monday and V on Sunday.",
          "S is on day \\(3 + 2 = 5\\) and R on day 6.",
          "Days 2 and 4 are left; Q is not on Tuesday, so Q is on Thursday and P on Tuesday.",
        ],
        answer: "Q",
      },
      practiceSet: [
        { prompt: "In a week from Monday to Sunday, which day is the fourth last day?", answer: "Thursday", method: "Day \\(8 - 4 = 4\\)." },
        { prompt: "In a week from Monday to Sunday, only three people have exams after K. On which day is K's exam?", answer: "Thursday", method: "Day \\(7 - 3 = 4\\)." },
        {
          prompt: "In a week from Monday to Sunday, L's exam is on Tuesday and only three people have exams between L and M. On which day is M's exam?",
          answer: "Saturday",
          method: "Day \\(2 + 4 = 6\\); \\(2 - 4\\) is below 1.",
        },
        { prompt: "In a week from Monday to Saturday, only four people have matches between X and Y. On which two days are their matches?", answer: "Monday and Saturday" },
      ],
      pyqExampleId: "577f60e2-96ba-4cc9-9b4b-cd7be58ae989",
      traps: [
        {
          title: "Taking 'third last' as day 7 minus 3",
          body:
            "The last day is the first one counted back, so the third last day of a Monday to Sunday week is Friday, day 5, not Thursday.",
        },
        {
          title: "Wrapping the week round",
          body:
            "A schedule is one week from Monday to Sunday. Three days after Saturday is not Tuesday here; it does not exist, so strike that case.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrorda-blocks",
      name: "Immediately before and after: find the free run",
      intuition:
        "'B has the test immediately before C, and D immediately after C' is one block of three days in a row. Once the fixed days are written in, there is usually only one run of free days long enough to hold it.",
      definition:
        "- **Immediately after** means the very next day; **immediately before** the day just before. Two such clues joined at one person make a block of three.\n" +
        "- **Find the runs:** write the free days in order and mark each run of free days next to each other. A block of length \\(b\\) fits only in a run of at least \\(b\\) days.\n" +
        "- **Edge clues:** 'P has the exam immediately after S but not on Sunday' strikes the place where the block would end on Sunday.\n" +
        "- **Two runs fit:** test each, as with floors, and let a 'not' clue or a gap clue decide.\n" +
        "- **Speed move:** place blocks straight after the fixed days. They have the fewest places to go.",
      authoredExample: {
        prompt:
          "Each of A, B, C, D, E, F and G has an interview on a different day of one week, Monday to Sunday. D's interview is on Tuesday and G's is on Saturday. F's interview is on the day immediately after B's, and C's is on the day immediately after F's. E's interview is before A's. On which day is A's interview?",
        steps: [
          "Free days: Monday, Wednesday, Thursday, Friday and Sunday.",
          "B, F and C need three days in a row. The only such run is Wednesday, Thursday, Friday: B Wednesday, F Thursday, C Friday.",
          "Monday and Sunday are left; E is before A, so E is on Monday and A on Sunday.",
        ],
        answer: "Sunday",
      },
      selfCheckExample: {
        prompt:
          "Each of P, Q, R, S, T and U has a match on a different day of one week, Monday to Saturday. R's match is on Thursday. P's match is on the last day of the week. Q's match is on the day immediately after T's. U's match is on the day immediately after Q's. Who has the match on Tuesday?",
        steps: [
          "R is on Thursday and P on Saturday.",
          "Free days: Monday, Tuesday, Wednesday and Friday. T, Q and U need three days in a row: Monday, Tuesday, Wednesday.",
          "So T is on Monday, Q on Tuesday and U on Wednesday. S takes Friday.",
        ],
        answer: "Q",
      },
      practiceSet: [
        {
          prompt: "In a week from Monday to Sunday, the only free days are Monday, Wednesday, Thursday and Sunday. X's exam is on the day immediately before Y's. On which days are their exams?",
          answer: "X on Wednesday and Y on Thursday",
        },
        {
          prompt: "In a week from Monday to Sunday, only Tuesday, Wednesday, Friday, Saturday and Sunday are free. Three people must have exams on three days in a row. Which three days?",
          answer: "Friday, Saturday and Sunday",
        },
        {
          prompt: "In a week from Monday to Sunday, the only free days are Monday, Tuesday, Saturday and Sunday. M's exam is on the day immediately after N's, and M's exam is not on Sunday. On which day is M's exam?",
          answer: "Tuesday",
        },
        { prompt: "K's flight is on Friday, and L's flight is on the day immediately before K's. On which day is L's flight?", answer: "Thursday" },
      ],
      pyqExampleId: "932f9d40-0af0-43b9-b8cf-6b73b3243fec",
      traps: [
        {
          title: "Reading 'after' as 'immediately after'",
          body:
            "'K has an exam after J' allows any number of days between them. Only 'immediately after' makes the two days next to each other.",
        },
        {
          title: "Fitting a block across a taken day",
          body:
            "A block of three needs three free days with no taken day inside. Friday, Saturday, Sunday is not a free run if Saturday is already someone's.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrorda-chains",
      name: "Order-only clues and 'not' clues come last",
      intuition:
        "'X has an interview after B but before A' gives an order and no day. Treat it the way you treat a chain in a stack: when the fixed clues leave exactly three free days, B, X and A take them in that order.",
      definition:
        "- **Chain clue:** gives order only. Use it when the number of free days equals the number of names in the chain.\n" +
        "- **A chain after a fixed day:** if R, Q and S all come after V on Thursday, and only Friday, Saturday and Sunday are after Thursday, the chain fills those three days.\n" +
        "- **'Not' clues:** 'not on Monday', 'not on Friday' strike one day. Use them to break a tie between two ways of filling.\n" +
        "- **Spare days:** if four free days remain for a chain of three, the chain alone cannot fix them. Find the clue that settles the fourth day first.\n" +
        "- **Check** every clue against the finished week before you answer.",
      authoredExample: {
        prompt:
          "Each of J, K, L, M, N, O and P has a test on a different day of one week, Monday to Sunday. N's test is on Tuesday. Only three people have tests between N and L. Only one person has a test between L and J. M's test is on the day immediately after L's. O's test is after K's but before P's. Whose test is on Friday?",
        steps: [
          "N is on Tuesday (day 2). L is on day \\(2 + 4 = 6\\), Saturday.",
          "J is on day 4 or 8; only Thursday (4) exists. M is on Sunday, the day after L.",
          "Monday, Wednesday and Friday are left for the chain K, O, P in that order: K Monday, O Wednesday, P Friday.",
        ],
        answer: "P",
      },
      selfCheckExample: {
        prompt:
          "Each of A, B, C, D, E, F and G has a flight on a different day of one week, Monday to Sunday. B's flight is on Thursday. A, C and F all fly after B, with C before F and F before A. E does not fly on Monday or Wednesday. G flies before D. Who flies on Wednesday?",
        steps: [
          "After Thursday only Friday, Saturday and Sunday remain: C Friday, F Saturday, A Sunday.",
          "Monday, Tuesday and Wednesday are left. E can only be on Tuesday.",
          "G before D: G on Monday and D on Wednesday.",
        ],
        answer: "D",
      },
      practiceSet: [
        {
          prompt: "In a week from Monday to Sunday, only Tuesday, Thursday and Saturday are free, and X, Y and Z must take them. X is before Y, and Y is before Z. On which day is Y?",
          answer: "Thursday",
        },
        {
          prompt: "In a week from Monday to Sunday, P's exam is on Thursday. Q, R and S all have exams after P, with Q before R and R before S. On which day is S's exam?",
          answer: "Sunday",
        },
        {
          prompt: "In a week from Monday to Sunday, only Monday and Saturday are free for T and U, and T's exam is not on Monday. On which day is U's exam?",
          answer: "Monday",
        },
        { prompt: "Does 'B has an exam after C' mean that B's exam is on the day after C's?", answer: "No, only that it is on some later day." },
      ],
      pyqExampleId: "aef4e05f-63a1-4efc-889f-d8a1e1d5db97",
      traps: [
        {
          title: "Using the chain before the fixed days",
          body:
            "An order clue with seven days open has dozens of ways to fit. Fix every day you can first; by then the chain usually fits only one way.",
        },
        {
          title: "Forgetting the 'not' clue at the end",
          body:
            "'L does not have an exam on Monday' often decides the last two names. Read it again when only two days are left.",
        },
      ],
    },
  ],
};
