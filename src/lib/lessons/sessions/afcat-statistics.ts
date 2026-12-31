import { columns, level, numberLine, numbers, pie, squares } from "../figures";
import { histogram, ogive } from "../geometry";
import { bars, withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
/** Values in order with the middle one, or the middle two, shaded. */
const middle = (...values: (number | string)[]) => numbers(values.map(String), (_, i) => i === Math.floor((values.length - 1) / 2) || i === Math.ceil((values.length - 1) / 2));
const heights = (...parts: [string, number][]) => columns(...parts.map(([name, n]): [string, [number, string][]] => [name, [[n, `${n}`]]]));

/** AFCAT Statistics. From /notes/afcat-maths/statistics, shortened. */
export const AFCAT_STATISTICS = chapter(
  { exam: "AFCAT", subject: "Numerical Ability", chapter: "Statistics", slug: "afcat-statistics" },
  [
    {
      title: "Mean: work with the total",
      goal: "Find a mean, correct it, and join the means of groups.",
      recall: [
        ask("Average", "2, 4, 9. What is the average?", "15 ÷ 3 = 5.", undefined, after(level([["", 2], ["", 4], ["", 9]]))),
        ask("Go back", "5 numbers have average 12. What is their total?", "60."),
      ],
      basic: [
        ask("Add 3 to all", "2, 4, 9 have mean 5. Add 3 to each number. New mean?", "8.", "Every number goes up by 3, so the mean does too.", after(level([["", 5], ["", 7], ["", 12]]))),
        idea("Mean", r`\bar x = \frac{\text{total}}{\text{how many}}`, ["Total = mean × how many.", "Add k to all: the mean goes up by k.", "Multiply all by k: so does the mean."], level([["", 2], ["", 4], ["", 9]])),
        q("8644acdc-bcf5-4171-9fe6-ba5f2f87802b", numberLine(-1, 9, [0, "x"], [2, "+2"], [4, "+4"], [6, "+6"], [8, "+8"])),
        q("7349be74-0073-4015-9c1e-d77fe1fe12b4"),
        q("ffd3bf98-fc87-4e2f-8237-6f69ac0dfe34", after(bars(["written", [[73, "73"]]], ["correct", [[23, "23"], [50, "50 too much", undefined, "idle"]]]))),
        q("f745d1a6-20e8-4b84-80df-db48af8a4957", after(level([["1st", 75], ["2nd", 80], ["3rd", 85], ["4th", 0]]))),
      ],
      build: [
        ask("Two groups", "10 boys average 40, 30 girls average 60. Is the average 50?", "No: 55. There are more girls.", r`$\frac{400 + 1800}{40} = 55$`, after(numberLine(36, 64, [40, "boys"], [55, "all 55"], [60, "girls"]))),
        idea("Combined mean", r`\bar x = \frac{n_1 \bar x_1 + n_2 \bar x_2}{n_1 + n_2}`, ["Total of each group, then add.", "Nearer to the bigger group.", "Missing group: all − known."], numberLine(36, 64, [40, "10 boys"], [55, "all"], [60, "30 girls"])),
        q("bc8ff766-14e2-431d-9744-bc8ddbf9514a", after(numberLine(4, 11, [5, "5"], [8.5, "8.5"], [10, "10"]))),
        q("a503c6f4-2c00-404c-88ae-4015ddbea28a", after(bars(["2800", [[280, ""], [2520, "passed 2520"]]]))),
        q("c705f152-8560-4ed8-a919-f8e73fcd3e7a", after(bars(["120", [[15, ""], [105, "third 105"]]]))),
      ],
      exam: [
        ask("A table", "Mark 1 comes 3 times, mark 5 comes once. Mean mark?", "2, not 3.", r`$\frac{1 \times 3 + 5 \times 1}{4} = 2$`, after(level([["", 1], ["", 1], ["", 1], ["", 5]]))),
        idea("Mean of a table", r`\bar x = \frac{\sum f x}{\sum f}`, ["Value × how often, then add.", "Divide by the total of f, not by the rows.", "Distances from the mean add to 0."], level([["", 1], ["", 1], ["", 1], ["", 5]])),
        worked("Missing count", "Values 2, 4, 6 come 3, f and 5 times. Mean 4.4. Find f.", [r`$\frac{6 + 4f + 30}{8 + f} = 4.4$`, r`$36 + 4f = 35.2 + 4.4f$, so $0.4f = 0.8$.`], "f = 2", after(heights(["2", 3], ["4", 2], ["6", 5]))),
        q("0b80b87e-c032-4c8e-823d-9aef4d0d4514", numberLine(0, 6, [1, "−2"], [3, "mean"], [5, "+2"])),
        q("9fb40494-c17f-4b7b-a19d-fb1c0bc48924", squares({ across: ["1", "2", "3", "4"], down: ["value", "times"], inside: (a, d) => (d ? `${a + 1}` : a ? `1/${a + 1}` : "1") })),
      ],
      close: [
        wrong("Average of averages", "Means 10 and 5, so 7.5 together", "7 at 10 and 3 at 5: 85 ÷ 10 = 8.5", numberLine(4, 11, [5, "3 here"], [8.5, "8.5"], [10, "7 here"])),
        recap("Always go to the total.", "Wrong entry: fix the total.", "Groups: add the totals.", "Table: Σfx ÷ Σf."),
        ...homework("5d21d676-a54e-4540-af95-442436b176d1", "220425a7-1ce0-488b-ae94-4430d515342f"),
      ],
    },
    {
      title: "Median, mode and which average",
      goal: "Find the middle and the most common, also from classes.",
      recall: [
        ask("In order", "Put in order: 7, 2, 9, 4, 5.", "2, 4, 5, 7, 9.", undefined, after(numbers(["2", "4", "5", "7", "9"]))),
        ask("Most common", "3, 5, 3, 8, 3, 5. Which comes most?", "3.", undefined, after(heights(["3", 3], ["5", 2], ["8", 1]))),
      ],
      basic: [
        ask("One big pay", "Pay in thousands: 10, 11, 12, 13, 104. Mean is 30. Is that typical?", "No. The middle, 12, is.", undefined, columns(...[10, 11, 12, 13, 104].map((v, i): [string, [number, string][]] => [`${i + 1}`, [[v, `${v}`]]]))),
        idea("Median and mode", undefined, ["Median: the middle, after putting in order.", "Even count: mean of the middle two.", "Mode: the value that comes most.", "One huge value does not move the median."], middle(10, 11, 12, 13, 104)),
        q("76f8a4bb-a5e7-4014-bd80-e37172dd44e3"),
        q("37cd9644-49fd-402e-ab16-af989cf25332", after(middle(2, 3, 4, 6, 7, 7, 8))),
        q("98ad5172-d487-46a0-bfba-c876e1fdece2", middle(1, 3, 5, 7, 9, "x", 15, 17, 19, 21)),
        q("5df46764-37f1-4a1c-8c84-069ffab6fd23", heights(["0", 3], ["1", 6], ["2", 2], ["4", 5])),
      ],
      build: [
        ask("Two known", "Median 9, mean 8.9. Is the mode above 9 or below?", "Above: it is on the other side of the median.", undefined, after(numberLine(8.8, 9.3, [8.9, "mean"], [9, "median"], [9.2, "mode"]))),
        idea("Three together", r`\text{mode} = 3\,\text{median} - 2\,\text{mean}`, ["Even, balanced data: all three are equal.", "Mode: shoe size. Median: pay.", "Add k to all: all three go up by k."], numberLine(8.8, 9.3, [8.9, "mean"], [9, "median"], [9.2, "mode"])),
        q("91fb1d9c-df41-4434-af23-101a5662a3db"),
        q("e562c7f4-c9d3-4d93-8c0b-24ad1101628a"),
        q("b63a8be9-d151-4311-8ca3-f62f5f66e599", squares({ across: ["mean", "median", "mode"], down: ["A", "B", "C"], inside: (a, d) => [["3", "3", "3"], ["7", "7", "5"], ["5", "4", "4"]][d][a] })),
      ],
      exam: [
        ask("Classes", "Which class holds the median: the 50th of 100?", "20 to 30: the count reaches 50 there.", "30 come before it, 70 by its end.", histogram([0, 10, 20, 30, 40], [10, 20, 40, 30])),
        idea("Median of classes", r`M = l + \frac{\frac N2 - F}{f} \times h`, ["l: where the median class starts.", "F: how many come before it. f: how many in it.", "h: width of the class."], histogram([0, 10, 20, 30, 40], [10, 20, 40, 30], { mark: 2 })),
        worked("Use it", "Classes 0-10, 10-20, 20-30, 30-40 hold 10, 20, 40, 30. Median?", ["N ÷ 2 = 50, so the class is 20-30.", r`$20 + \frac{50 - 30}{40} \times 10$`], "25", histogram([0, 10, 20, 30, 40], [10, 20, 40, 30], { mark: 2 })),
        idea("Mode of classes", r`Z = l + \frac{f_1 - f_0}{2f_1 - f_0 - f_2} \times h`, ["Tallest class first: f₁.", "f₀ before it, f₂ after it.", "The mode leans to the taller neighbour."], histogram([0, 5, 10, 15, 20, 25, 30], [10, 15, 30, 80, 40, 20], { mark: 3 })),
        q("24052b89-c649-4d9e-8eb0-26de5aac45da", after(histogram([1, 4, 7, 10, 13, 16, 19], [6, 30, 40, 16, 4, 4], { mark: 2 }))),
        q("9ff278f5-08d4-4e61-bea2-e22202367f90", after(histogram([0, 5, 10, 15, 20, 25, 30], [10, 15, 30, 80, 40, 20], { mark: 3 }))),
        q("4ac4db67-7634-4ac2-9b83-9ffdc9439c53", after(middle(2, 3, 5, 7, 11, 13, 17))),
        challenge("1989df6b-d992-4346-94c2-cfb5f8d9b208", after(numbers(["1", "1", "2", "2", "4", "4"]))),
      ],
      close: [
        wrong("Order first", "Median of 7, 2, 9, 4, 5 is 9", "In order: 2, 4, 5, 7, 9. Median 5", middle(2, 4, 5, 7, 9)),
        recap("Median: order, then middle.", "Mode: most often.", "Mode = 3 median − 2 mean.", "Classes: find the class, then the formula."),
        ...homework("be52378c-7f9a-451c-8f65-437a9c894619", "d7849180-8b9c-4754-ad4f-09c1ce0a5c06"),
      ],
    },
    {
      title: "Charts, classes and spread",
      goal: "Read pie charts, histograms and ogives, and measure spread.",
      recall: [
        ask("Full turn", "How many degrees in a full circle? In a quarter?", "360 and 90.", undefined, after(pie(["quarter", 1], ["rest", 3]))),
        ask("Range", "Highest 120, lowest 71. What is the range?", "49.", undefined, after(numberLine(65, 125, [71, "71"], [120, "120"]))),
      ],
      basic: [
        ask("Share", "A family spends ₹20,000: rent ₹5,000. Its angle in a pie chart?", "90°.", "A quarter of the money, a quarter of the circle.", after(pie(["rent", 5], ["food", 8], ["other", 7]))),
        idea("Pie chart", r`\text{angle} = \frac{\text{part}}{\text{whole}} \times 360^\circ`, ["1% is 3.6°.", "Back: angle ÷ 360 × whole.", "All the angles add to 360°."], pie(["rent 90°", 90], ["food 144°", 144], ["other 126°", 126])),
        worked("Back to money", "Food has 144° in a chart of ₹20,000. How much is it?", [r`$\frac{144}{360} = \frac25$`, r`$\frac25 \times 20000$`], "₹8,000", pie(["rent", 90], ["food 144°", 144], ["other", 126])),
        idea("Classes", r`\text{width} = \frac{\text{highest} - \text{lowest}}{\text{classes}}`, ["10-19, 20-29 has gaps: move each limit by half.", "So 10-19 really runs from 9.5 to 19.5.", "Data you collect yourself: primary."], histogram([9.5, 19.5, 29.5, 39.5], [4, 7, 5])),
        q("239b4f34-849d-450a-8239-dda3354fe44f", after(numberLine(68, 123, [71, "71"], [78, "78"], [85, "85"], [120, "120"]))),
        q("f18b25d9-64f5-4a1a-9be7-75d946a635ea", after(histogram([9.5, 19.5, 29.5, 39.5, 49.5], [1, 1, 1, 1]))),
      ],
      build: [
        ask("No gaps", "Why do the bars of a histogram touch?", "Each class starts where the last one ends.", undefined, histogram([0, 10, 20, 30, 40, 50], [4, 9, 14, 8, 5])),
        idea("Histogram and polygon", undefined, ["The area of a bar shows how many.", "Equal widths: the height shows it too.", "Join the middles of the tops: a frequency polygon."], histogram([0, 10, 20, 30, 40, 50], [4, 9, 14, 8, 5], { polygon: true })),
        q("1a5848db-8d28-4bbc-a1c7-5f7d7df2788c", after(histogram([0, 10, 20, 30, 40, 50], [4, 9, 14, 8, 5], { polygon: true }))),
        idea("Ogive", undefined, ["Keep adding the counts as you go.", "Less than: plot against the upper end.", "At half the total, read down: the median."], ogive([0, 10, 20, 30, 40, 50], [4, 9, 14, 8, 5])),
        q("0cd182e7-f38e-4184-b8d9-49e04a53baed", after(ogive([0, 10, 20, 30, 40, 50], [4, 9, 14, 8, 5]))),
        q("f1773a8b-9a64-4138-8cd0-7c08b8bc50dc"),
      ],
      exam: [
        ask("Same mean", "4, 5, 6 and 0, 5, 10. Both have mean 5. What is different?", "The second is more spread out.", undefined, numberLine(0, 10, [0, "0"], [4, "4"], [5, "5"], [6, "6"], [10, "10"])),
        idea("Standard deviation", r`\sigma = \sqrt{\frac{\sum (x - \bar x)^2}{n}}`, ["Distance from the mean, square, average, root.", "Without the root it is the variance.", "Add k to all: σ stays. Multiply by k: σ too."], numberLine(6, 16, [7, "7"], [9, "9"], [11, "mean"], [13, "13"], [15, "15"])),
        q("e8fb00de-b228-4469-9632-3a99bd0b5041", squares({ across: ["7", "9", "11", "13", "15"], down: ["away", "square"], inside: (a, d) => (d ? `${(2 * a - 4) ** 2}` : `${Math.abs(2 * a - 4)}`) })),
        worked("Add and multiply", "σ of a list is 4. Every number is doubled, then 3 is added. New σ?", ["Doubling doubles every distance: 8.", "Adding 3 moves all together: no change."], "8", numberLine(-10, 23, [0, "0"], [8, "8"], [16, "16"])),
        worked("From totals", "10 numbers: total 50, total of squares 340. Find σ.", [r`Mean $= 5$, mean of squares $= 34$.`, r`$\sigma^2 = 34 - 5^2 = 9$`], "3", after(bars(["34", [[25, "mean² 25"], [9, "9"]]]))),
      ],
      close: [
        wrong("Out of 360", "25% of a pie chart is 25°", "25% of 360° = 90°", pie(["25%", 25], ["rest", 75])),
        recap("Angle: part ÷ whole × 360.", "Histogram: no gaps, area counts.", "Ogive: half the total gives the median.", "σ: how far from the mean."),
        ...homework("0bfa764e-12fb-46e4-89c6-193df1528afa", "9ff708c0-d827-4b6e-a949-bc7d93244789", "fb7d2596-f35a-40e7-ae85-6cd2d600697b"),
      ],
    },
  ],
);
