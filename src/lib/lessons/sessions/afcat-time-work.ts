import type { LessonPicture } from "../types";
import { areas, tank } from "../figures";
import { bars, split, withAnswer } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
const after = (picture: LessonPicture) => withAnswer(picture);

/** The whole job as one bar, cut into who did what. */
const job = (name: string, ...parts: [number, string][]) => bars(split(name, ...parts));
/** Each worker's units in a day, one box a unit. */
const rates = (...rows: [string, number][]) =>
  bars(...rows.map(([name, n]): [string, [number, string][]] => [`${name}: ${n} a day`, n <= 14 && Number.isInteger(n) ? Array.from({ length: n }, (): [number, string] => [1, ""]) : [[n, ""]]]));
/** The days each needs, one bar each. */
const days = (...rows: [string, number][]) => bars(...rows.map(([name, n]): [string, [number, string][]] => [name, [[n, `${n}`]]]));
/** Workers × days: the job is the area. */
const teams = (...list: [men: number, days: number, who?: string, inside?: string][]) =>
  areas(list.map(([men, d, who = "men", inside]): [string, number, number, string, string] => [inside ?? "", d, men, `${d} days`, `${men} ${who}`.trim()]));

/** AFCAT Time and Work. From /notes/afcat-maths/time-work, shortened. */
export const AFCAT_TIME_WORK = chapter(
  { exam: "AFCAT", subject: "Numerical Ability", chapter: "Time and Work", slug: "afcat-time-work" },
  [
    {
      title: "Work in one day",
      goal: "Turn days into a share of the job a day, and compare how fast people work.",
      recall: [
        ask("Share", "A cake is cut in 5 equal pieces. What part is one piece? What per cent?", r`$\frac15$, or 20%.`),
        ask("Times", "Which is bigger: 1.5 times 10, or 10 plus 50%?", "The same: 15."),
      ],
      basic: [
        ask("One part, then all", r`Asha paints $\frac15$ of a wall in 4 days. How many days for the whole wall?`, "20 days: 5 parts of 4 days.", undefined, after(job("wall", [1, "4 days"], [1, "4 days"], [1, "4 days"], [1, "4 days"], [1, "4 days"]))),
        idea("One day's work", r`T \text{ days for the job} \;\Rightarrow\; \dfrac{1}{T} \text{ a day}`, ["Take the whole job as 1, or as 100%.", "25 days: 4% a day.", "Work = rate × days."], job("job in 5 days", [1, "20%"], [1, "20%"], [1, "20%"], [1, "20%"], [1, "20%"])),
        q("04538a68-4ed2-440f-b206-62ce1bba74b6", after(job("full work", [1, "4 days"], [1, "4 days"], [1, "4 days"], [1, "4 days"], [1, "4 days"]))),
        q("4a5b80e9-a8e0-4202-bb2a-960e003423bc", after(job("full work", [40, "40%: 10 days"], [60, "60%: 15 days"]))),
        q("5e7da197-35f8-453b-8351-8c2ead4972ea", after(job("full job", [1, "10 days"], [1, "10 days"], [1, "10 days"]))),
        q("0c6ca999-796d-468d-9876-4ca8270602b9", after(job("full work", [32, "8 days: 32%"], [28, "7 days: 28%"], [40, "40% left"]))),
      ],
      build: [
        ask("Faster means fewer days", "A takes 9 days. B is 1.5 times as fast. Does B take 13.5 days or 6 days?", "6 days: 9 ÷ 1.5.", undefined, after(days(["A", 9], ["B", 6]))),
        idea("Efficiency", r`\dfrac{T_A}{T_B} = \dfrac{E_B}{E_A}`, ["Efficiency is how fast someone works.", "Twice as fast: half the days.", "50% faster: divide the days by 1.5."], days(["speed 2", 9], ["speed 3", 6])),
        q("5b7900a0-311d-459e-8e81-e91d7b04b09e", after(days(["A", 9], ["B", 6]))),
        q("37a6f347-9304-49e8-bd8d-2ae12cc772f6", after(bars(["A", [[15, "15"]]], ["B", [[15, "15"], [60, "60 more"]]]))),
        q("e17f2442-7ba1-4a35-b767-29a548a7cfe0", after(days(["A, speed 4", 15], ["B, speed 5", 12], ["C, speed 6", 10]))),
        q("dfd9f9ad-0dd3-4ed6-93a3-3e4b69fb0634", after(days(["A", 70], ["B", 40]))),
        q("f76f1b4c-8bff-438d-933e-af3aadb933aa", after(days(["B", 15], ["A", 25]))),
      ],
      exam: [
        ask("Of the rest", "A does 25%. B does 40% of what is left. How much did B do?", "30% of the job: 40% of 75%.", undefined, after(job("job", [25, "A 25%"], [30, "B 30%"], [45, "left 45%"]))),
        q("aa96bbc0-b75f-4d7c-b51c-0e5e4c2f8491", after(job("job", [25, "A 25%"], [30, "B 30%"], [45, "C 45%"]))),
        q("fc3fbe35-09a9-499d-bd3d-c8c4588103a6", after(job("job", [20, "A 20%"], [24, "B 24%"], [56, "left 56%"]))),
        q("693ca0cd-f67c-4c05-9436-0f54e6e068a2", after(job("job in 14 days", [20, "A: 6 days"], [80, "B: 8 days"]))),
        q("a75d4c13-bf27-416e-a58c-40a70c7bbfef", after(job("job", [30, "10 days at 3%"], [70, "14 days at 5%"]))),
        q("fe1932f6-6886-49f1-944c-d0dc2ddf3dbd", after(days(["C", 60], ["B", 50], ["A", 40]))),
        challenge("eb8e4aee-9ec8-4a8c-9f29-9a475fefc89d", after(days(["Virendra", 5], ["Upendra", 2]))),
      ],
      close: [
        wrong("Faster by 25% is not 25% less time", "20 days, 25% faster: 15 days", r`$20 \div 1.25 = 16$ days`, days(["before", 20], ["25% faster", 16])),
        recap("T days: 1 ÷ T of the job a day.", "Speed up, days down: divide.", "“Of the rest” is a share of what is left."),
        ...homework("3b7daacb-57b5-46f8-afe8-d067a9f26e34", "5968a89d-72b0-4f70-9ee3-a27b53242964", "a6450137-31b7-474e-89cf-b601979dce8e", "93a229f4-4e3b-4e50-b640-799f2c681a6f", "688fad06-f68a-49ad-a05e-c592fdc4cd66", "021e33dd-6fcb-40c9-8d8e-51d76e8a42ee"),
      ],
    },
    {
      title: "Working together",
      goal: "Add one day's work, never the days.",
      recall: [
        ask("LCM", "What is the LCM of 12, 24 and 36?", "72."),
        ask("One day", "A job is 24 units. Ravi takes 8 days. How many units a day?", "3 units.", undefined, after(job("24 units", ...[1, 2, 3, 4, 5, 6, 7, 8].map((): [number, string] => [3, "3"])))),
      ],
      basic: [
        ask("Guess first", "A takes 16 days, B takes 24 days. Together: 40 days, 20 days, or less than 16?", "Less than 16. Help can only make it shorter.", undefined, after(rates(["A", 3], ["B", 2], ["together", 5]))),
        idea("Make the job a number", r`\text{days} = \dfrac{\text{LCM of the days}}{\text{units a day, added}}`, ["Job = LCM: 48 units for 16 and 24.", "A does 3 a day, B does 2.", r`Together 5: $48 \div 5 = 9.6$ days.`], rates(["A", 3], ["B", 2], ["together", 5])),
        q("5c10a4f8-7c90-4756-b469-c82c900464a2", after(rates(["A", 3], ["B", 2], ["together", 5]))),
        q("1ee17571-6c7c-445c-89d4-e6cfdfec02e9", after(rates(["A", 6], ["B", 3], ["C", 2]))),
        q("654ff790-8bd6-4704-8b60-d8d96f9e9ec4", after(rates(["A", 3], ["B", 1], ["together", 4]))),
        q("9fc2bab4-46e9-484c-b7a4-a23d8c482b2f", after(rates(["A", 3], ["B", 2], ["together", 5]))),
      ],
      build: [
        ask("Take away", "Together 8 days. The man alone takes 10. In a 40-unit job, how much does the woman do a day?", "1 unit: 5 together less 4.", undefined, after(rates(["together", 5], ["man", 4], ["woman", 1]))),
        idea("One person from the total", r`b = \text{together} - a`, ["Take away one day's work, not days.", "Then job ÷ units a day.", "Works for three people too."], rates(["together", 5], ["man", 4], ["woman", 1])),
        q("94cf24cc-c0a7-455e-b8e7-4ea22b98b330", after(rates(["together", 5], ["man", 4], ["woman", 1]))),
        q("21591ece-b555-42b8-b0c3-cca06987fe28", after(rates(["together", 5], ["A", 3], ["B", 2]))),
        q("c66c4f19-5cbe-4697-8dd3-1f503ac1f060", after(bars(["all three: 15 an hour", [[5, "A 5"], [6, "B 6"], [4, "C 4"]]]))),
        q("268365f0-c240-4303-848d-2e47dad06b9b", after(rates(["all three", 3], ["A and B", 2], ["C", 1]))),
      ],
      exam: [
        ask("Part of the job", "Together they do 3 units a day of a 40-unit job. What is left after 5 days?", r`25 units: $\frac58$.`, undefined, after(job("40 units", [15, "5 days: 15"], [25, "left 25"]))),
        q("5eba9d4b-862d-4ae8-8a9e-8f5d93d6c7bb", after(job("40 units", [15, "5 days: 15"], [25, "left 25"]))),
        q("9c645224-3b1e-4d44-be53-4c678f702e3d", after(job("20 units", [9, "3 days: 9"], [11, "left 11"]))),
        q("b4e6429e-6167-411e-bc9f-587554207841", after(job("36 units", [24, "8 days: 24"], [12, "12"]))),
        q("39ea4c7b-7b8a-4ed9-aecf-f81bf4bdb147", after(job("work", [25, "A 25%"], [33.33, "B 33.33%"], [41.67, "left"]))),
        q("d3bccc87-6279-4dd9-9106-97d22ec15c83", after(bars(["together: 10% a day", [[6.67, "A 6.67%"], [3.33, "B 3.33%"]]]))),
        challenge("7b8e8d40-d420-485a-b277-a398614f5b40", after(bars(["together: 8 units a day", [[4, "A 4"], [3, "B 3"], [1, "C"]]]))),
      ],
      close: [
        wrong("Never add or average days", "16 and 24 days: 20 days together", r`$48 \div (3 + 2) = 9.6$ days`, rates(["A", 3], ["B", 2], ["together", 5])),
        recap("Job = LCM of the days.", "Add units a day.", "One person: take away.", "Together is always less than the fastest."),
        ...homework("1eed0ae8-ba02-492a-87d8-b5d6e07def35", "725c9718-9c09-4c45-a632-74c0cb775d1d", "02060dd2-f0f8-40a3-be4d-25e4382ef346", "3f1194b4-5d5d-4f53-8304-fa2faa727761", "0c4aceb1-d944-454b-870d-0dd557269c30", "354ec3c7-50c9-4a70-992e-a63620ee0193"),
      ],
    },
    {
      title: "Pairs, and people of different speed",
      goal: "Split three pairs into single people, and use a ratio of speeds.",
      recall: [
        ask("Three sums", "x + y = 5, y + z = 3, z + x = 4. What is x + y + z?", "6: half of 12.", undefined, after(bars(["12 in all", [[6, "6"], [6, "6"]]]))),
        ask("Ratio", "A is twice as fast as B. B does 1 unit. A does?", "2 units.", undefined, after(rates(["A", 2], ["B", 1]))),
      ],
      basic: [
        ask("Everyone twice", "A and B, B and C, C and A: add the three pairs. How many times is each person counted?", "Two times. So halve it.", undefined, after(bars(["three pairs", [[2, "A B"], [2, "B C"], [2, "C A"]]], ["one of each", [[3, "A B C"]]]))),
        idea("From pairs to one", r`A = (A + B + C) - (B + C)`, ["Add the three pairs and halve.", "Take away the pair without A.", "All in units a day."]),
        q("286bae44-ca0f-495e-b37d-3e64fd6038e6", after(bars(["all three: 6 a day", [[3, "A 3"], [2, "B 2"], [1, "C 1"]]]))),
        q("d2973471-a82f-4ca1-934c-c23be71d6c39", after(bars(["all three: 4.5 a day", [[1.5, "A 1.5"], [2.5, "B 2.5"], [0.5, "C"]]]))),
        q("8ad6971c-713d-49cb-afd0-458fd30ffd95", after(bars(["all three: 6 a day", [[2, "A 2"], [3, "B 3"], [1, "C 1"]]]))),
        q("3f4e41cf-0427-4c46-80a6-e5fb4de9abbc", after(bars(["all three: 7.5 a day", [[2.5, "A 2.5"], [3.5, "B 3.5"], [1.5, "C 1.5"]]]))),
      ],
      build: [
        ask("Shares of the day", "A is twice as good as B. Together they take 14 days. How big is the job in units?", "42 units: 3 a day for 14 days.", undefined, after(rates(["A", 2], ["B", 1]))),
        idea("Ratio of speeds", r`\text{job} = (a + b) \times T`, ["Speeds 2 and 1: 3 units a day.", "Job = 3 × 14 = 42 units.", "A alone: 42 ÷ 2 = 21 days."], rates(["A", 2], ["B", 1])),
        q("0cf77c6d-5109-443a-9235-6d80e823afe5", after(rates(["A", 2], ["B", 1]))),
        q("d2158937-4413-4beb-aa2d-a3c181d49a0d", after(bars(["A", [[20, "20"]]], ["B", [[20, "20"], [40, "40 more"]]]))),
        q("1a1aa436-3c16-4763-8499-a0b0163223cd", after(rates(["A", 2], ["B", 3]))),
        q("6712e617-96cd-4ae6-a380-db0c107fe4ee", after(rates(["A", 1], ["B", 2]))),
        q("b362e050-f589-4862-b933-b0e33895b41f", after(rates(["A", 3], ["B", 2]))),
      ],
      exam: [
        ask("Half of two", "A does half as much as B. C does half as much as A and B together. If A does 2 a day, find B and C.", "B 4, C 3.", undefined, after(rates(["A", 2], ["B", 4], ["C", 3]))),
        q("a8f88dd8-51ba-4ca5-aba0-88d75e688741", after(rates(["A", 2], ["B", 4], ["C", 3]))),
        q("3a80d300-2d54-423f-8c38-02f323aa2b15", after(bars(["A and B", [[3, "3 a day"]]], ["B and C", [[2, "2 a day"]]]))),
        q("ae05d04d-cb9f-48a4-ae5f-8699e1fdd076", after(bars(["2 days: 30 of 90 units", [[8, "A 8"], [10, "B 10"], [12, "C 12"]]]))),
        q("1c7435d2-6d66-46ae-a23d-7bebe4035836", after(bars(["together: 5% a day", [[3, "A 3%"], [2, "B 2%"]]]))),
        q("93e43b30-db10-4e02-9146-0d3895f975e3", after(bars(["together: 6.25% a day", [[3.75, "A 3.75%"], [2.5, "B 2.5%"]]]))),
        challenge("10b2e865-cff3-4084-9b94-1061a8ab0f5a", after(rates(["A", 3], ["B", 5]))),
      ],
      close: [
        wrong("Halve the three pairs", "Add the pairs: that is A + B + C", "Add the pairs and halve", bars(["three pairs", [[2, "A B"], [2, "B C"], [2, "C A"]]], ["one of each", [[3, "A B C"]]])),
        recap("Three pairs: add, then halve.", "Take away a pair to get one.", "Speeds a : b. Job = (a + b) × days."),
        ...homework("0e031559-574b-452b-882c-90978d91b76f", "9035d8c3-a783-4ced-8d8e-af786dceb458", "078ddbf2-3f54-4fed-8de6-9b4485ac37ec", "01a8dd96-ce0c-4ce0-aa4b-73e4b76d6650", "1edd999c-7906-41ae-be41-1674e55f37c9", "ef7b9f95-5c44-4f29-a21a-03bb681bf2f0"),
      ],
    },
    {
      title: "Someone joins, someone leaves",
      goal: "Cut the job into stages and add the work of each stage.",
      recall: [
        ask("Units", "A takes 9 days, B takes 12. Pick a job size. Units a day?", "36 units. A does 4, B does 3.", undefined, after(rates(["A", 4], ["B", 3]))),
        ask("Left", "36 units, 7 a day for 3 days. What is left?", "15 units.", undefined, after(job("36 units", [21, "21"], [15, "left 15"]))),
      ],
      basic: [
        ask("A goes home", "Those 15 units are left and A leaves. B does 3 a day. How many more days?", "5 days.", undefined, after(job("36 units", [21, "together: 3 days"], [15, "B: 5 days"]))),
        idea("Stage by stage", r`\text{work} = \text{units a day} \times \text{days}`, ["Do the first stage.", "See what is left.", "Divide by those still working."], job("36 units", [21, "together: 3 days"], [15, "B: 5 days"])),
        q("e8c0a8bd-5fe8-4c2e-8a86-5417d39f7bc7", after(job("36 units", [21, "together: 3 days"], [15, "B: 5 days"]))),
        q("aada4083-5763-4a4a-9adc-189ac9184833", after(job("30 units", [20, "together: 4 days"], [10, "A: 5 days"]))),
        q("ad441547-0e9d-44d2-b53d-36f5306cc01d", after(job("60 units", [12, "A: 3 days"], [48, "B: 16 days"]))),
        q("718a5c5a-7879-405f-a1c5-299a8d29ccc3", after(job("100%", [52, "together: 4 days"], [48, "B: 6 days"]))),
      ],
      build: [
        ask("Unknown finisher", "A does 10% a day for 4 days. B finishes in 9 days. How much did B do?", "60%.", undefined, after(job("job", [40, "A: 4 days"], [60, "B: 9 days"]))),
        q("38562e9d-75c9-4186-ba0a-341cdc8daa37", after(job("job", [40, "A: 4 days"], [60, "B: 9 days"]))),
        q("e87d8ce5-2c7c-4c9b-ae88-6d90913020f8", after(job("60 units", [40, "together: 20 days"], [20, "A: 20 days"]))),
        q("dd70bea0-70cb-4a3b-8b49-8d6d63d29d55", after(job("24 units", [8, "B: 4 days"], [16, "A: 16 days"]))),
        q("bfe9bcc4-885d-4e32-afdf-831128bd874e", after(job("12 parts", [8, "A: 20 days"], [1, ""], [3, "left"]))),
      ],
      exam: [
        ask("Before the end", "X leaves 2 days before the end. Who works in the last 2 days?", "Only Y. Take off Y's 2 days first.", undefined, after(job("20 units", [18, "together: 6 days"], [2, "Y: 2"]))),
        idea("Leaves k days before the end", r`\text{job} - k \times b = (a + b)\,t`, ["b alone does the last k days.", "Take that work off.", "The rest was done together. Then add k."], job("20 units", [18, "together: 6 days"], [2, "Y: 2"])),
        q("2289b9d0-1972-45a8-9cbf-1bef86a764ce", after(job("20 units", [18, "together: 6 days"], [2, "Y: 2"]))),
        q("59f99629-8367-4d2b-aec3-b68497a27fff", after(job("60 units", [50, "together: 10 days"], [10, "Y: 5"]))),
        q("00f407d2-24e8-4fa0-b233-385bd31d8ef3", after(job("100 units", [50, "all: 5 days"], [50, "A, B: 10 days"]))),
        q("49f7d718-c156-46e8-bb47-202c6ee04750", after(job("120 units", [30, "2 days"], [18, "2 days"], [72, "B: 14.4 days"]))),
        q("3c2b5161-be1f-474f-8e5c-7c73e6f5ec81", after(job("75 units", [40, "A, B: 5 days"], [35, "A, C: 4 days"]))),
        challenge("a4e35fb0-b4ce-4981-b874-580746895a94", after(rates(["A, per cent", 5], ["B, per cent", 5]))),
      ],
      close: [
        wrong("Last stage first", "X leaves 2 days before the end, so X works 2 days", "Y works alone for the last 2 days", job("20 units", [18, "together: 6 days"], [2, "Y: 2"])),
        recap("Draw the job as one bar.", "One box for each stage.", "“Before the end”: do the last box first.", "Read: more days, or days in all?"),
        ...homework("672adfa9-cca6-4ac1-b4ad-0f2c4d9a63af", "5ea8bbd6-b276-46d3-9002-ade985698a41", "2528e310-128e-453f-a408-ecd63f7bad73", "4ec08b3d-b116-415f-b64d-a8b2a3cf390a"),
      ],
    },
    {
      title: "Turn by turn",
      goal: "Work with cycles when people work on alternate days.",
      recall: [
        ask("Divide with rest", "How many 5s in 24, and what is left?", "4, and 4 left."),
        ask("Units", "A takes 20 days, B takes 30. Units a day for a 60-unit job?", "A 3, B 2.", undefined, after(rates(["A", 3], ["B", 2]))),
      ],
      basic: [
        ask("Two-day packets", "A does 3 units on day 1, B does 2 on day 2, and so on. How much in 2 days? How many packets for 60?", "5 units. 12 packets, so 24 days.", undefined, after(job("first 3 packets", [3, "A"], [2, "B"], [3, "A"], [2, "B"], [3, "A"], [2, "B"]))),
        idea("Count the cycles", r`\text{cycles} = \text{job} \div \text{units in one cycle}`, ["Take whole cycles that fit.", "Then see what is left.", "The one who started works next."], job("first 3 packets", [3, "A"], [2, "B"], [3, "A"], [2, "B"], [3, "A"], [2, "B"])),
        q("e8889356-95bd-46bd-8e76-d814ecd5b2f1", after(job("one packet of 12", [3, "A 3"], [2, "B 2"]))),
        q("14585895-ebe7-46da-9110-cb49346ab0bc", after(job("one packet of 6", [2, "A 2"], [1, "B 1"]))),
        q("f4b9b76f-0c55-40bf-b8ab-7d389db6aebc", after(job("30 units", [25, "5 packets: 10 days"], [3, "A"], [2, "B"]))),
        q("b5cd0185-c2d0-4add-9b5a-db9d07f1c074", after(job("45 units", [40, "5 packets: 10 days"], [5, "A"]))),
      ],
      build: [
        ask("Not a full day", "24 units. A does 3, B does 2, A first. After 4 packets, what is left, and who does it?", "4 units. A does 3, then B needs half a day.", undefined, after(job("24 units", [20, "4 packets: 8 days"], [3, "A 3"], [1, ""]))),
        q("0102ed75-2026-48dd-ab4f-13dc268cdd5b", after(job("24 units", [20, "4 packets: 8 days"], [3, "A 3"], [1, ""]))),
        q("04d076e9-7d71-4736-baf5-e9e4ef3de8b9", after(job("48 units", [45, "9 packets: 18 days"], [3, ""]))),
        q("28b4f5c4-537e-428e-844a-8b08b414ee80", after(job("90 units", [88, "8 packets: 16 days"], [2, ""]))),
        q("9806ae32-c0a1-48cf-a845-d589a9f1fd64", after(job("72 units", [70, "14 packets: 28 days"], [2, ""]))),
      ],
      exam: [
        ask("Helpers", "A works every day. B and C help only on day 3. How many A days in one 3-day packet?", "3, and one day each of B and C.", undefined, after(job("3 days", [3, "A"], [3, "A"], [3, "A"], [2, "B"], [1, "C"]))),
        q("17cd30c7-0cb4-4a0e-befc-5a8f768c9864", after(job("one packet: 12 units", [3, "A"], [3, "A"], [3, "A"], [2, "B"], [1, "C"]))),
        q("3ba037b2-e4d1-411f-b615-dcf462b913ba", after(job("30 units", [15, "together: 3 days"], [15, "3 packets: 6 days"]))),
        q("3e33aec0-eaa2-4118-9426-21f74c37cb55", after(job("18 days", [3, "work"], [2, "rest"], [3, "work"], [2, "rest"], [3, "work"], [2, "rest"], [3, "work"]))),
        q("95069def-294c-4ab8-aca2-1ec9b70e3186", after(job("600 units", [564, "12 packets: 36 days"], [36, ""]))),
        q("fd230ce9-fd11-4467-b0cf-2833b0fda389", after(job("4 hours: 200 units", [80, "A: 80"], [120, "B: 120"]))),
        challenge("143c94ec-ee14-4c76-a634-10b2b5f66629"),
      ],
      close: [
        wrong("The starter works next", "After whole cycles, B does the rest", "A started, so A does the next day", job("45 units", [40, "5 packets: 10 days"], [5, "A"])),
        recap("Units in one cycle first.", "Whole cycles that fit.", "Then the starter, then the next.", "Rest days count in the calendar."),
        ...homework("a8891bf8-43f6-4510-9e0a-94f74641899c", "4e6d9e1e-a821-40b1-8a60-d3b6eac2fe17", "08596751-1ab4-4d76-bc8a-bc15186e0bfc", "4a257eaf-0a75-497a-a186-7445039066ef"),
      ],
    },
    {
      title: "Men × days",
      goal: "Keep men × days × hours equal, and scale it when the work changes.",
      recall: [
        ask("Area", "One rectangle is 12 by 20. Another is 24 wide. Same area. How tall?", "10.", undefined, after(teams([12, 20, "", "240"], [24, 10, "", "240"]))),
        ask("More hands", "You double the workers. The days?", "Half."),
      ],
      basic: [
        ask("How much labour?", "12 men take 20 days. How many days of one man's work is that?", "240 man-days.", undefined, after(teams([12, 20, "men", "240"]))),
        idea("The job is an area", r`M_1 D_1 = M_2 D_2`, ["Men × days is the size of the job.", "It stays the same.", "More men: fewer days."], teams([12, 20, "men", "240"], [24, 10, "men", "240"])),
        q("1840706b-d233-42bd-ad22-1c9d18d07972", after(teams([12, 20, "men", "240"], [24, 10, "men", "240"]))),
        q("0f5c399e-85b5-4587-99b4-29cc31365cb3", after(teams([4, 25, "", "100"], [8, 12.5, "", "100"]))),
        q("54929494-f816-4461-9bdb-f912386bbb21", after(teams([35, 15, "", "525"], [21, 25, "", "525"]))),
        q("1877051f-354e-47af-96d1-7f541c52a7c0", after(teams([6, 10, "", "60"], [12, 5, "", "60"]))),
      ],
      build: [
        ask("Longer days", "5 people, 6 hours a day, 12 days. How many hours of work in all?", "360 hours.", undefined, after(teams([30, 12, "h a day", "360"]))),
        idea("Hours too", r`M_1 H_1 D_1 = M_2 H_2 D_2`, ["Men × hours a day × days.", "Multiply all three on the full side.", "Divide by the two you know."], teams([30, 12, "h a day", "360"], [40, 9, "h a day", "360"])),
        q("1819e6bc-d544-47c8-9b34-46f20ef189d6", after(teams([30, 12, "h a day", "360"], [40, 9, "h a day", "360"]))),
        q("3365ffcf-0db1-426a-a867-03eb55677fc8", after(teams([80, 20, "h a day", "1600"], [40, 40, "h a day", "1600"]))),
        q("3e439daa-490e-4bb7-9e83-c5dbd734402a", after(teams([80, 15, "h a day", "1200"], [120, 10, "h a day", "1200"]))),
        q("88c95b69-07c3-469e-86e7-f10358e729c7", after(teams([108, 20, "h", "2160"], [144, 15, "h", "2160"]))),
      ],
      exam: [
        ask("More to build", "120 man-days build 56 m. How many metres do 60 man-days build?", "28 m.", undefined, after(bars(["120 man-days", [[56, "56 m"]]], ["60 man-days", [[28, "28 m"]]]))),
        idea("When the work changes", r`\dfrac{M_1 H_1 D_1}{W_1} = \dfrac{M_2 H_2 D_2}{W_2}`, ["Find the labour for one unit of work.", "Then multiply by the units you need."]),
        q("437a5f6b-d397-4f78-9773-f39946378ffc", after(bars(["120 man-days", [[56, "56 m"]]], ["105 man-days", [[49, "49 m"]]]))),
        q("17347a9b-9366-4ff5-ba80-09b5afa3f9b8", after(teams([40, 10, "", "400"], [50, 12, "", "600"]))),
        q("af94f374-ddc5-4838-b9ba-6e887de4fc5f", after(teams([70, 16, "h", "1120"], [72, 20, "h", "1440"]))),
        q("a490d8e6-a591-4435-80f7-d508bacf76a4", after(teams([30, 4, "h", "120"], [60, 3, "h", "180"]))),
        q("8911192a-2c52-46f9-8189-941c2c87a62b", after(teams([48, 10, "h", "480"], [90, 8, "h", "720"]))),
        challenge("9e3fc428-1fcf-4fcb-81c0-6214a9d2e5fa", after(teams([6, 8, "", "48"], [9, 10, "", "90"]))),
      ],
      close: [
        wrong("More men, fewer days", "12 men 20 days, so 24 men 40 days", r`$12 \times 20 = 24 \times 10$`, teams([12, 20, "men", "240"], [24, 10, "men", "240"])),
        recap("Men × days = the job.", "Hours change: multiply by hours.", "Work changes: divide by the work.", "Check: more men, fewer days."),
        ...homework("29588386-8000-412d-a024-f028de97de16", "7dcf52ee-975f-4ace-8f1c-febd3affda90", "481471a3-6654-450e-ba39-194abb7ccfe4", "8cbf8ac5-798a-4112-8215-f01810db95d5", "382b4264-8095-41cb-8549-9bbd38a34b8b", "7f745da5-78bc-44a8-83f6-69cd7f0e7c00"),
      ],
    },
    {
      title: "Men, women and children",
      goal: "Turn a mixed team into one kind of worker.",
      recall: [
        ask("Same job", "3 men do as much as 4 women. One man is how many women?", r`$\frac43$.`, undefined, after(bars(["3 men", [[4, "4"], [4, "4"], [4, "4"]]], ["4 women", [[3, "3"], [3, "3"], [3, "3"], [3, "3"]]]))),
        ask("Twice the team", "A team takes 12 days. Two such teams?", "6 days.", undefined, after(teams([1, 12, "team"], [2, 6, "teams"]))),
      ],
      basic: [
        ask("Half and half", "20 men do it in 12 days. So do 30 women. What about 10 men and 15 women?", "12 days. Half a team and half a team make one.", undefined, after(bars(["one full team", [[1, "10 men"], [1, "15 women"]]]))),
        idea("Count in teams", r`\text{days} = \dfrac{\text{days of one team}}{\text{teams}}`, ["10 of 20 men is half a team.", "Add the parts of teams.", "Two teams: half the days."], bars(["one full team", [[1, "10 men"], [1, "15 women"]]])),
        q("5b2dabb0-0406-4474-a458-a0cc17fca4fe", after(teams([1, 12, "team"], [2, 6, "teams"]))),
        q("0ceac32d-bc09-47c5-b70c-cdc02257442d", after(bars(["one full team", [[1, "10 men"], [1, "15 women"]]]))),
        q("327e48ef-7ec0-4fb1-af57-5b5cc21cf53f", after(bars(["one team", [[1, "24 days"]]], ["four teams", [[2, "10 men"], [2, "16 women"]]]))),
        q("b76368fd-5387-4ef4-9e6c-013b793235be", after(bars(["one full team", [[1, "4 boys"], [1, "6 girls"]]]))),
      ],
      build: [
        ask("All women", "3 men = 4 women. How many women are 7 men and 5 women?", r`$\frac{28}{3} + 5 = \frac{43}{3}$ women.`),
        idea("Turn everyone into one kind", r`p \text{ men} = q \text{ women} \;\Rightarrow\; 1 \text{ man} = \dfrac{q}{p} \text{ women}`, ["“3 men or 4 women” means equal.", "Turn the new team into women.", "Job = women × days."]),
        q("bf80ab57-55c2-4022-b45a-2ec6817930c0", after(teams([4, 43, ""], [14.33, 12, ""]))),
        q("804cd2fd-67ec-4991-a3f8-5f8e26b1465c", after(rates(["man", 6], ["woman", 3], ["boy", 2]))),
        q("92df21fa-4a64-4d00-9a29-29125b786352", after(rates(["man", 3], ["woman", 2], ["child", 1]))),
        q("a5ed4de8-2ba4-4476-93ca-df9f2d87990a", after(bars(["man", [[3, "3 an hour"]]], ["woman", [[2, "2 an hour"]]]))),
      ],
      exam: [
        worked("Two mixed teams", "4 men and 7 women: 8 days. 7 men and 4 women: 5 days. How many women is one man?", [r`Same job: $8(4m + 7w) = 5(7m + 4w)$.`, "$32m + 56w = 35m + 20w$.", "$3m = 36w$."], "12 women."),
        q("276feeee-c034-43ed-bd14-4b16be7425c2", after(teams([55, 8, ""], [8, 55, ""]))),
        q("4aa8d072-29e3-4ba8-8b89-8a652b603a95", after(teams([50, 8, ""], [10, 40, ""]))),
        q("748dd436-b446-4486-9079-374f3c0fee7c", after(bars(["man", [[2, "2"]]], ["boy", [[1, "1"]]]))),
        q("c15fd938-2c78-4789-be26-31712e5596e7", after(bars(["man", [[4.5, "4.5"]]], ["boy", [[1, "1"]]]))),
        challenge("9fd73ef0-efb7-4a89-ac56-30c7155dc9a6", after(bars(["Renu, 2 days", [[8, "8 units"]]], ["Seema, 1 day", [[12, "12 units"]]]))),
      ],
      close: [
        wrong("“Or” means equal", "3 men or 4 women: a team of 7", "3 men do as much as 4 women", bars(["3 men", [[12, "same work"]]], ["4 women", [[12, "same work"]]])),
        recap("“Or”: the two teams are equal.", "Turn everyone into one kind.", "Two mixed teams: set the jobs equal."),
        ...homework("3067799d-27e4-49ed-a050-bf222d631b92", "3e377f64-b842-44a3-b7b6-97751c6dba6c", "45d2ff26-a14a-45dd-849c-d2ac59e58216", "3b38cd85-bf73-4c98-b660-41894262d9fb", "a6cf9fa6-5c0e-4dd9-884c-53fc118597ca", "b34dba19-3121-4a53-87c4-5ac0c2a5265d"),
      ],
    },
    {
      title: "When the team changes midway",
      goal: "Find the days left, the extra days, or the workers to hire.",
      recall: [
        ask("Man-days", "15 workers, 24 days. The job?", "360 man-days.", undefined, after(teams([15, 24, "", "360"]))),
        ask("Used", "They work 8 days. How much is left?", "240 man-days.", undefined, after(job("360 man-days", [120, "120 done"], [240, "240 left"]))),
      ],
      basic: [
        ask("Three go home", "240 man-days are left. Only 12 workers stay. How many more days?", "20 days.", undefined, after(teams([15, 8, "", "120"], [12, 20, "", "240"]))),
        idea("What is left ÷ who is left", r`\text{more days} = \dfrac{M D - M d}{M'}`, ["M men, planned D days, worked d.", "M' is the new team.", "Days in all = d + more days."], teams([15, 8, "", "120"], [12, 20, "", "240"])),
        q("40ddcae6-a657-4828-aaef-9309eaf4a680", after(teams([15, 8, "", "120"], [12, 20, "", "240"]))),
        q("06da7b4f-ce06-48ac-b6dc-2b1ce39ecd4a", after(teams([24, 6, "", "144"], [16, 15, "", "240"]))),
        q("56279afd-de76-4968-86ad-98d2f6ec32b3", after(teams([30, 6, "", "180"], [36, 10, "", "360"]))),
        q("12dd48a4-a766-4a95-8054-9829a3cf4ca9", after(teams([40, 18, "", "720"], [30, 16, "", "480"]))),
      ],
      build: [
        ask("How late?", "60 workers had 15 days left. 15 leave. The rest need 20 days. How late are they?", "5 days.", undefined, after(bars(["plan", [[15, "15 days"]]], ["now", [[15, "15 days"], [5, "5 late"]]]))),
        idea("Extra days", r`\text{extra} = \dfrac{\text{left} \times \text{days left}}{\text{who stay}}`, ["15 left, 15 days to go, 45 stay.", r`$\frac{15 \times 15}{45} = 5$ days.`, "Extra is not the same as more."], bars(["plan", [[15, "15 days"]]], ["now", [[15, "15 days"], [5, "5 late"]]])),
        q("15c8c82c-51e3-4f09-90b4-fad9da638271", after(bars(["plan", [[30, "30"], [15, "15 days"]]], ["now", [[30, "30"], [15, "15 days"], [5, "5"]]]))),
        q("17f9e09d-1541-4bfd-9835-d6d19772b81b", after(bars(["plan", [[20, "20"], [30, "30"]]], ["now", [[20, "20"], [30, "30"], [10, "10"]]]))),
        q("3ae2598b-071c-4148-be1e-3c5fb80d5673", after(bars(["plan", [[24, "24"], [36, "36"]]], ["now", [[24, "24"], [36, "36"], [12, "12"]]]))),
        q("23df9116-9e55-4a8d-85f8-2be53ac3be83", after(bars(["plan", [[20, "20"], [20, "20"]]], ["now", [[20, "20"], [20, "20"], [5, "5"]]]))),
      ],
      exam: [
        ask("Hold the date", "360 worker-days are left and only 18 days. How many workers do you need?", "20 workers.", undefined, after(teams([20, 18, "", "360"]))),
        q("0ce19921-d1a6-4d62-a65a-0c2dfc824c94", after(teams([20, 12, "", "240"], [20, 18, "", "360"]))),
        q("2607743c-2a21-4fe2-b11f-5b4d35ca5ddd", after(areas([["252", 7, 36, "7 hours", "36 men"], ["252", 10.5, 24, "10.5 h", "24 men"]]))),
        q("3fc66091-1d47-4562-a41e-63ce94612b45", after(teams([486, 12, "h"], [432, 9, "h"]))),
        q("4c357d59-8709-42e6-8431-baaf1c6fad7b", after(teams([28, 7, "", "196"], [28, 14, "", "392"]))),
        q("890ccc49-1755-406d-8365-793bd0b92600", after(teams([30, 25, "", "750"], [25, 18, "", "450"]))),
        q("b71c6fa5-f667-454d-8323-da4e24c72a89", after(teams([20, 6, "", "120"], [20, 10, "", "200"]))),
        challenge("723869b0-eb77-444f-84cb-c4a123c44ce6", after(teams([32, 6, ""], [24, 4, ""], [30, 9.6, ""]))),
      ],
      close: [
        wrong("Read the last words", "“How many extra days?” 20 days", "20 needed, 15 were planned: 5 extra", bars(["plan", [[15, "15 days"]]], ["now", [[15, "15 days"], [5, "5 late"]]])),
        recap("Left = job − done.", "More days = left ÷ new team.", "Extra = more days − planned days left.", "Half as good counts as half a worker."),
        ...homework("43623cd2-02e5-4716-b0a3-24407865e0f4", "efef761f-de18-4432-8061-9130d38de095", "2354ca75-38b3-481c-a5cf-068ce2eded56", "45795a87-cb6c-4f42-8d31-fb897ecfb515", "10ecf5f9-df25-47c2-9674-158d19a2f829", "26d756ed-3a55-4276-b684-79f15ee6a8a7"),
      ],
    },
    {
      title: "Pipes and tanks",
      goal: "Add the pipes that fill and take away the ones that empty.",
      recall: [
        ask("Plus and minus", "You save ₹50 a day and spend ₹20 of it. How much do you gain a day?", "₹30.", undefined, after(job("₹50", [30, "gain 30"], [20, "out 20"]))),
        ask("Units", "One pipe takes 4 hours, one 6. Tank of 12 units. Units an hour?", "3 and 2.", undefined, after(tank(12, [[3, "pipe A, 1 hour"], [2, "pipe B, 1 hour"]]))),
      ],
      basic: [
        ask("With the drain open", "Tank of 12. In: 3 and 2 an hour. Out: 1 an hour. How long to fill?", "3 hours: 4 units an hour.", undefined, after(tank(12, [[4, "1 hour"], [4, "2 hours"], [4, "3 hours: full"]], "out 1 an hour"))),
        idea("In minus out", r`\dfrac{1}{T} = \dfrac{1}{a} + \dfrac{1}{b} - \dfrac{1}{c}`, ["Tank = LCM of the hours.", "Filling pipes add. Emptying pipes take away.", "Out more than in: it never fills."], tank(12, [[4, "1 hour"], [4, "2 hours"], [4, "3 hours: full"]], "out 1 an hour")),
        q("86de0b3c-8992-4ad5-9540-a4698d4c38f6", after(tank(90, [[45, "9 h: half full"], [45, "18 h: full"]]))),
        q("21f988bd-140a-454f-821f-be120460b0f8", after(tank(20, [[10, "10 h: half full"], [10, "20 h: full"]], "out 1, in 2"))),
        q("19e312af-6ada-4bd5-9350-2459fa02a3f1", after(tank(12, [[4, "1 hour"], [4, "2 hours"], [4, "3 hours: full"]], "out 1 an hour"))),
        q("4dcb8b20-cd56-4eab-99a3-e23d6e01c08d", after(tank(24, [[7, "1 hour"], [7, "2 hours"], [7, "3 hours"], [3, ""]], "out 3 an hour"))),
      ],
      build: [
        ask("A slow tank", "A pipe fills in 20 minutes. With a leak it takes 30. In a 60-unit tank, how much leaks a minute?", "1 unit: 3 in, but only 2 stay.", undefined, after(job("3 units in", [2, "2 stay"], [1, "1 leaks"]))),
        idea("Find the leak", r`\text{leak} = \dfrac{1}{a} - \dfrac{1}{b}`, ["a without the leak, b with it.", "Take away the rates, not the times.", "20 and 30 minutes: 60 minutes to empty."], job("3 units in", [2, "2 stay"], [1, "1 leaks"])),
        q("9c352b08-ca8c-4f82-8c66-77979d0193bf", after(job("3 units in", [2, "2 stay"], [1, "1 leaks"]))),
        q("9f5a3c2a-e03b-4f2f-9ca6-82f738d68d1b", after(job("7 units in", [6, "6 stay"], [1, "1"]))),
        q("b1170dfa-d669-412d-9d3b-b2fb99e5b003", after(job("9 units in", [3, "3 stay"], [6, "6 go out"]))),
        q("452fa007-112a-4d49-ae0a-7185fd985708", after(tank(20, [[8, "1 hour"], [8, "2 hours"], [4, "half an hour"]], "out 1 an hour"))),
      ],
      exam: [
        ask("Close one", "A fills in 4 h, B in 6 h. After 2 hours B is shut. How full is the tank?", r`$\frac{10}{12}$. A does the last 2 units.`, undefined, after(tank(12, [[10, "both: 2 hours"], [2, "A: 40 minutes"]]))),
        q("2d57f705-dc7f-4865-905e-ebd4c8afb921", after(tank(12, [[10, "both: 2 hours"], [2, "A: 40 minutes"]]))),
        q("8ab6a4a8-5583-41ac-960a-ab69722b915c", after(tank(60, [[27, "both: 3 min"], [33, "Q: 8.25 min"]]))),
        q("50c9c744-fe8f-4fec-a16d-0104b60080ff", after(tank(42, [[14, "all: 2 hours"], [28, "A and B: 7 hours"]]))),
        q("606dec99-ad8f-4cfe-a831-6e8aed0878fd", after(tank(24, [[14, "A and B: 2 hours"], [10, "all three: 2 hours"]], "C opens later"))),
        q("24b967ff-7ac2-4305-b860-768bea5f9a6e", after(tank(12, [[5, "2 hours"], [5, "4 hours"], [2, "A: 1 hour"]]))),
        q("c54122e0-7660-4199-9393-26a3aa3ca88e", after(tank(120, [[40, "5 min"], [40, "10 min"], [40, "15 min: full"]], "out 3 a minute"))),
        challenge("19495f04-1b95-41c3-a07e-17cfdb670ee7", after(bars(["fast pipe", [[1, ""], [1, ""], [1, ""]]], ["slow pipe", [[1, ""]]]))),
      ],
      close: [
        wrong("A leak is taken away", r`$\frac14 + \frac16 + \frac1{12} = \frac12$: 2 hours`, r`$\frac14 + \frac16 - \frac1{12} = \frac13$: 3 hours`, tank(12, [[4, "1 hour"], [4, "2 hours"], [4, "3 hours: full"]], "out 1 an hour")),
        recap("Tank = LCM of the hours.", "In adds, out takes away.", "Leak = rate without − rate with.", "Pipes opened late: go stage by stage."),
        ...homework("d59a2051-7353-4536-81fa-bda61a19c940", "2100c7ef-5b82-4be1-aa58-9f5cbb1102b3", "693f4e73-19e3-4abe-90fa-fb0f5c562102", "1695f654-989a-4e5d-a429-c1bde9780614", "cfbe28ba-768c-4415-8536-72237ade3943", "71cc9d38-8b84-457b-811e-8961224a81fa"),
      ],
    },
  ],
);
