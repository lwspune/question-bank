import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_TW_RATES_NOTE: SubtopicNote = {
  subtopicName: "Work Rates",
  title: "Work Rates",
  oneLineDefinition:
    "A worker who needs n days for a job does one n-th of it each day, and a team's daily work is the sum of its members' daily work.",
  whyItMatters:
    "Eight questions in the bank, six EASY and two MODERATE, four from the 2024 shifts and four from the 2025 shifts. Each one is solved by turning days into a daily share and then adding or subtracting the shares. Every later page of this chapter is built on that one step.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chsltwra-add",
      name: "Adding the daily work of a team",
      intuition:
        "If Ravi paints a wall in 10 days, he paints a tenth of it every day. Days never add up across people, but daily shares do. Two people working side by side always finish sooner than the faster one alone.",
      definition:
        "- **One day's work**: a worker who takes n days does \\(\\frac{1}{n}\\) of the job a day.\n" +
        "- **Working together**: add the daily shares. The time taken is 1 divided by that sum.\n" +
        "- **Two workers, fast route**: time together \\(= \\frac{ab}{a + b}\\) (product over sum). It is safe for two workers only.\n" +
        "- **Unit method (the fastest)**: call the whole job the LCM of the given days. Each worker's daily units are the LCM divided by his days. Add the units, then divide the job by the daily total. No fractions appear.\n" +
        "- **Part of the job**: in d days a team does d times its daily share. The part left is 1 minus the part done.\n" +
        "- **Sense check**: the answer must be smaller than the fastest worker's own time.",
      formula: {
        label: "Time for a team",
        latex:
          "\\text{time together} = \\frac{1}{\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c}} \\qquad \\text{two workers: } \\frac{ab}{a + b} \\qquad \\text{work in } d \\text{ days} = d\\left(\\frac{1}{a} + \\frac{1}{b}\\right)",
        symbols: [
          { symbol: "a, b, c", meaning: "days each worker needs alone" },
          { symbol: "d", meaning: "days the team works" },
        ],
      },
      authoredExample: {
        prompt: "A can finish a job in 6 days, B in 12 days and C in 18 days. How long will the three take working together?",
        steps: [
          "Take the job as 36 units, the LCM of 6, 12 and 18.",
          "Daily units: A does \\(\\frac{36}{6} = 6\\), B does 3, C does 2. Together 11 units a day.",
          "Time \\(= \\frac{36}{11} = 3\\frac{3}{11}\\) days, which is less than A's 6 days, as it must be.",
        ],
        answer: "\\(3\\frac{3}{11}\\) days",
      },
      selfCheckExample: {
        prompt: "X can do a piece of work in 14 days and Y in 21 days. In how many days can they finish it together?",
        steps: [
          "Product over sum: \\(\\frac{14 \\times 21}{14 + 21} = \\frac{294}{35}\\).",
          "That is 8.4 days.",
        ],
        answer: "8.4 days (\\(8\\frac{2}{5}\\) days)",
      },
      practiceSet: [
        { prompt: "P can finish a job in 15 days and Q in 10 days. How many days do they take together?", answer: "6 days (\\(\\frac{150}{25}\\))" },
        {
          prompt: "A can do a work in 12 days and B in 18 days. They work together for 4 days. What part of the work is left?",
          answer: "\\(\\frac{4}{9}\\) (they do \\(\\frac{5}{36}\\) a day, so \\(\\frac{20}{36}\\) in 4 days)",
        },
        { prompt: "A, B and C can do a job alone in 20, 30 and 60 days. How long do they take working together?", answer: "10 days (60 units at 3 + 2 + 1 a day)" },
        { prompt: "Two workers can finish a task alone in 24 days and 40 days. How long do they take together?", answer: "15 days (\\(\\frac{960}{64}\\))" },
      ],
      pyqExampleId: "6712792c-088f-43fc-8500-79b4b0a7112a",
      traps: [
        {
          title: "Adding the days",
          body:
            "A worker who needs 9 days and one who needs 18 days do not need 27 days together. Add the daily shares, \\(\\frac{1}{9} + \\frac{1}{18} = \\frac{1}{6}\\), and the team finishes in 6 days, sooner than either alone.",
        },
        {
          title: "Writing abc over a + b + c for three workers",
          body:
            "Product over sum is a rule for two workers. For three, the time is \\(\\frac{abc}{ab + bc + ca}\\), or simply add the three daily shares in units.",
        },
        {
          title: "Giving the part done when the part left is asked",
          body:
            "After d days of joint work, the team's daily share times d is the part done. The question often asks what is left, which is 1 minus that.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltwra-missing",
      name: "One worker's time from the team's time",
      intuition:
        "If the team's daily work is known and one member's daily work is known, the rest of the team must be doing the difference. Subtract shares, never days.",
      definition:
        "- **Missing worker**: B's daily share \\(=\\) the team's daily share minus A's daily share.\n" +
        "- **Fast route**: if the team takes T days and A alone takes a days, B alone takes \\(\\frac{aT}{a - T}\\) days (product over difference).\n" +
        "- **Three in the team**: subtract every known member from the team's share; what is left belongs to the unknown one.\n" +
        "- **Unit method**: take the job as the LCM of T and a. The team's daily units minus A's daily units are B's daily units.\n" +
        "- The rule needs \\(a > T\\): one member alone is always slower than the whole team. If a printed question breaks this, read it again.",
      formula: {
        label: "The missing worker",
        latex: "\\frac{1}{b} = \\frac{1}{T} - \\frac{1}{a} \\qquad b = \\frac{aT}{a - T}",
        symbols: [
          { symbol: "T", meaning: "days the team takes" },
          { symbol: "a", meaning: "days the known worker takes alone" },
          { symbol: "b", meaning: "days the unknown worker takes alone" },
        ],
      },
      authoredExample: {
        prompt: "Meena and Tara together paint a room in 12 hours. Meena alone needs 20 hours. How long does Tara alone need?",
        steps: [
          "Take the job as 60 units, the LCM of 12 and 20.",
          "Together they paint 5 units an hour and Meena paints 3, so Tara paints 2 units an hour.",
          "Tara alone needs \\(\\frac{60}{2} = 30\\) hours. Product over difference agrees: \\(\\frac{20 \\times 12}{20 - 12} = 30\\).",
        ],
        answer: "30 hours",
      },
      selfCheckExample: {
        prompt: "A and B together finish a job in 8 hours. A alone takes 24 hours. How long does B alone take?",
        steps: [
          "\\(\\frac{24 \\times 8}{24 - 8} = \\frac{192}{16}\\).",
          "That is 12 hours.",
        ],
        answer: "12 hours",
      },
      practiceSet: [
        { prompt: "P and Q together can do a work in 14 days, and P alone in 21 days. In how many days can Q alone do it?", answer: "42 days (\\(\\frac{294}{7}\\))" },
        { prompt: "Two pumps together empty a well in 4 hours. One of them alone takes 12 hours. How long does the other take alone?", answer: "6 hours (\\(\\frac{48}{8}\\))" },
        {
          prompt: "A, B and C together finish a job in 5 days. A alone takes 15 days and B alone 20 days. How long does C alone take?",
          answer: "12 days (60 units: team 12 a day, A 4, B 3, so C 5)",
        },
        { prompt: "A and B together finish a task in 9 days. A alone takes 18 days. How long does B alone take?", answer: "18 days (both work at the same rate)" },
      ],
      pyqExampleId: "5b9c258d-9b55-480b-aaae-158cb8a642d1",
      traps: [
        {
          title: "Subtracting the times",
          body:
            "If a team takes 10 days and one member 15 days, the other member does not take 5 days. Subtract the daily shares: \\(\\frac{1}{10} - \\frac{1}{15} = \\frac{1}{30}\\), so 30 days.",
        },
        {
          title: "Using product over sum for the missing worker",
          body:
            "Product over sum gives the time of two workers together. To find one worker from the team's time, divide by the difference: \\(\\frac{aT}{a - T}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltwra-pairs",
      name: "Pairs of workers and linked rates",
      intuition:
        "When the question gives A with B, B with C and C with A, each person has been counted in two of the pairs. So the three pair shares add up to the team's share twice over.",
      definition:
        "- **Three pairs given**: add the three pair shares and halve the result. That is the share of A, B and C together.\n" +
        "- **One person alone**: the team's share minus the share of the pair that leaves him out. A alone \\(=\\) (A + B + C) minus (B + C).\n" +
        "- **Unit method**: take the job as the LCM of the three pair times; the pair units add up to twice the team's units.\n" +
        "- **Linked rates**: write every link in daily shares. \"A does it in the same time as B and C together\" means \\(a = b + c\\) for the shares, not for the days. Then put the link into the other given sum.",
      formula: {
        label: "Three pairs",
        latex: "\\text{share of } (A + B + C) = \\frac{1}{2}\\left(\\frac{1}{x} + \\frac{1}{y} + \\frac{1}{z}\\right)",
        symbols: [
          { symbol: "x, y, z", meaning: "days taken by the pairs A and B, B and C, C and A" },
        ],
      },
      authoredExample: {
        prompt: "A and B can do a job in 9 days, B and C in 12 days, and C and A in 18 days. How long do all three take together, and how long does A take alone?",
        steps: [
          "Take the job as 36 units. The pairs do 4, 3 and 2 units a day.",
          "\\(4 + 3 + 2 = 9\\) is twice the team, so A, B and C together do 4.5 units a day and take \\(\\frac{36}{4.5} = 8\\) days.",
          "A alone \\(= 4.5 - 3 = 1.5\\) units a day (the team minus the pair B and C), so A takes \\(\\frac{36}{1.5} = 24\\) days.",
        ],
        answer: "8 days together; A alone 24 days",
      },
      selfCheckExample: {
        prompt: "P and Q can finish a job in 15 days, Q and R in 20 days, and R and P in 30 days. How long will P, Q and R take working together?",
        steps: [
          "Take the job as 60 units. The pairs do 4, 3 and 2 units a day, which add to 9.",
          "Halve it: the three together do 4.5 units a day, so \\(\\frac{60}{4.5} = 13\\frac{1}{3}\\) days.",
        ],
        answer: "\\(13\\frac{1}{3}\\) days",
      },
      practiceSet: [
        {
          prompt: "A and B can do a work in 20 days, B and C in 30 days, and C and A in 24 days. In how many days can B alone do it?",
          answer: "48 days (120 units: pairs 6, 4, 5; team 7.5; B \\(= 7.5 - 5\\))",
        },
        {
          prompt: "A works as fast as B and C together. A and B together finish a job in 12 days, and C alone in 60 days. How long does A alone take?",
          answer: "20 days (\\(2a = \\frac{1}{12} + \\frac{1}{60} = \\frac{1}{10}\\))",
        },
        { prompt: "A, B and C together finish a job in 6 days, and A and B together in 10 days. How long does C alone take?", answer: "15 days (\\(\\frac{1}{6} - \\frac{1}{10} = \\frac{1}{15}\\))" },
      ],
      pyqExampleId: "725b5d6b-05b8-4ff7-b310-694ebccce860",
      traps: [
        {
          title: "Forgetting to halve the pair total",
          body:
            "The shares of the three pairs add up to twice the share of all three people, because each person sits in two pairs. Halve the sum before you find the team's time.",
        },
        {
          title: "Writing a link in days",
          body:
            "\"A takes as long as B and C together\" means A's daily share equals the sum of B's and C's shares. Adding B's days to C's days gives nothing useful.",
        },
      ],
    },
  ],
};
