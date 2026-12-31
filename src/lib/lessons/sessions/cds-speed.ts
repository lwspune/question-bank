import { clock, cross } from "../figures";
import { bars, motion, race, road, stretch, withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;

/** CDS Time, Speed and Distance. From /notes/cds-maths/tsd and the past questions. */
export const CDS_SPEED = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Time, Speed and Distance", slug: "cds-speed" },
  [
    {
      title: "Speed and average speed",
      goal: "Change units, and find average speed as all the distance over all the time.",
      recall: [
        ask("Units", "Change 72 km/h into metres a second.", "20 m/s.", r`$72 \times \frac{5}{18} = 20$.`),
        ask("Distance", "A car goes at 60 km/h for 2 and a half hours. How far?", "150 km.", undefined, after(motion(150, {}, ["60 km/h", 0, 150, 0, 2.5]))),
      ],
      basic: [
        ask("Go and come back", "You go 60 km at 30 km/h and return at 20 km/h. What is the average speed?", "24 km/h, not 25.", "120 km in 2 + 3 = 5 hours.", after(road("Home", "Town", ["60 km at 30 km/h", 2], ["60 km at 20 km/h", 3]))),
        idea("Average speed", r`\text{average} = \frac{\text{total distance}}{\text{total time}}`, ["Never average the speeds straight away.", "Find the time of each part, then add."], stretch("Start", "End", [[60, "60 km", 2, "at 30"], [60, "60 km", 3, "at 20"]])),
        q("78191912-e96e-4180-9373-b2e0104c9bae", after(stretch("Start", "End", [[12, "4 km/h", 3, "12 km"], [10, "5 km/h", 2, "10 km"]])), { trap: "4.5 is the plain average of 4 and 5. The times are not equal." }),
        q("adce0650-d5e2-4743-a844-ebcc3169aebc", after(stretch("Start", "End", [[600, "5 h", 5, "600 km"], [900, "10 h", 10, "900 km"]])), { faster: "1500 km in 15 hours." }),
        q("4a612b59-7ff3-4a82-890a-2fc155bda0e6", { faster: "Side 500 m, round 2 km. At 5 km/h that is 0.4 hour." }),
      ],
      build: [
        ask("Same distance", "Speeds are 2 : 3 over the same road. What is the ratio of times?", "3 : 2.", "Faster means less time.", after(race("A", "B", ["speed 2", 3], ["speed 3", 2]))),
        idea("Equal distances", r`\bar v = \frac{2ab}{a + b}`, ["Use it only when the two distances are the same.", "Three equal parts: 3 over the sum of 1/speed.", "Equal TIMES: then (a + b) ÷ 2 is right."], road("A", "B", ["at speed a", 3], ["at speed b", 2])),
        q("080be6e4-5d25-4f31-9ef4-508d585be410", after(road("Start", "Place", ["150 km at 50", 3], ["150 km at 30", 5])), { trap: "40 is the plain average. More time goes on the slow way.", faster: r`$\frac{2 \times 50 \times 30}{80} = 37.5$.` }),
        q("93a4243b-0d3c-4a06-a7d3-78bd1aaecf3f", { trap: "30 is (40 + 10 + 40) ÷ 3. Use total time instead." }),
        q("240927c1-3fe3-4a46-9ed3-e2f52ffe226d", { trap: "130/3 is the plain average of the three speeds.", faster: "Take AB = 120 km: 3 + 4 + 2 = 9 hours for 360 km." }),
        q("1217f8e7-bd0e-458a-83b8-1cc601a84b3b", after(road("Home", "School", ["4 km at 12 km/h", 2], ["4 km at 8 km/h", 3])), { trap: "4 km is one way. The question asks the total walk." }),
      ],
      exam: [
        q("3d1e060b-f0e3-4d6e-abe3-fd2caaa227ac", { faster: r`Try 40: $\frac{2 \times 60 \times 40}{100} = 48$.` }),
        q("71196371-cc4c-4031-bc5e-57898333905a", { faster: "Same distance: 2u × xt = 3u × 4t, so x = 6." }),
        challenge("60fa28c4-5adb-470b-b6b6-8a5957d105b6", { faster: "Try 240 km: thirds of 80 take 4 h 56 min, halves take 5 h." }),
      ],
      close: [
        wrong("Averaging speeds", "Go at 60, return at 40, so the average is 50", r`$\frac{2 \times 60 \times 40}{100} = 48$ km/h.`, road("A", "B", ["60 km/h", 2], ["40 km/h", 3])),
        recap("Average = total distance ÷ total time.", "Same distance: 2ab ÷ (a + b).", "Same distance: times are upside down of speeds.", "km/h to m/s: multiply by 5/18."),
        ...homework("a934ae08-bad8-4c15-9bf0-6d62305622c0", "9d710377-ba93-4c74-87ab-a89bdd3247cd", "7b9e747f-90d7-43ae-88ad-acd01549777e", "f8194d25-8fa0-41a2-b0f0-5af3567772b8", "c85eccb9-8ffc-4a51-a6de-8be792f004ca"),
      ],
    },
    {
      title: "Changing the speed",
      goal: "Use the ratio of speeds for late and early, and set up the equation when the time drops.",
      recall: [
        ask("Flip it", "Speed becomes 3/4 of usual. What does the time become?", "4/3 of usual.", undefined, after(race("Home", "Office", ["usual", 3], ["3/4 speed", 4]))),
        ask("Minutes", "How many hours is 40 minutes?", "2/3 of an hour."),
      ],
      basic: [
        ask("Late", "At 3/4 of his usual speed a man is 10 minutes late. Usual time?", "30 minutes.", "The time is 4/3 of usual, so the extra third is 10 minutes.", after(race("Home", "Office", ["usual 30 min", 3], ["slower 40 min", 4]))),
        idea("Same road, new speed", r`v_1 t_1 = v_2 t_2`, ["New speed p/q of usual: time is q/p of usual.", "Early and late: the two times differ by both added.", "Count in parts, then use the minutes."], race("A", "B", ["fast", 3], ["slow", 4])),
        q("03f850b6-a810-46e9-8326-0cae2cea64d4", after(bars(["usual time", [[5, "100 min"], [1, "20"]]])), { faster: "Speed 6/5, time 5/6. The one part saved is 20 minutes." }),
        q("19ea5fc1-4c63-4875-bcb4-569651ed6dc8", after(race("Home", "Office", ["usual 48", 48], ["late 60", 60])), { trap: "60 is the slow time. The question asks the usual one." }),
        q("919b5060-3ba4-4a0e-abb8-cd0df988873c", after(race("A", "B", ["X", 225], ["Y", 180])), { trap: "225 minutes is the time of X, not of Y.", faster: "Times 5 : 4. One part is 45 minutes." }),
      ],
      build: [
        ask("Early and late", "At 6 km/h you are 10 min early, at 5 km/h 10 min late. Are the times 0 or 20 minutes apart?", "20 minutes apart.", undefined, after(race("Home", "School", ["6 km/h", 1], ["5 km/h", 1.2]))),
        idea("Find the distance", r`\frac{d}{v_{slow}} - \frac{d}{v_{fast}} = \text{gap}`, ["Early + late = the gap in time.", "Put the gap in hours.", "Or test a distance both speeds divide."], race("A", "B", ["slow", 3], ["fast", 2])),
        q("da2d9420-48a4-4941-947d-b8d4fd302a16", after(race("Home", "Office", ["3 km/h: 160 min", 160], ["2 km/h: 240 min", 240])), { faster: "Try 6 km: 2 h and 3 h, gap 60 min. You need 80, so 8 km." }),
        q("35199655-cfed-4cbb-9ca5-f28b34316705", { faster: "At 40 km the gap is 1 hour, so 9 minutes is 6 km." }),
        q("134a1e65-2347-4412-87e9-5c0b77d60eaf", after(race("Start", "300 km", ["60 km/h: 5 h", 5], ["75 km/h: 4 h", 4])), { faster: "Try 60: 5 hours, and at 75 it is 4 hours." }),
        q("453d8822-a605-4f63-b544-f2ecf59a3990", { faster: "Try 25: 12 hours. At 30 it is 10 hours." }),
      ],
      exam: [
        q("f5acf38e-7cbe-41bf-981b-54ccc4048563", { faster: "Try 2.5: 48 minutes. At 3 it is 40 minutes." }),
        q("6afa9cdb-682c-4a32-b6a8-0402dcaa5cb8", { faster: "Try 800: 3.5 hours. At 700 it is 4 hours." }),
        q("d3eeaa63-067e-4e5d-8afd-fbf04ffc3a02", { faster: "Try u = 30: v = 25, and 700 and 840 minutes differ by 140." }),
        challenge("e5983f2f-6d7f-4dd9-91af-c8e9547993f7", { faster: "120 km, 4 h, 30 km/h faster saves 2 h. Only the y⁻¹ option gives 120." }),
      ],
      close: [
        wrong("Early minus late", "40 min early and 40 min late, so the gap is 0", "The gap is 40 + 40 = 80 minutes.", race("Home", "Office", ["early", 2], ["late", 3])),
        recap("Speed p/q of usual means time q/p of usual.", "Early + late = the time gap.", "Gap = d ÷ slow − d ÷ fast.", "Quadratics: try the options."),
        ...homework("2fb5d6ab-dab7-46d0-b38c-50978df6ec16", "46cb82ac-82e5-46e1-93d1-925b26fc62ff", "691a1fe2-e3c0-4eb3-8fb8-db0b7fad0e2b", "264f87b2-b2e5-477a-8468-62574d993c73"),
      ],
    },
    {
      title: "Trains",
      goal: "Find what length the train covers, and the relative speed when both move.",
      recall: [
        ask("Unit", "36 km/h in metres a second?", "10 m/s."),
        ask("Crossing a pole", "A train 100 m long goes at 10 m/s. Time to cross a pole?", "10 seconds.", undefined, after(motion(200, { marks: [[100, "pole"]] }, ["train", 0, 100, 0, 10, 100]))),
      ],
      basic: [
        ask("Crossing a bridge", "A 100 m train at 10 m/s crosses a 100 m bridge. Time?", "20 seconds.", "It must cover the train and the bridge: 200 m.", after(motion(300, { zones: [[100, 200, "bridge"]] }, ["train", 0, 200, 0, 20, 100]))),
        idea("What must be covered", r`t = \frac{L + P}{v}`, ["Pole or man standing: just the train, L.", "Platform or bridge: L + P.", "1 km/h is 5/18 m/s."], motion(300, { zones: [[100, 200, "platform P"]] }, ["L", 0, 200, 0, 10, 100])),
        q("74f50a6c-f31c-4ca0-bbf8-e071c4f3b9f9", after(motion(1000, { marks: [[500, "pole"]] }, ["500 m train", 0, 500, 0, 30, 500])), { faster: "60 km/h is 1 km a minute, so 30 s is 500 m." }),
        q("ac6816eb-0cb6-4f1b-a33a-aa43e67b826e", { trap: "20 m/s uses only the train. Add the 100 m platform." }),
        q("b510f00d-96d5-4f26-a7ab-be8f443cff6e", { trap: "36 is 10 m/s from the train alone. The distance is 200 m." }),
      ],
      build: [
        ask("Same way", "A train at 30 m/s passes a man walking the same way at 2 m/s. Speed between them?", "28 m/s.", undefined, after(motion(340, {}, ["train 30", 0, 300, 0, 10, 40], ["man 2", 40, 60, 0, 10]))),
        idea("Both moving", r`t = \frac{\text{length to cover}}{u \pm v}`, ["Same way: u − v. Opposite ways: u + v.", "A man in the other train is one point.", "Two trains crossing: add both lengths."], motion(400, {}, ["u", 0, 300, 0, 8, 100], ["v", 300, 0, 0, 8, 100])),
        q("b20268de-47bd-4e37-bece-fe15c7ec0a31", after(motion(480, {}, ["train 30", 0, 250, 0, 30, 225], ["man 3", 225, 250, 0, 30])), { faster: "30 − 3 = 27 km/h = 7.5 m/s." }),
        q("895bb9fc-dccf-4dfb-a123-266b0aa910a1", { faster: "40 km/h is 100/9 m/s. In 9 s that is 100 m." }),
        q("39fcd654-1553-4275-8480-9afdcef5d7fa", { faster: r`Same length twice: $9(v - 3) = \frac{75}{8}(v - 4)$, so $v = 28$.` }),
        q("603d3b29-f43e-4003-b3ad-b40e62fe1cb1", { faster: r`$8(v - 3) = 8.1(v - 4)$ gives $v = 84$.` }),
      ],
      exam: [
        q("89fcd198-d23c-4160-ace4-058761c01eb2", { faster: "u + v = 3(u − v) gives u = 2v." }),
        q("08746a6c-dc03-4e82-a316-1c7b7dadc27f", { trap: "He is a man in the other train. The 150 m is not used." }),
        q("ad313250-724e-4414-b0f3-9ce30ae7c31b", after(cross(["train Y", 18], 20, ["train X", 24])), { faster: "Cross the times: u : v = (20 − 18) : (24 − 20) = 1 : 2." }),
        challenge("ab8d9f3a-d57f-46f8-9ef9-d91954047180", { faster: "Take x = 1, y = 3, t = 1: speed 2, train 1 m, answer 5/2. Only one option." }),
      ],
      close: [
        wrong("Forgot the train", "A train passes a platform, so distance = platform length", "Distance = train + platform.", motion(300, { zones: [[100, 200, "platform"]] }, ["train", 0, 200, 0, 10, 100])),
        recap("Pole: L. Platform: L + P.", "Same way u − v, opposite u + v.", "A man in a train is one point.", "Two trains: add the two lengths."),
        ...homework("5f23814a-0484-455f-adef-0ef9d5a94241", "1df70df1-d6f6-4930-8da1-f6ac50566c2b", "7e906d0c-9389-4936-8daa-859187d76747"),
      ],
    },
    {
      title: "Chasing and meeting",
      goal: "Divide the gap by the relative speed to find when two people meet.",
      recall: [
        ask("Meet", "Two cyclists 30 km apart ride to each other at 10 and 5 km/h. After how long do they meet?", "2 hours.", undefined, after(motion(30, {}, ["10 km/h", 0, 20, 0, 2], ["5 km/h", 30, 20, 0, 2]))),
        ask("Catch", "B is 6 km ahead. A does 8 km/h, B does 5 km/h. When does A catch B?", "After 2 hours.", "A gains 3 km each hour.", after(motion(16, {}, ["A 8 km/h", 0, 16, 0, 2], ["B 5 km/h", 6, 16, 0, 2]))),
      ],
      basic: [
        ask("Head start", "You leave 10 minutes late and are 2 km/h faster. Does the gap shrink?", "Yes, by 2 km every hour.", undefined, after(motion(8, {}, ["friend", 1, 7, 0, 3], ["you", 0, 7, 0, 3]))),
        idea("The two formulas", r`t = \frac{\text{gap}}{u - v} \qquad t = \frac{\text{distance}}{u + v}`, ["Same way: subtract speeds.", "Towards each other: add speeds.", "Read what is asked: time, or place."], motion(12, {}, ["4 km/h", 0, 8, 0, 2], ["2 km/h", 12, 8, 0, 2])),
        q("418a7b1d-3fae-4635-a8ec-969126d3286a", after(motion(5, { marks: [[4, "4 km"]] }, ["X 4.8", 0.8, 4, 0, 40], ["Y 6", 0, 4, 0, 40])), { faster: "X is 0.8 km ahead. Y gains 1.2 km an hour, so 40 minutes." }),
        q("7e5e87c0-72ca-4b86-ad31-67ae282d6adc", after(motion(500, {}, ["thief 8", 100, 500, 0, 180], ["police 10", 0, 500, 0, 180])), { trap: "500 m is how far the policeman runs, not the thief." }),
        q("bc96cce3-8074-4302-8995-8e62ccbdd72e", after(motion(60, {}, ["thief 40", 0, 60, 0, 1.5], ["owner 60", 0, 60, 0.5, 1.5])), { trap: "One hour after the owner leaves is 1.5 hours after the theft." }),
      ],
      build: [
        ask("Different starts", "A leaves at 6 and B at 8 from 100 km apart, toward each other, 20 km/h each. When do they meet?", "At 9:30.", "A covers 40 km first, then 60 km is left at 40 km/h.", after(motion(100, {}, ["A", 0, 70, 0, 3.5], ["B", 100, 70, 2, 3.5]))),
        q("f6d5054e-9d42-47cd-adad-2c48edbfb096", after(motion(400, { marks: [[1000 / 3, "1000/3 km"]] }, ["A 80", 0, 1000 / 3, 0, 4.17], ["B 100", 0, 1000 / 3, 0.83, 4.17])), { trap: "200/3 km is only the head start, not the meeting place." }),
        q("3a617885-eb28-4c98-92d8-e522d1782bcf", after(motion(1320, {}, ["60 km/h", 0, 840, 0, 14], ["80 km/h", 1320, 840, 8, 14])), { faster: "First 8 hours: 480 km. Then 840 ÷ 140 = 6 hours more." }),
        q("97dec004-ae8a-4f38-be64-228cd1adc592", after(motion(1080, { marks: [[540, "midway"]] }, ["passenger 45", 0, 540, 0, 12], ["express 60", 1080, 540, 3, 12])), { trap: "They meet in the middle, so each covers 540 km." }),
      ],
      exam: [
        idea("After they meet", r`\frac uv = \sqrt{\frac{t_2}{t_1}}`, ["u takes t₁ hours after meeting, v takes t₂.", "The one who needs less time is faster.", "Check the order before the root."], motion(300, { marks: [[100, "meet"]] }, ["u", 0, 300, 0, 3], ["v", 300, 0, 0, 3])),
        q("0693d452-32b4-46ff-b356-93fe9ba658e4", after(motion(240, { marks: [[240, "240 km"]] }, ["A 60", 0, 240, 0, 4], ["B 80", 0, 240, 1, 4], ["C 120", 0, 240, 2, 4])), { faster: "A and B meet 4 hours after 5 pm. C has 2 hours for 240 km." }),
        challenge("970d9ac3-1183-458b-b0d2-5c99ef75a88f", { faster: r`$\frac{60}{v} = \sqrt{\frac14} = \frac12$, so $v = 120$.` }),
      ],
      close: [
        wrong("Add for a chase", "A chases B at 10 and 8 km/h, so speed = 18", "Same way: 10 − 8 = 2 km/h.", motion(20, {}, ["B 8", 4, 20, 0, 2], ["A 10", 0, 20, 0, 2])),
        recap("Same way: gap ÷ (u − v).", "Towards: distance ÷ (u + v).", "A late start is a gap of speed × time.", "Check which place or time is asked."),
        ...homework("6cca1ead-5fb9-47f8-87b4-068930b58603", "58066acc-0314-4893-a34f-de489a10f3ef"),
      ],
    },
    {
      title: "Boats, races and clocks",
      goal: "Use downstream and upstream speeds, race starts, and the angle of a clock's hands.",
      recall: [
        ask("River", "A boat does 8 km/h in still water. The stream is 2 km/h. Speed with it and against it?", "10 and 6 km/h.", undefined, after(road("Up", "Down", ["with: 10 km/h", 6], ["against: 6 km/h", 10]))),
        ask("Minute hand", "How many degrees does the minute hand turn in a minute?", "6°.", "360° in 60 minutes.", after(clock([[12, 0], [12, 10]]))),
      ],
      basic: [
        ask("Back to the boat", "Down 12 km/h and up 8 km/h. Boat speed and stream speed?", "Boat 10, stream 2.", "Half the sum, half the difference.", after(road("A", "B", ["down 12", 2], ["up 8", 3]))),
        idea("Boats", r`b = \frac{d + u}{2} \qquad s = \frac{d - u}{2}`, ["Downstream d = b + s. Upstream u = b − s.", "Equal times: distances go as speeds."], road("Up", "Down", ["down: b + s", 2], ["up: b − s", 3])),
        q("88ab4977-24e2-4dd1-9ff5-d6c2a201207d", after(road("Start", "Other", ["down 10 km/h", 2], ["up 2 km/h", 10])), { trap: "2 km/h is the upstream speed. The current is half of 10 − 2." }),
        q("3a1526fd-127b-4c5c-9d33-f0aca1436d89", { faster: "Speeds 3 : 2. The boat is 2.5 parts, the stream half a part: 3." }),
        q("0e2a8d0b-e234-4268-9802-cf253ea90833", { faster: "Try 10: 60/40 + 60/20 = 4.5 hours." }),
        q("e1e1f7d5-c578-4a58-94aa-8cfd317a3a8d", { faster: "Down 4.5, up 1.8: the other two are their half sum and half gap." }),
        q("375a40a9-bbbe-4459-81ef-59579faac8e6", { faster: "Boat : stream = (4 + 3) : (4 − 3) = 7 : 1." }),
      ],
      build: [
        ask("A start", "A runs 100 m while B runs 80 m. How much start makes it a tie?", "20 m for B.", undefined, after(race("Start", "Finish", ["A", 1], ["B with 20 m start", 1]))),
        idea("Races", r`v_A : v_B = D : (D - x)`, ["A beats B by x m: B ran only D − x.", "A start of s m: B runs only D − s.", "Beats by t seconds: B takes t more."], race("Start", "Finish", ["A", 9], ["B", 10])),
        q("94c13fde-c23e-4161-841b-7067b0162254", after(race("Start", "100 m", ["A: 60 s", 60], ["B: 92 m in 69 s", 69])), { faster: "A takes 60 s. B does 92 m in 69 s, which is 4/3 m/s." }),
        q("1e7357ef-1b85-4536-84c1-eb0ed47b0bc3", after(motion(1200, {}, ["Y, 6 parts", 0, 1200, 0, 200], ["X, 5 parts", 70, 1070, 0, 200])), { faster: "When Y has run 1200, X has run 1000 + 70 = 1070." }),
      ],
      exam: [
        idea("Clocks", r`\theta = |30h - 5.5m|`, ["Minute hand 6° a minute, hour hand 0.5°.", "Over 180°? Take it from 360°.", "The hands meet every 720/11 minutes."], clock([[3, 0], [3, 16]])),
        q("7dff968b-4569-4d7f-b991-ccf9e9c38670", after(clock([[4, 40]])), { trap: "120° keeps the hour hand on 4. It has moved on towards 5." }),
        q("e52ffa35-34d8-4cef-afe8-26b5dc68f08e", { faster: "The gap at 3 is 90°. The minute hand gains 5.5° a minute." }),
        q("3958338e-9432-426f-acb9-2f483e6b1ed5", { trap: "He gains 3.2 laps, so he passes only 3 times." }),
        challenge("22ba0b00-c16f-4d8e-bf84-5f5cb9d0a1fc", { faster: "A : C = 260 : 255 since B = D. So A wins by 6000 × 5 ÷ 260 = 115.38 m." }),
      ],
      close: [
        wrong("Halve the gap", "Down 10, up 2, so the stream is 10 − 2 = 8", "The stream is (10 − 2) ÷ 2 = 4 km/h.", road("A", "B", ["down 10", 1], ["up 2", 5])),
        recap("Boat = half the sum, stream = half the gap.", "A start of s m: the other runs D − s.", "Clock angle: |30h − 5.5m|.", "Count only whole laps."),
        ...homework("812474ba-e6b7-47fa-bce9-f21bfa65366c", "01826fa7-5056-445b-9c90-75f74caaf627", "70113ad8-abf5-4c79-baa6-42cbb4380b9e", "5aa06716-62f1-436d-b36d-92f9c553b3f3", "9d9a0f7d-dfc4-42a2-a516-3bd02f2b4ee5"),
      ],
    },
  ]
);
