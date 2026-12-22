import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_DI_SHARES_NOTE: SubtopicNote = {
  subtopicName: "Pie Charts and Shares of a Total",
  title: "Pie Charts and Shares of a Total",
  oneLineDefinition:
    "A share is a percentage of a known total: multiply to get a value, turn 1% into 3.6 degrees on a pie chart, and multiply two shares when one sits inside the other.",
  whyItMatters:
    "Eight questions in the bank, two EASY and six MODERATE. They read a pie chart (a sector's value, its angle, two slices that add up to a third), compare two pie charts of the same items with different totals, or take a share inside a share: illiterate women within a state, girls within each subject, tourists of one age within one country. The last kind also runs backwards, from a count to the whole.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chsldish-pie",
      name: "Reading a pie chart: values, slices and degrees",
      intuition:
        "A pie chart is a total cut into percentages, and the whole circle is 360 degrees. So 1% of the pie is 3.6 degrees. Two slices can be compared, added or subtracted as percentages before you ever touch the total.",
      definition:
        "- **Value of a sector** \\(= \\frac{\\text{share}}{100} \\times \\text{total}\\).\n" +
        "- **Degrees**: 100% is 360°, so 1% is 3.6° and a sector of p% has a central angle of \\(3.6p\\) degrees. From an angle back to a share: divide by 3.6 (90° is 25%).\n" +
        "- **Difference of two central angles** \\(= 3.6 \\times\\) (difference of their percentages). Any such difference is a multiple of 3.6°, which rules options out at a glance.\n" +
        "- **Adding slices**: work in percentages. Two slices equal a third slice when their percentages add to its percentage.\n" +
        "- **Check**: the shares of one pie add to 100%. If your reading does not, a label is misread.",
      formula: {
        label: "Sector value and central angle",
        latex: "\\text{value} = \\frac{p}{100} \\times \\text{total} \\qquad \\text{angle} = 3.6\\,p \\ \\text{degrees}",
        symbols: [{ symbol: "p", meaning: "the sector's share, in percent" }],
      },
      authoredExample: {
        prompt:
          "A pie chart shows a family's monthly spending of ₹48,000: Rent 25%, Food 30%, Travel 10%, Education 20% and Savings 15%. Find the spending on Food and the central angle of the Education sector.",
        steps: [
          "Food \\(= 30\\%\\) of 48,000 \\(= 14{,}400\\).",
          "Education angle \\(= 3.6 \\times 20 = 72^\\circ\\).",
          "Check: \\(25 + 30 + 10 + 20 + 15 = 100\\), so the shares are read correctly.",
        ],
        answer: "Food ₹14,400; Education 72°",
      },
      selfCheckExample: {
        prompt: "In a pie chart, the central angle of one sector is 54°. What percentage of the whole does that sector show?",
        steps: [
          "Share \\(= \\frac{54}{3.6}\\).",
          "That is 15.",
        ],
        answer: "15%",
      },
      practiceSet: [
        { prompt: "Two sectors of a pie chart show 32% and 20%. Find the difference between their central angles.", answer: "43.2° (\\(12 \\times 3.6\\))" },
        { prompt: "A pie chart splits 2,40,000 voters, and one party's sector is 18%. How many voters chose that party?", answer: "43,200" },
        {
          prompt: "A pie chart has four sectors of 22%, 13%, 35% and 30%. Which two sectors together equal the largest sector?",
          answer: "The 22% and 13% sectors (\\(22 + 13 = 35\\))",
        },
        { prompt: "In a pie chart of 5,600 students, one sector has a central angle of 90°. How many students does it show?", answer: "1,400 (90° is 25%)" },
      ],
      pyqExampleId: "0d8b036a-8033-4ad3-9a5e-6ffa89576510",
      traps: [
        {
          title: "Using 3.6 the wrong way round",
          body:
            "To go from a percentage to degrees, multiply by 3.6. To go from degrees to a percentage, divide by 3.6. A sector of 20% is 72°, not about 5.6°.",
        },
        {
          title: "Working out every value when the percentages settle it",
          body:
            "If a question only compares or adds sectors of one pie, the total does not matter. Compare the percentages directly and save the multiplication.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsldish-compare",
      name: "Comparing shares from two charts or two totals",
      intuition:
        "A percentage only means something next to its total. Two pies of the same items, one by units and one by revenue, have different totals, so revenue per unit is not the revenue share. But for ranking the items, the totals are the same for every item, so the ratio of the two shares decides the order.",
      definition:
        "- **Value per unit** \\(= \\frac{\\text{revenue share} \\times \\text{revenue total}}{\\text{unit share} \\times \\text{unit total}}\\).\n" +
        "- **Ranking only**: both totals are the same for every item, so compare \\(\\frac{\\text{revenue share}}{\\text{unit share}}\\). The biggest ratio earns the most per unit.\n" +
        "- **Per-unit value from the ratio**: the whole firm earns \\(\\frac{\\text{revenue total}}{\\text{unit total}}\\) a unit on average; an item earns its share ratio times that average.\n" +
        "- **Same totals**: if the groups are the same size, the bigger percentage is the bigger number. **Different totals**: work out each number first, because 35% of a small group can equal 28% of a bigger one.",
      formula: {
        label: "Value per unit from two pie charts",
        latex: "\\text{per unit} = \\frac{r}{u} \\times \\frac{R}{U}",
        symbols: [
          { symbol: "r, u", meaning: "the item's revenue share and unit share, in percent" },
          { symbol: "R, U", meaning: "total revenue and total units" },
        ],
      },
      authoredExample: {
        prompt:
          "A firm sold 50,000 units for ₹40,00,000 in all. Product A had 40% of the units and 30% of the revenue, product B 25% of the units and 35% of the revenue, product C 35% of the units and 35% of the revenue. Which product earned the most revenue per unit, and how much?",
        steps: [
          "Share ratios: A \\(\\frac{30}{40} = 0.75\\), B \\(\\frac{35}{25} = 1.4\\), C \\(\\frac{35}{35} = 1\\). B is highest.",
          "The firm's average is \\(\\frac{4000000}{50000} = 80\\) rupees a unit.",
          "B earns \\(1.4 \\times 80 = 112\\) rupees a unit.",
          "Check: B's revenue is 14,00,000 on 12,500 units, and \\(\\frac{1400000}{12500} = 112\\).",
        ],
        answer: "Product B, ₹112 a unit",
      },
      selfCheckExample: {
        prompt: "School X has 1,200 students and 35% of them play cricket. School Y has 1,500 students and 28% of them play cricket. Which school has more cricket players?",
        steps: [
          "X: 35% of 1,200 is 420.",
          "Y: 28% of 1,500 is 420.",
        ],
        answer: "Neither: both have 420",
      },
      practiceSet: [
        {
          prompt: "A product has 10% of a firm's units sold and 15% of its revenue. The firm earns ₹200 a unit on average. How much does this product earn a unit?",
          answer: "₹300 (\\(\\frac{15}{10} \\times 200\\))",
        },
        {
          prompt: "Three companies each have the same number of workers. Their unskilled workers are 30%, 42% and 25% of the staff. Which company has the most unskilled workers?",
          answer: "The second (42%)",
        },
        {
          prompt: "Town P has 8,000 people, 45% of them women. Town Q has 10,000 people, 38% of them women. Which town has more women, and by how many?",
          answer: "Town Q, by 200 (3,800 against 3,600)",
        },
        {
          prompt: "Product P has 20% of a firm's units and 30% of its revenue. Product Q has 25% of the units and 30% of the revenue. Which earns more per unit?",
          answer: "Product P (ratio 1.5 against 1.2)",
        },
      ],
      pyqExampleId: "8828214f-08da-401f-9562-6ac264cbcc9d",
      traps: [
        {
          title: "Comparing percentages of different totals",
          body:
            "35% of 1,200 and 28% of 1,500 are both 420. A bigger percentage means a bigger number only when the totals are the same.",
        },
        {
          title: "Taking the biggest revenue share as the best per unit",
          body:
            "A product with the largest slice of revenue may also sell the most units. Per-unit revenue depends on the revenue share divided by the unit share, not on the revenue share alone.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsldish-twostep",
      name: "A share inside a share, and working back to the total",
      intuition:
        "If 64% of adults work and three in eight workers are women, working women are three eighths of 64%, which is 24% of all adults. Multiply the shares to get one share of the whole. If the count is given instead, divide the count by that share to get the whole.",
      definition:
        "- **Share of a share**: \\(p\\%\\) of \\(q\\%\\) of a total is \\(\\frac{p \\times q}{100}\\%\\) of the total. A ratio inside works the same way: women in a \\(5 : 3\\) split of men to women are \\(\\frac{3}{8}\\) of the group.\n" +
        "- **Working back**: if a count is s% of the whole, the whole \\(= \\frac{\\text{count} \\times 100}{s}\\).\n" +
        "- **Overall percentage of several groups**: find the count in each group, add the counts, and divide by the sum of the group sizes. Never average the groups' percentages when the groups differ in size.\n" +
        "- **The other part**: if 65% are literate, 35% are illiterate. Take the complement before you apply the inner share.",
      formula: {
        label: "Share of a share, and the whole from a count",
        latex: "p\\% \\text{ of } q\\% = \\frac{pq}{100}\\% \\qquad \\text{whole} = \\frac{\\text{count} \\times 100}{s}",
      },
      authoredExample: {
        prompt: "In a district, 64% of the adults are employed, and employed men and women are in the ratio 5 : 3. If 1,44,000 employed women live there, how many adults are in the district?",
        steps: [
          "Women are \\(\\frac{3}{8}\\) of the employed.",
          "Employed women \\(= \\frac{3}{8} \\times 64\\% = 24\\%\\) of all adults.",
          "Adults \\(= \\frac{144000 \\times 100}{24} = 6{,}00{,}000\\).",
          "Check: 64% of 6,00,000 is 3,84,000, and three eighths of that is 1,44,000.",
        ],
        answer: "6,00,000 adults",
      },
      selfCheckExample: {
        prompt: "Three classes have 40, 50 and 60 students, and 25%, 40% and 50% of them are girls. What percentage of all the students are girls?",
        steps: [
          "Girls: \\(10 + 20 + 30 = 60\\).",
          "Students: \\(40 + 50 + 60 = 150\\). \\(\\frac{60}{150} = 40\\%\\).",
        ],
        answer: "40%",
      },
      practiceSet: [
        { prompt: "Of 80,000 visitors, 30% came from abroad, and 15% of the foreign visitors were children. How many foreign children visited?", answer: "3,600" },
        {
          prompt: "In a town, 35% of the people are under 18, and two fifths of those under 18 are girls. If there are 7,000 such girls, find the town's population.",
          answer: "50,000 (the girls are 14% of the town)",
        },
        {
          prompt: "One department has 300 staff with 20% women; another has 200 staff with 45% women. What percentage of all the staff are women?",
          answer: "30% (150 women out of 500)",
        },
        { prompt: "60% of a club's members play a sport, and 25% of those players play tennis. What percentage of all the members play tennis?", answer: "15%" },
      ],
      pyqExampleId: "25885259-3dd1-4516-ae60-177844c7f597",
      traps: [
        {
          title: "Averaging the groups' percentages",
          body:
            "Classes of 40, 50 and 60 students with 25%, 40% and 50% girls have 40% girls overall, not the plain average of 38.33%. A bigger group pulls the overall figure towards its own percentage.",
        },
        {
          title: "Applying the inner share to the whole",
          body:
            "If 15% of foreign visitors are children, the children are 15% of the foreign visitors, not 15% of all visitors. Multiply the two shares together first.",
        },
        {
          title: "Using the literate share when the illiterate group is asked",
          body:
            "If 65% of a state is literate, the illiterate are 35%. The inner ratio for illiterate people applies to that 35%, so take the complement before you multiply.",
        },
      ],
    },
  ],
};
