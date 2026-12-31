import { columns, level, numberLine, numbers } from "../figures";
import { histogram, ogive } from "../geometry";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
/** A list in order, with its middle value or values marked. */
const sorted = (list: (number | string)[], mark: number[]) => numbers(list.map(String), (_, i) => mark.includes(i), Math.min(12, list.length));
/** The middle value or two, by place in a list of n. */
const mid = (list: (number | string)[]) => sorted(list, list.length % 2 ? [(list.length - 1) / 2] : [list.length / 2 - 1, list.length / 2]);
const bounds = [0, 10, 20, 30, 40];
const counts = [4, 8, 6, 2];
const cols = (...values: [string, number][]) => columns(...values.map(([name, v]): [string, [number, string][]] => [name, [[v, `${v}`]]]));

/** CDS Statistics. From /notes/cds-maths/statistics and the past questions. */
export const CDS_STATISTICS = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Statistics", slug: "cds-statistics" },
  [
    {
      title: "The median",
      goal: "Find the middle value of any list, and see what changes it.",
      recall: [
        ask("Put in order", "7, 2, 9, 4, 6. Which number is in the middle?", "6, after ordering 2, 4, 6, 7, 9.", undefined, after(mid([2, 4, 6, 7, 9]))),
        ask("Two middles", "3, 5, 8, 10. The middle?", "Halfway between 5 and 8: 6.5.", undefined, after(mid([3, 5, 8, 10]))),
      ],
      basic: [
        ask("Move an end", "In 2, 4, 6, 7, 9 the 9 becomes 100. New median?", "Still 6.", undefined, after(mid([2, 4, 6, 7, 100]))),
        idea("The median", r`n \text{ odd: } \left(\tfrac{n+1}{2}\right)\text{th}`, ["Sort first. Always.", "Odd count: the middle one.", "Even count: average the two middle ones.", "Changing the far ends does not move it."], mid([2, 4, 6, 7, 9])),
        q("26ff1fb6-6b27-4640-90e5-86070f55be1f", after(mid([111, 141, 154, 175, 176, 180, 191])), { trap: "The middle of the printed list is 111. Sort first." }),
        q("c4f418f7-bc37-4a9e-b45f-52b85fd0bd25", { faster: "For an evenly spaced list the median is (first + last) ÷ 2 = 51." }),
        q("41674b57-44b7-40a6-9379-20ea63c3caa1", after(sorted(["f", "f", "f", "f", "f", 4, 5, 6, 6, 7, 7, 8, 8, 9, 9], [7])), { trap: "The five who failed still count: 15 marks, not 10. Their marks are all lower." }),
      ],
      build: [
        ask("Halfway", "Factors of 12 are 1, 2, 3, 4, 6, 12. The median?", "3.5.", undefined, after(mid([1, 2, 3, 4, 6, 12]))),
        idea("Change the data", r`\text{median} = \tfrac12 \left(x_{\text{mid 1}} + x_{\text{mid 2}}\right)`, ["Add one below and one above: no change.", "Change a far value, keeping it on its side: no change.", "Change a middle value: half as much if there are two."], mid([1, 2, 3, 4, 6, 12])),
        q("d95becfc-68d6-4140-9cc3-2a4abf8522a0", after(mid([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30, 40, 60, 120])), { faster: "120 has 16 factors, so take the 8th and 9th: 10 and 12." }),
        q("2ab7bb4c-8fe3-4133-b757-041b05ef623f", after(mid([1, 8, 12, 17, 21, 28, 35, 45, 54, 61])), { trap: "M is 24.5. The question asks for 2M + 5." }),
        q("03f8ad27-accf-40e5-822d-feedb780e281", { faster: "The 5th value is the median and only the 6th to 9th change." }),
        q("13a00e4c-9c6a-4bfb-9e99-e675dd99b1ea", { faster: "8 is below 30 and 32 is above: the middle stays." }),
      ],
      exam: [
        q("544e3a3c-c429-4604-816f-6d0bb130b9b1", after(sorted([36, 41, 43, 61, 71, 92, 93, 95, 99, 110, 110, 127], [5, 6])), { trap: "93 is one of the two middle values: the median moves by half, not by 1." }),
        q("04342395-2470-4f94-8e45-1421287e5548", { faster: "Put x = 4: 8x + 1 = 33 and x² + 1 = 17. Median (33 + 17) ÷ 2 = 25. x = −12 breaks the order." }),
        q("1f39b1a1-2808-4ceb-b735-b52cde3992b0", { faster: "Two middle values must add to 134: x + (x + 4) = 134." }),
        challenge("91ea04c9-9dea-40ca-a10d-32dffefeeccc", { trap: "x need not be a whole number: 2x + 3 only has to be natural." }),
      ],
      close: [
        wrong("Without sorting", "Median of 7, 2, 9, 4, 6 is 9", "Sort: 2, 4, 6, 7, 9. Median 6.", mid([2, 4, 6, 7, 9])),
        recap("Sort, then take the middle.", "Even count: average two.", "Far values do not move the median.", "Failed or missing marks still count."),
        ...homework("17ef19fb-4fe4-4296-beeb-7e6cfbad40c8", "487d5cc6-896d-4f41-aec7-5a125a796834", "f36e4967-69b0-48cf-9a71-9f4afa0d0cd6", "bb0036d6-8e41-4de0-8646-ece8b879a673"),
      ],
    },
    {
      title: "The mean",
      goal: "Use totals: new mean after a change, combined mean, and sums of gaps.",
      recall: [
        ask("Mean", "What is the mean of 10, 20, 30?", "20.", undefined, after(level([["a", 10], ["b", 20], ["c", 30]]))),
        ask("Total", "The mean of 5 numbers is 12. Their total?", "60.", undefined, after(level([["", 12], ["", 12], ["", 12], ["", 12], ["", 12]]))),
      ],
      basic: [
        ask("Everyone gets 10", "Marks 40, 50, 60. Add 10 to each. The new mean?", "60: it also goes up by 10.", undefined, after(level([["a", 50], ["b", 60], ["c", 70]]))),
        idea("Shift and scale", r`y = ax + b \Rightarrow \bar y = a \bar x + b`, ["Add a number: the mean goes up by it.", "Multiply: the mean is multiplied.", "Sum of all values = n × mean."], level([["a", 40], ["b", 50], ["c", 60]])),
        q("15efd11a-f237-43b6-b771-ae3eee4d8d5f", after(cols(["old", 50], ["new", 60]))),
        q("fb095cf9-8a85-47e1-81c9-f45bb1a61855", after(cols(["old", 60], ["new", 300])), { trap: "200 is the number of values. It does not change the mean." }),
        q("31a52976-3b46-4674-84bd-16b1e1de5f99", { trap: "The sum has 5 × 1 for every one of 15 values, so add 75.", faster: "15 × 5 × (4 × 2.5 + 1) = 825." }),
        q("3cc9980d-1ddf-4385-948c-5decdbdbd291", { faster: "Gaps from the mean always add to 0. No need to find the mean." }),
      ],
      build: [
        ask("Two groups", "30 marks average 60 and 10 marks average 80. Overall?", "65, not 70.", "(1800 + 800) ÷ 40.", after(cols(["30", 60], ["10", 80], ["all", 65]))),
        idea("Combined mean", r`\bar x = \frac{n_1 \bar x_1 + n_2 \bar x_2}{n_1 + n_2}`, ["Add the totals, not the means.", "The answer is between the two means.", "It is nearer the bigger group."], numberLine(50, 90, [60, "60"], [65, "65"], [80, "80"])),
        q("ee12e1d4-1104-4cbd-87ce-aa8f4a6165b3", { faster: "Two groups are at 2, one at 2.5: just above 2." }),
        q("3fcb26a0-c2a2-4911-9df9-39a31183f40e", { faster: "A combined mean is always between the two means." }),
        q("9b9ba690-aec7-4e1a-8c1f-68df97e8c2e4", after(numberLine(8, 22, [10, "10"], [12, "mean"], [20, "20"])), { trap: "b/a = −4 means the mean is between 10 and 20, nearer 10." }),
      ],
      exam: [
        idea("Gaps from any number", r`\sum (x - A) = n(\bar x - A)`, ["Sum of gaps from A is n times (mean − A).", "Two gap sums give two equations.", "Solve for n, then the mean."], numberLine(0, 20, [4, "A"], [9, "mean"], [16, "B"])),
        q("a35ac074-e2c8-499d-ad01-1fce221400ed", after(numberLine(-5, 20, [-3, "−3"], [3.75, "mean"], [15, "15"])), { faster: "18n = 144, so n = 8, mean = 15 − 90 ÷ 8." }),
        q("c77358f0-cf3a-407d-9e66-98703cbffb5b", after(numberLine(44, 52, [46, "46"], [49.5, "mean"])), { faster: "The two sums differ by 80 = 4n, so n = 20. The mean is 50 − 10/20 = 49.5." }),
        challenge("9880e69f-ab9b-4ef9-943b-6bdd23a57d6a", { trap: "Find the mean first, ₹26,667. The B workers are also below it." }),
      ],
      close: [
        wrong("Average of averages", "Class of 100 averages 72, 70 boys average 75: girls 68. In NDA, 32 in 100 chose 68.", "Girls total 7200 − 5250 = 1950, over 30: 65.", numberLine(60, 80, [65, "girls"], [72, "all"], [75, "boys"])),
        recap("Total = number × mean.", "Shift and scale carry to the mean.", "Combine totals, not means.", "Gaps from the mean add to 0."),
        ...homework("8dd878b0-87be-4598-ba02-aa8c955b893d", "1c570a99-0043-49de-9ce8-d497087641ca"),
      ],
    },
    {
      title: "Grouped data and missing frequencies",
      goal: "Find the mean and median of a table, and a missing frequency.",
      recall: [
        ask("Middle of a class", "Class 20 to 30: what is its middle?", "25.", undefined, after(numberLine(20, 30, [20, "20"], [25, "25"], [30, "30"]))),
        ask("Running total", "Frequencies 4, 8, 6, 2. Running totals?", "4, 12, 18, 20.", undefined, after(ogive(bounds, counts))),
      ],
      basic: [
        ask("Which class?", "Classes 0–10, 10–20, 20–30, 30–40 have 4, 8, 6, 2 values. Which holds the 10th?", "10 to 20.", "The total passes 10 there.", after(histogram(bounds, counts, { mark: 1 }))),
        idea("Mean of a table", r`\bar x = \frac{\sum f m}{\sum f}`, ["m is the middle of each class.", "Multiply by f, add, divide by total f.", "Missing frequency: set the formula to the given mean."], histogram(bounds, counts)),
        q("1e6e87cf-5f08-4a94-a17b-d1c89bd48ead", { trap: "Divide by the sum of f, 36, not by 5 classes.", faster: "Guess 14 and add the gaps: Σf(x − 14) is −22, so 14 − 22/36." }),
        q("0ef97c27-c6fd-414f-a8d4-791ea05e4f99", { trap: "These are 'more than' totals: subtract neighbours to get each class." }),
        q("2e10b690-7a73-42c0-8435-23056799b5a4", after(histogram([0, 10, 20, 30, 40, 50], [8, 12, 10, 11, 9])), { faster: "Try the options in the total: only p = 11 gives 25.2." }),
      ],
      build: [
        idea("Median of a table", r`\text{Median} = l + \frac{\frac N2 - cf}{f} \times h`, ["l: lower edge of the median class.", "cf: total before it.", "Classes 45–53 and 54–62 start at 44.5."], ogive(bounds, counts)),
        q("8f3e6078-c821-4d3b-8091-90ad43296fdc", after(histogram([0, 20, 40, 60, 80, 100], [17, 28, 32, 24, 19])), { faster: "Gaps from 50 times f must add to 0: −680 − 560 + 20f + 760 = 0." }),
        q("af6346b9-c06f-471e-9bbf-eaf7960008e7", after(histogram([0, 10, 20, 30, 40], [10, 25, 20, 45])), { faster: "x + y = 70. Put the options: only 25, 45 gives mean 25." }),
        q("14087f15-222e-4dde-85fa-d3c335389330", { faster: "Take the gaps from 3520 in units of 100: they must add to 0." }),
        q("0547b07d-7619-4904-8346-b938803a5c5e", { trap: "Use k = 15 from the item before. N is 50.", faster: "Median is in 3050 to 3550: 3050 + 10/15 × 500." }),
      ],
      exam: [
        q("5498765c-f947-4d15-8300-4ab6904e2977", { trap: "The classes are 45 to 53: start at 44.5, not 45." }),
        ask("Half the total", "Less than 20 is 30 and less than 50 is 55 + k. Median 24 is in which class?", "20 to 30.", undefined, after(numberLine(10, 40, [20, "20"], [24, "median"], [30, "30"]))),
        q("9f3d7837-952e-4b4e-939c-36b6f44fab84", { faster: "Put k = 25: N = 80, 40th value, 20 + 10/25 × 10 = 24." }),
        q("a6f6fc40-7033-4fbb-88a1-5b5df786976f", after(histogram([0, 10, 20, 30, 40, 50], [5, 25, 25, 18, 7])), { trap: "Take the differences of the 'less than' totals first." }),
      ],
      close: [
        wrong("Middle class", "Classes 45–53: l = 45", "For inclusive classes l = 44.5.", numberLine(43, 55, [44.5, "44.5"], [53.5, "53.5"])),
        recap("Mean: class middles times f.", "Median: the class where the total passes N/2.", "'Less than' tables: subtract neighbours.", "Missing f: use the given mean or median."),
        ...homework("d067d7fd-a3e3-45f9-86cb-0170f2c024ab", "c5b5746e-ba38-4d22-a04a-125738e9cd22"),
      ],
    },
    {
      title: "Mode, graphs and kinds of data",
      goal: "Find the mode of a table and match each average and graph to its use.",
      recall: [
        ask("Most often", "2, 3, 3, 5, 7. The mode?", "3.", undefined, after(numbers(["2", "3", "3", "5", "7"], (v) => v === "3"))),
        ask("Tallest bar", "0–10, 10–20, 20–30, 30–40 have 4, 8, 6, 2 values. Which class holds the mode?", "10–20: it has the biggest frequency.", undefined, after(histogram(bounds, counts, { mark: 1 }))),
      ],
      basic: [
        ask("Shoes", "A shop sells sizes 7, 8, 8, 8, 9. Which average tells it what to stock?", "The mode, 8.", undefined, after(cols(["7", 1], ["8", 3], ["9", 1]))),
        idea("Mode of a table", r`\text{Mode} = l + \frac{f_1 - f_0}{2 f_1 - f_0 - f_2} \times h`, ["f₁: tallest class. f₀ before it, f₂ after.", "Equal neighbours: mode is the middle.", "Roughly, mode = 3 median − 2 mean."], histogram(bounds, [4, 15, 10, 3], { mark: 1 })),
        q("240c80d2-12d6-4fd3-a4c8-82d09a8bcf81", after(histogram([0, 10, 20, 30, 40, 50], [4, 8, 15, 10, 3], { mark: 2 })), { faster: "The two drops are 15 − 8 = 7 and 15 − 10 = 5. Mode = 20 + 7/12 of 10." }),
        q("4a0cc2b2-4d47-42f0-8eca-c9827c964210", { faster: "Class 60 to 90. The left side, 5, beats the right, 4: mode below 75, above 60." }),
        q("9e8d1673-b846-4a60-86a1-7b5c232cf41e", { trap: "Use boundaries: the class starts at 44.5." }),
        q("a82d215f-4980-4977-bfa5-72e42e254047", { trap: "Find median and mode from the same table first, then 7(Q − P)." }),
      ],
      build: [
        ask("Two averages", "Mean 270, median 220. Mode = 3 median − 2 mean?", "660 − 540 = 120.", undefined, after(numberLine(100, 300, [120, "mode"], [220, "median"], [270, "mean"]))),
        idea("Which average, which graph", undefined, ["Median: by position, fine with open classes, read on an ogive.", "Mode: shoe sizes. Harmonic mean: rates.", "Frequency density = frequency ÷ class width.", "Ordinal: ranked, not measured."], ogive(bounds, counts)),
        q("b5b867bb-4de5-4091-87f0-e03664465d87", { faster: "3 × 220 − 2 × 270 = 120." }),
        q("3cf77ade-7ab4-4b6d-8ed0-9118a0bd7e6c", { faster: "The median is read on the ogive. Only that pair says graphical for the median." }),
        q("62fce456-63cb-4876-867f-71d658ae6429", { faster: "The median needs only the middle class, so open ends do not matter." }),
        q("c8806df5-92bc-4e32-bfd2-98a26762e883", { trap: "Divide by the width, 5, not by a class limit: 30 ÷ 10 = 3 is offered." }),
      ],
      exam: [
        q("ab13be14-0c69-4ecc-b6c7-307be436077f", after(numberLine(8, 17, [10, "10"], [15, "15"]))),
        q("e8f93f9b-1592-47d1-9759-92647c52a8f1", { faster: "Ratings can be put in order, but the gaps are not equal: ordinal." }),
        q("225062df-bbe3-42f9-af1e-6a67f7691d6e", { trap: "The area of a polygon equals the histogram area, which is frequency × width, not frequency." }),
      ],
      close: [
        wrong("Which graph gives the median?", "The histogram. In NDA, 40 in 100 chose it for the cumulative frequency curve.", "The cumulative frequency curve is the ogive.", ogive(bounds, counts)),
        recap("Mode: most frequent.", "Median: position, read on an ogive.", "Histogram: tallest bar holds the mode.", "Density = frequency ÷ width."),
        ...homework("0f573428-2bbf-4338-95bb-2960f547f9d6", "73e0a6a2-5e35-40f1-a577-ab9a97631f98", "4c80f6af-95b8-4039-b7dc-60d641940ed4", "15da37c9-3880-4eaa-a170-35497acc8178"),
      ],
    },
  ],
);
