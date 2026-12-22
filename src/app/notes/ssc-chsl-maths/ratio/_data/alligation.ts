import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RA_ALLIGATION_NOTE: SubtopicNote = {
  subtopicName: "Mixtures and Alligation",
  title: "Mixtures and Alligation",
  oneLineDefinition:
    "The price or strength of a mixture is the weighted average of its parts, and alligation reads the mixing ratio straight from each price's distance to that average.",
  whyItMatters:
    "Eleven questions, nine of them from the 2025 shifts and four MODERATE. Five find the price or strength of a mixture from a given mixing ratio, two find the mixing ratio that hits a target, and four bring in a profit or water that costs nothing.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslraal-mean",
      name: "Price or strength of a mixture",
      intuition:
        "A mixture's price per kilogram is its total cost divided by its total weight. More of the cheap variety pulls the price down, more of the dear one pulls it up, so the answer always lies between the two prices.",
      definition:
        "- **Mean price** = (quantity times price, added over the parts) divided by the total quantity.\n" +
        "- **Equal amounts:** the plain average of the prices.\n" +
        "- **A percentage strength** (of milk, acid, oil) works exactly like a price.\n" +
        "- **Price of one part unknown:** the mixture's total value minus the known parts' values, divided by that part's quantity.\n" +
        "- **Fast route:** the mean sits between the prices, closer to the bigger quantity: in the ratio 1 : 3 it lies three quarters of the way from the first price to the second. Cross out every option outside the two prices before you calculate.",
      formula: {
        label: "Mean price of a mixture",
        latex: "\\text{mean} = \\frac{q_1 p_1 + q_2 p_2}{q_1 + q_2}",
        symbols: [
          { symbol: "\\(q_1, q_2\\)", meaning: "the quantities mixed" },
          { symbol: "\\(p_1, p_2\\)", meaning: "their prices (or strengths)" },
        ],
      },
      authoredExample: {
        prompt: "Rice at ₹40 a kg and rice at ₹55 a kg are mixed in the ratio 2 : 3. Find the price of the mixture per kg.",
        steps: [
          "Cost of 5 kg \\(= 2 \\times 40 + 3 \\times 55 = 80 + 165 = 245\\).",
          "Price per kg \\(= \\frac{245}{5} = 49\\).",
          "Check: 49 lies between 40 and 55, nearer 55, the larger quantity.",
        ],
        answer: "₹49 a kg",
      },
      selfCheckExample: {
        prompt: "A 40% salt solution and a 15% salt solution are mixed in the ratio 3 : 2. What is the salt percentage of the mixture?",
        steps: ["\\(\\frac{3 \\times 40 + 2 \\times 15}{5} = \\frac{120 + 30}{5} = 30\\)."],
        answer: "30%",
      },
      practiceSet: [
        { prompt: "Equal weights of sugar at ₹42 and ₹50 a kg are mixed. Find the price of the mixture per kg.", answer: "₹46" },
        {
          prompt: "Tea at ₹200 a kg, tea at ₹260 a kg and a third tea are mixed in the ratio 1 : 1 : 1. The mixture is worth ₹250 a kg. Find the price of the third tea.",
          answer: "\\(750 - 460 = 290\\), so ₹290 a kg",
        },
        { prompt: "Can a mixture of rice at ₹30 a kg and rice at ₹45 a kg be worth ₹50 a kg?", answer: "No: the mixture must lie between ₹30 and ₹45" },
      ],
      pyqExampleId: "c1b0132e-ea76-4698-8e01-52f707e6e3ad",
      traps: [
        {
          title: "Averaging the prices when the amounts differ",
          body:
            "Rice at ₹20 and ₹40 mixed 3 : 1 is worth ₹25 a kg, not ₹30. The plain average is right only for equal amounts.",
        },
        {
          title: "Missing a unit slip in the options",
          body:
            "A price per kilogram is in rupees, even if the options print kg after the number. Match the value, and do not let the printed unit move you to a different answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslraal-cross",
      name: "Alligation: the mixing ratio from two distances",
      intuition:
        "The cheap part must make up for the dear part. Each quantity is set by how far the OTHER price is from the mean: the farther the dear price sits above the target, the more of the cheap one you need.",
      definition:
        "- Write the cheaper price c, the dearer price d and the mean m between them.\n" +
        "- **cheaper : dearer = \\((d - m) : (m - c)\\).** Each quantity takes the distance of the other price.\n" +
        "- It works the same for strengths: use each vessel's fraction of milk (or acid) as its 'price'.\n" +
        "- A vessel given as a ratio, say milk to water 3 : 2, has milk fraction \\(\\frac{3}{5}\\).\n" +
        "- **Fast route:** subtract across and cut by the HCF; no equation is needed. Safe for two ingredients. With three ingredients there are many answers, so use the mean-price equation instead.",
      formula: {
        label: "Alligation rule",
        latex: "\\frac{\\text{cheaper}}{\\text{dearer}} = \\frac{d - m}{m - c}",
      },
      authoredExample: {
        prompt: "In what ratio must sugar at ₹36 a kg be mixed with sugar at ₹48 a kg so that the mixture is worth ₹41 a kg?",
        steps: [
          "cheaper : dearer \\(= (48 - 41) : (41 - 36) = 7 : 5\\).",
          "Check: \\(\\frac{7 \\times 36 + 5 \\times 48}{12} = \\frac{252 + 240}{12} = 41\\).",
        ],
        answer: "\\(7 : 5\\)",
      },
      selfCheckExample: {
        prompt: "Vessel A is \\(\\frac{1}{4}\\) water and vessel B is \\(\\frac{2}{5}\\) water. In what ratio must they be mixed so that the mixture is \\(\\frac{1}{3}\\) water?",
        steps: [
          "A : B \\(= \\left(\\frac{2}{5} - \\frac{1}{3}\\right) : \\left(\\frac{1}{3} - \\frac{1}{4}\\right) = \\frac{1}{15} : \\frac{1}{12}\\).",
          "Multiply by 60: \\(4 : 5\\).",
        ],
        answer: "\\(4 : 5\\)",
      },
      practiceSet: [
        { prompt: "In what ratio must a 20% acid solution and a 50% acid solution be mixed to give a 30% solution?", answer: "\\(2 : 1\\)" },
        {
          prompt: "Wheat at ₹22 a kg and wheat at ₹30 a kg are mixed to make a mixture worth ₹25 a kg. How many kg of the ₹30 wheat go with 10 kg of the ₹22 wheat?",
          answer: "The ratio is \\(5 : 3\\), so 6 kg",
        },
      ],
      pyqExampleId: "14a87c00-7ec7-4da3-8106-403a49fa2da8",
      traps: [
        {
          title: "Putting each distance under its own price",
          body:
            "For ₹10 and ₹16 mixed to ₹12, the cheaper part is \\(16 - 12 = 4\\) and the dearer part \\(12 - 10 = 2\\), so 2 : 1. Swapping them gives 1 : 2, the reverse, which is usually printed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslraal-profit",
      name: "Profit on a mixture, and free water",
      intuition:
        "Alligation works on cost prices. If a selling price and a profit are given, first strip the profit off to get the mixture's cost. Water is just an ingredient whose price is zero.",
      definition:
        "- **Cost of the mixture** = selling price divided by \\(1 + \\frac{r}{100}\\) for a profit of \\(r\\%\\). Then use the cross.\n" +
        "- **Water** costs 0, so in the cross its 'price' is 0.\n" +
        "- **Milk with water sold at the milk's cost price:** the profit comes only from the water, so profit % = water divided by milk, times 100.\n" +
        "- **Litres a rupee:** change to rupees a litre first (2.5 litres a rupee is ₹0.40 a litre), or work with the total money spent.\n" +
        "- **Fast route:** selling at cost price with a profit of r% means water : milk = r : 100. Safe only when the mixture sells at the milk's own cost price.",
      formula: {
        label: "Cost price of the mixture",
        latex: "\\text{CP} = \\frac{\\text{SP}}{1 + \\frac{r}{100}}",
      },
      authoredExample: {
        prompt: "Two oils at ₹90 and ₹130 a litre are mixed, and the mixture is sold at ₹132 a litre for a 10% profit. In what ratio are the oils mixed?",
        steps: [
          "Cost of the mixture \\(= \\frac{132}{1.1} = 120\\) a litre.",
          "cheaper : dearer \\(= (130 - 120) : (120 - 90) = 10 : 30 = 1 : 3\\).",
          "Check: \\(\\frac{90 + 3 \\times 130}{4} = \\frac{480}{4} = 120\\).",
        ],
        answer: "\\(1 : 3\\)",
      },
      selfCheckExample: {
        prompt: "A trader sells milk at its cost price but mixes in water and earns a 20% profit. Find the ratio of water to milk.",
        steps: ["The profit is water over milk: \\(\\frac{\\text{water}}{\\text{milk}} = \\frac{20}{100}\\).", "Water : milk \\(= 1 : 5\\)."],
        answer: "\\(1 : 5\\)",
      },
      practiceSet: [
        { prompt: "A mixture sells at ₹75 a kg for a 25% profit. What does it cost per kg?", answer: "₹60" },
        {
          prompt: "How much water must be mixed with 30 litres of milk costing ₹50 a litre so that the mixture costs ₹40 a litre?",
          answer: "7.5 litres (₹1,500 must now buy 37.5 litres)",
        },
        { prompt: "Milk at ₹60 a litre is mixed with water in the ratio 5 : 1. Find the cost of the mixture per litre.", answer: "₹50" },
      ],
      pyqExampleId: "5d7fb668-b473-487e-8f96-e03c5c975a88",
      traps: [
        {
          title: "Crossing with the selling price",
          body:
            "A selling price of ₹110 at a 10% profit is a cost of ₹100. Put ₹100, not ₹110, in the middle of the cross.",
        },
        {
          title: "Reading the profit as water over the whole mixture",
          body:
            "A 20% profit at cost price means water is 20% of the milk, so water : milk is 1 : 5. Taking water as 20% of the mixture gives 1 : 4, a different answer.",
        },
      ],
    },
  ],
};
