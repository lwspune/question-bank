import { balls, columns, cross, level, numberLine, numbers, pie, squares } from "../figures";
import { histogram, ogive } from "../geometry";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import { gaps, spread } from "../statisticsFigures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
/** Columns of one kind, each labelled with its own value. */
const cols = (...values: [string, number][]) => columns(...values.map(([name, v]): [string, [number, string][]] => [name, [[v, `${v}`]]]));
/** A list in order with the places of its middle marked. */
const sorted = (list: (number | string)[], mark: number[]) => numbers(list.map(String), (_, i) => mark.includes(i), Math.min(12, list.length));
const mid = (list: (number | string)[]) => sorted(list, list.length % 2 ? [(list.length - 1) / 2] : [list.length / 2 - 1, list.length / 2]);
/** A frequency table as columns. */
const table = (xs: number[], fs: number[]) => cols(...xs.map((x, i): [string, number] => [`${x}`, fs[i]]));
const heights = [160, 162, 164, 166, 168];
const students = [12, 15, 24, 13];
/** Regression lines on one plan, meeting at the means. */
const lines = (
  list: [(x: number) => number, string][],
  meet: [number, number, string],
  box: { from: number; to: number; low: number; high: number },
) => graph("Two lines of regression crossing at the point of means.", { ...box, curves: list.map(([f, says]) => ({ f, says })), dots: [meet] });
const points = (alt: string, list: [number, number][], f: (x: number) => number, box: { from: number; to: number; low: number; high: number }) =>
  graph(alt, { ...box, curves: [{ f, says: "" }], dots: list.map(([x, y]): [number, number, string] => [x, y, ""]) });

/** NDA Statistics. From /notes/nda-maths/statistics and the past questions. */
export const NDA_STATISTICS = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Statistics", slug: "nda-statistics" },
  [
    {
      title: "The mean and its total",
      goal: "Work with totals: one value changes, groups join, values leave.",
      recall: [
        ask("Mean", "What is the mean of 4, 8 and 12?", "8.", undefined, after(level([["a", 4], ["b", 8], ["c", 12]]))),
        ask("Back to the total", "The mean of 5 numbers is 12. What is their total?", "60.", undefined, after(level([["", 12], ["", 12], ["", 12], ["", 12], ["", 12]]))),
      ],
      basic: [
        ask("One value changes", "The mean of 10 numbers is 20. One 15 is changed to 25. New mean?", "21. The total went up by 10.", undefined, after(cols(["old total", 200], ["new total", 210]))),
        idea("Mean and total", r`\bar x = \frac{\text{total}}{n} \qquad M_{\text{new}} = M + \frac{y - x}{n}`, ["Total = mean × count.", "Replace x by y: the total moves by y − x.", "Only one value changed, so divide that change by n."], level([["10", 10], ["20", 20], ["30", 30], ["20", 20]])),
        q("cbf1c180-cfdc-4b8d-87ef-62c1e2c5ae67", { trap: "The mean falls: 83 was too big. Take 30 ÷ 100 away, not add it." }, after(cols(["read total", 4000], ["true total", 3970]))),
        q("2edc3844-7df9-457b-80f0-8f8ca92b9f08", { faster: r`Try 1, 3 and replace 3 by k: mean $\frac{1+k}{2}$. Only the last option gives it.` }),
        q("b97d7058-a71c-4b2f-9bba-e154e4701f8c", { trap: "A wrong tens digit is an error of 50, not of 5.", faster: r`$80 - 30 = 50$ too much, shared by 15 values: $\frac{10}{3}$.` }, after(cols(["read", 80], ["true", 30]))),
      ],
      build: [
        ask("Two groups", "10 students average 40 and 30 students average 60. The average of all 40?", "55, nearer the bigger group.", undefined, after(cross(["10 students", 40], 55, ["30 students", 60]))),
        idea("Combined mean", r`M = \frac{n_1M_1 + n_2M_2}{n_1 + n_2}`, ["Add the totals, then divide by all.", "The answer lies nearer the bigger group.", r`Back again: $n_1 : n_2 = (M_2 - M) : (M - M_1)$.`], cross(["10", 40], 55, ["30", 60])),
        q("3a7157ca-3112-435a-ab01-cd87f10d6d48", after(cross(["4 numbers", 15], 13.2, ["6 numbers", 12]))),
        q("3e6f5ab4-e1d6-4112-b4b3-f05f130f658c", { faster: "Boys : girls = (60 − 55) : (70 − 60) = 1 : 2, so 50 boys." }, after(cross(["girls", 55], 60, ["boys", 70]))),
        q("0c7e6435-f6df-43ea-801c-f50ca3262b76", { trap: "In NDA practice, 32 in 100 chose 68. Use totals: 7200 − 5250, over 30." }, after(cross(["70 boys", 75], 72, ["30 girls", 65]))),
        q("714f97f2-5fd3-47cb-bf90-32d8dce986e0", { faster: "Men : women = (25 − 21) : (26 − 25) = 4 : 1." }, after(cross(["women", 21], 25, ["men", 26]))),
      ],
      exam: [
        q("78e0ac87-d443-49ae-860b-09a2a4185027", { faster: "Total falls from 900 to 650. The two share 250." }, after(cols(["12 values", 900], ["10 left", 650], ["2 gone", 250]))),
        q("93168259-096e-499b-95f8-37cd3a7e1993", { trap: "40 and 35 are both above 33, so the middle value does not move." }, after(numberLine(30, 42, [33, "median"], [35, "true"], [40, "read"]))),
        challenge("16c3ab0f-0c48-4033-8dc3-65f82286c981", { faster: "Try the options: with 34 students the total is 2584, and 2584 ÷ 34 = 76.", trap: "The two zeros still count as students." }, after(columns(["class", [[1000, "100s"], [1584, "rest"]]]))),
      ],
      close: [
        wrong("Averaging the averages", "Groups average 40 and 60, so all average 50", "Weigh by size: 10 at 40 and 30 at 60 give 55.", cross(["10", 40], 55, ["30", 60])),
        recap("Total = mean × count.", "One change: shift the mean by change ÷ n.", "Groups: add totals, then divide.", "Values leave: change the count too."),
        ...homework("3c2e5644-ae19-407e-85ac-cdcb3b23fa5e", "467e7a5f-1370-4ee4-bdf1-a7e11a58df06", "7b22e8d7-d22f-431c-b168-aa0970b528d5", "618e67e3-6b15-4a67-875b-d9bd302d000b", "17a3d080-04b0-4cfc-8d92-225e277dbdbe", "0f0d062e-a94e-4d04-876c-285000ee5b5f"),
      ],
    },
    {
      title: "Deviations and special means",
      goal: "Use gaps from a point, and find means of squares and of binomial weights.",
      recall: [
        ask("Evenly spaced", "What is the mean of 1, 2, 3, ..., 9?", "5, the middle one.", undefined, after(numberLine(1, 9, [5, "mean"]))),
        ask("A sum to know", "What is 1 + 2 + ... + 10?", "10 × 11 ÷ 2 = 55.", undefined, after(cols(["1", 1], ["2", 2], ["3", 3], ["4", 4], ["5", 5], ["6", 6], ["7", 7], ["8", 8], ["9", 9], ["10", 10]))),
      ],
      basic: [
        ask("Above and below", "For 2, 4, 9 add up the gaps from the mean, with signs.", "Mean 5: −3, −1, +4. The sum is 0.", undefined, after(gaps([2, 4, 9]))),
        idea("Gaps from any point", r`\sum (x_i - a) = n(\bar x - a)`, ["About the mean the signed gaps add to 0.", "About another point a the sum is n times (mean − a).", "Two points give two equations."], gaps([2, 4, 9], 4, "a =")),
        q("3171e286-3c18-4150-ad3f-ec3140b2a263", after(gaps([2, 4, 9], 4, "median"))),
        q("2c209a5a-5b0f-45b1-ab9f-7a6edcfe5b1f", { faster: "Moving the point by 1 changes the sum by n. It changed by 100." }, after(gaps([2.5, 3.5], 3, "mean"))),
        q("1d21177e-685f-4298-8ea1-c6f4206f7ceb", { trap: "p − q is 10n, so (10n)² = 10000 and n = 10." }),
        q("f7593f5b-8e03-4d43-bc09-647939748d9d", { faster: "The point moved by 8 and the sum by 160, so n = 20 and mean = 100 − 1." }, after(numberLine(90, 102, [92, "sum 140"], [99, "mean 99"]))),
      ],
      build: [
        ask("Mean of squares", "What is the mean of 1², 2², 3²?", r`$\frac{14}{3}$.`, undefined, after(cols(["1²", 1], ["2²", 4], ["3²", 9]))),
        idea("Squares of 1 to n", r`\frac{1^2 + \cdots + n^2}{n} = \frac{(n+1)(2n+1)}{6}`, ["The squares of 1 to n have this mean.", "For squares from 8 to 15: take the sum to 15, less the sum to 7."], cols(["1²", 1], ["2²", 4], ["3²", 9], ["4²", 16], ["5²", 25])),
        q("4bd4c8d9-c625-4b44-b09e-da16e52b7b49", { faster: "Sum to 15 is 1240, to 7 is 140. 1100 ÷ 8 = 137.5." }, after(cols(["8²", 64], ["9²", 81], ["10²", 100], ["11²", 121], ["12²", 144], ["13²", 169], ["14²", 196], ["15²", 225]))),
        q("599b1022-193e-44f0-9c08-3d0774b8b0c1", { faster: "Try 19: 20 × 39 ÷ 6 = 130." }),
        q("09bde199-d0e5-4d84-9bf3-48d5e340d94a", { trap: "In NDA practice, 48 in 100 chose x̄ + 2n. The added 2, 4, ..., 2n average n + 1." }, after(cols(["2", 2], ["4", 4], ["6", 6], ["8", 8], ["10", 10]))),
      ],
      exam: [
        q("35bc2890-c38f-4951-b4f6-5aba809b9656", { faster: "The weights read the same both ways, so the mean is the middle, 5.5." }, table([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], [1, 9, 36, 84, 126, 126, 84, 36, 9, 1])),
        q("aa491052-4ceb-4d47-b4ee-00e78d0dc264", { faster: "Try x = 3: three 4s and two 9s have mean 30 ÷ 5 = 6." }, after(table([4, 9], [3, 2]))),
        challenge("1cd7d383-10a6-4823-998a-e1c6c2ab6ef0", { faster: "The ratio is 2(2n+1) ÷ 3(n+1). Try 27: 110 ÷ 84 = 55 ÷ 42." }),
      ],
      close: [
        wrong("Adding every 2i", r`New mean of $x_i + 2i$ is $\bar x + 2n$`, r`Add the mean of 2, 4, ..., 2n: $\bar x + n + 1$.`, cols(["2", 2], ["4", 4], ["6", 6], ["8", 8])),
        recap("Signed gaps from the mean add to 0.", "Gaps from a: n × (mean − a).", "Squares: (n+1)(2n+1) ÷ 6.", "Same weights both ways: mean is the middle."),
        ...homework("6ac77c44-d86d-4fe0-9482-006be4008514", "28c1b7f9-8cf0-4e54-96ae-acea8a9c956f", "0d11efcc-df24-4ae7-b77f-f4e94bd87f83", "add426b9-d91d-4105-a690-a9b2df715e33", "186a2af2-d9a7-4ef2-9276-6383a427bd13"),
      ],
    },
    {
      title: "Median and mode",
      goal: "Find the middle value and the commonest value, from lists, tables and classes.",
      recall: [
        ask("Middle", "7, 2, 9, 4, 6. Which is in the middle?", "6, after putting them in order.", undefined, after(mid([2, 4, 6, 7, 9]))),
        ask("Commonest", "2, 3, 3, 5, 7. Which value comes most often?", "3.", undefined, after(balls(["2", 1], ["3", 2], ["5", 1], ["7", 1]))),
      ],
      basic: [
        ask("Two middles", "What is the median of 1, 2, 3, 4?", "2.5, halfway between 2 and 3.", undefined, after(mid([1, 2, 3, 4]))),
        idea("Median and mode", r`n \text{ odd: the } \tfrac{n+1}{2}\text{th value}`, ["Sort first. Always.", "Even count: average the two middle values.", "Mode: the value seen most often.", "Far values do not move the median."], mid([1, 3, 3, 4, 8])),
        q("0fbb3130-9810-4d11-92d0-80cf829089d7", { trap: "Sort first: −4.8 is the smallest and 12.7 the largest." }, after(mid([-4.8, 0, 2.3, 3.5, 3.9, 4.6, 5.2, 6.1, 7.6, 8.2, 9.3, 12.7]))),
        q("acc99b4d-2156-42c9-8022-f74dda5d530a", { trap: "Sort each set of five before taking its middle." }, after(sorted([-1, 1, 3, 4, 8, 9, 11, 12, 17, 19], [2, 7]))),
        q("8de1abbb-6597-407a-855d-bc6c986ee3b1", { faster: "10, 12, 13, 15 each come twice. x must make 15 come three times." }, after(table([10, 12, 13, 15], [2, 2, 2, 3]))),
      ],
      build: [
        ask("From a table", "Value 1 comes 2 times, value 2 five times, value 3 once. Median?", "8 values: the 4th and 5th are both 2.", undefined, after(table([1, 2, 3], [2, 5, 1]))),
        idea("Median from a table", r`N = \sum f`, ["Add the frequencies one by one.", "Stop where the running total passes N ÷ 2.", "The answer is the value there, not its frequency."], table([1, 2, 3, 5], [4, 6, 9, 7])),
        q("5d585188-bab2-476a-9078-e54725e8cdd5", { faster: "Running totals: 4, 37, 113. Half of 198 falls in the third." }, after(table([1, 2, 3, 4, 5, 6, 7], [4, 33, 76, 50, 26, 8, 1]))),
        q("b76c9357-8996-452e-8c32-7ed039ec57f5", after(table([1, 2, 3, 5], [4, 6, 9, 7]))),
        q("32f6cd31-d333-467e-a725-a2eb0cba5e32", { trap: "1 comes 4 times. The mode is 1, not the number of times." }, after(table([1, 2, 4, 5, 6], [4, 2, 2, 1, 1]))),
      ],
      exam: [
        idea("Median of classes", r`M = L + \frac{\frac N2 - F}{f}\,h`, ["F is the total before the median class.", "f and h belong to the median class.", "A less than ogive shows the median at half of N."], ogive([0, 10, 20, 30, 40], [4, 8, 6, 2])),
        q("c6b462dc-0b2d-42f9-bbb1-b99943be1bb2", after(ogive([0, 10, 20, 30, 40], [4, 8, 6, 2]))),
        q("2ed4b11a-5141-42fd-b721-9f8e4c1460c0", { faster: "Take 5P = 4Q = R ÷ 2 = 20: P = 4, Q = 5, R = 40." }, after(cols(["P", 4], ["Q", 5], ["R", 40]))),
        challenge("ebb35f72-bde8-4f18-adaa-959951947340", { faster: "Put x = 1: 1, 1, 3, 4, 11 has mean 4, mode 1, median 3." }, after(spread(["x = 1", [1, 1, 3, 4, 11]]))),
      ],
      close: [
        wrong("Reading without sorting", "Median of 7, 2, 9, 4, 6 is 9", "Sort: 2, 4, 6, 7, 9. Median 6.", mid([2, 4, 6, 7, 9])),
        recap("Sort, then take the middle.", "Table: use running totals.", "Mode is a value, not a count.", "Classes: M = L + (N/2 − F) h ÷ f."),
        ...homework("413cd1b5-3401-4f07-ad7c-8da6e0da2f20", "24adc4be-c86a-4838-ada6-9aa3f53d34e5", "50157ec3-2f8e-4dad-95ee-a1c9672a687a", "12feae64-5957-42c9-84f2-74d323f8b6ec", "093dcc63-91fc-4b27-9431-75a4022bec86"),
      ],
    },
    {
      title: "Geometric and harmonic means",
      goal: "Use GM for products and HM for rates.",
      recall: [
        ask("Geometric", "What is the geometric mean of 4 and 9?", "√36 = 6.", undefined, after(cols(["4", 4], ["GM", 6], ["9", 9]))),
        ask("Reciprocals", "Find the average of 1/2 and 1/4.", "3/8.", undefined, after(cols(["1/2", 0.5], ["avg", 0.375], ["1/4", 0.25]))),
      ],
      basic: [
        ask("Flip and average", "What is the harmonic mean of 2 and 6?", "3: average 1/2 and 1/6, then flip.", undefined, after(cols(["2", 2], ["HM", 3], ["GM", 3.46], ["AM", 4], ["6", 6]))),
        idea("Three means", r`\text{GM} = \sqrt[n]{x_1x_2\cdots x_n}, \quad \text{HM} = \frac{n}{\sum \frac1{x_i}}`, ["AM ≥ GM ≥ HM for positive numbers.", "Two numbers: GM² = AM × HM.", "Zero or negative values spoil GM."], cols(["2", 2], ["HM", 3], ["GM", 3.46], ["AM", 4], ["6", 6])),
        q("41e2bc36-920e-4789-8104-b12a27ec0d26", { faster: "A GP with an odd count of positive terms has its GM in the middle." }, after(cols(["2", 2], ["4", 4], ["8", 8], ["16", 16], ["32", 32]))),
        q("0e6d6566-9ec8-41a1-b7e8-15ff0ddb56a2", { trap: "There are n + 1 terms, with powers 0 to n. Their average power is n ÷ 2." }),
        q("3c181502-5d9d-48e8-b19d-c3d58738909f", { faster: "1/48 sits midway: 1/x = 2/48 − 1/60 = 1/40." }, after(cols(["x", 40], ["HM", 48], ["60", 60]))),
        q("319f7726-9981-4f36-93a2-1055cd03faad", { trap: "The 3 is taken once. Only the 10 is raised to the 4th power." }),
      ],
      build: [
        ask("There and back", "60 km at 30 km/h, then 60 km back at 60 km/h. Average speed?", "40 km/h: 120 km in 3 hours.", undefined, after(cols(["out h", 2], ["back h", 1]))),
        idea("Average speed and price", r`\text{average speed} = \frac{\text{total distance}}{\text{total time}}`, ["Equal distances: average speed is the HM of the speeds.", "Equal money spent: average price is the HM of the prices.", "Unequal distances: go back to total ÷ total."], cols(["30 km/h", 30], ["HM 40", 40], ["60 km/h", 60])),
        q("41fe43eb-d3b3-4836-99f3-cb67725680e8", { trap: "5 km and 15 km are not equal, so the plain HM of 30 and 45 is wrong." }, after(cols(["5 km, min", 10], ["15 km, min", 20]))),
        q("6214b04e-0782-4e60-b9bf-0408eff0cf70", { faster: r`Equal distances: $\frac{2 \times 3v \times 2v}{3v + 2v}$.` }, after(cols(["2v", 2], ["HM 2.4v", 2.4], ["3v", 3]))),
        q("54703ec3-c779-48f3-9799-a03c8cf2dd59", { trap: "The plain average 225 is for equal litres, not equal money." }, after(cols(["150", 150], ["200", 200], ["250", 250], ["300", 300]))),
      ],
      exam: [
        q("8e808b55-035c-4c4c-8946-783f5326f3ad", { faster: "Try n = 1: H = 1, so n ÷ H = 1. Only the second option gives 1." }, after(cols(["1", 1], ["1/2", 0.5], ["1/4", 0.25], ["1/8", 0.125]))),
        q("124bfbd7-5ed9-42e7-a78a-a63ad3e7059c", { trap: "In NDA practice, 31 in 100 averaged G₁ and G₂. Average their logs instead." }),
        challenge("87b78a01-b7cd-4eda-a8a8-1248bd381cf8", { faster: "The HM is below the plain mean, 912 ÷ 5 = 182.4. Only one option is." }, table([3, 4, 5, 6, 7], [120, 210, 252, 210, 120])),
      ],
      close: [
        wrong("Plain average of speeds", "30 km/h out, 60 km/h back: average 45", "Total distance ÷ total time gives 40 km/h.", cols(["30", 30], ["true 40", 40], ["60", 60])),
        recap("GM: n-th root of the product.", "HM: n over the sum of reciprocals.", "Equal distance or equal money: use HM.", "AM ≥ GM ≥ HM."),
        ...homework("ed9f0c08-f7eb-48e0-b1d2-4ca871a8c474", "3b5f1cd5-e739-463f-8fad-c0beb25edb12", "19d8e5ae-628a-461b-a246-45c6fa4c88a3", "b0f4ba83-66ac-4c38-9a1f-a422012ddb59", "6a7469fb-d26c-426f-8e7b-d8a010f05717", "44f9500d-fc01-40a7-acbd-b138f4ba007c"),
      ],
    },
    {
      title: "Pie charts and histograms",
      goal: "Turn counts into angles, and read a table of classes.",
      recall: [
        ask("A quarter", "What angle is 25% of a circle?", "90°.", undefined, after(pie(["25%", 25], ["rest", 75]))),
        ask("Class mark", "What is the middle of the class 10–20?", "15.", undefined, after(numberLine(10, 20, [15, "middle"]))),
      ],
      basic: [
        ask("Share to angle", "A class of 90 has 30 students in Arts. What angle do they get?", "120°.", undefined, after(pie(["Arts", 30], ["others", 60]))),
        idea("Pie chart", r`\theta = \frac{f}{N} \times 360^\circ`, ["The whole circle is the whole group.", "1% of the group is 3.6°.", "All the angles add to 360°."], pie(["a", 40], ["b", 35], ["c", 25])),
        q("51e4c26b-c47a-4d5d-9da0-d72872c6292d", after(pie(["first class", 20], ["others", 80]))),
        q("062489f5-cc4b-4b4b-b070-5caa47803525", { trap: "40% is not 40°. Multiply by 3.6." }, after(pie(["second", 40], ["others", 60]))),
        q("ffa91ba1-c4ab-45e0-b6ab-cd24c91267ad", { faster: "150 people make 360°, so each one is 2.4°." }, after(pie(["Science", 30], ["Arts", 70], ["Commerce", 50]))),
        q("0e56a091-ec3e-4ddd-8b3c-68b58018ae62", { faster: "Set each equal to 18: p, q, r, s = 2, 6, 9, 3. Sum 20 makes 360°." }, after(pie(["p", 2], ["q", 6], ["r", 9], ["s", 3]))),
      ],
      build: [
        ask("Two circles", "One family spends twice as much. Twice the radius?", "No. Twice the area means √2 times the radius.", undefined, after(cols(["area", 2], ["radius", 1.41]))),
        q("67d87dff-de71-4e09-817d-4dbdb1c2d6ad", { trap: "Areas follow totals, so radii follow their square roots." }, after(cols(["total A", 10000], ["total B", 8100]))),
        idea("Histogram", r`\text{height} = \frac{\text{frequency}}{\text{class width}}`, ["Bars touch: the classes join up.", "The area of a bar shows the frequency.", "Equal widths: height goes with frequency.", "Mode of classes: L + (f₁ − f₀) h ÷ (2f₁ − f₀ − f₂)."], histogram([0, 10, 20, 30, 40], [4, 8, 6, 2])),
        q("d8cb68fd-9555-48d0-b0ff-7a05b3e947d0", after(histogram([0, 10, 20, 30, 40], [4, 8, 6, 2]))),
        q("d39eea5a-11b8-4869-90b4-c0dce6660248", { faster: "Marks are 5 apart, so each class runs 2.5 on each side of its mark." }, after(numberLine(2.5, 12.5, [5, "mark"], [7.5, "limit"], [10, "mark"]))),
      ],
      exam: [
        q("7f58e430-6a96-43d1-bd03-3bc7c44d5e26", { trap: "165 is halfway through 164–166, so take 12 of its 24." }, histogram(heights, students, { mark: 2 })),
        q("720b1f0e-74e4-4d0b-ae88-3901d51119b3", { faster: "Half of 64 is 32. That is 5 into the class of 24: 164 + 5/12." }, after(ogive(heights, students))),
        challenge("2f577966-fbc9-4330-bcdd-8329ff2dcdf9", { trap: "The mode is inside 164–166, leaning to the bigger neighbour, 162–164." }, histogram(heights, students, { mark: 2 })),
      ],
      close: [
        wrong("Radius from total", "Total doubles, so the radius doubles", "The area doubles, so the radius grows √2 times.", cols(["area", 2], ["radius", 1.41])),
        recap("Angle = share × 360°.", "Radii go as square roots of totals.", "Histogram: area shows frequency.", "Mode class: f₁, with f₀ before and f₂ after."),
        ...homework("a39658a3-27e0-47ff-adf8-c2ce37c30b48", "046e7171-1b3e-46af-9d76-b668bc7185ae", "90f0b1af-627a-4930-8616-c59c9a76667e", "aa745815-bb6f-4d0b-a273-7939ba8ebaa3"),
      ],
    },
    {
      title: "Mean deviation and variance",
      goal: "Measure spread, and find missing values from the mean and variance.",
      recall: [
        ask("Distances", "How far are 2, 4 and 9 from their mean?", "3, 1 and 4.", undefined, after(gaps([2, 4, 9]))),
        ask("Squares first", "What is the mean of the squares of 1, 2, 3?", r`$\frac{14}{3}$.`, undefined, after(cols(["1", 1], ["4", 4], ["9", 9]))),
      ],
      basic: [
        ask("Average distance", "What is the mean deviation of 2, 4, 9 about the mean?", r`$\frac83$.`, undefined, after(gaps([2, 4, 9]))),
        idea("Mean deviation", r`\text{MD} = \frac1n \sum |x_i - A|`, ["Take each distance without sign.", "It is least when A is the median.", "Coefficient of MD = MD ÷ mean."], gaps([2, 4, 9], 4, "median")),
        q("20f73222-eb92-4483-ae18-494bfde621ec", after(gaps([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]))),
        q("e5908a03-a59f-42bf-9bfe-1a8e0644ced3", { faster: "Twice the first 10 numbers, so twice their 2.5." }, after(spread(["1..10", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]], ["evens", [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]]))),
        q("c1e8b916-adb4-4fe2-95e8-00d78bf55d0a", { trap: "The coefficient is 6.6 ÷ 30, not 6.6." }, after(gaps([21, 34, 23, 39, 26, 37, 40, 20, 33, 27]))),
      ],
      build: [
        idea("Variance and SD", r`\sigma^2 = \frac{\sum x^2}{n} - \bar x^2, \qquad \sigma = \sqrt{\sigma^2}`, ["Mean of the squares minus square of the mean.", "SD has the same unit as the data.", "Coefficient of variation = SD ÷ mean × 100."], gaps([2, 4, 9])),
        q("dce15c09-9f56-43af-b675-a154d1cba3e9", after(cols(["mean of x²", 154], ["x̄²", 121], ["variance", 33]))),
        q("180027af-b87e-478d-93a1-0b1d4e271cd3", { trap: "The variance is 16. The SD is 4." }, after(cols(["mean of x²", 1616], ["x̄²", 1600]))),
        q("5a5a2d6e-d331-4128-946e-c83be5d4c71c", { faster: r`Mean 2, variance $20 - 4 = 16$, so CV is $\frac42$, or 200%.` }),
        q("63774104-3cc1-45eb-94ff-271a1bd5b6d0", { trap: "5000 is about 50, not about the mean. Take off 10 × 10²." }, after(numberLine(40, 70, [50, "a"], [60, "mean"]))),
      ],
      exam: [
        q("10a8853a-ad59-462c-96b2-8b6359ede381", { faster: "The pair adds to 23. Its squared gaps from 14 must make 17: 10 and 13." }, after(gaps([10, 11, 13, 16, 20]))),
        q("951ee8a8-cb20-4985-a888-810d399f73c4", { faster: "Try 7: mean 4, squares of gaps 4, 4, 0, 1, 9 make 18." }, after(gaps([2, 2, 4, 5, 7]))),
        q("4d9fd336-7005-4696-961b-2f501caff0c9", { faster: "The pair adds to 22 − 9 = 13. Only 9 and 4 do." }, after(gaps([1, 2, 4, 6, 9]))),
        challenge("d7b57a0a-06a6-468c-9937-4f4a802ef94c", { faster: "One value is below 9 and two are not, so its gap is half of all the gaps: 3." }, after(gaps([6, 10, 11]))),
      ],
      close: [
        wrong("Forgetting the square root", r`$\sigma = 16$ from mean of squares 1616 and mean 40`, r`16 is the variance. $\sigma = 4$.`, cols(["variance", 16], ["SD", 4])),
        recap("MD: average distance.", "Variance: mean of squares − square of mean.", "Missing values: sum first, then squares.", "MD is least about the median."),
        ...homework("a57a8209-3c3e-4576-9ee5-3748a7a8974e", "eb29d471-bfee-4f35-970d-1832440b9fd2", "65867660-2a97-4b50-8e85-577c7b1e95df", "2a327f1d-60a2-4684-bbb7-dee0c1e8564d", "937d2d6e-9746-4884-a1bb-4adbc0d9bcb6", "39dfa4a0-ff45-4bb1-b941-9e1c5d106259"),
      ],
    },
    {
      title: "Shift, scale and CV",
      goal: "See what adding or multiplying does to mean, SD and variance.",
      recall: [
        ask("Shift", "Mean of 1, 2, 3? Of 11, 12, 13?", "2 and 12.", undefined, after(spread(["x", [1, 2, 3]], ["x + 10", [11, 12, 13]]))),
        ask("Stretch", "Which is more spread out: 1, 2, 3 or 3, 6, 9?", "3, 6, 9: three times as wide.", undefined, after(spread(["x", [1, 2, 3]], ["3x", [3, 6, 9]]))),
      ],
      basic: [
        ask("Grace marks", "Every student gets 10 extra marks. Does the spread change?", "No. All move together.", undefined, after(spread(["old", [30, 40, 50]], ["+10", [40, 50, 60]]))),
        idea("The rule", r`y = ax + b:\quad \bar y = a\bar x + b,\; \sigma_y = |a|\sigma_x`, ["Adding b moves the mean, not the spread.", "Multiplying by a scales both.", r`Variance is multiplied by $a^2$.`], spread(["x", [2, 4, 6]], ["2x+1", [5, 9, 13]])),
        q("3c78f872-e6b2-47cf-934a-9a2641591890", { trap: "Adding 20 does not change the SD." }, after(spread(["x", [40, 50, 60]], ["x+20", [60, 70, 80]]))),
        q("33af29b2-fa37-43b9-a861-deb85008bbf4", after(spread(["x", [1, 2, 3]], ["5x", [5, 10, 15]]))),
        q("2ee49e4c-5435-4a67-b069-c45e36f23970", { faster: "Ignore the +5. Divide 10 by 20." }),
      ],
      build: [
        q("4c3d0c77-5e51-4d90-a345-3a898c1111b8", { trap: "The −7 does nothing to variance. The 2 counts as 4." }),
        q("2a0a35e3-033c-4dff-a412-f77008e0c468", { trap: "Subtracting 5 moves the mean only, not the SD." }),
        q("e553be1c-0cf6-45fa-ad0c-192076c6cf97", after(spread(["x", [1, 2, 3]], ["x+10", [11, 12, 13]], ["2x", [2, 4, 6]]))),
        q("bf7f24ed-b743-4deb-a824-6922d42d1c5b"),
      ],
      exam: [
        idea("Coefficient of variation", r`\text{CV} = \frac{\sigma}{\bar x} \times 100\%`, ["It has no unit, so any two sets can be compared.", "A higher CV means less consistent.", "Adding a constant changes the CV; multiplying by a positive one does not."], spread(["A", [8, 10, 12]], ["B", [28, 30, 32]])),
        q("1cd9067c-d831-4efb-aca8-842e1a55d855", { trap: "Adding 5 lifts the mean to 10. SD stays 2." }, after(spread(["old", [3, 7]], ["+5", [8, 12]]))),
        q("e216a45f-d881-4f2c-948c-be9f7ec69f60", { trap: "45 is the SD. The variance is 45²." }),
        q("278cb8c1-fe40-4451-bcd0-e689922af73c", { faster: "Compare SD ÷ mean: Biology 16/36 is the biggest." }, after(cols(["Maths", 37.5], ["Phy", 42.9], ["Chem", 36.8], ["Bio", 44.4]))),
        challenge("7f1de98c-ef2f-47e9-87a0-c1f864e2fc30", { trap: "A bigger variance does not mean a bigger CV.", faster: "CV of X is √2/4 = 0.354, of Y is √3/5 = 0.346." }, after(cols(["CV of X", 35.4], ["CV of Y", 34.6]))),
      ],
      close: [
        wrong("Shifting the SD", r`Add 5 to all: SD goes from 2 to 7`, "Adding moves the data but keeps the SD at 2.", spread(["x", [3, 7]], ["x+5", [8, 12]])),
        recap("Shift: mean moves, spread stays.", "Scale: SD × |a|, variance × a².", "CV = SD ÷ mean × 100.", "Higher CV: more variable."),
        ...homework("4db3d610-e6a9-4dcd-86dc-a50286698312", "fb039a72-6921-4a0e-a538-ca2081c72135", "8bfd5227-8c87-4cab-b653-4b830cf098b2", "206021eb-0582-4e76-9e6d-48b3a0bca4cc", "5a82253f-99a8-4cf7-842c-c846a80efa9b", "a27627a3-e16f-42f9-9c65-2b7ee5274f09"),
      ],
    },
    {
      title: "Correlation and regression",
      goal: "Read r, and use two regression lines to find means, slopes and r.",
      recall: [
        ask("Slope", "What is the slope of 3x − 4y + 8 = 0?", "3/4.", undefined, after(graph("The line 3x - 4y + 8 = 0.", { from: -4, to: 4, low: -2, high: 6, curves: [{ f: (x) => (3 * x + 8) / 4, says: "" }] }))),
        ask("Meeting point", "Solve x + y = 5 and x − y = 1.", "x = 3, y = 2.", undefined, after(lines([[(x) => 5 - x, ""], [(x) => x - 1, ""]], [3, 2, "(3, 2)"], { from: 0, to: 5, low: -1, high: 5 }))),
      ],
      basic: [
        ask("Up or down?", "Hotter days, fewer woollens sold. Is the link positive or negative?", "Negative.", undefined, after(points("Dots falling as x rises.", [[1, 9], [2, 8], [3, 6], [4, 5], [5, 3], [6, 2]], (x) => 10.7 - 1.45 * x, { from: 0, to: 7, low: 0, high: 11 }))),
        idea("Correlation r", r`-1 \le r \le 1, \qquad r_{(aX+b,\,cY+d)} = \pm r`, ["r shows how close the points are to a line.", "Shifting or a positive scale leaves r alone.", "One negative multiplier flips its sign."], points("Dots rising close to a line.", [[1, 2], [2, 3], [3, 5], [4, 5], [5, 7], [6, 8]], (x) => 0.6 + 1.2 * x, { from: 0, to: 7, low: 0, high: 10 })),
        q("4d378f28-d1a6-4a6e-879b-23b9ad50c29c"),
        q("8d536492-e15a-4d3f-b9ad-e6d295c95b19", { trap: "Only the −3 changes the sign. The sizes 3 do not matter." }),
        q("03263559-0466-4062-b7fb-03d288734b57", after(points("Every couple grows 25 years older: the dots move together.", [[25, 22], [30, 29], [35, 31], [40, 36]], (x) => 0.88 * x + 1, { from: 20, to: 45, low: 18, high: 42 }))),
      ],
      build: [
        idea("Two regression lines", r`b_{yx}\,b_{xy} = r^2, \qquad b_{yx} = r\frac{\sigma_y}{\sigma_x}`, ["Both lines pass through the means.", "Both slopes have the sign of r.", "The pairing with product at most 1 is the right one.", "From data: slope of y on x = Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)²."], lines([[(x) => 0.5 * x + 1, ""], [(x) => 2 * x - 2, ""]], [2, 2, "means"], { from: 0, to: 4, low: -1, high: 5 })),
        q("ee90bc82-87ec-49ef-b08a-4f2d69bb6ddd", { faster: "0.8 × 5 ÷ 4 = 1." }),
        q("bee0b30b-51b4-4f98-a8e9-4c1fb27a1a02", { trap: "Both slopes are negative, so r is negative." }),
        q("356de9fd-15b2-4807-b4d9-3cf8156095e2", { faster: "The line passes through (65, 67). Only one option does." }),
        q("3ecd76f9-6d6f-4f0e-961d-ab71df406372", { faster: "Put (13, 17) in both lines: both hold." }, after(lines([[(x) => (4 * x + 33) / 5, ""], [(x) => (20 * x - 107) / 9, ""]], [13, 17, "(13, 17)"], { from: 8, to: 18, low: 8, high: 24 }))),
      ],
      exam: [
        q("f66da34b-cfd2-46ff-81bf-e42803f0c285", after(graph("With r zero the lines are x = mean and y = mean, at right angles.", { from: 0, to: 6, low: 0, high: 6, curves: [], level: [3], upright: [3], dots: [[3, 3, "means"]] }))),
        q("aec23a99-c901-4c50-a672-211c0d8da55d", { trap: "Test the pairing: one choice gives product 7/6, too big." }, after(lines([[(x) => (2 * x + 8) / 7, ""], [(x) => (x + 4) / 3, ""]], [-4, 0, ""], { from: -6, to: 6, low: -2, high: 4 }))),
        q("c0cb9af2-ecd0-4b1e-9923-352874cbbb49", { trap: "Both slopes are negative, so take the minus sign of the root." }),
        challenge("f7d1eaf3-d56c-49a7-87d6-020f96740472", { faster: "3x + 2y = 25 holds only for x = 35/9, y = 20/3. Both slopes are negative, so r < 0." }),
      ],
      close: [
        wrong("Picking slopes blindly", "Read the y on x slope from whichever line comes first", "Try both pairings. Keep the one with product at most 1.", lines([[(x) => 0.5 * x + 1, ""], [(x) => 2 * x - 2, ""]], [2, 2, ""], { from: 0, to: 4, low: -1, high: 5 })),
        recap("r lies from −1 to 1.", "Shifts leave r alone.", "Lines meet at the means.", "r² = product of the two slopes."),
        ...homework("9c535309-bef3-46e8-beef-c3ecadc5c5d2", "f5c1625a-96b2-467b-952c-3b40e9559367", "ad5ba248-7a00-4eee-b4d7-24e06654b6dd", "a6fa2083-7fa7-498e-9eef-01ca57031e07", "ea8667cf-6c05-493b-b711-0a33e807d500", "81b73d8a-5776-49fc-9bc6-32e377566d5c"),
      ],
    },
  ],
);
