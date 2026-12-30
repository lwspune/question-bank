import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_AP_SUM_NOTE: SubtopicNote = {
  subtopicName: "Sum of First n Terms of an AP",
  title: "Sum of n Terms: Sₙ and the Questions Built on It",
  oneLineDefinition:
    "The sum of the first n terms of an AP is Sₙ = n/2 [2a + (n − 1)d], or n/2 (a + l) when the last term l is known; the same formula, read backwards, finds n, a or d.",
  whyItMatters:
    "147 questions, one hundred and six of them from the board papers. Every year from 2022 to 2026 the board asked for a sum, gave Sₙ as an expression in n to work back from, and set two conditions that fix a and d. Case studies on running tracks, potato races and loan instalments end in a sum.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmap-sum",
      name: "The sum formulas",
      intuition:
        "Write the sum forwards and backwards and add: every pair of matching terms adds to the same total, first plus last. There are n such pairs, and the sum is half of that.",
      definition:
        "- **Sum of n terms:** \\(S_n = \\dfrac{n}{2}[2a + (n - 1)d]\\).\n" +
        "- **With the last term \\(l\\):** \\(S_n = \\dfrac{n}{2}(a + l)\\).\n" +
        "- **First n natural numbers:** \\(1 + 2 + \\cdots + n = \\dfrac{n(n + 1)}{2}\\).\n" +
        "- If \\(a_n\\) is given as an expression, find \\(a = a_1\\) by putting \\(n = 1\\), and \\(d\\) from the coefficient of \\(n\\).\n" +
        "- For a sum written out (\\(7 + 10 + \\cdots + 94\\)), first find how many terms there are.",
      formula: {
        label: "Sum",
        latex: "S_n = \\frac{n}{2}\\left[2a + (n - 1)d\\right] = \\frac{n}{2}(a + l)",
      },
      authoredExample: {
        prompt: "Find the sum of the first 25 terms of the AP whose nth term is \\(7 - 3n\\).",
        steps: [
          "\\(a = a_1 = 4\\), \\(a_{25} = 7 - 75 = -68\\).",
          "\\(S_{25} = \\dfrac{25}{2}(4 - 68) = \\dfrac{25}{2} \\times (-64) = -800\\).",
        ],
        answer: "−800",
      },
      selfCheckExample: {
        prompt: "Find \\(5 + 9 + 13 + \\cdots + 81\\).",
        steps: [
          "\\(n = \\dfrac{81 - 5}{4} + 1 = 20\\).",
          "\\(S = \\dfrac{20}{2}(5 + 81) = 860\\).",
        ],
        answer: "860",
      },
      practiceSet: [
        { prompt: "Find the sum of the first 16 terms of \\(-12, -7, -2, \\ldots\\)", answer: "8(−24 + 75) = 408" },
        { prompt: "Find the sum of the first 150 natural numbers.", answer: "11325" },
        { prompt: "Find the sum of all two-digit multiples of 7.", answer: "14 to 98, 13 terms: 728" },
        { prompt: "In an AP, \\(a = 6\\) and \\(S_{11} = 286\\). Find \\(a_{11}\\).", answer: "286 = 11/2 (6 + a₁₁): a₁₁ = 46" },
      ],
      pyqExampleId: "55e35fc4-b969-4026-9a02-330c9d46e905",
      traps: [
        {
          title: "Reading a off the formula for aₙ",
          body: "For aₙ = 5 − 2n the first term is 5 − 2 = 3, not 5, and d = −2 (board 2022).",
        },
        {
          title: "Forgetting the half",
          body: "1 + 2 + ... + 200 = 200 × 201 / 2 = 20100; the options 2010 and 21000 come from slips in this step (board 2024 MCQ).",
        },
        {
          title: "Not using n/2 (a + l) when the last term is in reach",
          body: "With a = −3 and S₁₇ = 357, 357 = 17/2 (−3 + a₁₇) gives a₁₇ = 45 in one line (board 2026 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmap-sum-find-n",
      name: "Finding n (and a, d) from a sum",
      intuition:
        "When the sum is given and the number of terms is not, the sum formula becomes a quadratic in n. Solve it, and keep only the roots that are natural numbers.",
      definition:
        "- Put the known values into \\(S_n = \\dfrac{n}{2}[2a + (n - 1)d]\\): you get a **quadratic in \\(n\\)**.\n" +
        "- Keep only **natural-number** roots. If none, no number of terms gives that sum.\n" +
        "- **Two natural roots** can both be right when \\(d < 0\\): the extra terms between them add to zero.\n" +
        "- If \\(a\\), \\(l\\) and \\(S\\) are given: \\(n = \\dfrac{2S}{a + l}\\), then \\(d\\) from \\(l = a + (n - 1)d\\).\n" +
        "- \"Solve \\(1 + 4 + 7 + \\cdots + x = 287\\)\": find \\(n\\) from the sum, then \\(x = a_n\\).",
      formula: {
        label: "n from a, l, S",
        latex: "n = \\frac{2S_n}{a + l}",
      },
      authoredExample: {
        prompt: "How many terms of \\(28, 24, 20, \\ldots\\) must be taken for the sum to be 112? Explain the double answer.",
        steps: [
          "\\(112 = \\dfrac{n}{2}[56 - 4(n - 1)] = n(30 - 2n)\\).",
          "\\(2n^2 - 30n + 112 = 0\\), so \\(n^2 - 15n + 56 = 0\\) and \\(n = 7\\) or \\(8\\).",
          "\\(a_8 = 28 - 28 = 0\\): the 8th term is zero, so 7 terms and 8 terms give the same sum.",
        ],
        answer: "7 or 8 terms (the 8th term is 0)",
      },
      selfCheckExample: {
        prompt: "An AP has first term 6, last term 60 and sum 627. Find the number of terms and \\(d\\).",
        steps: [
          "\\(n = \\dfrac{2 \\times 627}{66} = 19\\).",
          "\\(60 = 6 + 18d\\), so \\(d = 3\\).",
        ],
        answer: "n = 19, d = 3",
      },
      practiceSet: [
        { prompt: "How many terms of \\(3, 7, 11, \\ldots\\) make 465?", answer: "2n² + n − 465 = 0: n = 15" },
        { prompt: "Solve \\(2 + 5 + 8 + \\cdots + x = 155\\).", answer: "n = 10, x = 29" },
        { prompt: "How many terms of \\(25, 22, 19, \\ldots\\) add to zero?", answer: "n(53 − 3n)/2 = 0: n = 53/3, not natural, so no number of terms" },
        { prompt: "An AP has \\(a = 9\\), \\(d = 4\\), \\(S_n = 319\\). Find \\(n\\) and \\(a_n\\).", answer: "n = 11, aₙ = 49" },
      ],
      pyqExampleId: "1bd0a05c-5cbe-4e65-9295-25360e19b91f",
      traps: [
        {
          title: "Throwing away a correct second root",
          body: "For 45, 39, 33, ... both 6 and 10 terms add to 180, because terms 7 to 10 add to zero; the question asks you to explain the double answer (board 2023).",
        },
        {
          title: "Accepting a root that is not a natural number",
          body: "In the Kolam case study 2n(n + 1) = 100 gives n(n + 1) = 50, which no natural n satisfies, so 100 dots cannot complete the squares (board 2026).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmap-sn-given",
      name: "When Sₙ is given as a formula in n",
      intuition:
        "If you know the sum of every first n terms, the nth term is what the nth term added: the sum of n terms minus the sum of n − 1 terms.",
      definition:
        "- **First term:** \\(a = S_1\\).\n" +
        "- **nth term:** \\(a_n = S_n - S_{n-1}\\).\n" +
        "- Second term: \\(a_2 = S_2 - S_1\\); then \\(d = a_2 - a_1\\).\n" +
        "- Shortcut: if \\(S_n = pn^2 + qn\\), then \\(d = 2p\\) and \\(a = p + q\\).\n" +
        "- To \"find the AP\", list \\(a_1, a_2, a_3\\) from these.",
      formula: {
        label: "Term from the sum",
        latex: "a_n = S_n - S_{n-1}, \\qquad a = S_1",
      },
      authoredExample: {
        prompt: "The sum of the first n terms of an AP is \\(5n^2 - 2n\\). Find its nth term and its 12th term.",
        steps: [
          "\\(S_{n-1} = 5(n - 1)^2 - 2(n - 1) = 5n^2 - 12n + 7\\).",
          "\\(a_n = S_n - S_{n-1} = 10n - 7\\).",
          "\\(a_{12} = 113\\).",
        ],
        answer: "aₙ = 10n − 7; a₁₂ = 113",
      },
      selfCheckExample: {
        prompt: "If \\(S_n = n^2 + 6n\\), find the first two terms.",
        steps: [
          "\\(a_1 = S_1 = 7\\). \\(S_2 = 16\\), so \\(a_2 = 9\\).",
        ],
        answer: "7 and 9",
      },
      practiceSet: [
        { prompt: "\\(S_n = 3n^2 + 5n\\). Find the AP.", answer: "8, 14, 20, ..." },
        { prompt: "\\(S_n = 8n - n^2\\). Find the 20th term.", answer: "aₙ = 9 − 2n: −31" },
        { prompt: "\\(S_n = 2n^2 + 7n\\). Which term is 61?", answer: "aₙ = 4n + 5: the 14th" },
      ],
      pyqExampleId: "ee7c19f9-054e-4bd5-b765-15929cd7a86d",
      traps: [
        {
          title: "Taking Sₙ itself as the nth term",
          body: "If Sₙ = 2m² + 3m, the second term is S₂ − S₁ = 14 − 5 = 9, not S₂ = 14 (board 2025 MCQ).",
        },
        {
          title: "The first term read from the formula",
          body: "Sₙ = 3n² + n with d = 6 has first term S₁ = 4; the options 3 and 1 are coefficients, not terms (board 2023 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmap-two-conditions",
      name: "Two conditions: find a and d",
      intuition:
        "Each condition (a sum, a term, a ratio of terms) is one equation in a and d. Two of them fix the AP, and then any term or sum follows.",
      definition:
        "- Turn each condition into an equation in \\(a\\) and \\(d\\): \\(S_k\\) gives \\(2a + (k - 1)d = \\dfrac{2S_k}{k}\\).\n" +
        "- Two sums: subtract the equations to get \\(d\\).\n" +
        "- A **ratio of terms** \\(a_p : a_q = r : s\\) gives \\(s(a + (p - 1)d) = r(a + (q - 1)d)\\): often \\(a\\) comes out as a multiple of \\(d\\).\n" +
        "- Sum and product of two terms: write them as two equations and solve the quadratic.\n" +
        "- \"Sum of the last k terms\" is \\(S_n - S_{n-k}\\).",
      formula: {
        label: "From Sₖ",
        latex: "2a + (k - 1)d = \\frac{2S_k}{k}",
      },
      authoredExample: {
        prompt: "The sum of the first 5 terms of an AP is 40 and the sum of the first 12 terms is 180. Find the sum of the first 20 terms.",
        steps: [
          "\\(S_5\\): \\(2a + 4d = 16\\). \\(S_{12}\\): \\(2a + 11d = 30\\).",
          "Subtract: \\(7d = 14\\), so \\(d = 2\\) and \\(a = 4\\).",
          "\\(S_{20} = 10(8 + 38) = 460\\).",
        ],
        answer: "460",
      },
      selfCheckExample: {
        prompt: "The 8th and 20th terms of an AP are in the ratio 1 : 3. Find the ratio of the 4th term to the 12th term.",
        steps: [
          "\\(3(a + 7d) = a + 19d\\), so \\(2a = -2d\\) and \\(a = -d\\).",
          "\\(a_4 = 2d\\), \\(a_{12} = 10d\\).",
        ],
        answer: "1 : 5",
      },
      practiceSet: [
        { prompt: "\\(S_4 = 26\\) and \\(S_{10} = 155\\). Find \\(a\\) and \\(d\\).", answer: "2a + 3d = 13, 2a + 9d = 31: d = 3, a = 2" },
        { prompt: "The 2nd and 9th terms of an AP add to 30 and multiply to 125. Find the AP if it is increasing.", answer: "terms 5 and 25: d = 20/7, a = 15/7" },
        { prompt: "The 15th term exceeds the 9th by 18, and \\(S_8 = 100\\). Find the AP.", answer: "d = 3, a = 2: 2, 5, 8, ..." },
      ],
      pyqExampleId: "06bb8262-cf96-4125-8de0-f1686494265e",
      traps: [
        {
          title: "Halving one side only",
          body: "S₆ = 36 gives 3(2a + 5d) = 36, so 2a + 5d = 12, not 36 (board 2023).",
        },
        {
          title: "Cross-multiplying a ratio the wrong way",
          body: "a₁₁ : a₁₈ = 2 : 3 means 3a₁₁ = 2a₁₈, not 2a₁₁ = 3a₁₈ (board 2023).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmap-sum-stories",
      name: "Case studies that end in a sum",
      intuition:
        "Find the AP hidden in the story, then decide which terms the question wants added: the first n, the last few, or a block in the middle.",
      definition:
        "- Write the first three values from the story to get \\(a\\) and \\(d\\).\n" +
        "- Total of the first \\(n\\): \\(S_n\\).\n" +
        "- A **block** from term \\(p\\) to term \\(q\\): \\(S_q - S_{p-1}\\).\n" +
        "- \"Still to pay\" or \"left over\": the whole amount minus the sum so far.\n" +
        "- Runs that go **there and back** count each distance twice.",
      formula: {
        label: "A block of terms",
        latex: "a_p + \\cdots + a_q = S_q - S_{p-1}",
      },
      authoredExample: {
        prompt: "A cyclist rides 12 km on day 1 and 3 km more each day after. How far does she ride on days 6 to 10 together?",
        steps: [
          "\\(a = 12\\), \\(d = 3\\). Days 6 to 10 is \\(S_{10} - S_5\\).",
          "\\(S_{10} = 5(24 + 27) = 255\\); \\(S_5 = \\dfrac{5}{2}(24 + 12) = 90\\).",
          "\\(255 - 90 = 165\\) km.",
        ],
        answer: "165 km",
      },
      selfCheckExample: {
        prompt: "Seven prizes total ₹ 1,400, each ₹ 50 less than the one before. Find the first prize.",
        steps: [
          "\\(\\dfrac{7}{2}(2a - 300) = 1400\\), so \\(2a - 300 = 400\\).",
        ],
        answer: "₹ 350",
      },
      practiceSet: [
        { prompt: "A loan is repaid by instalments ₹ 500, ₹ 550, ₹ 600, ... What is paid in total after 20 instalments?", answer: "10(1000 + 950) = ₹ 19,500" },
        { prompt: "Bottles are 4 m, 6 m, 8 m, ... from a basket, 8 bottles in all. A runner fetches each one separately. Total distance?", answer: "there and back: 2 × 4(8 + 14) = 176 m" },
        { prompt: "Lanes are 400 m, 408 m, 416 m, ... One round each in lanes 3 to 6: total?", answer: "S₆ − S₂ = 2520 − 808 = 1712 m" },
      ],
      pyqExampleId: "208bcece-ab6b-4e58-a5c9-20b4a0e73f2b",
      traps: [
        {
          title: "Subtracting one sum too many",
          body: "Lanes 4 to 8 together are S₈ − S₃, not S₈ − S₄, which would leave lane 4 out (board 2025).",
        },
        {
          title: "Counting only one way",
          body: "In the potato race the runner goes to each potato and back, so the distances are 10, 16, 22, ... m, twice the distances to the potatoes (board 2026).",
        },
      ],
    },
  ],
};
