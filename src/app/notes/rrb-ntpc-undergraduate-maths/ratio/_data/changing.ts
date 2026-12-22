import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RA_CHANGING_NOTE: SubtopicNote = {
  subtopicName: "Combining and Changing Ratios",
  title: "Combining and Changing Ratios",
  oneLineDefinition:
    "Two ratios that share a term join into one once that term is made equal, and a ratio that changes after something is added, moved or aged is solved by writing each amount as its term times k.",
  whyItMatters:
    "Nineteen questions in the bank, 14 EASY and 5 MODERATE. Five join two or more ratios through a shared term, five change a ratio by moving or adding an amount, six are about ages, income and savings, and three mix two groups that have different ratios.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurach-join",
      name: "Joining two ratios through a common term",
      intuition:
        "A : B and B : C each describe B, but with different numbers of parts. Rescale them so that B has the same number of parts in both, and the three amounts sit on one scale.",
      definition:
        "- **Make the shared term equal:** multiply each ratio so the common term becomes the LCM of its two values. A : B = 3 : 4 and B : C = 6 : 5 become 9 : 12 and 12 : 10, so A : B : C = 9 : 12 : 10.\n" +
        "- **The one-line rule:** if A : B = a : b and B : C = c : d, then A : B : C = ac : bc : bd. Cancel any common factor after.\n" +
        "- **Fast route for the two ends only:** multiply the fractions. \\(\\frac{A}{C} = \\frac{A}{B} \\times \\frac{B}{C}\\), and a longer chain works the same way.\n" +
        "- Once A : B : C is known, a total is shared as on the Ratio Basics page.",
      formula: {
        label: "Joining two ratios",
        latex: "A : B = a : b, \\ B : C = c : d \\Rightarrow A : B : C = ac : bc : bd",
      },
      authoredExample: {
        prompt: "P : Q = 3 : 4 and Q : R = 6 : 5. Find P : Q : R and P : R.",
        steps: [
          "\\(ac = 18\\), \\(bc = 24\\), \\(bd = 20\\), so P : Q : R = 18 : 24 : 20.",
          "Divide by 2: 9 : 12 : 10.",
          "So P : R = 9 : 10. Check: \\(\\frac{3}{4} \\times \\frac{6}{5} = \\frac{18}{20} = \\frac{9}{10}\\).",
        ],
        answer: "9 : 12 : 10, and P : R = 9 : 10",
      },
      selfCheckExample: {
        prompt: "x : y = 2 : 5, y : z = 3 : 4 and z : w = 10 : 9. Find x : w.",
        steps: ["\\(\\frac{x}{w} = \\frac{2}{5} \\times \\frac{3}{4} \\times \\frac{10}{9} = \\frac{60}{180} = \\frac{1}{3}\\)."],
        answer: "1 : 3",
      },
      practiceSet: [
        { prompt: "A : B = 4 : 7 and B : C = 14 : 9. Find A : C.", answer: "8 : 9" },
        { prompt: "In a club, men to women are 3 : 2 and women to children are 5 : 4. Find men to children.", answer: "15 : 8" },
        { prompt: "A : B = 2 : 3, B : C = 4 : 5 and A + B + C = 700. Find C.", answer: "300 (A : B : C = 8 : 12 : 15, one part is 20)" },
      ],
      pyqExampleId: "02a8fc1c-f7ee-40ab-a9eb-4764494e0609",
      traps: [
        {
          title: "Reading A : C straight off the two ratios",
          body:
            "From A : B = 3 : 4 and B : C = 6 : 5 you cannot write A : C = 3 : 5. The 4 and the 6 are both B, so B must be made equal first; the true answer is 9 : 10.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurach-change",
      name: "A ratio after something is added, removed or moved",
      intuition:
        "Before the change the amounts are ak and bk for some unknown k. Apply the change to each, set the new fraction equal to the new ratio, and one short equation gives k.",
      definition:
        "- **Set up:** start with ak and bk, apply the change, then cross-multiply: \\(n(ak + p) = m(bk + q)\\) when the new ratio is m : n.\n" +
        "- **A transfer of t from the second to the first:** the amounts become \\(ak + t\\) and \\(bk - t\\). The total does not change.\n" +
        "- **Adding to one part only**, such as water to milk: the other part stays the same, so use it as the anchor.\n" +
        "- **The same number added to both:** the gap between them stays the same.\n" +
        "- **Fast route:** test the options. The starting amount must be a multiple of its ratio term, which often leaves only one option.",
      formula: {
        label: "New ratio after a change",
        latex: "\\frac{ak + p}{bk + q} = \\frac{m}{n} \\Rightarrow n(ak + p) = m(bk + q)",
      },
      authoredExample: {
        prompt: "Two jars hold sweets in the ratio 3 : 5. When 6 sweets move from the second jar to the first, the ratio becomes 9 : 11. How many sweets did the second jar hold at first?",
        steps: [
          "Let the jars hold 3k and 5k. After the move: \\(\\frac{3k + 6}{5k - 6} = \\frac{9}{11}\\).",
          "\\(11(3k + 6) = 9(5k - 6)\\), so \\(33k + 66 = 45k - 54\\) and \\(12k = 120\\), \\(k = 10\\).",
          "The second jar held \\(5 \\times 10 = 50\\).",
          "Check: 30 and 50 become 36 and 44, and \\(36 : 44 = 9 : 11\\).",
        ],
        answer: "50 sweets",
      },
      selfCheckExample: {
        prompt: "Milk and water in a can are in the ratio 7 : 2. After 15 litres of water is added, the ratio becomes 7 : 5. How much milk is in the can?",
        steps: [
          "The milk stays at 7k, so the water must become 5k: \\(2k + 15 = 5k\\), \\(k = 5\\).",
          "Milk \\(= 7 \\times 5 = 35\\) litres.",
        ],
        answer: "35 litres",
      },
      practiceSet: [
        { prompt: "Two numbers are in the ratio 2 : 3. If 5 is added to each, the ratio becomes 3 : 4. Find the smaller number.", answer: "10" },
        { prompt: "Two numbers add up to 50 and are in the ratio 3 : 2. What number must be taken from each so that the ratio becomes 5 : 3?", answer: "5 (30 and 20 become 25 and 15)" },
        { prompt: "Two classes have students in the ratio 5 : 4. After 9 students move from the first class to the second, the classes are equal. How many students were in the first class?", answer: "90" },
      ],
      pyqExampleId: "34b6285b-75be-4404-90bd-3d4cb3f0873f",
      traps: [
        {
          title: "Applying a transfer to one side only",
          body:
            "When t items move from one group to another, one amount goes down by t and the other goes up by t. Changing only one of them breaks the equation.",
        },
        {
          title: "Changing the part that stays fixed",
          body:
            "Adding water to a milk and water mix leaves the milk unchanged. Keep the milk at 7k and let only the water change.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurach-ages",
      name: "Ages, income and savings",
      intuition:
        "Ages are the cleanest changing ratio: every person gets older by the same number of years, so the gap between two ages never changes. Income questions are a ratio of two parts whose difference is the saving.",
      definition:
        "- **Ages:** present ages ak and bk become \\(ak + n\\) and \\(bk + n\\) after n years; n years ago they were \\(ak - n\\) and \\(bk - n\\). Set the new fraction equal to the new ratio.\n" +
        "- **The gap is fixed:** the difference of two ages is the same at every time, so if it is d, then \\((b - a)k = d\\). A gap given for any year settles k at once.\n" +
        "- **Income:** income minus expenditure is the saving. If income to expenditure is i : e, the saving is \\(i - e\\) parts.\n" +
        "- **A percentage change** in income or spending: work out the new value of each part in rupees, then subtract.\n" +
        "- Read the time words: present, after, ago.",
      formula: {
        label: "Saving and the age gap",
        latex: "\\text{saving} = \\text{income} - \\text{expenditure} \\qquad (b - a)k = \\text{age gap}",
      },
      authoredExample: {
        prompt: "The ages of a mother and her daughter are in the ratio 7 : 2. After 10 years the ratio will be 9 : 4. Find the daughter's present age.",
        steps: [
          "\\(\\frac{7k + 10}{2k + 10} = \\frac{9}{4}\\), so \\(28k + 40 = 18k + 90\\) and \\(k = 5\\).",
          "The daughter is \\(2 \\times 5 = 10\\) years old.",
          "Check: 35 and 10 now, 45 and 20 later, and \\(45 : 20 = 9 : 4\\).",
        ],
        answer: "10 years",
      },
      selfCheckExample: {
        prompt: "Ravi's income and spending are in the ratio 9 : 7, and he saves ₹4,000 a month. Find his monthly income.",
        steps: ["The saving is \\(9 - 7 = 2\\) parts, so one part is ₹2,000.", "Income \\(= 9 \\times 2000 = 18000\\)."],
        answer: "₹18,000",
      },
      practiceSet: [
        { prompt: "The ages of two brothers are in the ratio 3 : 5, and the elder is 8 years older. Find the sum of their ages.", answer: "32 years (12 and 20)" },
        { prompt: "The ages of A and B are in the ratio 5 : 6. Six years ago A was 24. Find B's present age.", answer: "36 years" },
        { prompt: "A woman earns ₹30,000 a month and spends ₹22,000. Her income rises by 10% and her spending by 5%. Find her new monthly saving.", answer: "₹9,900 (₹33,000 less ₹23,100)" },
      ],
      pyqExampleId: "e8b2ae46-c09a-46d4-849a-ea8548a04aba",
      traps: [
        {
          title: "Adding the years to one person only",
          body:
            "After n years both people are n years older. Writing 7k + 10 for the mother but leaving the daughter at 2k gives a wrong k.",
        },
        {
          title: "Thinking the gap between ages grows",
          body:
            "Two people's ages always differ by the same amount. If two ages are 5 : 7 now and will differ by 6 years later, they differ by 6 years now too, so \\(2k = 6\\) and \\(k = 3\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurach-mix",
      name: "Mixing two groups with different ratios",
      intuition:
        "When two mixtures with different ratios are poured together, the ratios cannot be added. Turn each into actual amounts first, add the amounts, and only then write the new ratio.",
      definition:
        "- **Equal amounts of two mixtures:** take an amount that clears both ratios, the LCM of the two ratio totals. Work out each part of each mixture, then add part by part.\n" +
        "- **Two prices and a total cost:** let x kg be the cheaper kind and write the total cost; or use alligation, which gives the ratio directly.\n" +
        "- **Alligation:** cheaper amount : dearer amount = (dearer price minus mean price) : (mean price minus cheaper price).\n" +
        "- **A whole made of two equal halves:** the share of the whole is the average of the two halves' shares, so the unknown half is the whole's amount less the known half's.",
      formula: {
        label: "Alligation",
        latex: "\\frac{\\text{cheaper}}{\\text{dearer}} = \\frac{d - m}{m - c}",
        symbols: [
          { symbol: "\\(c\\)", meaning: "price of the cheaper kind" },
          { symbol: "\\(d\\)", meaning: "price of the dearer kind" },
          { symbol: "\\(m\\)", meaning: "mean price of the mixture" },
        ],
      },
      authoredExample: {
        prompt: "Two alloys contain gold and silver in the ratios 1 : 2 and 3 : 1. Equal weights of the two are melted together. Find the ratio of gold to silver in the new alloy.",
        steps: [
          "The ratio totals are 3 and 4; take 12 kg of each.",
          "First alloy: gold 4 kg, silver 8 kg. Second alloy: gold 9 kg, silver 3 kg.",
          "Gold \\(= 13\\) kg, silver \\(= 11\\) kg, so the ratio is 13 : 11.",
        ],
        answer: "13 : 11",
      },
      selfCheckExample: {
        prompt: "Rice at ₹30 a kg is mixed with rice at ₹45 a kg to make 60 kg costing ₹2,100. How many kg of the cheaper rice are used?",
        steps: [
          "Mean price \\(= 2100 \\div 60 = 35\\).",
          "Cheaper : dearer \\(= (45 - 35) : (35 - 30) = 10 : 5 = 2 : 1\\).",
          "Cheaper rice \\(= \\frac{2}{3} \\times 60 = 40\\) kg. Check: \\(1200 + 900 = 2100\\).",
        ],
        answer: "40 kg",
      },
      practiceSet: [
        { prompt: "Two cans hold milk and water in the ratios 3 : 1 and 1 : 1. Equal amounts of the two are mixed. Find the ratio of milk to water.", answer: "5 : 3" },
        { prompt: "Sugar at ₹40 a kg is mixed with sugar at ₹50 a kg so that the mixture is worth ₹44 a kg. In what ratio are they mixed?", answer: "3 : 2 (cheaper to dearer)" },
      ],
      pyqExampleId: "5cd5e987-6d29-4326-942e-a866b75376d3",
      traps: [
        {
          title: "Adding the ratio terms",
          body:
            "Mixing equal weights of 1 : 2 and 3 : 1 does not give 4 : 3. The two ratios have different totals, so convert them to kilograms first; the answer is 13 : 11.",
        },
      ],
    },
  ],
};
