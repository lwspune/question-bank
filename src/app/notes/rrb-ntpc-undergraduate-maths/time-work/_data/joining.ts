import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_TW_JOINING_NOTE: SubtopicNote = {
  subtopicName: "Workers Joining and Leaving",
  title: "Workers Joining and Leaving",
  oneLineDefinition:
    "A worker who needs n days for a job does one nth of it each day, rates add when people work together, and a job where someone leaves is done in two stretches.",
  whyItMatters:
    "Twenty-four questions in the bank, sixteen EASY and eight MODERATE. Fourteen of them are the same frame with new numbers: A needs 12 days, B needs some other number, both work a few days and then A leaves. The rest add a third worker, or a worker who leaves a few days before the end.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrutwjo-units",
      name: "One day's work and the LCM unit",
      intuition:
        "If a painter needs 15 days for a wall, each day she paints one fifteenth of it. Two painters together paint their two shares each day, so it is the daily shares that add, never the days.",
      definition:
        "- **One day's work:** a worker who finishes a job in \\(n\\) days does \\(\\frac{1}{n}\\) of it each day.\n" +
        "- **Working together:** add the daily shares, then turn the total back into days. For two workers this gives \\(T = \\frac{ab}{a + b}\\).\n" +
        "- **Work left:** work done \\(=\\) daily share \\(\\times\\) days worked, and work left \\(= 1 -\\) work done.\n" +
        "- **Fast route (LCM units):** call the whole job the LCM of the given days. Every daily share becomes a whole number of units, and the sums need no fractions. Times of 10 and 15 days: the job is 30 units, the workers do 3 and 2 units a day, 5 together, so 6 days.\n" +
        "- **Where the shortcut stops:** \\(\\frac{ab}{a + b}\\) is for exactly two workers who work the whole time. With a third worker, or with someone who leaves, go back to daily shares or units.",
      formula: {
        label: "Two workers together",
        latex: "\\frac{1}{T} = \\frac{1}{a} + \\frac{1}{b} \\qquad T = \\frac{ab}{a + b}",
        symbols: [
          { symbol: "a, b", meaning: "days each worker needs alone" },
          { symbol: "T", meaning: "days they need together" },
        ],
      },
      authoredExample: {
        prompt: "P can paint a fence in 10 days and Q can paint it in 15 days. How many days do they take working together?",
        steps: [
          "Take the fence as 30 units, the LCM of 10 and 15.",
          "P paints \\(30 \\div 10 = 3\\) units a day and Q paints \\(30 \\div 15 = 2\\).",
          "Together they paint 5 units a day, so they need \\(30 \\div 5 = 6\\) days.",
          "Check with the formula: \\(\\frac{10 \\times 15}{10 + 15} = \\frac{150}{25} = 6\\).",
        ],
        answer: "6 days",
      },
      selfCheckExample: {
        prompt: "R can finish a job in 14 days and S can finish it in 35 days. In how many days do they finish it together?",
        steps: [
          "Take the job as 70 units, the LCM of 14 and 35.",
          "R does 5 units a day and S does 2, so 7 together.",
          "\\(70 \\div 7 = 10\\) days.",
        ],
        answer: "10 days",
      },
      practiceSet: [
        { prompt: "A can do a job in 20 days. What fraction of the job does A do in 4 days?", answer: "\\(\\frac{1}{5}\\)" },
        { prompt: "X can do a job in 21 days and Y in 42 days. How many days do they take together?", answer: "14 days" },
        {
          prompt: "Two workers need 15 days and 45 days for a job. Taking the job as 45 units, how many units a day do they do together?",
          answer: "4 units (3 and 1)",
        },
        {
          prompt: "A and B together finish a job in 10 days. What fraction of the job is left after they work together for 3 days?",
          answer: "\\(\\frac{7}{10}\\)",
        },
      ],
      traps: [
        {
          title: "Adding the days",
          body:
            "Workers who need 10 and 15 days do not need 25 days together, nor 12.5. Daily shares add, so together they always need fewer days than the faster worker alone: here 6.",
        },
        {
          title: "Stopping at the daily share",
          body:
            "A result of \\(\\frac{1}{6}\\) of the job a day is a rate, not an answer. Turn it over: the job takes 6 days.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutwjo-leaves",
      name: "Two work together, then one leaves",
      intuition:
        "The job is done in two stretches. In the first both people work; in the second only the one who stayed. Find what the first stretch finished, and share out what is left at the stayer's own speed.",
      definition:
        "- **Step 1:** work done together in \\(d\\) days \\(= d \\times\\) (A's daily share \\(+\\) B's daily share).\n" +
        "- **Step 2:** work left \\(=\\) whole job \\(-\\) step 1.\n" +
        "- **Step 3:** days for the one who stays \\(=\\) work left \\(\\div\\) that person's daily share.\n" +
        "- **Read the question:** \"how many more days\" is step 3. \"In how many days is the whole work completed\" is \\(d +\\) step 3. Both numbers are usually among the options.\n" +
        "- **Fast route:** the person who stays works from the first day to the last. If B stays for \\(t\\) days in all and A works \\(d\\) days, then \\(\\frac{d}{a} + \\frac{t}{b} = 1\\). With A at 10 days, B at 40 days and \\(d = 2\\): \\(t = 40\\left(1 - \\frac{2}{10}\\right) = 32\\), so B needs 30 more days. This works only when one person is there from start to finish.",
      formula: {
        label: "The worker who stays",
        latex: "\\frac{d}{a} + \\frac{t}{b} = 1 \\qquad \\text{more days} = t - d",
        symbols: [
          { symbol: "a", meaning: "days the worker who leaves needs alone" },
          { symbol: "b", meaning: "days the worker who stays needs alone" },
          { symbol: "d", meaning: "days both work together" },
          { symbol: "t", meaning: "days the worker who stays works in all" },
        ],
      },
      authoredExample: {
        prompt:
          "A can finish a job in 16 days and B can finish it in 48 days. They work together for 6 days, and then A leaves. How many more days does B need?",
        steps: [
          "Take the job as 48 units: A does 3 units a day and B does 1.",
          "In 6 days together they do \\(6 \\times 4 = 24\\) units, leaving 24.",
          "B alone needs \\(24 \\div 1 = 24\\) more days.",
          "Check with the fast route: \\(t = 48\\left(1 - \\frac{6}{16}\\right) = 30\\) days in all for B, and \\(30 - 6 = 24\\).",
        ],
        answer: "24 more days",
      },
      selfCheckExample: {
        prompt:
          "M can finish a job in 10 days and N can finish it in 25 days. They work together for 2 days, and then N leaves. In how many days in all is the job finished?",
        steps: [
          "Take the job as 50 units: M does 5 a day and N does 2.",
          "In 2 days they do \\(2 \\times 7 = 14\\) units, leaving 36.",
          "M needs \\(36 \\div 5 = 7.2\\) more days, so the job takes \\(2 + 7.2 = 9.2\\) days in all.",
        ],
        answer: "9.2 days",
      },
      practiceSet: [
        {
          prompt: "A can do a job in 15 days and B in 30 days. They work together for 5 days, and then A leaves. How many more days does B take?",
          answer: "15 days",
        },
        {
          prompt: "P and Q can do a job in 9 days and 18 days. They work together for 3 days, and then P leaves. How many more days does Q need?",
          answer: "9 days",
        },
        {
          prompt: "X can finish a job in 20 days and Y in 30 days. Both work for 6 days, and then Y leaves. How many more days does X take?",
          answer: "10 days",
        },
        {
          prompt:
            "A alone needs 40 days for a job. A and B work together and finish half of it, and then B leaves. How many more days does A need for the other half?",
          answer: "20 days",
        },
      ],
      pyqExampleId: "1e48caf7-63c2-428e-9af9-3f9aa0eb1180",
      traps: [
        {
          title: "Giving the total when the question asks for more days",
          body:
            "If both work 6 days and the stayer then needs 24 days, the answer to \"how many more days\" is 24 and to \"the whole work was completed in\" is 30. Underline which one the question asks before you pick.",
        },
        {
          title: "Using the wrong rate after someone leaves",
          body:
            "Once A has left, only B's daily share finishes the job. Dividing the work left by the pair's combined share gives far too few days.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutwjo-team",
      name: "Three workers and a team that changes",
      intuition:
        "Nothing new happens with three people: a team's daily share is the sum of its members' shares, and the job still runs in stretches. Only the team changes from one stretch to the next.",
      definition:
        "- Take the job as the LCM of all the given times, so every worker's daily units are whole.\n" +
        "- First stretch: the first team's daily units \\(\\times\\) its days.\n" +
        "- Second stretch: units left \\(\\div\\) the new team's daily units.\n" +
        "- If a stretch length is unknown (both stretches last \\(x\\) days), write one equation: first team's units \\(\\times x +\\) second team's units \\(\\times x =\\) whole job.\n" +
        "- A fraction such as \\(\\frac{20}{7}\\) days is a normal answer: it means the new team's daily units do not divide what is left.",
      formula: {
        label: "Work in two stretches",
        latex: "r_1 d_1 + r_2 d_2 = W",
        symbols: [
          { symbol: "\\(r_1, r_2\\)", meaning: "daily units of the team in each stretch" },
          { symbol: "\\(d_1, d_2\\)", meaning: "days in each stretch" },
          { symbol: "W", meaning: "the whole job in units" },
        ],
      },
      authoredExample: {
        prompt:
          "A, B and C can finish a job in 6, 9 and 18 days. All three start together. After 2 days A leaves, and B and C finish the job. How many more days do B and C need?",
        steps: [
          "Take the job as 18 units: A does 3 a day, B 2 and C 1.",
          "In 2 days all three do \\(2 \\times 6 = 12\\) units, leaving 6.",
          "B and C do 3 units a day, so they need \\(6 \\div 3 = 2\\) more days.",
        ],
        answer: "2 more days",
      },
      selfCheckExample: {
        prompt:
          "P, Q and R can do a job in 10, 20 and 40 days. P and Q work together for 4 days. Then P leaves and R joins Q. How many more days do Q and R need?",
        steps: [
          "Take the job as 40 units: P does 4 a day, Q 2 and R 1.",
          "P and Q do \\(4 \\times 6 = 24\\) units in 4 days, leaving 16.",
          "Q and R do 3 units a day: \\(16 \\div 3 = 5\\frac{1}{3}\\) days.",
        ],
        answer: "\\(5\\frac{1}{3}\\) days",
      },
      practiceSet: [
        { prompt: "X, Y and Z can do a job in 8, 12 and 24 days. How many days do all three take together?", answer: "4 days" },
        {
          prompt:
            "A, B and C can finish a job in 6, 12 and 12 days. All three work for x days, then A leaves, and B and C finish the job in another x days. Find x.",
          answer: "\\(x = 2\\)",
        },
        {
          prompt:
            "A, B and C can do a job in 12, 15 and 20 days. A and B work for 2 days, then B leaves and C joins A. How many more days are needed?",
          answer: "5.25 days",
        },
        {
          prompt: "Three workers can do a job alone in 9, 18 and 36 days. All three work together for 3 days. What fraction of the job is left?",
          answer: "\\(\\frac{5}{12}\\)",
        },
      ],
      pyqExampleId: "41ec74e2-cafd-479e-aa36-b00604a037a6",
      traps: [
        {
          title: "Taking the LCM of only two of the times",
          body:
            "With workers at 10, 12 and 15 days the job must be 60 units, which all three divide. A unit of 30 leaves the 12-day worker at 2.5 units a day and invites slips.",
        },
        {
          title: "Keeping the leaver in the second stretch",
          body:
            "After A withdraws, the second stretch runs at the remaining members' units only. Write the new team's daily units again before you divide.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutwjo-before",
      name: "Leaving a few days before the end",
      intuition:
        "\"Left 3 days before the work was completed\" does not tell you when the person left, because you do not yet know when the work ends. So name the total time T and write everyone's working days in terms of T.",
      definition:
        "- Let the whole job take \\(T\\) days.\n" +
        "- A worker who stays throughout works \\(T\\) days; one who leaves \\(k\\) days before the end works \\(T - k\\) days; one who leaves after \\(d\\) days works \\(d\\) days.\n" +
        "- Add each worker's daily share \\(\\times\\) days worked and set the sum equal to the whole job. Solve for \\(T\\).\n" +
        "- Check that every working time is positive and fits the story. A negative stretch means a \"before the end\" was read as \"after\".",
      formula: {
        label: "Leaving k days before the end",
        latex: "\\frac{T}{a} + \\frac{T - k}{b} = 1",
        symbols: [
          { symbol: "a", meaning: "days the worker who stays needs alone" },
          { symbol: "b", meaning: "days the worker who leaves needs alone" },
          { symbol: "k", meaning: "days before the end that the worker leaves" },
          { symbol: "T", meaning: "days the whole job takes" },
        ],
      },
      authoredExample: {
        prompt:
          "A can do a job in 20 days and B in 30 days. They start together, but A leaves 5 days before the job is finished. How many days does the job take in all?",
        steps: [
          "Let the job take \\(T\\) days: B works \\(T\\) days and A works \\(T - 5\\).",
          "Take the job as 60 units: A does 3 a day and B does 2.",
          "\\(3(T - 5) + 2T = 60\\), so \\(5T = 75\\) and \\(T = 15\\).",
          "Check: A works 10 days (30 units) and B 15 days (30 units), 60 in all.",
        ],
        answer: "15 days",
      },
      selfCheckExample: {
        prompt:
          "P and Q can finish a job in 12 days and 18 days. They start together, and Q leaves 4 days before the job is done. How long does the whole job take?",
        steps: [
          "Take the job as 36 units: P does 3 a day and Q does 2.",
          "P works \\(T\\) days and Q works \\(T - 4\\): \\(3T + 2(T - 4) = 36\\).",
          "\\(5T = 44\\), so \\(T = 8.8\\) days. Q works 4.8 days, which fits.",
        ],
        answer: "8.8 days",
      },
      practiceSet: [
        {
          prompt: "X and Y can do a job in 10 and 15 days. They start together, and Y leaves 5 days before the end. How many days does the job take?",
          answer: "8 days",
        },
        {
          prompt: "A and B can do a job in 8 and 24 days. They start together, and A leaves 2 days before the end. How many days does the job take?",
          answer: "7.5 days",
        },
        {
          prompt: "A job takes T days in all, and one worker leaves 3 days before it is finished. For how many days did that worker work?",
          answer: "\\(T - 3\\) days",
        },
        {
          prompt:
            "A, B and C can finish a job in 10, 20 and 20 days. All three start together; A leaves after 2 days and B leaves 3 days before the end. How many days does the job take?",
          answer: "9.5 days",
        },
      ],
      pyqExampleId: "16d66fb3-6756-4273-9a8f-6bda6d8c9136",
      traps: [
        {
          title: "Reading before the end as after",
          body:
            "\"Left 3 days before the work was completed\" means the worker worked \\(T - 3\\) days, not 3 days. Only \"left after 3 days\" gives 3.",
        },
        {
          title: "Skipping the story check",
          body:
            "When one worker leaves after a fixed number of days and another leaves near the end, check the answer puts the events in the stated order. A total that makes a working time negative comes from a wrong equation.",
        },
      ],
    },
  ],
};
