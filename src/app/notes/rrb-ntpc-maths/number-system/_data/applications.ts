import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_NS_APPLICATIONS_NOTE: SubtopicNote = {
  subtopicName: "HCF and LCM Applications",
  title: "HCF and LCM Applications",
  oneLineDefinition:
    "Things that repeat at fixed gaps meet again after the LCM of the gaps, and an unknown number or a set of three numbers is pinned down one prime at a time from its HCF and LCM conditions.",
  whyItMatters:
    "Eleven questions in the bank: four EASY, four MODERATE and three HARD, the only HARD rows in the chapter. The four EASY ones are bells, sprays and machines that start together. The harder seven give pairwise HCFs or LCMs of three numbers, or an LCM and HCF condition on one unknown, and ask for the smallest numbers or how many values fit. Prime powers settle every one of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbnsap-together",
      name: "Events that repeat together",
      intuition:
        "A bell that rings every 12 minutes rings at every multiple of 12. Two bells ring together at times that are multiples of both gaps, and the first such time after the start is the LCM. After that the pattern repeats, so they meet once every LCM.",
      definition:
        "- Things that start together and repeat every \\(t_1, t_2, t_3\\) units meet again after \\(\\text{LCM}(t_1, t_2, t_3)\\).\n" +
        "- **The n-th meeting, counting the start as the first,** is \\(n - 1\\) gaps after the start: start \\(+ (n - 1) \\times \\text{LCM}\\).\n" +
        "- **How many meetings in a period T, counting the start:** \\(\\frac{T}{\\text{LCM}} + 1\\) (drop any part of a gap left over).\n" +
        "- Put every gap in the same unit before taking the LCM, then turn the answer into hours and minutes at the end.\n" +
        "- **Which one to use:** \"together again\", \"at the same time\", \"smallest length all can measure\" ask for the **LCM**. \"Largest equal piece\" or \"largest number that divides each\" ask for the **HCF**.",
      formula: {
        label: "Repeating together",
        latex:
          "\\text{n-th meeting} = \\text{start} + (n - 1) \\times \\text{LCM}(t_1, t_2, \\ldots)",
      },
      authoredExample: {
        prompt:
          "Three lights flash every 16, 24 and 40 seconds. They flash together at 10:00:00 a.m. At what time do they flash together for the fourth time, counting the first?",
        steps: [
          "\\(16 = 2^4\\), \\(24 = 2^3 \\times 3\\), \\(40 = 2^3 \\times 5\\), so the LCM is \\(2^4 \\times 3 \\times 5 = 240\\) seconds, which is 4 minutes.",
          "The fourth flash is 3 gaps after the first: \\(3 \\times 4 = 12\\) minutes.",
          "10:00:00 a.m. plus 12 minutes is 10:12:00 a.m.",
        ],
        answer: "10:12:00 a.m.",
      },
      selfCheckExample: {
        prompt:
          "Two buses leave a depot every 25 and 35 minutes. Both leave together at 7:00 a.m. When do they next leave together?",
        steps: [
          "\\(\\text{LCM}(25, 35) = 5^2 \\times 7 = 175\\) minutes, which is 2 hours 55 minutes.",
          "7:00 a.m. plus 2 hours 55 minutes is 9:55 a.m.",
        ],
        answer: "9:55 a.m.",
      },
      practiceSet: [
        {
          prompt:
            "Three bells ring every 6, 8 and 12 minutes and ring together at the start. How many times do they ring together in 2 hours, counting the start?",
          answer: "LCM 24 minutes; \\(120 \\div 24 = 5\\) gaps, so 6 times",
        },
        {
          prompt: "Two runners take 45 seconds and 60 seconds a lap and start together. After how many seconds are they together at the start again?",
          answer: "\\(\\text{LCM}(45, 60) = 180\\) seconds",
        },
        {
          prompt: "Three alarms go off every 20, 30 and 50 minutes and go off together at 8:00 a.m. When do they next go off together?",
          answer: "LCM 300 minutes = 5 hours, so at 1:00 p.m.",
        },
        {
          prompt:
            "Three lamps blink every 9, 12 and 15 seconds and blink together at 6:00:00 p.m. When do they blink together for the third time, counting the first?",
          answer: "LCM 180 seconds; 2 gaps = 6 minutes, so at 6:06:00 p.m.",
        },
      ],
      pyqExampleId: "ba91313e-e2ee-448a-85a2-d5f77b0416b2",
      traps: [
        {
          title: "Counting the first meeting as a gap",
          body:
            "If the start counts as the first meeting, the fifth meeting is 4 gaps later, not 5. Write the times out for a small case if unsure: start, then one gap, then two.",
        },
        {
          title: "Taking the LCM of gaps in different units",
          body:
            "A gap of 2 hours and a gap of 45 minutes must both be in minutes (120 and 45) before the LCM. The LCM of 2 and 45 means nothing.",
        },
        {
          title: "Using the HCF for together again",
          body:
            "Meeting again needs a time that is a multiple of every gap, which is the LCM. The HCF answers the opposite kind of question: the largest piece that fits into each length.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbnsap-unknown",
      name: "An unknown number from LCM and HCF conditions",
      intuition:
        "An LCM condition says how much of each prime the richest number has; an HCF condition says how much the poorest shared amount is. Look at one prime at a time and each condition becomes a small rule about one power of the unknown.",
      definition:
        "- Factorise every given number and write the unknown as \\(N = 2^a \\times 3^b \\times 5^c \\times \\ldots\\).\n" +
        "- **LCM condition:** for each prime, the highest power among the numbers, N included, must equal the power in the LCM. If the other numbers already reach that power, N may have any power up to it. If they do not, N must carry exactly that power. N can have no prime the LCM lacks.\n" +
        "- **HCF condition:** for each prime, the lower of N's power and the other number's power must equal the power in the HCF.\n" +
        "- Settle each prime, then count or build N.\n" +
        "- **Smallest and largest N from an LCM:** the smallest N carries only the prime powers nobody else supplies; the largest N is the LCM itself.",
      formula: {
        label: "One prime p at a time",
        latex:
          "\\text{LCM: } \\max(\\text{powers of } p) = \\text{power in LCM} \\qquad \\text{HCF: } \\min(\\text{powers of } p) = \\text{power in HCF}",
      },
      authoredExample: {
        prompt: "The LCM of 18, 27 and N is 540. What are the smallest and the largest possible values of N?",
        steps: [
          "\\(540 = 2^2 \\times 3^3 \\times 5\\), \\(18 = 2 \\times 3^2\\) and \\(27 = 3^3\\).",
          "Prime 2: the others reach only \\(2^1\\), so N must carry \\(2^2\\). Prime 5: nobody else has it, so N must carry 5. Prime 3: 27 already supplies \\(3^3\\), so N may have \\(3^0\\) up to \\(3^3\\).",
          "Smallest N: \\(2^2 \\times 5 = 20\\). Largest N: \\(2^2 \\times 3^3 \\times 5 = 540\\).",
          "Check: LCM of 18 and 27 is 54, and LCM of 54 and 20 is 540.",
        ],
        answer: "Smallest 20, largest 540",
      },
      selfCheckExample: {
        prompt: "How many natural numbers N have LCM(12, N) = 36?",
        steps: [
          "\\(12 = 2^2 \\times 3\\) and \\(36 = 2^2 \\times 3^2\\).",
          "Prime 3: 12 has only \\(3^1\\), so N must carry \\(3^2\\). Prime 2: 12 already has \\(2^2\\), so N may carry \\(2^0\\), \\(2^1\\) or \\(2^2\\).",
          "So N is 9, 18 or 36: three values.",
        ],
        answer: "3",
      },
      practiceSet: [
        {
          prompt: "The HCF of 48 and N is 16, and N is less than 100. List every possible N.",
          answer: "N is 16 times a number with no factor 3 (the 3 of 48 must not be shared): 16, 32, 64 and 80",
        },
        { prompt: "The LCM of 8 and N is 56. What is the smallest possible N?", answer: "\\(56 = 2^3 \\times 7\\) and 8 gives the \\(2^3\\), so N needs only the 7: N = 7" },
        {
          prompt: "The LCM of 25 and N is 150 and their HCF is 5. Find N.",
          answer: "\\(25 \\times N = 5 \\times 150\\), so N = 30",
        },
      ],
      pyqExampleId: "aad26fbb-1bcd-493f-a3c1-8a7aaa533472",
      traps: [
        {
          title: "Making the smallest N carry primes it does not need",
          body:
            "If another number already supplies the full power of a prime, the smallest N can leave that prime out. For LCM(18, 27, N) = 540 the 27 gives \\(3^3\\), so the smallest N is 20, not 540.",
        },
        {
          title: "Forgetting the HCF limit on a prime",
          body:
            "An HCF condition fixes the LOWER of two powers. If HCF(48, N) = 16, N must have at least \\(2^4\\) and must not share the 3 of 48, so 48 itself and 96 are out.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbnsap-three",
      name: "Three numbers from pairwise HCFs and LCMs",
      intuition:
        "Each number sits in two of the three pairs. If a number shares 10 with one partner and 15 with the other, it must be divisible by both 10 and 15, so by their LCM, 30. Working out what each number is forced to contain, and nothing more, gives the smallest set.",
      definition:
        "- **Pairwise HCFs given:** a number in two pairs is a multiple of the LCM of its two HCFs. Start each number at that least value, then check all three HCFs.\n" +
        "- **Pairwise LCMs given:** factorise the three LCMs. For each prime, find its top power. If one pair's LCM lacks that power, neither number of that pair holds it, so it must sit on the third number. With LCM(a, b) = 20, LCM(b, c) = 30 and LCM(c, a) = 60, the 30 lacks \\(2^2\\), so a holds it.\n" +
        "- **An overall LCM or a sum condition:** spread the remaining prime powers so the conditions hold, and put an extra prime on the smallest number when you want the least sum.\n" +
        "- **Always check every condition** on your final numbers: an extra factor on one number can enlarge an HCF you have already settled.",
      formula: {
        label: "Least multiples from pairwise HCFs",
        latex:
          "b \\text{ is a multiple of } \\text{LCM}\\big(\\text{HCF}(a,b),\\, \\text{HCF}(b,c)\\big)",
      },
      authoredExample: {
        prompt:
          "Three positive integers satisfy HCF(a, b) = 6, HCF(b, c) = 14 and HCF(c, a) = 2. What is the smallest possible value of a + b + c?",
        steps: [
          "b is in two pairs with HCFs 6 and 14, so b is a multiple of \\(\\text{LCM}(6, 14) = 42\\).",
          "a is a multiple of \\(\\text{LCM}(6, 2) = 6\\), and c of \\(\\text{LCM}(14, 2) = 14\\).",
          "Try the least values a = 6, b = 42, c = 14: HCF(6, 42) = 6, HCF(42, 14) = 14, HCF(14, 6) = 2. All three hold.",
          "Smallest sum \\(= 6 + 42 + 14 = 62\\).",
        ],
        answer: "62",
      },
      selfCheckExample: {
        prompt:
          "Three positive integers satisfy LCM(a, b) = 12, LCM(b, c) = 18 and LCM(c, a) = 36. Taking the numbers as small as possible, find a + b + c.",
        steps: [
          "\\(36 = 2^2 \\times 3^2\\). LCM(b, c) = 18 has only \\(2^1\\), so the \\(2^2\\) must be on a. LCM(a, b) = 12 has only \\(3^1\\), so the \\(3^2\\) must be on c.",
          "Take a = 4 and c = 9. Then b must give the 3 in 12 and the 2 in 18, so the smallest b is 6.",
          "Check: LCM(4, 6) = 12, LCM(6, 9) = 18, LCM(9, 4) = 36. Sum \\(= 4 + 6 + 9 = 19\\).",
        ],
        answer: "19",
      },
      practiceSet: [
        {
          prompt:
            "Three positive integers satisfy HCF(a, b) = 4, HCF(b, c) = 6 and HCF(c, a) = 2. What is the smallest possible value of a + b + c?",
          answer: "a = 4, b = 12, c = 6 meets all three, so 22",
        },
        {
          prompt: "If HCF(p, q) = 9 and HCF(q, r) = 15, which number must q be a multiple of?",
          answer: "\\(\\text{LCM}(9, 15) = 45\\)",
        },
        {
          prompt:
            "Three positive integers satisfy LCM(a, b) = 40, LCM(b, c) = 24 and LCM(c, a) = 120. Taking the numbers as small as possible, find a + b + c.",
          answer: "The 5 must be on a and the 3 on c; the \\(2^3\\) on b and on c: a = 5, b = 8, c = 24, sum 37",
        },
      ],
      pyqExampleId: "7a4fadd9-4426-4c0e-9104-76369222b88e",
      traps: [
        {
          title: "Setting each number equal to one HCF",
          body:
            "A number that shares 6 with one partner and 14 with the other must contain both, so it is at least 42, the LCM of 6 and 14. Giving it only one of the two breaks the other condition.",
        },
        {
          title: "Adding the three HCFs or LCMs",
          body:
            "The answer is the sum of the three numbers, never the sum of the given HCFs or LCMs. Build the numbers first, then add.",
        },
        {
          title: "Skipping the final check",
          body:
            "Putting an extra prime on a number can raise an HCF you thought was settled. Test all the given HCFs and LCMs on your final three numbers before marking.",
        },
      ],
    },
  ],
};
