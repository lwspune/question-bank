import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RA_BASICS_NOTE: SubtopicNote = {
  subtopicName: "Ratio Basics",
  title: "Ratio Basics",
  oneLineDefinition:
    "A ratio fixes every amount as its term times one unknown unit, so one known fact about the amounts gives the unit and, with it, everything else.",
  whyItMatters:
    "Fourteen questions, all but one EASY, and five of them from the 2025 shifts. Four turn a percentage or a comparison into a ratio, five share an amount with the ratio unit, three count coins or costs against their value, and two use a proportion. Each is one unit found once, so each should take well under the 36 seconds Tier I allows.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslraba-convert",
      name: "Writing percentages and comparisons as a ratio",
      intuition:
        "A ratio compares two amounts of the same kind. A percentage is already a comparison with 100, so it becomes a ratio by writing 100 as the second term and cutting both terms down.",
      definition:
        "- **A percentage as a ratio:** \\(x\\%\\) is \\(x : 100\\). Divide both terms by their HCF: \\(35\\% = 35 : 100 = 7 : 20\\).\n" +
        "- **Two percentages of the same whole** compare directly: 60% and 75% of one total are in the ratio \\(60 : 75 = 4 : 5\\). The total never needs to be known.\n" +
        "- **More or less than one base:** if A has \\(p\\%\\) more than C and B has \\(q\\%\\) more, take C as 100. Then \\(A : B = (100 + p) : (100 + q)\\). For less, subtract.\n" +
        "- **Which ratio is greatest:** write each as a decimal, or compare two at a time by cross-multiplying: \\(a : b\\) is greater than \\(c : d\\) when \\(ad > bc\\) (all terms positive).\n" +
        "- **Fast route:** taking the base as 100 is always safe, because the base cancels. It is not safe when the two percentages are of different bases (A is 20% more than B, and B is 10% more than C): then build the chain one link at a time.",
      formula: {
        label: "Percentage to ratio, and comparing two ratios",
        latex: "x\\% = x : 100, \\qquad \\frac{a}{b} > \\frac{c}{d} \\text{ when } ad > bc",
      },
      authoredExample: {
        prompt: "P earns 12% more than R, and Q earns 20% more than R. Find the ratio of P's earnings to Q's.",
        steps: [
          "Take R's earnings as 100.",
          "Then P earns 112 and Q earns 120.",
          "\\(112 : 120\\). Divide both by 8: \\(14 : 15\\).",
        ],
        answer: "\\(14 : 15\\)",
      },
      selfCheckExample: {
        prompt: "Which is the greatest of the ratios 4 : 7, 3 : 5, 5 : 9 and 2 : 3?",
        steps: [
          "As decimals: \\(\\frac{4}{7} \\approx 0.571\\), \\(\\frac{3}{5} = 0.6\\), \\(\\frac{5}{9} \\approx 0.556\\), \\(\\frac{2}{3} \\approx 0.667\\).",
          "The largest decimal is 0.667.",
        ],
        answer: "\\(2 : 3\\)",
      },
      practiceSet: [
        { prompt: "Write 62.5% as a ratio in its lowest terms.", answer: "\\(5 : 8\\)" },
        {
          prompt: "Two students score 70% and 84% of the same total. Find the ratio of their scores.",
          answer: "\\(5 : 6\\)",
        },
        { prompt: "Which is greater, 5 : 6 or 7 : 9?", answer: "\\(5 : 6\\), since \\(5 \\times 9 = 45\\) is more than \\(6 \\times 7 = 42\\)" },
        {
          prompt: "X has 10% less money than Z, and Y has 20% more than Z. Find the ratio X : Y.",
          answer: "\\(90 : 120 = 3 : 4\\)",
        },
      ],
      pyqExampleId: "e75200ad-3ce2-470f-a269-ce5166d3c73a",
      traps: [
        {
          title: "Comparing the extra parts instead of the whole amounts",
          body:
            "If A has 30% more than C and B has 50% more than C, the ratio A : B is \\(130 : 150 = 13 : 15\\), not \\(30 : 50\\). The base is part of each amount.",
        },
        {
          title: "Leaving a percentage ratio uncut",
          body:
            "\\(45 : 100\\) is a correct ratio but it will not be among the options. Divide by the HCF, here 5, to reach \\(9 : 20\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslraba-unit",
      name: "One unknown unit for every term",
      intuition:
        "In the ratio 3 : 5 the two amounts are 3 units and 5 units of the same unknown size. Any one fact about the amounts, their total, their gap, one of them, their average or their product, fixes the size of that unit.",
      definition:
        "- Write each amount as its term times \\(k\\): in \\(a : b : c\\) they are \\(ak\\), \\(bk\\), \\(ck\\).\n" +
        "- **One amount known:** \\(k\\) = that amount divided by its own term.\n" +
        "- **Total known:** \\(k\\) = total divided by the sum of the terms.\n" +
        "- **Difference known:** \\(k\\) = difference divided by the difference of the two terms.\n" +
        "- **Average of n people known:** first change it to a total, average times n.\n" +
        "- **Product known:** \\(ak \\times bk = ab\\,k^2\\), so \\(k^2\\) = product divided by \\(ab\\).\n" +
        "- **Ages later:** find the actual ages first, then add the years to each age. Never add years to the ratio terms.\n" +
        "- **Fast route:** a share is total times its own term over the sum of the terms, in one line. That is safe for a total; for a difference, divide by the difference of the terms, never by their sum.\n" +
        "- Give the answer in the unit asked: kilograms to grams is times 1000.",
      formula: {
        label: "Share of one term",
        latex: "\\text{share} = \\text{total} \\times \\frac{a}{a + b + c}",
      },
      authoredExample: {
        prompt: "Two numbers are in the ratio 3 : 8 and their product is 384. Find the larger number.",
        steps: [
          "Let the numbers be \\(3k\\) and \\(8k\\).",
          "Their product is \\(24k^2 = 384\\), so \\(k^2 = 16\\) and \\(k = 4\\).",
          "The larger number is \\(8 \\times 4 = 32\\). (Check: \\(12 \\times 32 = 384\\).)",
        ],
        answer: "32",
      },
      selfCheckExample: {
        prompt: "The average weight of two boxes is 36 kg and their weights are in the ratio 7 : 2. Find the weight of the lighter box.",
        steps: [
          "Total weight \\(= 2 \\times 36 = 72\\) kg.",
          "There are \\(7 + 2 = 9\\) parts, so one part is 8 kg.",
          "The lighter box is \\(2 \\times 8 = 16\\) kg.",
        ],
        answer: "16 kg",
      },
      practiceSet: [
        { prompt: "Pens and pencils in a box are in the ratio 2 : 7. There are 63 pencils. How many pens are there?", answer: "18" },
        { prompt: "₹2,400 is shared between X and Y in the ratio 5 : 3. Find Y's share.", answer: "₹900" },
        { prompt: "Two numbers are in the ratio 9 : 4 and differ by 35. Find the smaller number.", answer: "28" },
        { prompt: "A 12 kg bag holds rice and dal in the ratio 5 : 1 by weight. How many grams of dal does it hold?", answer: "2000 g" },
        {
          prompt: "A mother and her daughter have ages in the ratio 9 : 4, and the mother is 45. What will the ratio of their ages be after 5 years?",
          answer: "The daughter is 20; after 5 years \\(50 : 25 = 2 : 1\\)",
        },
      ],
      pyqExampleId: "e7f1fc2d-9509-47fc-acc9-cf214febbc4b",
      traps: [
        {
          title: "Dividing a difference by the sum of the terms",
          body:
            "In the ratio 3 : 8 a gap of 30 is \\(8 - 3 = 5\\) parts, so one part is 6. Dividing 30 by 11 mixes a gap with a total and gives nothing useful.",
        },
        {
          title: "Adding years to the ratio terms",
          body:
            "Ages in the ratio 5 : 3 do not become \\(10 : 8\\) after five years. Find the real ages first, then add five to each.",
        },
        {
          title: "Taking the square root too late",
          body:
            "With a product, the equation gives \\(k^2\\). Use \\(k\\), its square root, when you multiply back, or every amount comes out too large.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslraba-coins",
      name: "Coins and costs: counting sets of the ratio",
      intuition:
        "The ratio tells you how many coins of each kind there are, but the total is given in money. Each kind of coin is worth its number times its face value, so the money has to be divided by the value of one full set of the ratio.",
      definition:
        "- Let the numbers of coins be \\(ak\\), \\(bk\\), \\(ck\\), worth \\(p\\), \\(q\\), \\(r\\) rupees each.\n" +
        "- **One set** of the ratio is \\(a\\) coins of the first kind, \\(b\\) of the second and \\(c\\) of the third, worth \\(ap + bq + cr\\).\n" +
        "- \\(k\\) = total money divided by the value of one set. Then each count is its term times \\(k\\).\n" +
        "- **If the ratio is of values, not numbers,** divide each value term by its face value to get the numbers.\n" +
        "- **The same idea works for materials with prices:** cost is quantity times rate. Four parts of a metal that costs ten times as much per gram as another has a cost term of 40.\n" +
        "- Read the question twice: it may ask for the number of coins or for their worth.\n" +
        "- **Fast route:** find the value of one set in your head, divide the total by it, and you have the number of sets. Multiply back as a check.",
      formula: {
        label: "Number of sets of coins",
        latex: "k = \\frac{\\text{total value}}{ap + bq + cr}",
      },
      authoredExample: {
        prompt: "A purse holds ₹10, ₹5 and ₹2 coins in the ratio 2 : 3 : 5, worth ₹540 in all. How many ₹5 coins are there?",
        steps: [
          "One set is two ₹10 coins, three ₹5 coins and five ₹2 coins: \\(20 + 15 + 10 = 45\\) rupees.",
          "Number of sets \\(= 540 \\div 45 = 12\\).",
          "₹5 coins \\(= 3 \\times 12 = 36\\).",
          "Check: \\(24 \\times 10 + 36 \\times 5 + 60 \\times 2 = 240 + 180 + 120 = 540\\).",
        ],
        answer: "36",
      },
      selfCheckExample: {
        prompt: "A ring holds silver and brass in the ratio 3 : 2 by weight. Silver costs 6 times as much per gram as brass, and the brass in the ring costs ₹500. Find the cost of the silver in it.",
        steps: [
          "Let the weights be \\(3k\\) and \\(2k\\) grams, with brass at \\(c\\) rupees a gram and silver at \\(6c\\).",
          "Brass costs \\(2kc = 500\\), so \\(kc = 250\\).",
          "Silver costs \\(3k \\times 6c = 18kc = 18 \\times 250 = 4500\\).",
        ],
        answer: "₹4,500",
      },
      practiceSet: [
        { prompt: "A box has ₹1 and ₹2 coins in the ratio 4 : 3, worth ₹200 in all. How many ₹1 coins are there?", answer: "80" },
        { prompt: "₹20 and ₹50 notes are in the ratio 5 : 2 and are worth ₹1,600. How many ₹50 notes are there?", answer: "16" },
        {
          prompt: "The values of the ₹5 coins and the ₹1 coins in a bag are in the ratio 5 : 2. Find the ratio of the numbers of ₹5 coins to ₹1 coins.",
          answer: "\\(1 : 2\\)",
        },
      ],
      pyqExampleId: "3c6a2fc8-34a9-4e00-9e8a-a84ff363d8da",
      traps: [
        {
          title: "Dividing the money by the sum of the ratio terms",
          body:
            "With ₹10, ₹5 and ₹1 coins in the ratio 1 : 2 : 4, the total money is shared by the value of one set (₹24), not by 7. The terms count coins, not rupees.",
        },
        {
          title: "Giving the count when the worth is asked",
          body:
            "If 30 coins of ₹5 are found and the question asks what they are worth, the answer is ₹150. The count is usually printed as a wrong option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslraba-proportion",
      name: "Proportion, the fourth proportional and direct variation",
      intuition:
        "Four numbers are in proportion when the first pair makes the same ratio as the second pair. Direct variation is the same idea in a story: when one quantity doubles the other doubles, so their ratio never changes.",
      definition:
        "- \\(a : b = c : d\\) is a **proportion**. The product of the outer terms equals the product of the inner terms: \\(ad = bc\\).\n" +
        "- **Fourth proportional** to \\(a, b, c\\): the \\(d\\) with \\(a : b = c : d\\), so \\(d = \\frac{bc}{a}\\).\n" +
        "- **Third proportional** to \\(a, b\\): the \\(x\\) with \\(a : b = b : x\\), so \\(x = \\frac{b^2}{a}\\).\n" +
        "- **Mean proportional** between \\(a\\) and \\(b\\): \\(\\sqrt{ab}\\).\n" +
        "- **Direct variation:** \\(y = kx\\), so \\(\\frac{y_1}{x_1} = \\frac{y_2}{x_2}\\). More practice, more marks; more litres, more distance.\n" +
        "- **Inverse variation:** \\(xy\\) stays fixed. More workers, fewer days: \\(x_1 y_1 = x_2 y_2\\).\n" +
        "- **Fast route:** for direct variation, multiply the old value by new over old: new \\(y\\) = old \\(y \\times \\frac{\\text{new } x}{\\text{old } x}\\). It is safe only when there is no fixed part; a fare made of a fixed charge plus a rate per kilometre does not vary directly with distance.\n" +
        "- When the question says approximately, work with the fraction and round once, at the end.",
      formula: {
        label: "Proportionals and variation",
        latex: "d = \\frac{bc}{a}, \\quad x = \\frac{b^2}{a}, \\quad m = \\sqrt{ab}, \\quad \\frac{y_1}{x_1} = \\frac{y_2}{x_2}",
      },
      authoredExample: {
        prompt: "A printer uses ink in direct proportion to the pages it prints. 250 pages use 8 ml of ink. How much ink do 400 pages use?",
        steps: [
          "Ink varies directly with pages, so ink over pages stays the same.",
          "New ink \\(= 8 \\times \\frac{400}{250} = 8 \\times 1.6 = 12.8\\) ml.",
        ],
        answer: "12.8 ml",
      },
      selfCheckExample: {
        prompt: "Find the third proportional to 4 and 10.",
        steps: ["\\(4 : 10 = 10 : x\\).", "\\(x = \\frac{10^2}{4} = \\frac{100}{4} = 25\\)."],
        answer: "25",
      },
      practiceSet: [
        { prompt: "Find the fourth proportional to 5, 8 and 15.", answer: "24" },
        { prompt: "Find the mean proportional between 4 and 25.", answer: "10" },
        { prompt: "If 3 : x = 12 : 20, find x.", answer: "\\(x = 5\\)" },
        { prompt: "A car covers 150 km on 12 litres of petrol. At the same rate, how far does it go on 20 litres?", answer: "250 km" },
        {
          prompt: "12 workers build a wall in 10 days. Working at the same rate, in how many days would 15 workers build it?",
          answer: "8 days (inverse variation: \\(12 \\times 10 = 15 \\times 8\\))",
        },
      ],
      pyqExampleId: "9cb2b14c-1d8d-488a-bd37-ff7a91fd5404",
      traps: [
        {
          title: "Mixing up the order of the terms",
          body:
            "The fourth proportional to \\(a, b, c\\) is \\(\\frac{bc}{a}\\): the middle two multiplied, divided by the first. Writing \\(\\frac{ac}{b}\\) answers a different proportion.",
        },
        {
          title: "Treating a fixed charge as direct variation",
          body:
            "If a taxi charges ₹50 to start plus ₹12 a kilometre, 10 km does not cost twice what 5 km costs. Direct variation needs the quantity to start from zero.",
        },
        {
          title: "Rounding before the last step",
          body:
            "\\(9 \\times \\frac{50}{30}\\) is exactly 15, but rounding \\(\\frac{50}{30}\\) to 1.7 first gives 15.3. Keep the fraction and round once, at the end.",
        },
      ],
    },
  ],
};
