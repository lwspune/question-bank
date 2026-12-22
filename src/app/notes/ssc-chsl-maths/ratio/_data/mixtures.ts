import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RA_MIXTURES_NOTE: SubtopicNote = {
  subtopicName: "Mixture Quantities and Replacement",
  title: "Mixture Quantities and Replacement",
  oneLineDefinition:
    "Track each ingredient in litres: find what stays fixed, take out amounts in the mixture's own ratio, and rebuild the ratio from the new quantities.",
  whyItMatters:
    "Eleven questions, all from the 2025 shifts and eight of them MODERATE, which makes this the hardest page of the chapter. Four turn on the part that does not change, two pour mixtures together, three take out part of a mixture and refill it, and two repeat the replacement.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrami-fixed",
      name: "The part that does not change",
      intuition:
        "Pouring water into an acid solution changes how strong it is, but not how much acid it holds. The untouched ingredient is the anchor: its amount and its new share tell you the new total.",
      definition:
        "- Find the ingredient you do not touch. Its amount stays the same.\n" +
        "- **New total** = that fixed amount divided by its new fraction of the mixture.\n" +
        "- Amount to add = new total minus old total.\n" +
        "- **After part of a mixture is sold or poured off,** the rest keeps the same ratio: scale both ingredients down.\n" +
        "- **When both ingredients change,** write each new amount and set their ratio equal to the one given.\n" +
        "- **Two steps of adding:** give each ingredient an unknown and write one equation for each step.\n" +
        "- **Fast route:** in ratio form, keep the fixed ingredient's term the same. Milk and water 5 : 1 in 30 litres is 25 and 5; to reach 5 : 3, the water term grows by 2 parts, which is 10 litres. Safe only when one ingredient is untouched.",
      formula: {
        label: "New total from the fixed part",
        latex: "\\text{new total} = \\frac{\\text{fixed amount}}{\\text{its new fraction}}",
      },
      authoredExample: {
        prompt: "A 30-litre solution is 60% syrup and the rest water. How much water must be added so that it becomes 45% syrup?",
        steps: [
          "Syrup \\(= 0.6 \\times 30 = 18\\) litres, and adding water does not change it.",
          "New total \\(= \\frac{18}{0.45} = 40\\) litres.",
          "Water to add \\(= 40 - 30 = 10\\) litres. (Check: \\(\\frac{18}{40} = 45\\%\\).)",
        ],
        answer: "10 litres",
      },
      selfCheckExample: {
        prompt: "4 litres of ink are mixed with w litres of water so that the ink is 8% of the mixture. Find w.",
        steps: ["\\(\\frac{4}{4 + w} = \\frac{8}{100}\\), so \\(4 + w = 50\\).", "\\(w = 46\\)."],
        answer: "46 litres",
      },
      practiceSet: [
        {
          prompt: "A 50-litre mixture of milk and water is 20% water. How much milk must be added to make the water 10% of the mixture?",
          answer: "50 litres (the 10 litres of water must be 10% of 100 litres)",
        },
        { prompt: "A 40-litre mixture holds milk and water in the ratio 3 : 1. If 8 litres are sold, how much milk is left?", answer: "24 litres" },
        {
          prompt: "60 litres of a 25% salt solution lose 15 litres of water by drying. What percentage of the solution is salt now?",
          answer: "\\(\\frac{15}{45} = 33\\tfrac{1}{3}\\%\\)",
        },
      ],
      pyqExampleId: "de3101ab-4154-417e-bcbf-4abf3954e1de",
      traps: [
        {
          title: "Taking the new percentage of the old total",
          body:
            "To make 12 litres of salt 30% of a solution, the total must be 40 litres. Taking 30% of the old total mixes the before and after pictures.",
        },
        {
          title: "Thinking equal amounts of both keep the ratio",
          body:
            "Adding 5 litres of milk and 5 litres of water to a 3 : 1 mixture of 20 litres gives \\(20 : 10 = 2 : 1\\). Equal amounts change the ratio unless the ratio was 1 : 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrami-combine",
      name: "Pouring two mixtures together",
      intuition:
        "When two mixtures go into one vessel, nothing is lost: each ingredient's amount in the new vessel is its amount in the first plus its amount in the second.",
      definition:
        "- Split each mixture into its ingredients in litres or kilograms.\n" +
        "- Add like with like. The new total is the sum of the two totals.\n" +
        "- **Equal weights of two alloys:** take 1 kg of each and work in kilograms.\n" +
        "- An ingredient found in only one of two equal amounts ends up with half its old share.\n" +
        "- **Fast route:** for equal amounts, an ingredient's new fraction is the average of its fractions in the two mixtures. For unequal amounts, weight each fraction by its amount.",
      formula: {
        label: "Fraction of an ingredient after combining",
        latex: "f = \\frac{q_1 f_1 + q_2 f_2}{q_1 + q_2}",
        symbols: [
          { symbol: "\\(q_1, q_2\\)", meaning: "the amounts of the two mixtures" },
          { symbol: "\\(f_1, f_2\\)", meaning: "the ingredient's fraction in each" },
        ],
      },
      authoredExample: {
        prompt: "Vessel P holds 20 litres of juice and water in the ratio 3 : 1. Vessel Q holds 30 litres of juice and water in the ratio 2 : 3. Both are poured into one tank. Find the ratio of juice to water in the tank.",
        steps: [
          "P: juice 15 litres, water 5 litres.",
          "Q: juice \\(\\frac{2}{5} \\times 30 = 12\\) litres, water 18 litres.",
          "Tank: juice \\(15 + 12 = 27\\), water \\(5 + 18 = 23\\).",
        ],
        answer: "\\(27 : 23\\)",
      },
      selfCheckExample: {
        prompt: "Alloy X has copper and zinc in the ratio 5 : 3. Alloy Y has zinc and tin in the ratio 1 : 1. Equal weights of X and Y are melted together. What fraction of the new alloy is zinc?",
        steps: [
          "Zinc is \\(\\frac{3}{8}\\) of X and \\(\\frac{1}{2}\\) of Y.",
          "For equal weights the fraction is the average: \\(\\frac{1}{2}\\left(\\frac{3}{8} + \\frac{4}{8}\\right) = \\frac{7}{16}\\).",
        ],
        answer: "\\(\\frac{7}{16}\\)",
      },
      practiceSet: [
        {
          prompt: "6 litres of a 50% milk solution are mixed with 4 litres of a 25% milk solution. How many litres of milk does the mixture hold?",
          answer: "\\(3 + 1 = 4\\) litres",
        },
        { prompt: "Equal amounts of a 30% acid solution and a 70% acid solution are mixed. What is the acid percentage of the mixture?", answer: "50%" },
      ],
      pyqExampleId: "ca49ff8e-5418-424d-b8c5-6ccca81d17a2",
      traps: [
        {
          title: "Adding the two ratios term by term",
          body:
            "Mixing 3 : 1 with 2 : 3 does not give 5 : 4. The two ratios have different totals of parts (4 and 5), so first change each into litres.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrami-remove",
      name: "Drawing off a mixture and refilling it",
      intuition:
        "A cup drawn from a well-stirred vessel has the same ratio as the vessel. So taking out a fifth of the mixture takes a fifth of every ingredient, and the refill then adds to one ingredient only.",
      definition:
        "- Removing r litres from T litres removes each ingredient in proportion: that ingredient times \\(\\frac{r}{T}\\).\n" +
        "- Then add the refill to its own ingredient.\n" +
        "- **Total unknown:** write the ingredients as \\(ak\\) and \\(bk\\), take out the right shares, add the refill, and set the result equal to the new ratio.\n" +
        "- **Fast route:** the ingredient that is not refilled falls by the factor \\(\\frac{T - r}{T}\\). Find it, and the other ingredient is the total minus it, since the total is back to T.",
      formula: {
        label: "Ingredient left after one draw",
        latex: "\\text{left} = \\text{amount} \\times \\frac{T - r}{T}",
      },
      authoredExample: {
        prompt: "A 60-litre can holds milk and water in the ratio 7 : 3. 12 litres are taken out and replaced with water. Find the new ratio of milk to water.",
        steps: [
          "Milk at first \\(= 42\\) litres.",
          "Milk left \\(= 42 \\times \\frac{48}{60} = 33.6\\) litres.",
          "The can is full again, so water \\(= 60 - 33.6 = 26.4\\) litres.",
          "\\(33.6 : 26.4 = 336 : 264 = 14 : 11\\).",
        ],
        answer: "\\(14 : 11\\)",
      },
      selfCheckExample: {
        prompt: "A tank holds juice and water in the ratio 3 : 2. 10 litres are taken out and replaced with water, and the ratio becomes 1 : 1. How many litres does the tank hold?",
        steps: [
          "Let the tank hold T litres. Juice is \\(0.6T\\), and after the draw it is \\(0.6T \\times \\frac{T - 10}{T} = 0.6(T - 10)\\).",
          "For 1 : 1 the juice is half the tank: \\(0.6T - 6 = 0.5T\\), so \\(T = 60\\).",
          "Check: juice 36, the draw takes 6, leaving 30 of 60.",
        ],
        answer: "60 litres",
      },
      practiceSet: [
        {
          prompt: "A 40-litre jar is 75% oil. 8 litres are drawn out and replaced with a liquid that has no oil. How much oil is left?",
          answer: "\\(30 \\times \\frac{32}{40} = 24\\) litres",
        },
        {
          prompt: "From 25 litres of a mixture of acid and water in the ratio 4 : 1, 5 litres are drawn out. How much acid is drawn out?",
          answer: "4 litres",
        },
      ],
      pyqExampleId: "7142c58b-ea90-4070-a111-488a1fd61239",
      traps: [
        {
          title: "Taking the drawn litres from one ingredient only",
          body:
            "Drawing 12 litres of a milk and water mixture is not drawing 12 litres of milk. Each ingredient leaves in the mixture's own ratio.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrami-repeat",
      name: "Replacement done several times",
      intuition:
        "Each round of draw and refill keeps the same fraction of what was there before. Two rounds keep that fraction of a fraction, so the amount left falls by a power.",
      definition:
        "- **After n rounds:** left = original \\(\\times \\left(\\frac{T - r}{T}\\right)^n\\), where T is the vessel size and r is drawn each time.\n" +
        "- The other ingredient is \\(T\\) minus what is left.\n" +
        "- **Count the rounds:** 'done twice more' after the first draw means three rounds in all.\n" +
        "- **Working back:** if the fraction left is known, take the n-th root to find \\(\\frac{T - r}{T}\\).\n" +
        "- The rule holds only when each refill equals the amount drawn, so T never changes.\n" +
        "- **Fast route:** spot the perfect power. \\(\\frac{64}{125} = \\left(\\frac{4}{5}\\right)^3\\) and \\(\\frac{81}{100} = \\left(\\frac{9}{10}\\right)^2\\).",
      formula: {
        label: "Amount left after n rounds",
        latex: "\\text{left} = \\text{original} \\times \\left(1 - \\frac{r}{T}\\right)^n",
      },
      authoredExample: {
        prompt: "A 50-litre drum is full of milk. 10 litres are taken out and replaced with water, and this is done three times in all. How much milk is left?",
        steps: [
          "Each round keeps \\(\\frac{40}{50} = \\frac{4}{5}\\) of the milk.",
          "Milk left \\(= 50 \\times \\left(\\frac{4}{5}\\right)^3 = 50 \\times \\frac{64}{125} = 25.6\\) litres.",
        ],
        answer: "25.6 litres",
      },
      selfCheckExample: {
        prompt: "A 20-litre jar of syrup has 5 litres drawn out and replaced with water, twice. Find the ratio of syrup to water at the end.",
        steps: [
          "Syrup left \\(= 20 \\times \\left(\\frac{3}{4}\\right)^2 = 11.25\\) litres; water \\(= 8.75\\) litres.",
          "\\(11.25 : 8.75 = 9 : 7\\).",
        ],
        answer: "\\(9 : 7\\)",
      },
      practiceSet: [
        { prompt: "A 16-litre can of pure juice has 4 litres replaced with water, once. What fraction of the can is juice?", answer: "\\(\\frac{3}{4}\\)" },
        {
          prompt: "After two equal replacements, a jar of wine is \\(\\frac{49}{64}\\) wine. What fraction of the jar is replaced each time?",
          answer: "\\(\\frac{1}{8}\\), since \\(\\left(\\frac{7}{8}\\right)^2 = \\frac{49}{64}\\)",
        },
      ],
      pyqExampleId: "bbd0ae9f-2336-4f62-a60d-d9b8df310673",
      traps: [
        {
          title: "Subtracting the same litres each round",
          body:
            "From 30 litres of milk, drawing 6 litres twice does not leave 18. The second draw takes milk from a weaker mixture, so the milk left is \\(30 \\times \\left(\\frac{4}{5}\\right)^2 = 19.2\\).",
        },
        {
          title: "Miscounting the rounds",
          body:
            "'The operation is repeated twice more' means three rounds, so the power is 3. 'Repeated once more' means two rounds.",
        },
      ],
    },
  ],
};
