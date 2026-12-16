import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_PL_PRICE_NOTE: SubtopicNote = {
  subtopicName: "Cost and Selling Price",
  title: "Cost and Selling Price",
  oneLineDefinition:
    "Profit is selling price minus cost price, loss is cost price minus selling price, and every profit or loss percent is worked on the cost price.",
  whyItMatters:
    "All nine questions of the chapter are on this page. Two find a profit percent from the two prices, four add up several items or an extra cost first, and three work back from the selling price to the cost price.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6plpr-gain",
      name: "Profit, loss and their percents",
      intuition:
        "A shopkeeper pays a price for a thing (the cost price) and gets a price when he sells it (the selling price). If he gets back more than he paid, the extra is profit; if less, the shortfall is loss. The percent tells how big that is for every ₹ 100 he spent.",
      definition:
        "- **Cost price (C.P.)**: what the seller paid. **Selling price (S.P.)**: what the buyer pays.\n" +
        "- **S.P. more than C.P.**: profit (gain) = S.P. − C.P.\n" +
        "- **S.P. less than C.P.**: loss = C.P. − S.P.\n" +
        "- **Profit % and loss % are always worked on the cost price.**\n" +
        "- To sell at a profit of P%, S.P. = C.P. × (100 + P) ÷ 100. At a loss of L%, S.P. = C.P. × (100 − L) ÷ 100.",
      formula: {
        label: "Profit percent and loss percent",
        latex: "\\text{Profit}\\% = \\frac{S.P. - C.P.}{C.P.} \\times 100 \\qquad \\text{Loss}\\% = \\frac{C.P. - S.P.}{C.P.} \\times 100 \\qquad S.P. = \\frac{C.P. \\times (100 + P)}{100}",
        symbols: [
          { symbol: "C.P.", meaning: "cost price, what the seller paid" },
          { symbol: "S.P.", meaning: "selling price, what the buyer paid" },
          { symbol: "P", meaning: "the profit percent" },
        ],
      },
      authoredExample: {
        prompt: "A shopkeeper buys a bag for ₹ 800 and sells it for ₹ 920. Find his profit and profit percent. At what price should he sell it to make a 25% profit?",
        steps: [
          "Profit \\(= 920 - 800 = 120\\) rupees.",
          "Profit % \\(= \\frac{120}{800} \\times 100 = 15\\%\\).",
          "For 25% profit: S.P. \\(= \\frac{800 \\times 125}{100} = 1000\\) rupees.",
        ],
        answer: "₹ 120, 15%; ₹ 1,000",
      },
      selfCheckExample: {
        prompt: "A pen bought for ₹ 40 is sold for ₹ 34. Find the loss percent.",
        steps: ["Loss \\(= 6\\), and \\(\\frac{6}{40} \\times 100\\)."],
        answer: "15%",
      },
      practiceSet: [
        { prompt: "A book is bought for ₹ 250 and sold for ₹ 300. Find the profit percent.", answer: "50 ÷ 250 × 100 = 20%" },
        { prompt: "A cycle bought for ₹ 2,000 is sold for ₹ 1,800. Find the loss percent.", answer: "10%" },
        { prompt: "A fan costs a shopkeeper ₹ 1,200. At what price must he sell it to gain 5%?", answer: "₹ 1,260" },
        { prompt: "A toy bought for ₹ 160 is sold at a loss of 25%. Find the selling price.", answer: "₹ 120" },
      ],
      pyqExampleId: "ac0c216b-a763-4f02-bdd7-4d0512e1c048",
      traps: [
        {
          title: "Dividing by the selling price",
          body: "A profit of ₹ 120 on a bag that cost ₹ 800 is 120 ÷ 800 × 100 = 15%. Dividing by the selling price ₹ 920 gives a wrong answer.",
        },
        {
          title: "Giving the rupee profit as the percent",
          body: "A profit of ₹ 40 on a cost of ₹ 200 is 20%, not 40%. Turn the rupees into a percent of the cost price.",
        },
        {
          title: "Calling a loss a profit",
          body: "If the selling price is less than the cost price, it is a loss, however the options word it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6plpr-total",
      name: "Several items and extra costs",
      intuition:
        "Before you can find a profit, you need the full cost and the full selling price. If a seller buys two things, both prices make up his cost. If he spends on repairs or transport, that money is part of his cost too. And if some goods break, he paid for them but gets nothing for them.",
      definition:
        "- **Total C.P.** = everything the seller paid: all the items **plus** repairs, maintenance or transport.\n" +
        "- **Total S.P.** = everything he got back. Count **only the items actually sold**.\n" +
        "- Many items at one price: total = price of one × number of items.\n" +
        "- Then profit or loss = total S.P. − total C.P., and the percent is worked on the **total** C.P.",
      formula: {
        label: "Total cost price",
        latex: "\\text{Total } C.P. = \\text{price of the items} + \\text{extra costs}",
        symbols: [
          { symbol: "extra costs", meaning: "repairs, maintenance or transport paid by the seller" },
        ],
      },
      authoredExample: {
        prompt: "A trader buys 20 shirts at ₹ 250 each. 4 shirts are torn and cannot be sold. He sells the rest at ₹ 300 each. Find his profit or loss.",
        steps: [
          "Total C.P. \\(= 20 \\times 250 = 5000\\) rupees.",
          "Shirts sold: \\(20 - 4 = 16\\). Total S.P. \\(= 16 \\times 300 = 4800\\) rupees.",
          "S.P. is less than C.P., so it is a loss of \\(5000 - 4800 = 200\\) rupees.",
        ],
        answer: "Loss of ₹ 200",
      },
      selfCheckExample: {
        prompt: "A man buys a scooter for ₹ 24,000, spends ₹ 1,000 on repairs and sells it for ₹ 27,500. Find his profit percent.",
        steps: ["C.P. \\(= 25000\\), profit \\(= 2500\\), and \\(\\frac{2500}{25000} \\times 100\\)."],
        answer: "10%",
      },
      practiceSet: [
        { prompt: "A shopkeeper buys a bat for ₹ 700 and a ball for ₹ 100, and sells both together at a 20% profit. How much does the buyer pay?", answer: "C.P. ₹ 800, so ₹ 960" },
        { prompt: "Two watches bought for ₹ 1,800 and ₹ 1,200 are sold for ₹ 3,300 in total. Find the gain percent.", answer: "300 ÷ 3000 × 100 = 10%" },
        { prompt: "A dealer buys 10 chairs at ₹ 500 each. One chair breaks, and he sells the other 9 at ₹ 600 each. Find his profit or loss.", answer: "C.P. ₹ 5,000, S.P. ₹ 5,400: profit ₹ 400" },
        { prompt: "A man buys an old bike for ₹ 9,000, spends ₹ 1,000 on repairs and sells it for ₹ 9,500. Find his loss percent.", answer: "Loss ₹ 500 on ₹ 10,000: 5%" },
      ],
      pyqExampleId: "d8f9001b-f659-401b-abce-84d793101820",
      traps: [
        {
          title: "Leaving out the repair money",
          body: "Money spent on repairs or maintenance is part of the cost price. Add it before you find the profit.",
        },
        {
          title: "Selling the broken items too",
          body: "Damaged goods were paid for but not sold. Count all of them in the cost price and only the sold ones in the selling price.",
        },
        {
          title: "Working the percent on one item",
          body: "When two items are sold together, the percent is worked on their total cost price, not on one of them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6plpr-back",
      name: "Finding the cost price",
      intuition:
        "Think of the cost price as 100 parts. A 20% profit makes the selling price 120 of those parts; a 20% loss makes it 80. So if you know the selling price, you know how many parts it is, and you can find what 100 parts are.",
      definition:
        "- **At a profit of P%**: S.P. is (100 + P)% of C.P., so C.P. = S.P. × 100 ÷ (100 + P).\n" +
        "- **At a loss of L%**: S.P. is (100 − L)% of C.P., so C.P. = S.P. × 100 ÷ (100 − L).\n" +
        "- **Gain of a fraction of C.P.**: a gain of \\(\\frac{1}{4}\\) of C.P. makes S.P. \\(\\frac{5}{4}\\) of C.P., so C.P. = S.P. × \\(\\frac{4}{5}\\).\n" +
        "- To sell at a **new** percent, first find C.P., then work the new percent on C.P.",
      formula: {
        label: "Cost price from the selling price",
        latex: "C.P. = \\frac{S.P. \\times 100}{100 + P} \\qquad C.P. = \\frac{S.P. \\times 100}{100 - L}",
        symbols: [
          { symbol: "P", meaning: "the profit percent" },
          { symbol: "L", meaning: "the loss percent" },
        ],
      },
      authoredExample: {
        prompt: "A radio is sold for ₹ 1,380 at a profit of 15%. Find its cost price. At what price should it be sold to gain 25%?",
        steps: [
          "At 15% profit, S.P. is 115% of C.P.",
          "C.P. \\(= \\frac{1380 \\times 100}{115} = 1200\\) rupees.",
          "For 25% gain: S.P. \\(= \\frac{1200 \\times 125}{100} = 1500\\) rupees.",
        ],
        answer: "₹ 1,200; ₹ 1,500",
      },
      selfCheckExample: {
        prompt: "An article is sold for ₹ 450 at a loss of 10%. Find its cost price.",
        steps: ["S.P. is 90% of C.P.: \\(\\frac{450 \\times 100}{90}\\)."],
        answer: "₹ 500",
      },
      practiceSet: [
        { prompt: "A chair is sold for ₹ 660 at a profit of 10%. Find its cost price.", answer: "660 × 100 ÷ 110 = ₹ 600" },
        { prompt: "A lamp is sold for ₹ 720, gaining one-third of its cost price. Find the cost price.", answer: "S.P. is 4/3 of C.P., so ₹ 540" },
        { prompt: "By selling a bag for ₹ 680, a man loses 15%. At what price should he sell it to gain 5%?", answer: "C.P. ₹ 800, so ₹ 840" },
        { prompt: "A shirt sold at a loss of 25% fetches ₹ 600. Find its cost price.", answer: "600 × 100 ÷ 75 = ₹ 800" },
      ],
      pyqExampleId: "9a506787-4f06-4bfb-b08c-321dc5be87d1",
      traps: [
        {
          title: "Taking the percent of the selling price",
          body: "An item sold for ₹ 480 at a 20% loss cost ₹ 600 (480 is 80% of 600). Adding 20% of 480 gives ₹ 576, which is wrong.",
        },
        {
          title: "Taking the fraction off the selling price",
          body: "A gain of one-third of the cost price makes S.P. four-thirds of C.P. So C.P. = S.P. × 3 ÷ 4, not S.P. minus a third of S.P.",
        },
        {
          title: "Working the new percent on the old selling price",
          body: "To find a new selling price, find the cost price first and work the new percent on it, never on the old selling price.",
        },
      ],
    },
  ],
};
