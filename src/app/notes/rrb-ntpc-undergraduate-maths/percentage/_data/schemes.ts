import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_PP_SCHEMES_NOTE: SubtopicNote = {
  subtopicName: "Discount Schemes and Free Offers",
  title: "Discount Schemes and Free Offers",
  oneLineDefinition:
    "Every offer, whether free items, a slab on the order size or a chain of discounts, comes down to one number: the share of the marked value of what the buyer takes home that the buyer actually pays.",
  whyItMatters:
    "Twenty-eight questions in the bank, and twenty-one of them MODERATE, the hardest page of the chapter. Sixteen are the same four-scheme toy question with new numbers each shift, two compare one cooker at four shops, and the rest are buy-some-get-some-free offers and order slabs. One method settles them all, so it pays to learn it once.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruppso-free",
      name: "Free items as a discount",
      intuition:
        "Buy 3 and get 1 free means paying for 3 and carrying home 4. The buyer pays for three quarters of what she gets, so the offer is a 25% discount, and each item really costs three quarters of its price.",
      definition:
        "- **Buy \\(n\\), get \\(m\\) free:** the buyer pays for \\(n\\) and gets \\(n + m\\). Discount \\(= \\frac{m}{n + m}\\); effective price \\(=\\) price \\(\\times \\frac{n}{n + m}\\).\n" +
        "- **Buy \\(n\\), get one at half price:** she pays for \\(n + \\frac{1}{2}\\) items and gets \\(n + 1\\). Discount \\(= \\frac{1/2}{n + 1}\\).\n" +
        "- **A needed total:** split it into whole lots of \\(n + m\\); pay \\(n\\) items for each lot.\n" +
        "- **Free item and a discount together:** multiply. 15% off and 1 free with every 19 bought: pay \\(19 \\times 0.85\\) for 20.\n" +
        "- **Seller's profit under the offer:** the money received for a whole lot, divided by the items in it, is the real selling price of one item.",
      formula: {
        label: "Buy n, get m free",
        latex: "\\text{discount} = \\frac{m}{n + m} \\qquad \\text{effective price} = \\text{price} \\times \\frac{n}{n + m}",
      },
      authoredExample: {
        prompt: "A shop sells soap at ₹40 a bar with the offer \"buy 3, get 1 free\". What is the effective price of a bar, and what discount is the offer?",
        steps: [
          "The buyer pays \\(3 \\times 40 = 120\\) for 4 bars.",
          "Effective price \\(= \\frac{120}{4} = 30\\).",
          "Discount \\(= \\frac{1}{4} = 25\\%\\).",
        ],
        answer: "₹30 a bar; a 25% discount",
      },
      selfCheckExample: {
        prompt:
          "Juice packs cost ₹56 each with \"buy 6, get 2 free\". A school needs 24 packs. What does it pay, and what is the effective price of a pack?",
        steps: [
          "24 packs are 3 lots of 8, so the school pays for \\(3 \\times 6 = 18\\) packs: \\(18 \\times 56 = 1008\\).",
          "Effective price \\(= \\frac{1008}{24} = 42\\).",
        ],
        answer: "₹1,008; ₹42 a pack",
      },
      practiceSet: [
        { prompt: "What discount is the offer \"buy 4, get 1 free\"?", answer: "20%" },
        {
          prompt:
            "A trader offers \"buy 2, get 1 free\" on shirts marked ₹900 and still makes a 20% profit. What is the cost price of one shirt?",
          answer: "₹500",
        },
        {
          prompt: "A shop gives 10% off and 1 item free with every 9 bought. What single discount is that?",
          answer: "19%",
        },
        { prompt: "What discount is the offer \"buy 3, get the 4th at half price\"?", answer: "12.5%" },
      ],
      pyqExampleId: "c978b9b7-658d-465b-bf95-ff5457f0ca28",
      traps: [
        {
          title: "Dividing the free items by the items paid for",
          body:
            "\"Buy 5, get 2 free\" is a discount of \\(\\frac{2}{7}\\), about 28.6%, not \\(\\frac{2}{5} = 40\\%\\). The base is everything the buyer takes home.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruppso-tiers",
      name: "Order slabs, thresholds and split prices",
      intuition:
        "A slab offer changes the discount with the size of the order, and a threshold adds a discount only when the bill lands in a range. Read which rule applies to this order first; after that it is the usual chain of factors.",
      definition:
        "- **Order slabs:** check which slab the order falls in, then read whether the bigger discount covers the whole order or only the items past the limit. The stem says which.\n" +
        "- **\"An additional discount\"** on bigger orders is a second factor on the reduced price, unless the stem says it is added to the first rate.\n" +
        "- **A threshold on the bill:** apply the first discount, then test the new bill against the range, including its end points when the stem says \"both inclusive\".\n" +
        "- **Fixed charges** such as delivery are added after every percentage.\n" +
        "- **A discount split over parts of the price:** 15% on the first 70% and 5% on the rest is \\(0.7 \\times 15 + 0.3 \\times 5 = 12\\%\\) of the whole: weight each rate by its share.",
      formula: {
        label: "A discount split over parts of the price",
        latex: "\\text{overall } d = s_1 d_1 + s_2 d_2",
        symbols: [{ symbol: "\\(s_1, s_2\\)", meaning: "the shares of the price, adding to 1" }],
      },
      authoredExample: {
        prompt:
          "A wholesaler gives 15% off on orders of up to 50 bags and 20% off the whole order above 50 bags. A bag is marked ₹400. What does an order of 60 bags cost?",
        steps: [
          "60 is above 50, so the whole order gets 20% off.",
          "Each bag costs \\(400 \\times 0.8 = 320\\).",
          "60 bags cost \\(60 \\times 320 = 19200\\).",
        ],
        answer: "₹19,200",
      },
      selfCheckExample: {
        prompt:
          "An app takes 20% off a ₹1,500 bill. If the new bill is from ₹1,000 to ₹1,200, both inclusive, a further 10% comes off. Then ₹50 delivery is added. What is paid?",
        steps: [
          "\\(1500 \\times 0.8 = 1200\\), which is inside the range.",
          "\\(1200 \\times 0.9 = 1080\\), and \\(1080 + 50 = 1130\\).",
        ],
        answer: "₹1,130",
      },
      practiceSet: [
        {
          prompt:
            "A ₹20,000 phone gets 10% off the first 60% of its price and 5% off the rest. What is the total discount percentage?",
          answer: "8%",
        },
        {
          prompt:
            "Shoes marked ₹1,000 carry a 20% trade discount. A buyer takes 3 pairs at the discounted price and a fourth at half the discounted price. What does she pay?",
          answer: "₹2,800",
        },
        {
          prompt:
            "Units are marked ₹200 with 10% off, and orders of more than 25 units get a further 5% off the reduced price. What do 30 units cost?",
          answer: "₹5,130",
        },
      ],
      pyqExampleId: "8a9b3dca-4089-4a3a-9bd3-b4ec700bbb0e",
      traps: [
        {
          title: "Testing the threshold on the wrong bill",
          body:
            "A range rule that follows a first discount is tested on the bill after that discount. A ₹1,250 order that falls to ₹1,000 qualifies for a rule on bills of ₹900 to ₹1,000, though ₹1,250 does not.",
        },
        {
          title: "Adding a fixed charge before the percentages",
          body:
            "Delivery or a flat fee comes after the discounts. Adding ₹60 first and then taking 10% off it lowers the bill by ₹6 that the shop never gives.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruppso-schemes",
      name: "Comparing schemes for the same purchase",
      intuition:
        "Each scheme gives the buyer some toys for some money. Put the marked price of one toy at 1 and work out, for each scheme, what fraction of the marked value of her toys she pays. The scheme with the biggest fraction is the least beneficial.",
      definition:
        "- **Step 1:** fix the marked price of one item at 1 (or ₹100) and the number she wants to buy.\n" +
        "- **Step 2, a chain of discounts:** she pays the product of the factors, for any number of items.\n" +
        "- **Step 3, a slab such as \"x% off the first k, y% off each after\":** if she buys no more than \\(k\\), only the first rate applies. Otherwise pay \\(k(1 - x) + (\\text{rest})(1 - y)\\) and divide by the number bought.\n" +
        "- **Step 4, free items:** \"\\(m\\) free on buying \\(n\\)\" is a discount of \\(\\frac{m}{n + m}\\). \"Billed for \\(b\\) of \\(n\\)\" is a discount of \\(\\frac{n - b}{n}\\).\n" +
        "- **Step 5:** the smallest discount is the least beneficial scheme; the biggest is the cheapest shop.\n" +
        "- **Speed move:** a chain of two or three big discounts is almost never the answer to \"least beneficial\". Work out the slab scheme first: when she buys no more than its first block, it is just its first rate.",
      authoredExample: {
        prompt:
          "A buyer wants 6 toys of the same marked price. Scheme P: successive discounts of 30% and 20%. Scheme Q: 10% off the first 4 toys and 40% off each toy after that. Scheme R: 2 toys free on buying 6. Which scheme is the least beneficial?",
        steps: [
          "P: she pays \\(0.7 \\times 0.8 = 0.56\\), a 44% discount.",
          "Q: \\(4 \\times 0.9 + 2 \\times 0.6 = 4.8\\) for 6 toys, a 20% discount.",
          "R: she pays for 6 and gets 8, a discount of \\(\\frac{2}{8} = 25\\%\\).",
          "The smallest discount is Q's 20%.",
        ],
        answer: "Scheme Q",
      },
      selfCheckExample: {
        prompt:
          "A cooker has the same marked price at three shops. Shop X gives successive discounts of 40% and 30%, shop Y 50% and 10%, and shop Z 20%, 20% and 20%. Which shop is cheapest?",
        steps: [
          "X: \\(0.6 \\times 0.7 = 0.42\\). Y: \\(0.5 \\times 0.9 = 0.45\\). Z: \\(0.8^3 = 0.512\\).",
          "The smallest share paid is at X.",
        ],
        answer: "Shop X",
      },
      practiceSet: [
        {
          prompt: "A buyer takes 5 toys under the scheme \"20% off the first 5 toys and 50% off each toy after that\". What discount does she get?",
          answer: "20%",
        },
        { prompt: "What discount is the scheme \"3 toys free on buying 9\"?", answer: "25%" },
        { prompt: "What discount is the scheme \"buy 8 items, be billed for 6\"?", answer: "25%" },
        {
          prompt: "Which gives more off, successive discounts of 40% and 40% or a single discount of 60%?",
          answer: "The two discounts (64%)",
        },
      ],
      pyqExampleId: "dc40749c-fc5f-476c-a202-8b967cda2999",
      traps: [
        {
          title: "Using the second slab when the buyer never reaches it",
          body:
            "\"29% off the first 8 toys and 31% off each after\" gives exactly 29% to a buyer of 8 toys. The 31% never applies, which is why such a scheme is so often the least beneficial.",
        },
        {
          title: "Reading \"m free on buying n\" as m out of n",
          body:
            "6 toys free on buying 9 means 15 toys for the price of 9, a discount of \\(\\frac{6}{15} = 40\\%\\), not \\(66\\frac{2}{3}\\%\\).",
        },
        {
          title: "Stopping at the first scheme that looks small",
          body:
            "Two schemes can give the same discount, and a free-item scheme can come close to a slab scheme. Work out all four numbers before picking an option.",
        },
      ],
    },
  ],
};
