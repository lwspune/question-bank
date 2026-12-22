import type { SubtopicNote } from "@/app/notes/_types";

export const C2_MA_PM_COMMUNITY_NOTE: SubtopicNote = {
  subtopicName: "Community Mathematics",
  title: "Community Mathematics",
  oneLineDefinition:
    "The child's own surroundings (the market, roads, railway lines, letters, games) are the best place to start mathematics, as long as the mathematics in them is real.",
  whyItMatters:
    "3 questions: two from August 2023 and one from 8 February 2026. The papers ask which concepts everyday sights can introduce, why a teacher takes children to a market, and which daily-life problems truly fit the unitary method.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2mpmco-surroundings",
      name: "Starting from the child's surroundings",
      intuition:
        "A railway track already shows two parallel lines. The teacher only has to give the idea its name.",
      definition:
        "- **Community mathematics** is the mathematics children meet outside school: shopping, discounts and bills, measuring cloth, roads and railway lines, calendars and games.\n" +
        "- NCF 2005 asks teachers to connect school knowledge with life outside school. Starting from what children already see gives meaning to an abstract idea.\n" +
        "- Match the sight to the concept: rails, or the two sides of a ladder, show **parallel lines**; a road crossing two other roads shows a **transversal**; the corner of a page shows a **right angle**; a sale board shows **discount** and percentage.\n" +
        "- A **field trip** (to a market, a monument, a bank) is planned for a learning purpose: children see real cases, ask the people who work there, and discuss the mathematics afterwards.",
      authoredExample: {
        prompt:
          "While teaching simple interest, a teacher takes Class 8 to a nearby bank. What is the most appropriate reason?",
        options: [
          "A trip makes the day enjoyable",
          "Children can see real deposit and loan rates and ask the staff how interest is worked out",
          "A bank visit is compulsory under NCF 2005",
          "Children will learn the formula more formally there",
        ],
        steps: [
          "Ask what the children gain: they meet interest as it is used in real life and hear how it is calculated.",
          "Drop (A): enjoyment is not the learning purpose. Drop (C): NCF 2005 recommends links with life but makes no trip compulsory.",
          "Drop (D): the visit is about experience and connection, not formal learning.",
          "Keep (B).",
        ],
        answer: "(B) It links simple interest with real banking",
      },
      selfCheckExample: {
        prompt:
          "A teacher shows pictures of a zebra crossing, a ladder and the capital letter E. Which geometric idea do all three introduce?",
        steps: [
          "The stripes of a zebra crossing never meet; the two sides of a ladder never meet; the three arms of E never meet.",
          "Lines that run side by side and never meet are parallel lines.",
        ],
        answer: "Parallel lines",
      },
      practiceSet: [
        { prompt: "Which concept does a road crossing two other roads introduce?", answer: "A transversal." },
        { prompt: "A sale board says '20% off'. Which concept can a teacher build from it?", answer: "Discount, through percentage." },
        { prompt: "Is a market visit for teaching discount mainly for formal learning or for linking the concept with real life?", answer: "For linking the concept with real life." },
        { prompt: "The two rails of a railway line model which pair of lines?", answer: "Parallel lines." },
      ],
      pyqExampleId: "2512b508-eb24-4b76-b7c2-a6fed4861771",
      traps: [
        {
          title: "No trip is compulsory",
          body: "NCF 2005 recommends linking mathematics with the child's life. It does not make field trips mandatory, so an option giving that as the reason is wrong.",
        },
        {
          title: "Pick the concept the sight really shows",
          body: "One example can show more than one idea: a line crossing others is a transversal, and the lines it crosses may be parallel. Check each option against the picture.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mpmco-unitary",
      name: "Daily-life problems and the unitary method",
      intuition:
        "Find the value of one, then of as many as you need. It works only when the two quantities grow together in the same ratio.",
      definition:
        "- The **unitary method** finds the value of **one unit** first, then multiplies to get the value of the number asked for.\n" +
        "- It works only when the quantities are in **direct proportion**: double one and the other doubles (cost and number of items at a fixed price, rent and months at a fixed rent, distance and time at a fixed speed).\n" +
        "- Before using it, ask: if the first quantity doubles, does the second double too? If not, it is not a unitary-method problem.\n" +
        "- Two people moving at the **same speed** keep the **same gap** between them, so their positions are not in proportion. Ages work the same way: the difference stays fixed.\n" +
        "- Rent, prices and wages make good community mathematics, provided the numbers make sense in real life.",
      formula: {
        label: "Unitary method",
        latex: "\\text{value of one} = \\frac{\\text{total value}}{\\text{number of units}}, \\qquad \\text{value of } n \\text{ units} = \\text{value of one} \\times n",
      },
      authoredExample: {
        prompt: "5 notebooks cost ₹ 140. Find the cost of 8 notebooks.",
        steps: [
          "Check first: at a fixed price each, cost and number of notebooks are in direct proportion, so the method applies.",
          "Cost of 1 notebook = 140 ÷ 5 = ₹ 28.",
          "Cost of 8 notebooks = 28 × 8 = ₹ 224.",
        ],
        answer: "₹ 224",
      },
      selfCheckExample: {
        prompt:
          "Which of these fits the unitary method? (i) A tap fills 3 buckets in 12 minutes; how long does it take to fill 7 buckets? (ii) Ravi is 4 years old and his sister is 8; how old will his sister be when Ravi is 12?",
        steps: [
          "(i) Buckets filled and time are in direct proportion. 1 bucket takes 12 ÷ 3 = 4 minutes, so 7 buckets take 4 × 7 = 28 minutes.",
          "(ii) The age gap stays 4 years, so the sister will be 16, not 24. Ages are not in proportion.",
        ],
        answer: "Only (i); 28 minutes",
      },
      practiceSet: [
        { prompt: "A worker earns ₹ 1,800 for 4 days. What does she earn for 9 days at the same rate?", answer: "₹ 4,050", method: "₹ 1,800 ÷ 4 = ₹ 450 a day; 450 × 9 = 4,050." },
        { prompt: "Does the unitary method need the quantities to be in direct proportion?", answer: "Yes." },
        { prompt: "A car goes 180 km on 12 litres of petrol. How far does it go on 5 litres?", answer: "75 km", method: "180 ÷ 12 = 15 km a litre; 15 × 5 = 75." },
        { prompt: "Two buses leave a depot 10 minutes apart and run at the same speed. Does the gap between them grow as they travel?", answer: "No. It stays the same, so the unitary method does not apply." },
      ],
      pyqExampleId: "ad9e52ed-c396-4820-b2e7-599540de1780",
      traps: [
        {
          title: "Same speed means the same gap",
          body: "A problem where two people walk at the same speed looks like a proportion problem but is not. The distance between them stays fixed, so scaling up gives a wrong answer.",
        },
        {
          title: "Test for proportion before you divide",
          body: "Every unitary-method problem passes the doubling test. If doubling one quantity does not double the other, the method does not fit.",
        },
      ],
    },
  ],
};
