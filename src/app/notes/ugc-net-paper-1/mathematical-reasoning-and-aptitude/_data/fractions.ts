import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_MR_FRACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Fractions and ratio",
  title: "Fractions and ratio",
  oneLineDefinition:
    "Putting fractions in order, multiplying decimals, turning a short story into one equation, splitting a total in a ratio, and keeping the total work fixed when people, hours or days change.",
  whyItMatters:
    "22 questions, from nineteen of the 20 shifts, seventeen of them easy. Four put fractions in increasing or decreasing order, four multiply decimals or simplify a ratio of sums of cubes, five turn a story (marks for right and wrong answers, heads and legs, coins, an unknown fraction) into one equation, three split numbers in a ratio, and six keep the total work or food fixed while people, hours or days change.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ugnmrfr-order",
      name: "Putting fractions in order",
      intuition:
        "Fractions with different denominators cannot be compared by eye. Put them all on one scale (decimals, a cross-multiplication, or the gap below 1) and the order falls out.",
      definition:
        "- **Cross-multiply two at a time:** with positive denominators, \\(\\frac{a}{b}\\) is the larger when \\(a \\times d\\) is larger than \\(b \\times c\\).\n" +
        "- **Decimals:** divide each to three places. That is enough to separate the options the papers set.\n" +
        "- **Gap below 1:** when every fraction is just under 1, compare the gaps \\(\\frac{b-a}{b}\\). The smaller the gap, the larger the fraction.\n" +
        "- **Work from the options:** find the smallest and the largest first. Usually only one option starts and ends with them.",
      formula: {
        label: "Comparing two fractions",
        latex: "\\frac{a}{b} > \\frac{c}{d} \\text{ when } ad > bc \\quad (b, d > 0)",
      },
      authoredExample: {
        prompt:
          "Arrange in increasing order: P \\(\\frac{5}{8}\\), Q \\(\\frac{7}{11}\\), R \\(\\frac{4}{7}\\), S \\(\\frac{9}{14}\\).",
        steps: [
          "Decimals: \\(\\frac{5}{8} = 0.625\\), \\(\\frac{7}{11} = 0.636\\), \\(\\frac{4}{7} = 0.571\\), \\(\\frac{9}{14} = 0.643\\).",
          "Smallest is R, largest is S. Between them, P comes before Q.",
          "Check P against Q by cross-multiplying: \\(5 \\times 11 = 55\\) and \\(8 \\times 7 = 56\\). As 55 is less than 56, P is the smaller.",
        ],
        answer: "R, P, Q, S",
      },
      selfCheckExample: {
        prompt:
          "Arrange in decreasing order: \\(\\frac{11}{13}\\), \\(\\frac{13}{15}\\), \\(\\frac{9}{11}\\), \\(\\frac{15}{17}\\).",
        steps: [
          "Each fraction is 2 short of its denominator, so the gaps below 1 are \\(\\frac{2}{13}\\), \\(\\frac{2}{15}\\), \\(\\frac{2}{11}\\), \\(\\frac{2}{17}\\).",
          "The larger the denominator, the smaller the gap and the larger the fraction.",
        ],
        answer: "\\(\\frac{15}{17}\\), \\(\\frac{13}{15}\\), \\(\\frac{11}{13}\\), \\(\\frac{9}{11}\\)",
      },
      practiceSet: [
        { prompt: "Which is larger: \\(\\frac{5}{9}\\) or \\(\\frac{4}{7}\\)?", answer: "\\(\\frac{4}{7}\\)", method: "\\(5 \\times 7 = 35\\) is less than \\(9 \\times 4 = 36\\)." },
        { prompt: "Which is the smallest: \\(\\frac{2}{3}\\), \\(\\frac{3}{5}\\) or \\(\\frac{5}{8}\\)?", answer: "\\(\\frac{3}{5}\\)", method: "0.667, 0.6 and 0.625." },
        { prompt: "Arrange in increasing order: \\(\\frac{3}{4}\\), \\(\\frac{5}{7}\\), \\(\\frac{7}{10}\\).", answer: "\\(\\frac{7}{10}\\), \\(\\frac{5}{7}\\), \\(\\frac{3}{4}\\)" },
        { prompt: "Which is the largest: \\(\\frac{19}{20}\\), \\(\\frac{29}{30}\\) or \\(\\frac{39}{40}\\)?", answer: "\\(\\frac{39}{40}\\)", method: "Its gap below 1, \\(\\frac{1}{40}\\), is the smallest." },
      ],
      pyqExampleId: "3f742a14-f139-404c-bc9f-19d171a2a0a2",
      traps: [
        {
          title: "Bigger numbers do not make a bigger fraction",
          body:
            "\\(\\frac{9}{16}\\) has larger numbers than \\(\\frac{4}{7}\\) but is smaller (0.5625 against 0.571). Compare values, never the size of the numerator or denominator alone.",
        },
        {
          title: "Increasing read as decreasing",
          body:
            "The options usually include the right order and its reverse. Read whether the question asks for increasing or decreasing, then check that your first letter is the smallest (or the largest).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnmrfr-decimals",
      name: "Decimal products and sums of cubes",
      intuition:
        "Multiply decimals as whole numbers and place the point at the end by counting decimal places. In a ratio of sums of cubes where each second number is one tenth of the first, the same factor appears above and below and cancels.",
      definition:
        "- **Count the places:** multiply the digits as whole numbers. The answer has as many decimal places as all the factors together.\n" +
        "- **Estimate first in a match-the-list:** the values in the list often differ only by where the point sits, so the size of each product settles most matches.\n" +
        "- **Sums of cubes:** \\(a^3 + (0.1a)^3 = a^3 \\times 1.001\\). So a ratio of two such sums is just \\(\\left(\\frac{a}{b}\\right)^3\\).",
      formula: {
        label: "Ratio of sums of cubes",
        latex: "\\frac{a^3 + (0.1a)^3}{b^3 + (0.1b)^3} = \\left(\\frac{a}{b}\\right)^3",
      },
      authoredExample: {
        prompt:
          "Find the value of \\(\\dfrac{(0.35)^3 + (0.035)^3}{(0.7)^3 + (0.07)^3}\\).",
        steps: [
          "0.035 is one tenth of 0.35, and 0.07 is one tenth of 0.7.",
          "Numerator \\(= 0.35^3 \\times 1.001\\) and denominator \\(= 0.7^3 \\times 1.001\\). The factor 1.001 cancels.",
          "What is left is \\(\\left(\\frac{0.35}{0.7}\\right)^3 = \\left(\\frac{1}{2}\\right)^3\\).",
        ],
        answer: "\\(\\frac{1}{8}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(0.4 \\times 0.06 \\times 0.002 \\times 50\\).",
        steps: [
          "Digits: \\(4 \\times 6 \\times 2 \\times 50 = 2400\\).",
          "Decimal places: \\(1 + 2 + 3 + 0 = 6\\), so the product is 0.002400.",
          "Step by step: \\(0.4 \\times 0.06 = 0.024\\), then \\(0.000048\\), then \\(0.0024\\).",
        ],
        answer: "0.0024",
      },
      practiceSet: [
        { prompt: "Find \\(0.3 \\times 0.03 \\times 0.003\\).", answer: "0.000027", method: "27 with six decimal places." },
        { prompt: "Find \\(2.5 \\times 0.04\\).", answer: "0.1" },
        { prompt: "Find \\(\\dfrac{(0.6)^3 + (0.06)^3}{(0.2)^3 + (0.02)^3}\\).", answer: "27", method: "\\(\\left(\\frac{0.6}{0.2}\\right)^3 = 3^3\\)." },
        { prompt: "Find \\(1.2 \\times 0.5 \\times 0.25\\).", answer: "0.15" },
      ],
      pyqExampleId: "7339b3d1-1cdb-402e-85be-326f35825d2c",
      traps: [
        {
          title: "Miscounting the decimal places",
          body:
            "\\(0.05 \\times 0.005\\) has \\(2 + 3 = 5\\) decimal places, so it is 0.00025, not 0.0025. Count the places of every factor.",
        },
        {
          title: "Forgetting to cube the ratio",
          body:
            "When the 1.001 cancels, the answer is \\(\\left(\\frac{a}{b}\\right)^3\\), not \\(\\frac{a}{b}\\). A ratio of one half gives one eighth.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnmrfr-equations",
      name: "One unknown, one equation",
      intuition:
        "These stories hide a single unknown. Name it, write every quantity in terms of it, and set up the one equality the question states.",
      definition:
        "- **An unknown fraction:** call the numerator \\(x\\); the denominator is then \\(x\\) plus or minus the stated gap. Write the changed fraction and set the stated relation.\n" +
        "- **Marks for right and wrong answers:** with \\(c\\) right out of \\(n\\) attempted, the wrong ones are \\(n-c\\).\n" +
        "- **Heads and legs:** suppose every animal has two legs. Each extra pair of legs is one four-legged animal.\n" +
        "- **Equal numbers of each coin:** one coin of each kind makes a set. Total value divided by the value of one set is the number of each coin.\n" +
        "- **A fraction times itself, divided by its reciprocal:** \\(x \\times x \\div \\frac{1}{x} = x^3\\).",
      formula: {
        label: "Marks for right and wrong answers",
        latex: "\\text{Score} = p\\,c - q\\,(n-c)",
        symbols: [
          { symbol: "p", meaning: "marks for a right answer" },
          { symbol: "q", meaning: "marks lost for a wrong answer" },
          { symbol: "n", meaning: "questions attempted" },
          { symbol: "c", meaning: "questions answered right" },
        ],
      },
      authoredExample: {
        prompt:
          "A test gives 3 marks for each right answer and takes away 1 mark for each wrong one. A candidate attempts all 60 questions and scores 100. How many did the candidate get right?",
        steps: [
          "Let \\(c\\) be right, so \\(60-c\\) are wrong.",
          "\\(3c - (60-c) = 4c - 60 = 100\\), so \\(4c = 160\\) and \\(c = 40\\).",
          "Check: \\(40 \\times 3 = 120\\), and 20 wrong answers take away 20, leaving 100.",
        ],
        answer: "40",
      },
      selfCheckExample: {
        prompt: "A farm has hens and goats with 50 heads and 140 legs in all. How many goats are there?",
        steps: [
          "If all 50 were hens there would be 100 legs.",
          "The extra \\(140 - 100 = 40\\) legs come from goats, 2 extra legs each, so there are 20 goats and 30 hens.",
          "Check: \\(20 \\times 4 + 30 \\times 2 = 140\\).",
        ],
        answer: "20 goats",
      },
      practiceSet: [
        { prompt: "A bag holds equal numbers of ₹10, ₹5 and ₹2 coins, worth ₹391 in all. How many ₹5 coins are there?", answer: "23", method: "One set is worth ₹17, and \\(391 \\div 17 = 23\\)." },
        { prompt: "A fraction multiplied by itself and then divided by its reciprocal gives \\(\\frac{64}{125}\\). Find the fraction.", answer: "\\(\\frac{4}{5}\\)", method: "\\(x^3 = \\frac{64}{125}\\)." },
        { prompt: "The denominator of a fraction is 3 more than its numerator. If 1 is added to both, the fraction becomes \\(\\frac{2}{3}\\). Find the fraction.", answer: "\\(\\frac{5}{8}\\)", method: "\\(3(x+1) = 2(x+4)\\) gives \\(x = 5\\)." },
        { prompt: "A test gives 4 marks for a right answer and takes 1 mark for a wrong one. A candidate attempts 50 questions and scores 125. How many are right?", answer: "35", method: "\\(5c - 50 = 125\\)." },
      ],
      pyqExampleId: "12124340-d3d0-4ebb-a013-22e8934882c0",
      traps: [
        {
          title: "Taking the penalty on every question",
          body:
            "Marks are lost only for wrong answers. When all questions are attempted, wrong answers are the total minus the right ones; when some are left out, those cost nothing.",
        },
        {
          title: "Dividing by a reciprocal as if it were multiplying",
          body:
            "Dividing by \\(\\frac{1}{x}\\) multiplies by \\(x\\). So a fraction times itself, divided by its reciprocal, is \\(x^3\\), and you take a cube root at the end.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnmrfr-ratio",
      name: "Ratios, parts and partnership",
      intuition:
        "A ratio \\(a : b\\) splits a total into \\(a + b\\) equal parts. Work out what one part is worth and everything else follows.",
      definition:
        "- **One part** = total divided by the sum of the ratio terms. Each share is its term times one part.\n" +
        "- **Numbers in a given ratio:** write them as \\(2k, 3k, 4k\\) and use the extra fact (their sum, their difference, the sum of their squares) to find \\(k\\).\n" +
        "- **A ratio that changes:** find the old numbers first, apply the change to the side you know, then use the new ratio for the other side.\n" +
        "- **Partnership:** profit is shared in the ratio of capital times the months it was invested.",
      formula: {
        label: "Partnership share",
        latex: "\\text{Profit}_1 : \\text{Profit}_2 = C_1 t_1 : C_2 t_2",
        symbols: [
          { symbol: "C", meaning: "capital invested" },
          { symbol: "t", meaning: "months it stayed in the business" },
        ],
      },
      authoredExample: {
        prompt:
          "A club has 720 members, men and women in the ratio 5 : 3. Then 50 men leave and some women join, and the ratio becomes 4 : 3. How many women joined?",
        steps: [
          "One part \\(= 720 \\div 8 = 90\\), so there were 450 men and 270 women.",
          "After 50 leave there are 400 men. In the ratio 4 : 3, the women are \\(400 \\times \\frac{3}{4} = 300\\).",
          "Women who joined \\(= 300 - 270 = 30\\).",
        ],
        answer: "30",
      },
      selfCheckExample: {
        prompt:
          "A and B start a business with ₹40,000 and ₹30,000. A stays the whole year; B joins 4 months after A. The year's profit is ₹27,000. What is B's share?",
        steps: [
          "A: \\(40000 \\times 12 = 480000\\). B: \\(30000 \\times 8 = 240000\\).",
          "The ratio is 2 : 1, so B gets one third of ₹27,000.",
        ],
        answer: "₹9,000",
      },
      practiceSet: [
        { prompt: "Divide ₹1,350 in the ratio 4 : 5.", answer: "₹600 and ₹750" },
        { prompt: "Three numbers are in the ratio 1 : 2 : 3 and the sum of their squares is 504. Find them.", answer: "6, 12 and 18", method: "\\(14k^2 = 504\\), so \\(k = 6\\)." },
        { prompt: "X invests ₹12,000 for 12 months and Y invests ₹18,000 for 6 months. In what ratio do they share the profit?", answer: "4 : 3" },
        { prompt: "Two numbers are in the ratio 3 : 7 and the larger is 48 more than the smaller. Find them.", answer: "36 and 84", method: "\\(4k = 48\\)." },
      ],
      pyqExampleId: "93499271-c430-4128-a0c5-4522e2303b1c",
      traps: [
        {
          title: "Using the new ratio on the old numbers",
          body:
            "After people join or leave, apply the change first, then the new ratio. Using the new ratio on the original numbers gives the wrong count.",
        },
        {
          title: "Sharing profit by capital alone",
          body:
            "When partners invest for different months, multiply each capital by its months before you form the ratio.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnmrfr-work",
      name: "People, hours and days: the work stays fixed",
      intuition:
        "A job, or a store of food, is a fixed amount of person-hours. More people finish it in fewer days, and more food lasts more days.",
      definition:
        "- **Total work** = people (or machines) times hours a day times days. It is the same in both situations of the question.\n" +
        "- **Food that lasts:** food eaten = people times days times one person's ration a day. Find the ration first, then the days.\n" +
        "- **Direction:** more people, fewer days (inverse); more work or food, more days (direct).",
      formula: {
        label: "Fixed work",
        latex: "M_1 H_1 D_1 = M_2 H_2 D_2 \\qquad \\frac{M_1 D_1}{W_1} = \\frac{M_2 D_2}{W_2}",
        symbols: [
          { symbol: "M", meaning: "people, pumps or machines" },
          { symbol: "H", meaning: "hours worked a day" },
          { symbol: "D", meaning: "days" },
          { symbol: "W", meaning: "amount of work or food" },
        ],
      },
      authoredExample: {
        prompt:
          "8 machines, running 10 hours a day, finish an order in 15 days. How many hours a day must 10 machines run to finish it in 12 days?",
        steps: [
          "Total work \\(= 8 \\times 10 \\times 15 = 1200\\) machine-hours.",
          "\\(10 \\times 12 \\times h = 1200\\), so \\(h = 1200 \\div 120 = 10\\).",
        ],
        answer: "10 hours a day",
      },
      selfCheckExample: {
        prompt: "50 soldiers eat 400 kg of rice in 32 days. In how many days will 40 soldiers eat 150 kg?",
        steps: [
          "Ration \\(= \\frac{400}{50 \\times 32} = 0.25\\) kg a person a day.",
          "40 soldiers eat \\(40 \\times 0.25 = 10\\) kg a day, so 150 kg lasts 15 days.",
        ],
        answer: "15 days",
      },
      practiceSet: [
        { prompt: "12 workers build a wall in 10 days. How many days will 15 workers take?", answer: "8 days" },
        { prompt: "6 taps fill a tank in 8 hours. How long will 4 taps take?", answer: "12 hours" },
        { prompt: "20 men working 6 hours a day finish a job in 9 days. How many men are needed to finish it in 5 days working 8 hours a day?", answer: "27", method: "\\(1080 \\div 40\\)." },
        { prompt: "10 people eat 60 kg of food in 12 days. How much do 15 people eat in 8 days?", answer: "60 kg", method: "Ration 0.5 kg, and \\(15 \\times 8 \\times 0.5\\)." },
      ],
      pyqExampleId: "583ae9bd-f147-41ba-a062-e23f149af9bd",
      traps: [
        {
          title: "Treating people and days as rising together",
          body:
            "For a fixed job, doubling the people halves the days. Multiply the people by the days, never divide one by the other.",
        },
        {
          title: "Leaving out the hours a day",
          body:
            "When the hours a day change, the fixed quantity is people times hours times days. People times days alone gives a wrong answer.",
        },
      ],
    },
  ],
};
