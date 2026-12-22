import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_AP_TERMS_NOTE: SubtopicNote = {
  subtopicName: "nth Term of an AP",
  title: "The nth Term: Any Term, How Many Terms, and an AP from Two Clues",
  oneLineDefinition:
    "The nth term of an AP with first term a and common difference d is aₙ = a + (n − 1)d.",
  whyItMatters:
    "4 questions. Two-mark questions asked the 20th term of an AP (2023) and the number of terms of a falling AP (2026 OR). The four-mark long answer asked the interior angles of a pentagon that are in AP (2024 OR) and an AP from two conditions on its terms (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmap-general-term",
      name: "Any term, and how many terms",
      intuition:
        "To reach the 25th term you start at the first term and take 24 steps of size d. That is why the formula has \\(n - 1\\), not \\(n\\).",
      definition:
        "- \\(a_n = a + (n - 1)d\\), where \\(a\\) is the first term and \\(d\\) the common difference.\n" +
        "- **A given term:** put the value of \\(n\\) and work it out.\n" +
        "- **Which term, or how many terms:** put the known value of \\(a_n\\) (for a list, its last term) and solve for \\(n\\).\n" +
        "- \\(n\\) must come out as a positive whole number. If it does not, that number is not a term of the AP.\n" +
        "- **A term from the end:** the nth term from the end of an AP with last term \\(l\\) is \\(l - (n - 1)d\\).",
      formula: {
        label: "nth term of an AP",
        latex: "a_n = a + (n - 1)d",
        symbols: [
          { symbol: "\\(a\\)", meaning: "first term" },
          { symbol: "\\(d\\)", meaning: "common difference" },
          { symbol: "\\(n\\)", meaning: "position of the term" },
        ],
      },
      authoredExample: {
        prompt: "Find the 25th term of the AP \\(9, 16, 23, \\ldots\\) using the formula.",
        steps: [
          "\\(a = 9\\), \\(d = 16 - 9 = 7\\), \\(n = 25\\).",
          "\\(a_{25} = 9 + (25 - 1) \\times 7 = 9 + 168\\).",
        ],
        answer: "\\(a_{25} = 177\\)",
      },
      selfCheckExample: {
        prompt: "Find the 10th term from the end of the AP \\(6, 13, 20, \\ldots, 216\\).",
        steps: [
          "Last term \\(l = 216\\) and \\(d = 7\\).",
          "10th term from the end \\(= l - (10 - 1)d = 216 - 63\\).",
        ],
        answer: "153",
      },
      practiceSet: [
        { prompt: "Is 301 a term of the AP \\(5, 11, 17, \\ldots\\)? Give a reason.", answer: "No. \\(5 + 6(n - 1) = 301\\) gives \\(n - 1 = \\dfrac{296}{6}\\), which is not a whole number." },
        { prompt: "Find the 12th term of an AP whose first term is \\(-8\\) and common difference 2.5.", answer: "\\(-8 + 11 \\times 2.5 = 19.5\\)" },
      ],
      pyqExampleId: "f1a4301e-8018-425a-9f22-f9eead396172",
      traps: [
        {
          title: "Using n d instead of (n − 1) d",
          body: "The 25th term of \\(9, 16, 23, \\ldots\\) is \\(9 + 24 \\times 7\\), not \\(9 + 25 \\times 7\\). There are only 24 steps after the first term.",
        },
        {
          title: "Dropping the minus in a falling AP",
          body: "In a list that goes down, \\(d\\) is negative. Keep it in brackets, \\((n - 1)(-6)\\), so the signs work out when you solve for \\(n\\).",
        },
        {
          title: "Accepting a fraction for n",
          body: "A position in a list is a counting number. If \\(n\\) comes out as a fraction or a negative number, the value is not a term of that AP.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmap-two-clues",
      name: "Finding an AP from two conditions",
      intuition:
        "An AP is fixed once you know \\(a\\) and \\(d\\). Each condition in the question gives one equation in \\(a\\) and \\(d\\), so two conditions are exactly enough.",
      definition:
        "- Write every term the question names with the formula: \\(a_4 = a + 3d\\), \\(a_9 = a + 8d\\).\n" +
        "- Turn each sentence into one equation. \"Exceeds by\" means subtract; \"times\" means multiply the whole term, in brackets.\n" +
        "- Solve the two equations together, by subtracting one from the other or by putting one into the other.\n" +
        "- Write the AP itself: \\(a, a + d, a + 2d, \\ldots\\)",
      formula: {
        label: "Two terms of an AP",
        latex: "a_m - a_k = (m - k)d",
      },
      authoredExample: {
        prompt: "The 4th term of an AP is 23 and its 9th term exceeds the 6th term by 15. Find the AP.",
        steps: [
          "\\(a_9 - a_6 = (a + 8d) - (a + 5d) = 3d = 15\\), so \\(d = 5\\).",
          "\\(a_4 = a + 3d = 23\\), so \\(a = 23 - 15 = 8\\).",
          "The AP is \\(8, 8 + 5, 8 + 10, \\ldots\\)",
        ],
        answer: "\\(8, 13, 18, 23, \\ldots\\)",
      },
      selfCheckExample: {
        prompt: "The sum of the 3rd and 7th terms of an AP is 34, and its 10th term is 32. Find the AP.",
        steps: [
          "\\(a_3 + a_7 = 2a + 8d = 34\\), so \\(a + 4d = 17\\).",
          "\\(a_{10} = a + 9d = 32\\).",
          "Subtracting, \\(5d = 15\\), so \\(d = 3\\) and \\(a = 17 - 12 = 5\\).",
        ],
        answer: "\\(5, 8, 11, 14, \\ldots\\)",
      },
      practiceSet: [
        { prompt: "The 5th term of an AP is 0 and the 10th term is \\(-15\\). Find the AP.", answer: "\\(d = -3\\), \\(a = 12\\): \\(12, 9, 6, \\ldots\\)" },
        { prompt: "Two APs have the same common difference. Their first terms are 4 and 10. Find the difference between their 30th terms.", answer: "6 (the same as the difference of the first terms)" },
      ],
      pyqExampleId: "51b10687-8c0e-49cb-ac3c-29d58d972d65",
      traps: [
        {
          title: "Multiplying only part of a term",
          body: "\"Five times the 3rd term\" is \\(5(a + 2d) = 5a + 10d\\), not \\(5a + 2d\\). Put the whole term in brackets before you multiply.",
        },
        {
          title: "Stopping at a and d",
          body: "When the question says \"find the progression\", finding \\(a\\) and \\(d\\) is not the answer. Write the first three or four terms.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmap-angles-in-ap",
      name: "Angles of a polygon in AP",
      intuition:
        "The angles of a polygon always add up to a fixed total. If they also form an AP, the sum formula for the AP must equal that total, and that one equation gives the missing number.",
      definition:
        "- The interior angles of a polygon with \\(n\\) sides add up to \\((n - 2) \\times 180^\\circ\\): \\(180^\\circ\\) for a triangle, \\(360^\\circ\\) for a quadrilateral, \\(540^\\circ\\) for a pentagon.\n" +
        "- If the angles are in AP, their sum is \\(\\dfrac{n}{2}[2a + (n - 1)d]\\).\n" +
        "- Set the two equal and solve for the unknown, \\(a\\) or \\(d\\).\n" +
        "- List every angle, and check that they add up to the total.",
      formula: {
        label: "Angles of a polygon in AP",
        latex: "\\dfrac{n}{2}\\left[2a + (n - 1)d\\right] = (n - 2) \\times 180^\\circ",
      },
      authoredExample: {
        prompt: "The angles of a quadrilateral are in AP and the smallest angle is \\(60^\\circ\\). Find all four angles.",
        steps: [
          "Sum of the angles of a quadrilateral \\(= 360^\\circ\\).",
          "\\(\\dfrac{4}{2}[2(60^\\circ) + 3d] = 360^\\circ\\), so \\(120^\\circ + 3d = 180^\\circ\\).",
          "\\(3d = 60^\\circ\\), so \\(d = 20^\\circ\\).",
        ],
        answer: "\\(60^\\circ\\), \\(80^\\circ\\), \\(100^\\circ\\) and \\(120^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "The angles of a triangle are in AP and the largest is \\(75^\\circ\\). Find the other two angles.",
        steps: [
          "Let the angles be \\(b - d\\), \\(b\\), \\(b + d\\). Their sum is \\(3b = 180^\\circ\\), so \\(b = 60^\\circ\\).",
          "\\(b + d = 75^\\circ\\), so \\(d = 15^\\circ\\).",
        ],
        answer: "\\(45^\\circ\\) and \\(60^\\circ\\)",
      },
      practiceSet: [
        { prompt: "The interior angles of a hexagon are in AP with common difference \\(10^\\circ\\). Find the smallest angle.", answer: "\\(3(2a + 50^\\circ) = 720^\\circ\\), so \\(a = 95^\\circ\\)" },
      ],
      pyqExampleId: "7da988fc-58a0-4236-b0f1-323604197d33",
      traps: [
        {
          title: "Using 360° for every polygon",
          body: "Only a quadrilateral's angles add up to \\(360^\\circ\\). Use \\((n - 2) \\times 180^\\circ\\): a hexagon's angles add up to \\(720^\\circ\\).",
        },
        {
          title: "Giving d instead of the angles",
          body: "Finding \\(d\\) is a middle step. The question asks for the angles, so list every one of them with the degree sign.",
        },
      ],
    },
  ],
};
