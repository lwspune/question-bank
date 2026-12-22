import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_LE_AGES_NOTE: SubtopicNote = {
  subtopicName: "Age Problems",
  title: "Age Problems",
  oneLineDefinition:
    "Age problems are linear equations about two people at two moments, and they rest on one fact: both people grow older by the same number of years, so the gap between their ages never changes.",
  whyItMatters:
    "Four questions in the bank, all EASY, three from the 2024 shifts and one from the 2025 shifts. Each gives two facts about two ages, as a multiple, a gap or a ratio, at two different times. The fixed gap settles most of them in a line, and the rest need two short equations.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslleag-gap",
      name: "The age gap never changes",
      intuition:
        "Every birthday adds one year to each person at the same time, so whoever is older stays older by exactly the same amount for life. Multiples and ratios of ages drift as the years pass; the difference does not.",
      definition:
        "- The **difference** of two ages is the same in every year. If a mother is 28 years older than her son now, she was 28 years older ten years ago and will be 28 years older in twenty years.\n" +
        "- So a gap given at one time can be used directly at any other time.\n" +
        "- **\"k times as old\"** means \\(A = kB\\), so the gap \\(A - B\\) is \\((k - 1)B\\). Hence \\(B = \\frac{\\text{gap}}{k - 1}\\): one line, no second equation.\n" +
        "- Between two calendar years each person adds the same number of years (from 2012 to 2022, both add 10).\n" +
        "- The **sum** of two ages, unlike the gap, grows by twice the years that pass, because both people age.",
      formula: {
        label: "The fixed gap, a multiple, and the growing sum",
        latex: "A - B = \\text{constant} \\qquad A = kB \\;\\Rightarrow\\; B = \\frac{A - B}{k - 1} \\qquad (A + t) + (B + t) = A + B + 2t",
        symbols: [
          { symbol: "A, B", meaning: "the two ages at the same moment" },
          { symbol: "k", meaning: "how many times as old A is as B at that moment" },
          { symbol: "t", meaning: "the number of years that pass" },
        ],
      },
      authoredExample: {
        prompt: "A mother is 28 years older than her son. Five years ago she was 5 times as old as he was. Find the son's present age.",
        steps: [
          "Five years ago the gap was still 28 years.",
          "Then she was 5 times his age, so the gap was 4 times his age: \\(4s = 28\\), giving \\(s = 7\\) five years ago.",
          "His present age is \\(7 + 5 = 12\\) years.",
          "Check: they are 40 and 12 now, and five years ago 35 and 7, with \\(35 = 5 \\times 7\\).",
        ],
        answer: "12 years",
      },
      selfCheckExample: {
        prompt: "Uma is 4 times as old as her niece and 27 years older than her. How old is the niece?",
        steps: ["The gap is \\(4 - 1 = 3\\) times the niece's age.", "\\(27 \\div 3 = 9\\). Check: Uma is 36 and \\(36 - 9 = 27\\)."],
        answer: "9 years",
      },
      practiceSet: [
        {
          prompt: "A grandfather is 6 times as old as his grandson and 50 years older than him. Find the grandfather's age.",
          answer: "60 years (grandson \\(50 \\div 5 = 10\\))",
        },
        {
          prompt: "A is 15 years older than B. In 2030, A will be twice as old as B. Find B's age in 2030.",
          answer: "15 years",
        },
        { prompt: "The present ages of two sisters add up to 31 years. What will they add up to after 6 years?", answer: "43 years (\\(31 + 2 \\times 6\\))" },
        { prompt: "Two brothers are 7 years apart in age. How far apart will they be in 3 years' time?", answer: "7 years" },
      ],
      pyqExampleId: "b6409140-f081-493e-bc21-3138e69d229f",
      traps: [
        {
          title: "Letting the gap grow with time",
          body:
            "Both people add the same years, so a gap of 24 years now is a gap of 24 years at every other time. Adding the years passed to the gap gives a false difference.",
        },
        {
          title: "Dividing the gap by k instead of k minus 1",
          body:
            "If one person is 3 times as old as another, the gap is 2 of the younger's ages, not 3. A gap of 24 then gives the younger as 12, not 8.",
        },
        {
          title: "Adding the years only once to a sum",
          body:
            "After 6 years the sum of two ages grows by 12, because each person gains 6. Adding 6 to the sum counts only one of them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslleag-times",
      name: "Conditions at two different times",
      intuition:
        "Each sentence of an age problem is a snapshot at its own moment. Move both ages to that moment, write what the sentence says, and two snapshots give two equations in the two present ages.",
      definition:
        "- Use the **present** ages as the letters. For \"t years ago\" take t from BOTH ages; for \"after t years\" add t to BOTH.\n" +
        "- Write one equation for each sentence, then substitute one into the other.\n" +
        "- **Fast route**: if A is k times as old as B now and will be m times as old after t years, then \\(B = \\frac{t(m - 1)}{k - m}\\). It holds only when both sentences say \"times as old\" about the same two people and one of them is about the present.\n" +
        "- **Fast route (options)**: take an option for the asked age, build the other age from one sentence, and test the other sentence.\n" +
        "- Before you mark, look again at what is asked: a present age, an age at some other time, or the sum of both.",
      formula: {
        label: "From k times as old now to m times as old after t years",
        latex: "kB + t = m(B + t) \\;\\Rightarrow\\; B = \\frac{t(m - 1)}{k - m}",
        symbols: [
          { symbol: "B", meaning: "the younger person's present age" },
          { symbol: "k", meaning: "how many times as old the other person is now" },
          { symbol: "m", meaning: "how many times as old the other person is after t years" },
        ],
      },
      authoredExample: {
        prompt:
          "Six years ago a man was 5 times as old as his son. Six years from now he will be 3 times as old as his son. Find their present ages.",
        steps: [
          "Let the present ages be M and S. Six years ago: \\(M - 6 = 5(S - 6)\\), so \\(M = 5S - 24\\).",
          "Six years from now: \\(M + 6 = 3(S + 6)\\), so \\(5S - 24 + 6 = 3S + 18\\).",
          "\\(2S = 36\\), so \\(S = 18\\) and \\(M = 66\\).",
          "Check: six years ago 60 and 12, with \\(60 = 5 \\times 12\\); six years on 72 and 24, with \\(72 = 3 \\times 24\\).",
        ],
        answer: "Man 66 years, son 18 years",
      },
      selfCheckExample: {
        prompt:
          "A woman is 4 times as old as her daughter. After 12 years she will be twice as old as her daughter. Find the daughter's present age.",
        steps: [
          "Here \\(k = 4\\), \\(m = 2\\) and \\(t = 12\\), so \\(B = \\frac{12 \\times 1}{4 - 2} = 6\\).",
          "Check: 24 and 6 now; after 12 years 36 and 18, and \\(36 = 2 \\times 18\\).",
        ],
        answer: "6 years",
      },
      practiceSet: [
        {
          prompt: "A is 5 times as old as B. After 8 years A will be 3 times as old as B. Find B's present age.",
          answer: "8 years (\\(\\frac{8 \\times 2}{5 - 3}\\))",
        },
        {
          prompt: "Ten years ago P was 3 times as old as Q. Now P is twice as old as Q. Find Q's present age.",
          answer: "20 years (\\(2Q - 10 = 3(Q - 10)\\))",
        },
        {
          prompt:
            "Five years ago X was 7 times as old as Y. Five years from now X will be 3 times as old as Y. What do their present ages add up to?",
          answer: "50 years (X is 40, Y is 10)",
        },
      ],
      pyqExampleId: "75feb48e-7172-46e0-93e7-8a6a7315cd07",
      traps: [
        {
          title: "Moving only one person in time",
          body:
            "\"Six years ago he was 5 times as old as his son\" is \\(M - 6 = 5(S - 6)\\). Writing \\(M - 6 = 5S\\) keeps the son at his present age while the father goes back.",
        },
        {
          title: "Marking an age from the wrong moment",
          body:
            "A solution often finds an age at the past moment first. If the question asks for the present age, the sum, or the age in some year, add the years back before choosing an option.",
        },
        {
          title: "Using the k and m shortcut on a gap sentence",
          body:
            "The shortcut is built from two \"times as old\" sentences. If one sentence says \"20 years older\" instead, it does not apply: use the fixed gap or write two equations.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslleag-ratio",
      name: "Ages given as a ratio",
      intuition:
        "A ratio of ages counts each age in equal parts. Because the gap between the two ages is fixed, the gap measured in parts must be the same at both moments, and that is what unlocks the size of one part.",
      definition:
        "- From a ratio \\(a : b\\), write the ages as \\(ax\\) and \\(bx\\). If their sum is given, it is \\((a + b)x\\).\n" +
        "- After t years the new ratio \\(c : d\\) gives \\(\\frac{ax + t}{bx + t} = \\frac{c}{d}\\). Cross-multiply and solve for \\(x\\).\n" +
        "- **Fast route (equal gaps)**: the gap in parts must match at both moments. Scale one or both ratios until their differences are equal. Then either person's change in parts stands for the t years, which gives one part.\n" +
        "- The fast route is safe whenever both ratios compare the same two people in the same order.",
      formula: {
        label: "A ratio now and a ratio after t years",
        latex: "\\frac{ax + t}{bx + t} = \\frac{c}{d}",
        symbols: [
          { symbol: "a : b", meaning: "the ratio of the two ages now" },
          { symbol: "c : d", meaning: "the ratio after t years" },
          { symbol: "x", meaning: "the size of one part, in years" },
        ],
      },
      authoredExample: {
        prompt:
          "The ages of a niece and her aunt are in the ratio 2 : 5. After 6 years the ratio will be 1 : 2. Find their present ages.",
        steps: [
          "The gap is \\(5 - 2 = 3\\) parts now but \\(2 - 1 = 1\\) part later. Scale the later ratio by 3: \\(3 : 6\\).",
          "Now the gaps match. The niece goes from 2 parts to 3 parts in 6 years, so 1 part is 6 years.",
          "Niece \\(2 \\times 6 = 12\\), aunt \\(5 \\times 6 = 30\\).",
          "Check by algebra: \\(\\frac{2x + 6}{5x + 6} = \\frac{1}{2}\\) gives \\(4x + 12 = 5x + 6\\), so \\(x = 6\\). After 6 years 18 and 36, which is \\(1 : 2\\).",
        ],
        answer: "Niece 12 years, aunt 30 years",
      },
      selfCheckExample: {
        prompt: "The ages of A and B are in the ratio 3 : 5. After 8 years the ratio will be 5 : 7. Find their present ages.",
        steps: [
          "Both gaps are 2 parts, so no scaling is needed. A goes from 3 parts to 5 parts in 8 years: 1 part is 4 years.",
          "A is 12 and B is 20. Check: after 8 years 20 and 28, which is \\(5 : 7\\).",
        ],
        answer: "A 12 years, B 20 years",
      },
      practiceSet: [
        {
          prompt: "The ages of P and Q are in the ratio 4 : 7. After 9 years the ratio will be 5 : 8. Find P's present age.",
          answer: "36 years (1 part is 9 years)",
        },
        {
          prompt: "A father's age and his son's age are in the ratio 7 : 2. After 10 years the ratio will be 9 : 4. Find the son's present age.",
          answer: "10 years (2 parts are 10 years)",
        },
        {
          prompt: "Two friends' ages are in the ratio 2 : 3. After 6 years the ratio will be 5 : 7. Find the elder friend's present age.",
          answer: "36 years (scale \\(2 : 3\\) to \\(4 : 6\\); 1 part is 6 years)",
        },
        {
          prompt: "The ages of two cousins are in the ratio 5 : 6 and add up to 44 years. Find the elder cousin's age.",
          answer: "24 years (\\(11x = 44\\))",
        },
      ],
      pyqExampleId: "5c77c47d-1040-4976-b72d-9a1f36b2e040",
      traps: [
        {
          title: "Adding the years to the ratio numbers",
          body:
            "After 5 years a ratio of \\(1 : 3\\) does not become \\((1 + 5) : (3 + 5)\\). The years are added to the ages \\(x\\) and \\(3x\\), not to the parts.",
        },
        {
          title: "Reading parts before the gaps match",
          body:
            "If one ratio has a gap of 2 parts and the other a gap of 4, a part is not the same size in both. Scale until the gaps are equal; only then does a change in parts mean a number of years.",
        },
      ],
    },
  ],
};
