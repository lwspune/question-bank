import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_AP_APPLICATIONS_NOTE: SubtopicNote = {
  subtopicName: "Word Problems and Applications",
  title: "Word Problems on A.P.: Savings, Seats and Instalments",
  oneLineDefinition:
    "A story is an A.P. when the same amount is added or taken away each time; decide whether it asks for one term (tn) or a total (Sn), then read a, d and n from it.",
  whyItMatters:
    "22 questions, nine of them from board papers. The board asked for the first and last instalments of a loan repaid with interest (2020 and 2025) and how long a repayment takes (2026); three terms in A.P. from their sum and product (2020 and 2025); the angles of a triangle in A.P. (2022); the seats in an auditorium (2022); simple interest year by year (2024); and Sachin's savings certificates over 12 years (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssaap-term-stories",
      name: "Stories that ask for one term",
      intuition:
        "If the story asks 'how many in the 10th year' or 'in which month', it wants a single term, so the tool is tn = a + (n − 1)d.",
      definition:
        "- Make a small table of year (or month) against the amount, and read \\(a\\) and \\(d\\) from its first two entries.\n" +
        "- **Count \\(n\\) carefully:** from 2010 to 2020 there are 11 terms, because 2010 is the first.\n" +
        "- 'In which month will he save Rs. 1000?' gives \\(t_n\\) and asks for \\(n\\).\n" +
        "- **Simple interest** \\(= \\dfrac{P \\times R \\times N}{100}\\). The interest after 1, 2, 3 years grows by one year's interest each time, so it is an A.P. whose \\(a\\) and \\(d\\) both equal one year's interest.",
      formula: {
        label: "One term",
        latex: "t_n = a + (n - 1)d",
      },
      authoredExample: {
        prompt: "A school library had 1500 books in 2018 and adds 120 books every year. How many books will it have in 2027?",
        steps: [
          "The years run 2018, 2019, ..., 2027, so \\(n = 2027 - 2018 + 1 = 10\\).",
          "\\(a = 1500\\), \\(d = 120\\)",
          "\\(t_{10} = 1500 + (10 - 1) \\times 120 = 1500 + 1080 = 2580\\)",
        ],
        answer: "2580 books",
      },
      selfCheckExample: {
        prompt: "A worker's daily wage is Rs. 350 in the first year and rises by Rs. 25 every year. In which year will it be Rs. 550?",
        steps: [
          "\\(a = 350\\), \\(d = 25\\), \\(t_n = 550\\)",
          "\\(550 = 350 + (n - 1) \\times 25\\), so \\(n - 1 = 8\\)",
          "\\(n = 9\\)",
        ],
        answer: "In the \\(9^{\\text{th}}\\) year",
      },
      practiceSet: [
        { prompt: "A factory made 400 cycles in its \\(2^{\\text{nd}}\\) year and 520 in its \\(5^{\\text{th}}\\) year, with the same rise every year. How many did it make in its first year?", answer: "\\(3d = 120\\), \\(d = 40\\), so \\(a = 400 - 40 = 360\\) cycles" },
        { prompt: "The temperatures on six days are in A.P. It is \\(4^\\circ\\) C on the \\(2^{\\text{nd}}\\) day and \\(-5^\\circ\\) C on the \\(5^{\\text{th}}\\) day. Find \\(d\\).", answer: "\\(3d = -9\\), so \\(d = -3^\\circ\\) C" },
        { prompt: "In a staircase the first step is 20 cm above the floor and each step is 15 cm higher than the one below it. How high is the \\(12^{\\text{th}}\\) step?", answer: "\\(20 + 11 \\times 15 = 185\\) cm" },
      ],
      pyqExampleId: "e7fb7706-2edc-48e9-b3ca-17b42e282e03",
      traps: [
        {
          title: "Counting years wrongly",
          body: "From 2010 to 2020 there are 11 terms, because the first year counts too: the book's literacy example uses \\(n = 11\\).",
        },
        {
          title: "Adding up when one year is asked",
          body: "In Problem Set 3, 'interest after 20 years' is the \\(20^{\\text{th}}\\) term of the list of interests, not the sum of twenty terms.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaap-total-stories",
      name: "Stories that ask for a total",
      intuition:
        "'Total seats', 'total saving', 'how many trees in all': the story wants the sum of the A.P., so the tool is Sn.",
      definition:
        "- Read \\(a\\) (the first row, day or year), \\(d\\) (the change each time) and \\(n\\) (how many rows, days or years).\n" +
        "- Use \\(S_n = \\dfrac{n}{2}[2a + (n - 1)d]\\). If the story also asks about one row, find \\(t_n\\) as well.\n" +
        "- A year has 365 days, or 366 in a leap year such as 2016 or 2020.\n" +
        "- A half circle of radius \\(r\\) has length \\(\\pi r\\), so half circles of radii 0.5 cm, 1 cm, 1.5 cm, ... have lengths in A.P. with \\(a = d = \\dfrac{\\pi}{2}\\).\n" +
        "- Write the answer with its unit: seats, trees, rupees, cm.",
      formula: {
        label: "Total",
        latex: "S_n = \\dfrac{n}{2}\\left[2a + (n - 1)d\\right]",
      },
      authoredExample: {
        prompt: "Meena saves Rs. 5 on 1 March, Rs. 8 on 2 March, Rs. 11 on 3 March, and so on. How much does she save in the month of March?",
        steps: [
          "March has 31 days: \\(a = 5\\), \\(d = 3\\), \\(n = 31\\).",
          "\\(S_{31} = \\dfrac{31}{2}[2(5) + 30(3)] = \\dfrac{31}{2}[10 + 90]\\)",
          "\\(S_{31} = \\dfrac{31}{2} \\times 100 = 1550\\)",
        ],
        answer: "Rs. 1550",
      },
      selfCheckExample: {
        prompt: "A spiral is made of 14 half circles of radii 0.5 cm, 1 cm, 1.5 cm, 2 cm, and so on. Find its length. (\\(\\pi = \\dfrac{22}{7}\\))",
        steps: [
          "Lengths \\(\\pi r\\): \\(\\dfrac{\\pi}{2}, \\pi, \\dfrac{3\\pi}{2}, \\ldots\\), an A.P. with \\(a = d = \\dfrac{\\pi}{2}\\), \\(n = 14\\).",
          "\\(S_{14} = \\dfrac{14}{2}\\left[2 \\times \\dfrac{\\pi}{2} + 13 \\times \\dfrac{\\pi}{2}\\right] = 7 \\times \\dfrac{15\\pi}{2}\\)",
          "\\(S_{14} = \\dfrac{105}{2} \\times \\dfrac{22}{7} = 165\\)",
        ],
        answer: "165 cm",
      },
      practiceSet: [
        { prompt: "A triangular garden has 1 plant in the first row, 2 in the second, 3 in the third, and so on for 40 rows. How many plants are there?", answer: "\\(\\dfrac{40 \\times 41}{2} = 820\\) plants" },
        { prompt: "Ravi puts Rs. 2000 into a scheme in the first year, Rs. 2500 in the second, Rs. 3000 in the third, and so on. How much has he put in after 10 years?", answer: "\\(S_{10} = 5[4000 + 4500] = \\) Rs. 42500" },
        { prompt: "A girl saves Re 1 on 1 January, Rs. 2 on 2 January, Rs. 3 on 3 January, and so on. How much has she saved by 31 January?", answer: "\\(\\dfrac{31 \\times 32}{2} = \\) Rs. 496" },
      ],
      pyqExampleId: "a2392581-338d-402e-9a14-697521544a2e",
      traps: [
        {
          title: "Giving one row when the total is asked",
          body: "'How many seats in all' wants \\(S_n\\); the number in one row is \\(t_n\\). Practice Set 3.4 asks for both, so give both.",
        },
        {
          title: "365 days in a leap year",
          body: "Sanika saves from 1 January to 31 December 2016: 366 days, giving Rs. 70455. Using 365 days gives Rs. 70080 and loses the mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaap-instalments",
      name: "Instalments and repaying a loan",
      intuition:
        "The instalments together repay the loan and the interest, so their sum is known. Each instalment is a fixed amount less than the one before, so d is negative.",
      definition:
        "- Total to repay \\(=\\) amount borrowed \\(+\\) total interest. This total is \\(S_n\\).\n" +
        "- 'Each instalment is Rs. 40 less than the one before' means \\(d = -40\\).\n" +
        "- Put \\(S_n\\), \\(n\\) and \\(d\\) in \\(S_n = \\dfrac{n}{2}[2a + (n - 1)d]\\) and solve for \\(a\\), the first instalment. The last instalment is \\(t_n = a + (n - 1)d\\).\n" +
        "- If \\(n\\) is the unknown (the book's Ajay Sharma loan), the equation is a quadratic in \\(n\\); keep the natural-number root.",
      formula: {
        label: "Loan repaid in instalments",
        latex: "\\text{loan} + \\text{interest} = S_n = \\dfrac{n}{2}\\left[2a + (n - 1)d\\right]",
      },
      authoredExample: {
        prompt: "A man borrows Rs. 6000 and agrees to repay it with a total interest of Rs. 600 in 15 instalments, each Rs. 20 less than the one before. Find the first and the last instalment.",
        steps: [
          "Total to repay \\(= 6000 + 600 = 6600\\), so \\(S_{15} = 6600\\) and \\(d = -20\\).",
          "\\(6600 = \\dfrac{15}{2}[2a + 14(-20)]\\), so \\(880 = 2a - 280\\).",
          "\\(2a = 1160\\), so \\(a = 580\\).",
          "\\(t_{15} = 580 + 14(-20) = 580 - 280 = 300\\)",
        ],
        answer: "First instalment Rs. 580, last instalment Rs. 300",
      },
      selfCheckExample: {
        prompt: "A loan of Rs. 3650 is repaid by paying Rs. 500 in the first month and then Rs. 30 less every month. How many months does it take?",
        steps: [
          "\\(a = 500\\), \\(d = -30\\), \\(S_n = 3650\\)",
          "\\(3650 = \\dfrac{n}{2}[1000 + (n - 1)(-30)] = \\dfrac{n}{2}[1030 - 30n]\\)",
          "\\(7300 = 1030n - 30n^2\\), so \\(3n^2 - 103n + 730 = 0\\)",
          "\\(3n^2 - 30n - 73n + 730 = 0\\), so \\((n - 10)(3n - 73) = 0\\)",
          "\\(n = 10\\) or \\(n = \\dfrac{73}{3}\\); \\(n\\) must be a natural number, so \\(n = 10\\).",
        ],
        answer: "10 months",
      },
      practiceSet: [
        { prompt: "A loan of Rs. 5000 is repaid with a total interest of Rs. 400 in 8 instalments, each Rs. 50 less than the one before. Find the first and the last instalment.", answer: "\\(5400 = 4[2a - 350]\\): first Rs. 850, last Rs. 500" },
        { prompt: "The instalments of a loan are Rs. 900, Rs. 860, Rs. 820, and so on, for 10 months. How much is repaid in all?", answer: "\\(S_{10} = 5[1800 + 9(-40)] = \\) Rs. 7200" },
        { prompt: "A loan is repaid in 6 instalments in A.P. The first is Rs. 1200 and the last is Rs. 950. Find the total repaid and the fall each month.", answer: "\\(3(1200 + 950) = \\) Rs. 6450; each instalment is Rs. 50 less" },
      ],
      pyqExampleId: "5c7d319f-f263-4644-bdc9-e81fbdb72c6b",
      traps: [
        {
          title: "Leaving out the interest",
          body: "\\(S_n\\) is the loan plus the interest: Rs. 8000 + Rs. 1360 = Rs. 9360 in Practice Set 3.4, not Rs. 8000.",
        },
        {
          title: "A positive d for falling instalments",
          body: "'Less than the preceding one by Rs. 40' gives \\(d = -40\\). With \\(+40\\) the first instalment comes out too small and the last too large.",
        },
        {
          title: "Keeping a fraction of a month",
          body: "Ajay Sharma's equation gives \\(n = 20\\) or \\(n = \\dfrac{65}{3}\\). Months are counted in natural numbers, so the answer is 20 months (book example and board 2026).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaap-three-terms",
      name: "Three terms in A.P. from their sum and product",
      intuition:
        "Call the middle term a and the others a − d and a + d. The sum then gives a at once, and the second condition gives d.",
      definition:
        "- Take three terms in A.P. as \\(a - d, a, a + d\\). Their sum is \\(3a\\), so the sum fixes \\(a\\).\n" +
        "- Their product is \\(a(a^2 - d^2)\\), which gives \\(d^2\\) and so two values of \\(d\\), one positive and one negative. Both give the same three numbers, in reverse order.\n" +
        "- **Angles of a triangle in A.P.:** with angles \\(a, a + d, a + 2d\\), the angle sum gives \\(3a + 3d = 180^\\circ\\), so \\(a + d = 60^\\circ\\). The middle angle is always \\(60^\\circ\\).\n" +
        "- In a 'complete the activity' item, fill every box in order.",
      formula: {
        label: "Three terms",
        latex: "(a - d) + a + (a + d) = 3a, \\qquad (a - d)\\,a\\,(a + d) = a(a^2 - d^2)",
      },
      authoredExample: {
        prompt: "The sum of three consecutive terms of an A.P. is 21 and their product is 231. Find the terms.",
        steps: [
          "Let the terms be \\(a - d\\), \\(a\\), \\(a + d\\).",
          "Sum: \\(3a = 21\\), so \\(a = 7\\).",
          "Product: \\(7(49 - d^2) = 231\\), so \\(49 - d^2 = 33\\) and \\(d^2 = 16\\).",
          "\\(d = 4\\) or \\(d = -4\\).",
        ],
        answer: "3, 7, 11 (or 11, 7, 3)",
      },
      selfCheckExample: {
        prompt: "The angles of a triangle are in A.P. and the largest angle is twice the smallest. Find the angles.",
        steps: [
          "Let the angles be \\(a\\), \\(a + d\\), \\(a + 2d\\): \\(3a + 3d = 180^\\circ\\), so \\(a + d = 60^\\circ\\).",
          "\\(a + 2d = 2a\\), so \\(a = 2d\\).",
          "\\(2d + d = 60^\\circ\\), so \\(d = 20^\\circ\\) and \\(a = 40^\\circ\\).",
        ],
        answer: "\\(40^\\circ, 60^\\circ, 80^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Three numbers in A.P. add up to 45 and the largest is 23. Find them.", answer: "\\(a = 15\\), \\(d = 8\\): \\(7, 15, 23\\)" },
        { prompt: "The angles of a triangle are in A.P. and the smallest is \\(35^\\circ\\). Find the other two.", answer: "\\(60^\\circ\\) and \\(85^\\circ\\)" },
        { prompt: "Three numbers in A.P. add up to 30, and the product of the first and the last is 91. Find them.", answer: "\\(a = 10\\), \\(100 - d^2 = 91\\), \\(d = 3\\): \\(7, 10, 13\\)" },
      ],
      pyqExampleId: "06b341f0-f11d-41ba-baad-d5914cf49aaa",
      traps: [
        {
          title: "Leaving d squared unsolved",
          body: "\\(d^2 = 16\\) gives \\(d = 4\\) or \\(d = -4\\). Both give the same three numbers, so write the terms once, in either order; stopping at \\(d^2\\) loses the last mark.",
        },
        {
          title: "Choosing a, a + d, a + 2d for a sum and product",
          body: "That choice makes the equations long. With \\(a - d, a, a + d\\), as the book suggests, the sum is \\(3a\\) and \\(a\\) comes out at once.",
        },
      ],
    },
  ],
};
