import { areas, columns, tank } from "../figures";
import { bars, withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;

/** CDS Time and Work. From /notes/cds-maths/time-work and the past questions. */
export const CDS_TIME_WORK = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Time and Work", slug: "cds-time-work" },
  [
    {
      title: "Rates add, times do not",
      goal: "Turn days into a part of the job a day, add the parts, and find one worker from the others.",
      recall: [
        ask("One day", "A does a job in 5 days. What part in one day?", "1/5 of the job.", undefined, after(bars(["job", [[1, "1 day"], [1, ""], [1, ""], [1, ""], [1, ""]]]))),
        ask("Add", r`What is $\frac16 + \frac13$?`, r`$\frac12$.`, undefined, after(bars(["job", [[1, "1/6"], [2, "1/3"], [3, "left"]]]))),
      ],
      basic: [
        ask("Together", "A takes 6 days, B takes 3. How long together?", "2 days, not 4.5.", "Each day 1/6 + 1/3 = 1/2.", after(bars(["day 1", [[1, "A"], [2, "B"], [3, "", "", "idle"]]], ["day 2", [[3, "", "", "idle"], [1, "A"], [2, "B"]]]))),
        idea("Add the rates", r`\frac1T = \frac1a + \frac1b`, ["Rate = part of the job in one day.", "Take the job as the LCM in units.", "Two people: ab ÷ (a + b)."], bars(["12 units", [[2, "A"], [4, "B"], [6, "", "", "idle"]]])),
        q("96ba03d9-8edf-4bab-893a-fd87be805a0e", after(bars(["30 units", [[5, "Tushar"], [3, "Amar"], [22, "rest"]]])), { faster: "Job 30 units: 5 + 3 = 8 an hour, 30 ÷ 8 hours." }),
        q("3446cc7d-e4b6-4df3-9ccf-b4e94e5164ca", { faster: "Job 12 units: together 2 a day, X 1, so Y 1." }),
        q("4f79864f-52cc-4b7f-87a7-327e8153bd47", { faster: "Tank 60 units: both 3, the first 2, the second 1 a minute." }),
        q("d63204cc-175c-421f-a771-417b7fa6981f", { trap: "18 is 30 − 12. Times do not subtract. Rates do." }),
        q("f36151ef-b10f-403d-94de-ab181e4db21a", { faster: "Tank 60: both 4 a minute, X 3, so Y 1." }),
      ],
      build: [
        ask("Twice as good", "A is twice as good as B. B takes 12 days. A takes?", "6 days.", undefined, after(columns(["B", [[12, "12 days"]]], ["A", [[6, "6 days"]]]))),
        idea("Efficiency and pay", r`\text{time} \propto \frac{1}{\text{rate}}`, ["k times as good: 1/k of the time.", "Pay for a joint job goes by rate.", "The faster worker earns more."], columns(["A", [[6, "rate"]]], ["B", [[4, "rate"]]], ["C", [[3, "rate"]]])),
        q("7ee1117a-f679-4ac6-9408-f07b30359dd8", after(columns(["B", [[15, "15"]]], ["A", [[5, "5"]]])), { faster: "B t days, A t/3. The gap 2t/3 is 10." }),
        q("7abbf209-3caa-401c-bab6-bd66d4a53582", { trap: "2 : 3 : 4 uses the times. Pay goes by rates.", faster: "Rates 1/1, 1/1.5, 1/2 are 6 : 4 : 3." }),
        q("9b485aec-48b6-41a8-9c6a-a677e558cfd1", after(columns(["C", [[2, "1"]]], ["B", [[3, "1.5"]]], ["A", [[6, "3"]]])), { faster: "C 1, B 1.5, A 3 units a day: 5.5 × 12 = 66 units." }),
      ],
      exam: [
        q("37baec3a-c178-41eb-8a1b-c80b66a0c8c3", { trap: "8 days is for the whole job. Half takes 4.", faster: "Job 60: pairs give 6 + 5 + 4 = 15, so all three give 7.5. Half is 30: 4 days." }),
        challenge("d6ecd1b3-1dff-424e-b3c9-7a4207fbf56b", { faster: "Take the total as 6 a day: A = 3, B = 2, C = 1." }),
      ],
      close: [
        wrong("Average the days", "A takes 6 days, B takes 10, so together 8 days", r`$\frac16 + \frac1{10} = \frac4{15}$, so $3\frac34$ days.`, bars(["30 units", [[5, "A"], [3, "B"], [22, "rest"]]])),
        recap("Add rates, not days.", "Job = LCM of the days.", "Pay goes by rate.", "Read whether half the job is asked."),
        ...homework("b695cb2b-a57b-4ead-baff-fa94a6496e1d", "44949d25-a3e9-48a8-b940-63788ad10dab"),
      ],
    },
    {
      title: "Men, women and children",
      goal: "Change every worker into one kind, using what two teams do.",
      recall: [
        ask("One man", "6 men do a job in 10 days. What does 1 man do in a day?", "1/60 of the job.", "60 man-days in all.", after(areas([["60", 6, 10, "6 men", "10 days"]]))),
        ask("Or", "3 men OR 6 women can do it in 12 days. 1 man equals how many women?", "2 women.", undefined, after(bars(["3 men", [[1, "man"], [1, "man"], [1, "man"]]], ["6 women", [[0.5, "w"], [0.5, "w"], [0.5, "w"], [0.5, "w"], [0.5, "w"], [0.5, "w"]]]))),
      ],
      basic: [
        ask("Both together", "5 men OR 5 women finish in 10 days. How long for 5 men AND 5 women?", "5 days.", "Twice the rate.", after(bars(["men", [[1, "5 men"]]], ["both", [[1, "men"], [1, "women"]]]))),
        idea("One kind of worker", r`m \text{ men} = w \text{ women}`, ["\"OR\" means each team alone.", "Turn a mixed team into one kind.", "Then use workers × days."], bars(["2 men", [[2, "2 men"]]], ["3 women", [[2, "3 women"]]])),
        q("85dbda44-97a5-4ab1-b88d-46ab572ce931", { trap: "24 days is for one team alone. Both together take half." }),
        q("008f57ab-834f-4aea-9139-632c034348a8", after(bars(["30 units", [[3, "5m"], [1, ""], [26, "rest"]]])), { faster: "5 men give 1/10 a day. 6 women give half of 1/15: 1/30." }),
        q("81265680-87fa-48aa-9895-70497953b1fa", { faster: "12 men = 18 women, so 8 men = 12 women. 28 women in all." }),
      ],
      build: [
        ask("Two teams", "4 men take 6 days. 6 boys take 8 days. Who works faster, a man or a boy?", "A man, twice as fast.", "24 man-days = 48 boy-days.", after(columns(["man-days", [[24, "24"]]], ["boy-days", [[48, "48"]]]))),
        idea("Two mixed teams", r`d_1(a_1M + b_1W) = d_2(a_2M + b_2W)`, ["Both sides are the same whole job.", "Solve for M : W."], areas([["job", 10, 4, "team 1", "10 days"], ["job", 8, 5, "team 2", "8 days"]])),
        q("da294972-9c4c-4d07-8c93-163045eea675", { faster: "6 women give 1/20 a day, 3 men give 3/40. Sum 1/8: 8 days." }),
        q("6d8cf05c-a322-48da-b5a3-631a78cd75da", { faster: "60m + 80w = 52m + 96w gives 8m = 16w." }),
        q("0f542654-4545-4322-8642-4d6e3a401dce", { faster: "Do 5(17w + 24m) = 6(12w + 23m): 13w = 18m." }),
      ],
      exam: [
        q("93301e67-0160-46bc-aeb7-5e355d9cdb40", { faster: "One woman = 2 men. The job is 200 man-days, 25 + 50 is 100 men: 2 days." }),
        q("5a6f6652-3216-4cfc-916a-97c326a2dec2", { trap: "3 days multiplies the time by 3. Three times the workers need a third.", faster: "24 men and 72 women are three of the first team." }),
      ],
      close: [
        wrong("OR read as AND", "8 men or 12 women take 24 days, so together also 24", "Together they work twice as fast: 12 days.", bars(["one team", [[24, "24 days"]]], ["both teams", [[12, "12 days"], [12, "", "", "idle"]]])),
        recap("\"OR\": each team alone.", "Make every worker one kind.", "Both sides are one job.", "Faster team, fewer days."),
        ...homework("e0d357d9-6b5c-4e9b-8199-f0fa76a57193", "f64a98ee-70c5-4885-a011-25450db5cf22"),
      ],
    },
    {
      title: "Workers × days × hours",
      goal: "Keep men × days × hours in step with the work, and find the extra men when a job is late.",
      recall: [
        ask("More men", "8 men take 6 days. 16 men?", "3 days.", undefined, after(areas([["48", 8, 6, "8", "6"], ["48", 16, 3, "16", "3"]]))),
        ask("Man-hours", "4 men, 5 days, 8 hours a day. Man-hours?", "160.", undefined, after(areas([["160", 4, 40, "4 men", "40 hours"]]))),
      ],
      basic: [
        ask("Double the wall", "6 men build a wall in 4 days. How long for a wall twice as long?", "8 days.", "Twice the work, same men.", after(bars(["wall", [[4, "4 days"]]], ["double", [[4, "4 days"], [4, "4 days"]]]))),
        idea("The chain rule", r`\frac{M_1 D_1 H_1}{W_1} = \frac{M_2 D_2 H_2}{W_2}`, ["W is the size of the work: walls, rooms, hectares.", "Cancel before you multiply."], areas([["12", 3, 4, "men", "days"], ["12", 6, 2, "men", "days"]])),
        q("98a45dc5-e39f-46aa-94c4-52a3205b6e6b", { trap: "16 days copies the pattern. Each floor per person still takes 20 days." }),
        q("351f575e-c9f6-4ad3-bbe4-628310490534", { faster: "1 tractor ploughs 1 hectare in 5 days: 500 tractor-days." }),
        q("48aed018-c921-4df0-af08-7fb05cf9ee01", { faster: "Twice the rooms, 2/3 the people: 16 × 2 × 3/2 = 48." }),
        q("cdb14316-08ea-424c-9b9a-eaa65039579a", after(areas([["12 × 80 h", 12, 8, "men", "hours"], ["8 × 120 h", 8, 12, "men", "hours"]])), { faster: "960 man-hours ÷ (8 men × 8 days) = 15." }),
        q("730f1fb4-a08d-47fb-bac1-4eef9dcebcb5", { trap: "The wall is 6 times as big: twice as long and 3 times as wide." }),
        q("4e842885-9a16-46f8-b315-9077d956d1da", { faster: "21 women = 14 men. 2520 man-hours ÷ (14 × 6) = 30." }),
      ],
      build: [
        ask("Behind time", "Half the job took 10 days with 10 men. The other half is due in 5 days. Men needed?", "20 men.", "Half the time, double the men.", after(areas([["half", 10, 10, "10 men", "10 days"], ["half", 20, 5, "20 men", "5 days"]]))),
        idea("Part done, part left", r`\frac{M_1 D_1}{\text{part done}} = \frac{M_2 D_2}{\text{part left}}`, ["Use only the part that is left.", "Additional = needed − already there."], columns(["done", [[1, "1/4"]]], ["left", [[3, "3/4"]]])),
        q("9542ba8c-3614-437f-ad9d-bd931ad8637e", after(columns(["working", [[20, "20"]]], ["needed", [[60, "60"]]])), { trap: "20 is the number already there. 60 are needed, so 40 more." }),
        q("3fdf5831-82fa-4d23-b5f3-8d3baad7768c", { faster: "3 times the work in 2 times the days: 300 men, so 100 more." }),
        q("1b719e62-0f5d-477a-be1e-86903a952107", { trap: "900 are needed in all. Additional is 900 − 480." }),
      ],
      exam: [
        q("1a85b88e-eb90-4736-8d44-d4844ee9b37a", { faster: "Cancel (x − 1): (x + 1) ÷ (x + 2) = 9/10." }),
        challenge("a35b29a0-466c-4524-9ada-037c443d05ad", { faster: "Take x = 1, y = 2: the work is 2 × 2 × 2 = 8. Only y³x⁻² gives 8." }),
      ],
      close: [
        wrong("Whole job again", "A quarter took 10000 man-days, so 40000 ÷ days left", "Only three quarters are left: 30000 man-days.", columns(["done", [[10000, "10000"]]], ["left", [[30000, "30000"]]])),
        recap("Men × days × hours goes with work.", "Volume of work, not only length.", "Use the part left.", "Extra = needed − working."),
        ...homework("6994aa96-3235-482e-903e-d2cec1bdd8c9", "c6f20c52-f01a-43b0-8060-7347c5020812", "ca5b520a-802d-487b-982e-e4d3936c173c"),
      ],
    },
    {
      title: "Joining, leaving, turns and pipes",
      goal: "Add the work of each stage, and subtract a pipe that empties.",
      recall: [
        ask("Part left", "A does 1/3 of a job. What is left?", "2/3.", undefined, after(bars(["job", [[1, "done"], [2, "left"]]]))),
        ask("Two pipes", "One pipe fills in 4 h, another empties in 12 h. Both open: time to fill?", "6 hours.", "Net 1/4 − 1/12 = 1/6.", after(tank(12, [[2, "net gain each hour"]], "leak 1/12"))),
      ],
      basic: [
        ask("Join later", "A takes 6 days. A works 3 days, then B (6 days) joins. More days?", "1.5 days.", "Half is left, two rates 1/6 each.", after(bars(["6 units", [[3, "A alone"], [1.5, "A"], [1.5, "B"]]]))),
        idea("Stages", r`r_1 t_1 + r_2 t_2 = 1`, ["Work of each stage = rate × time.", "All the stages add to the whole job.", "A leak takes away."], bars(["job", [[5, "stage 1"], [3, "stage 2"]]])),
        q("32f489d6-e89a-4983-b96d-514f45a0ce3e", after(bars(["360 units", [[153, "X + Y"], [207, "Y alone"]]])), { faster: "Units 360: Y does 23 × 9 = 207. The other 153 is 17 a day." }),
        q("0c74a152-778a-4bd4-a8c4-f6572bd2660f", { trap: "12 hours is A alone on the rest. Both work, so 5 units an hour.", faster: "B 2 a hour, A 3. 60 units, 24 done, 36 ÷ 5 = 7.2." }),
        q("3688a762-5045-47e5-acaa-7307eb391423", after(tank(6, [[3, "by 11 a.m."], [3, "after 11"]])), { faster: "Tank 6 units: 3 in by 11. Then 4 an hour: 45 minutes." }),
      ],
      build: [
        ask("In turns", "A takes 2 days, B takes 4. They work one day each, A first. Days?", "2 and a half.", "A day 1: half. B: a quarter. A: the last quarter.", after(bars(["4 units", [[2, "A"], [1, "B"], [1, "A"]]]))),
        idea("Turns", undefined, ["Count one full round first.", "Then give the last part to the next person.", "The last turn may be only a part."], bars(["job", [[3, "X"], [2, "Y"], [3, "X"], [2, "Y"]]])),
        q("6ebd173b-b771-47fe-ae37-c5cefc328681", { faster: "A + B = 1/12. So 1/6 × t + 1/12 × 8 = 1." }),
        q("1a941aaf-eaeb-4783-8210-f8b137a20058", after(bars(["X first", [[3, "X"], [2, "Y"], [3, "X"], [2, "Y"], [2, "X"]]], ["Y first", [[2, "Y"], [3, "X"], [2, "Y"], [3, "X"], [2, "Y"]]])), { faster: "Job 12: 10 done in 4 days. Day 5: X needs part of it, Y all of it, not less." }),
        q("8b843679-96f8-4b35-b65f-1ed2a2b41f3f", after(bars(["2000 man-days", [[500, "50"], [450, "45"], [400, "40"], [350, "35"], [300, "30"]]])), { faster: "Add 500, 450, 400, 350, 300 = 2000 after 50 days." }),
      ],
      exam: [
        q("d5c91167-cb19-4b64-9e29-0cc82766ae8b", { trap: "12 is the number who stayed. 18 left." }),
      ],
      close: [
        wrong("Add the leak", "Tap 4 h, leak 12 h: time = 1 ÷ (1/4 + 1/12) = 3 h", "The leak takes away: 6 hours.", tank(12, [[2, "net 1/6"]], "leak")),
        recap("Stages add to 1.", "Leak: subtract its rate.", "Turns: count full rounds first.", "Workers leave: add man-days block by block."),
        ...homework("5d2e8842-e7f9-4a1c-ae2b-579f974f8539", "ff628c6d-335a-49ee-a8a9-a86b38d579ff"),
      ],
    },
  ]
);
