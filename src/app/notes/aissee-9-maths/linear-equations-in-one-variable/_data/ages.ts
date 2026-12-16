import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_LE_AGES_NOTE: SubtopicNote = {
  subtopicName: "Age Problems",
  title: "Age Problems",
  oneLineDefinition:
    "In an age problem, call one present age x, write every other age from it, and add or subtract the same number of years for everyone when the question moves forward or back in time.",
  whyItMatters:
    "Four of the chapter's 13 questions are on this page. Two compare ages now and some years later (a brother and sister, a father and son), and two use two conditions or three people (a father and son years ago and years ahead, and a son, mother and father whose ages give a ratio).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9leag-later",
      name: "Ages now and later",
      intuition:
        "Time passes for everyone at the same rate. In 5 years a girl of 8 is 13 and her father of 40 is 45: both add 5. So once you call one present age x, every age now and every age later can be written with x, and the sentence of the question becomes one equation.",
      definition:
        "- Call the younger person's present age **x** (it usually keeps the numbers smaller).\n" +
        "- \"5 times as old\" is **5x**; \"4 years younger\" is **x − 4**.\n" +
        "- After n years, **add n to every age**; n years ago, **subtract n from every age**.\n" +
        "- The **difference** between two ages never changes.\n" +
        "- Solve, then answer the person the question asks about.",
      formula: {
        label: "Ages after n years",
        latex: "\\text{age after } n \\text{ years} = \\text{present age} + n \\qquad \\text{age } n \\text{ years ago} = \\text{present age} - n",
        symbols: [{ symbol: "n", meaning: "the number of years forward or back" }],
      },
      authoredExample: {
        prompt: "A man is 24 years older than his son. In 2 years he will be twice as old as his son. Find their present ages.",
        steps: [
          "Son now: \\(s\\). Man now: \\(s + 24\\).",
          "In 2 years: son \\(s + 2\\), man \\(s + 26\\). So \\(s + 26 = 2(s + 2) = 2s + 4\\).",
          "\\(s = 22\\), and the man is \\(22 + 24 = 46\\). Check: in 2 years, 24 and 48.",
        ],
        answer: "Son 22 years, man 46 years",
      },
      selfCheckExample: {
        prompt: "The ages of two sisters add up to 30 years, and one is 4 years older than the other. Find the younger sister's age.",
        steps: ["\\(x + (x + 4) = 30\\), so \\(2x = 26\\)."],
        answer: "13 years",
      },
      practiceSet: [
        { prompt: "A father is 3 times as old as his son. After 12 years he will be twice as old as his son. Find the son's present age.", answer: "3s + 12 = 2(s + 12), so s = 12 years" },
        { prompt: "Amit is 6 years older than Neha. Five years from now, their ages will add up to 46. Find Neha's present age.", answer: "(n + 5) + (n + 11) = 46, so n = 15 years" },
        { prompt: "A mother is 4 times as old as her daughter. After 5 years she will be 3 times as old as her daughter. Find the mother's present age.", answer: "4d + 5 = 3(d + 5), d = 10, so 40 years" },
        { prompt: "A brother is 9 years older than his sister. How much older will he be after 15 years?", answer: "Still 9 years: the difference never changes" },
      ],
      pyqExampleId: "a719355f-8ecd-402d-acea-e69cbc15fc1b",
      traps: [
        {
          title: "Adding the years to one person only",
          body: "After 10 years, BOTH people are 10 years older. Add 10 to each age before you compare them.",
        },
        {
          title: "Multiplying the years too",
          body: "If the father is 5x now, in 6 years he is 5x + 6, not 5(x + 6). Write the later age first, then use the condition.",
        },
        {
          title: "Answering the wrong person",
          body: "x is usually the child's age. If the question asks for the parent's age, work it out from x before you choose.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9leag-two",
      name: "Two conditions, ratios and three people",
      intuition:
        "Some age questions give two facts at two different times, such as \"some years ago\" and \"some years from now\". Use the first fact to write the second person's age in terms of x, then put that into the second fact. The second fact becomes an equation with only x in it.",
      definition:
        "- Use the first condition to write the other age with x, for example **d − 4 = 3(s − 4)** gives **d = 3s − 8**.\n" +
        "- Put that into the second condition and solve for x.\n" +
        "- Ages in a **ratio** 3 : 5 are **3k and 5k**.\n" +
        "- With three people, write all three ages with one unknown, then use the fact that is left.\n" +
        "- Check the answer against BOTH conditions.",
      formula: {
        label: "Ages in a ratio",
        latex: "\\text{ages in the ratio } m : n \\;\\Rightarrow\\; mk \\text{ and } nk",
        symbols: [{ symbol: "k", meaning: "the common multiplier" }],
      },
      authoredExample: {
        prompt: "Five years ago, a father was 7 times as old as his son. Five years from now, he will be 3 times as old as his son. Find their present ages.",
        steps: [
          "Son now: \\(s\\). Five years ago: \\(f - 5 = 7(s - 5)\\), so \\(f = 7s - 30\\).",
          "Five years on: \\(f + 5 = 3(s + 5)\\), so \\(7s - 25 = 3s + 15\\).",
          "\\(4s = 40\\), \\(s = 10\\) and \\(f = 40\\).",
          "Check: five years ago 5 and 35 (7 times); five years on 15 and 45 (3 times).",
        ],
        answer: "Son 10 years, father 40 years",
      },
      selfCheckExample: {
        prompt: "The ages of a brother and a sister are in the ratio 2 : 3 and add up to 25 years. Find the sister's age.",
        steps: ["\\(2k + 3k = 25\\), so \\(k = 5\\)."],
        answer: "15 years",
      },
      practiceSet: [
        { prompt: "A woman is twice as old as her son. Ten years ago she was 3 times as old as him. Find the son's present age.", answer: "2s − 10 = 3(s − 10), so s = 20 years" },
        { prompt: "The ages of A and B are in the ratio 3 : 5. After 4 years they will be in the ratio 2 : 3. Find A's present age.", answer: "3(3k + 4) = 2(5k + 4), k = 4, so 12 years" },
        { prompt: "A boy's age is one-fourth of his father's age, and the father is 30 years older than the boy. Find the boy's age.", answer: "4b − b = 30, so 10 years" },
        { prompt: "A girl's age is one-sixth of her mother's age. In 12 years, the mother will be 3 times as old as the girl. Find the mother's present age.", answer: "6g + 12 = 3(g + 12), g = 8, so 48 years" },
      ],
      pyqExampleId: "e51b225a-d834-426d-979e-254e41ccb5a9",
      traps: [
        {
          title: "Using present ages in a past condition",
          body: "\"Four years ago he was 3 times as old\" compares the ages of four years ago: (d − 4) = 3(s − 4), not d = 3s.",
        },
        {
          title: "Taking the ratio numbers as the ages",
          body: "Ages in the ratio 3 : 5 are 3k and 5k. They are 3 and 5 only if k = 1, so find k first.",
        },
        {
          title: "Checking only one condition",
          body: "An answer can fit one condition and fail the other. Put it back into both before choosing.",
        },
      ],
    },
  ],
};
