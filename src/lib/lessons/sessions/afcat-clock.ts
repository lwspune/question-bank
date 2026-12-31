import { angleAt, clock, mirror, numbers } from "../figures";
import { bars, equalParts, motion, withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
/** The hands run from one time to another. */
const run = (h: number, m: number, h2: number, m2: number) => clock([[h, m], [h2, m2]]);
/** In one true hour, how far a faulty clock gets. */
const hourOf = (shown: number) => motion(Math.max(60, shown), { marks: [[0, "0"], [60, "60 min"]] }, ["true", 0, 60, 0, 1], ["clock", 0, shown, 0, 1]);
const meets = ["12:00", "1:05", "2:11", "3:16", "4:22", "5:27", "6:33", "7:38", "8:44", "9:49", "10:55", "12:00"];
const meetings = (from = 0, to = 10) => numbers(meets, (_, i) => i >= from && i <= to, 6);

/** AFCAT Clock. From /notes/afcat-maths/clock, shortened. */
export const AFCAT_CLOCK = chapter(
  { exam: "AFCAT", subject: "Numerical Ability", chapter: "Clock", slug: "afcat-clock" },
  [
    {
      title: "How fast the hands move",
      goal: "Know the speed of each hand, and how fast one gains on the other.",
      recall: [
        ask("Full turn", "How many degrees in one full turn?", "360°.", undefined, clock([[12, 0]])),
        ask("One turn", "How long does each hand take for one full turn?", "Minute hand: 60 minutes. Hour hand: 12 hours."),
      ],
      basic: [
        ask("Two neighbours", "A full turn is 360°. How many degrees from 12 to 1?", r`$360 \div 12 = 30°$.`, undefined, after(angleAt(1, 0))),
        idea("Speed of each hand", r`\text{minute hand } 6° \qquad \text{hour hand } \tfrac12° \quad \text{in 1 minute}`, ["Number to number: 30°.", "Minute hand: 360° in 60 minutes.", "Hour hand: 30° in 60 minutes.", "The hour hand never stops."], run(12, 0, 1, 0)),
        q("3b9328f7-47ec-4eda-be4d-7ff141002424"),
        q("40fd7a3e-5ace-4785-8d78-adf3c80b30eb", after(run(12, 0, 1, 0))),
        q("e49881db-d82e-4439-9094-d7a3f1944068"),
        q("2c88d742-ce09-43f8-97e9-5a6cb1cf1f88", after(run(12, 0, 12, 10))),
      ],
      build: [
        ask("Where is it?", "At 4:30, is the hour hand on the 4?", "No. It is halfway from 4 to 5.", undefined, after(run(4, 0, 4, 30))),
        idea("Degrees from 12", r`\text{hour hand} = 30h + \tfrac12 m \qquad \text{minute hand} = 6m`, ["30° for each hour.", "Half a degree for each minute.", r`At 4:30: $120 + 15 = 135°$.`], run(4, 0, 4, 30)),
        q("b9aa04e8-da0a-4299-b712-54737b2f370f", after(run(8, 0, 15, 0))),
        q("f26b550a-1e2f-4906-9772-3677aeb2efc5", run(6, 15, 6, 35)),
        q("883046eb-33f0-46c4-ad6c-8f29c6ceba80", run(12, 0, 18, 15)),
        q("f9b84f78-7396-43a8-b4d3-c1e7a9b4c45a", after(run(9, 0, 9, 15))),
      ],
      exam: [
        ask("A race", "Minute hand 6°, hour hand ½°, every minute. How much does the minute hand gain?", "5½° every minute.", undefined, run(12, 0, 1, 0)),
        idea("Closing a gap", r`t = \frac{\text{gap}}{5\frac12} = \frac{2 \times \text{gap}}{11}`, ["Same direction: subtract the speeds.", "Find the gap in degrees.", "Divide by 5½."], run(1, 0, 1, 5.45)),
        q("a0734088-1eb8-4106-b5a8-fda1dab7e363"),
        q("340a5e68-f148-4342-adcd-43886a020126", after(run(12, 0, 1, 0))),
        q("2a93ed42-12a8-4dcb-99ce-daea39b96c2c", after(run(1, 0, 1, 5.45))),
        q("d118c2ca-0142-4f2b-bea3-f20f0c86d6b9", after(run(12, 0, 13, 5.45))),
        challenge("b1281f53-1f6e-443f-be40-3241ca6d3fd3", after(run(12, 0, 12, 16.36))),
      ],
      close: [
        wrong("The hour hand creeps", "At 9:15 the hour hand is at 270°", "270° + 7½° = 277½°", run(9, 0, 9, 15)),
        recap("Minute hand: 6° a minute.", "Hour hand: ½° a minute.", "Gain: 5½° a minute.", "Time = gap ÷ 5½."),
        ...homework("58f61ff7-1566-472e-bb89-c0b29a0afd41", "5fa3e473-cbdc-4eb4-a7d3-c3767770549c", "e2aeeb50-56a4-46c9-b591-57e692fb9fb4", "f259b985-55ad-472b-aa19-bbe4b84fbf83"),
      ],
    },
    {
      title: "Angle between the hands",
      goal: "Find the angle at any time, and give the one that is asked.",
      recall: [
        ask("Hour hand", "Where is the hour hand at 2:20? In degrees from 12.", r`$60 + 10 = 70°$.`, undefined, run(2, 0, 2, 20)),
        ask("Minute hand", "And the minute hand at 2:20?", r`$20 \times 6 = 120°$.`),
      ],
      basic: [
        ask("On the hour", "Angle at 2:00? At 10:00?", "60° both times: 2 gaps.", undefined, after(angleAt(10, 0))),
        idea("On the hour", r`\text{angle} = 30° \times \text{gaps}`, ["Count the gaps the short way.", "3:00 and 9:00: right angle.", "6:00: straight line."], angleAt(9, 0)),
        q("8ffdd9c0-5467-427a-ae1c-a1891a25b739", after(angleAt(4, 0))),
        q("81b8c7bf-7dcb-48b3-b089-935360cd75f5", after(angleAt(9, 0))),
        q("7cb36fb6-bb0c-4be6-afcd-0687c7149e52", after(angleAt(2, 0))),
      ],
      build: [
        ask("Half past", "At 3:30, is the angle 90°?", "No, 75°. The hour hand has moved 15° on.", undefined, after(run(3, 0, 3, 30))),
        idea("At any time", r`\text{angle} = \left|30h - \tfrac{11}{2} m\right|`, ["Bigger minus smaller.", r`3:30 gives $165 - 90 = 75°$.`, "Or find each hand, then subtract."], angleAt(3, 30)),
        q("79e6c91e-4dc4-470f-af70-35db7b105bc0", after(angleAt(5, 30))),
        q("cd5a273a-0984-4905-a360-5d0fdec235d4", after(angleAt(3, 30))),
        q("0ba67915-4496-4e40-a556-e83af61a0a17", after(angleAt(5, 25))),
        q("52c11bdf-97d5-41dd-a309-63dc513e1dd1", after(angleAt(10, 30))),
        q("2df41a70-6be7-4a37-b0a8-a4fb335c86a9", after(angleAt(2, 38))),
      ],
      exam: [
        ask("Two ways round", "At 10:40 the hands are 80° apart. How far the long way?", r`$360 - 80 = 280°$.`, undefined, after(angleAt(10, 40, "reflex"))),
        idea("Which angle?", r`\text{more than } 180° \;\Rightarrow\; 360° - \text{angle}`, ["No word given: the smaller one.", "Reflex: the bigger one.", "At 12 and some minutes, take h = 0."], angleAt(10, 40, "reflex")),
        worked("Past 180", "Angle at 12:50?", [r`$h = 0$: $\frac{11}{2} \times 50 = 275°$.`, "More than 180°, so go the other way."], "85°", after(angleAt(12, 50))),
        q("ae51382e-f481-4e68-bf3c-6a62bdf95e9d", after(angleAt(9, 20))),
        q("342371a9-78ea-4907-90f8-fff934cd5a0f", after(angleAt(11, 50))),
        q("9692fb62-656c-4efe-b223-9a7e7c68d672"),
        q("0856e642-ba5d-44f7-8f86-298ff93df26a", after(angleAt(2, 15))),
        challenge("6394e909-b118-4d8e-915b-372368b2e040", run(5, 10, 5, 40)),
      ],
      close: [
        wrong("At half past", "8:30: from 8 to 6 is 60°", "The hour hand is past 8: 75°", angleAt(8, 30)),
        recap("On the hour: 30° a gap.", "Any time: 30h and 5½m, subtract.", "Over 180°: take it from 360°.", "Reflex: the long way."),
        ...homework("003687d2-59f2-4346-98a2-bba9993e4f31", "2113e0d5-62ab-4c05-82b4-470439c016ba", "87dfa1fb-c0e3-42d8-9099-9b6af3af7739", "dc25d247-14ff-444c-a184-4a30edd5cbef"),
      ],
    },
    {
      title: "Together, opposite, at an angle",
      goal: "Find when the hands make a given angle, and how often in a day.",
      recall: [
        ask("Gain", "How many degrees does the minute hand gain in a minute?", "5½°.", undefined, run(12, 0, 1, 0)),
        ask("Gap", "At 4:00, how far ahead is the hour hand?", "120°.", undefined, after(angleAt(4, 0))),
      ],
      basic: [
        ask("Catch up", "It is 4:00. After how many minutes are the hands together?", r`$120 \div 5\frac12 = \frac{240}{11} = 21\frac{9}{11}$.`, "Close the gap of 120°.", after(run(4, 0, 4, 21.82))),
        idea("Together or opposite", r`m = \tfrac{2}{11} \times 30h \qquad m = \tfrac{2}{11}(30h \pm 180)`, ["Together: close the gap.", "Opposite: end up 180° apart.", "Keep the m from 0 to 60."], run(4, 0, 4, 21.82)),
        q("944bd8c7-ef84-443a-aab9-aeb4742ea2f2", after(run(4, 0, 4, 21.82))),
        q("8812e4e9-67cd-4210-bd2d-c7dc96d7a35a", after(run(1, 0, 1, 5.45))),
        q("10fce9fe-f6ca-401c-95a6-4a674417b963", after(run(8, 0, 8, 10.91))),
        q("876c1705-81b4-40bb-8dae-8bef72d30bf9", after(run(3, 0, 3, 49.09))),
      ],
      build: [
        ask("Pass it by 90", "It is 2:00. The minute hand must get 90° ahead. How much must it gain?", "60 + 90 = 150°.", undefined, after(run(2, 0, 2, 27.27))),
        idea("At a given angle", r`m = \tfrac{2}{11}(30h \pm \text{angle})`, ["Minus: before they meet.", "Plus: after they meet.", "Drop an m outside 0 to 60.", "1 minute mark = 6°."], run(2, 0, 2, 27.27)),
        q("079da7ff-315c-415e-a46c-09fc31dd7a5f", after(run(2, 0, 2, 27.27))),
        q("43eebfc2-8dcc-4419-ac55-a42734cdbb57", after(run(4, 0, 4, 38.18))),
        q("8f6ecbbe-1bc1-4365-b98a-25ea48761202", after(run(1, 0, 1, 18.55))),
        q("5f54a1b8-a74b-4bdd-b323-72832b3be893", after(run(8, 0, 9, 0))),
        q("335ef9f2-1554-481c-ace4-51fc904c16b9", after(run(3, 0, 3, 12))),
      ],
      exam: [
        ask("Count them", "From one 12:00 to the next, how many times do the hands meet? Count one 12:00.", "11, not 12. There is no meeting between 11 and 12.", undefined, after(meetings())),
        idea("How many times", undefined, ["In 12 hours: together 11, opposite 11, right angle 22.", "In a day: 22, 22 and 44.", "A short stretch: list the times."], meetings()),
        q("3a5e3b95-8a49-473e-8b81-865712280485"),
        q("448cd8c3-6610-432a-b728-ed68aaf08999"),
        q("77bb54f8-4759-4ded-8dfe-6b53c2541f32"),
        q("7c5ec3ae-bc86-4854-b802-e7bbd71d499c", after(meetings(9, 11))),
        q("bde2ce26-b55b-42e7-bd94-d0a078fb818f", after(meetings(7, 11))),
        q("d6855600-70e8-4ccf-83f2-a8e7108be032"),
        challenge("30b46093-6cd3-41d0-9fb8-f6d4294d70ef"),
      ],
      close: [
        wrong("Once an hour?", "12 hours, so they meet 12 times", "11 times: every 65 5/11 minutes", meetings()),
        recap("Together: gap ÷ 5½.", "An angle: before and after.", "11, 11, 22 in 12 hours.", "Double it for a day."),
        ...homework("e52a4f19-1d4b-4e17-9e3a-59be27653c0d", "29bcbff3-c734-446b-a259-03293c2892de", "e432bd60-1976-4e6d-ba9f-0f0c39f4ac0b", "1827f601-6afe-476a-9521-538e8c60e884", "943592fa-c0e8-4b33-9fc8-ef060a04143c", "eef0d186-db37-429c-8e1a-9b7d2a7b8e17"),
      ],
    },
    {
      title: "Clock in a mirror",
      goal: "Go from the clock to its image and back with one subtraction.",
      recall: [
        ask("Left and right", "You lift your right hand in front of a mirror. Which hand does your image lift?", "Its left hand."),
        ask("Subtract time", "Take 2:15 from 11:60.", "9:45."),
      ],
      basic: [
        ask("Look in the mirror", "A clock shows 2:00. What does the mirror show?", "10:00.", undefined, after(mirror(2, 0))),
        idea("Image time", r`\text{image} = 11{:}60 - \text{time}`, ["The mirror swaps left and right.", "11:60 is 12:00, easy to subtract from.", "Check: the two times add to 12:00."], mirror(2, 0)),
        q("4d5ac971-4162-4324-9ffa-bb23c9cc4dc1", after(mirror(3, 0))),
        q("05ab2799-e8a3-468f-8116-826fd97a4927", after(mirror(2, 15))),
        q("8791e337-a13b-4918-866d-1a6dcdf04ce4", after(mirror(8, 30))),
        q("9670d726-4035-40c1-9040-f57e6c8760ba", after(mirror(4, 20))),
        q("ab17d7c0-f227-417c-93e4-09b5863cc441", after(mirror(7, 25))),
      ],
      build: [
        ask("Go back", "The mirror shows 10:00. What is the real time?", "2:00. The same subtraction.", undefined, after(mirror(2, 0))),
        idea("Real time from the image", r`\text{real} = 11{:}60 - \text{image}`, ["Image of the image is the clock.", "So the same rule works backwards.", "Read what is asked: image or real."], mirror(1, 40)),
        q("5e800c78-58a8-4efe-beab-349d0df22714", after(mirror(1, 40))),
        q("6031dc29-2e56-4922-9949-a186e1d7150d", after(mirror(4, 40))),
        q("4ada78b5-720c-4243-9fd8-29db63a6e83b", after(mirror(10, 45))),
        q("580d3427-6e90-47af-a5cc-52421751d11f", after(mirror(10, 30))),
        q("8a6e6da0-0fa0-44d4-a4cc-7bdeb9f75bdd", after(mirror(8, 20))),
      ],
      exam: [
        ask("After 11", "11:60 − 11:20 = 0:40. What does the clock call that?", "12:40.", undefined, after(mirror(11, 20))),
        idea("Edges and twists", undefined, ["0:40 is read as 12:40.", "Before you subtract, read 12:35 as 0:35.", "Time has passed? Find the real time first."], mirror(11, 20)),
        q("9816bea8-483a-49a1-b4ab-28b17c47387b", after(mirror(11, 45))),
        q("ddbd219b-16f2-4569-aad1-73aba6c58c21", after(mirror(11, 25))),
        q("c364c53a-6e73-4361-b9b3-741161e24be6", after(mirror(10, 30))),
        q("6c663594-94e2-4880-9eeb-8e0cd1bd6cc3", after(mirror(6, 45))),
        q("6433000f-44d1-48a7-a616-aebfcd07cca5"),
        challenge("f522ab64-ff2e-4e1f-adc6-aa7ad04a186a", after(mirror(4, 30))),
      ],
      close: [
        wrong("60 minutes in an hour", "12:00 − 6:45 = 6:15", "11:60 − 6:45 = 5:15", mirror(6, 45)),
        recap("Image = 11:60 − time.", "Real = 11:60 − image.", "0 hours is 12.", "Time passed: real time first."),
        ...homework("e5eaf941-bfb5-4a5a-be0e-d31c37e42d7b", "862b0d74-77db-4090-a98e-745a50099e48", "7fde0f8f-fbc8-4410-9c2c-e84249849151", "11158985-ed4e-47d9-9171-a026f93fd69b"),
      ],
    },
    {
      title: "Clocks that run wrong",
      goal: "Find what a wrong clock shows, the true time, and when it is right again.",
      recall: [
        ask("Fast or slow", "It is 5:00. Your watch says 5:10. Fast or slow?", "10 minutes fast."),
        ask("Hours", "How many hours from 8:00 AM to 5:00 PM?", "9 hours."),
      ],
      basic: [
        ask("Gains", "A clock gains 5 minutes an hour. Set right at 12:00. What does it show at 3:00?", "3:15.", "3 hours, 5 minutes each.", hourOf(65)),
        idea("What it shows", r`\text{shows} = \text{true time} \pm \text{rate} \times \text{hours}`, ["Gains: add. Loses: subtract.", "Every 2 hours? Count the twos."], hourOf(65)),
        q("66db9e4f-cce6-437e-b1ea-86e680d8ba0f", after(equalParts(["6 hours, 5 minutes each", 6, "5"]))),
        q("a880a750-8c3d-4b3b-8252-93cf6216506e", after(equalParts(["5 hours, 4 minutes each", 5, "4"]))),
        q("327dade7-15b5-4b32-91f8-786f42a2a25f", after(equalParts(["6 spells of 2 hours", 6, "5"]))),
        q("07ad8edf-ce1f-4eea-9b5e-442ddfe889c6", after(equalParts(["4 spells of 3 hours", 4, "10"]))),
      ],
      build: [
        ask("Comes right", "A clock is 10 minutes fast and loses 5 minutes an hour. When is it right?", "After 2 hours.", undefined, equalParts(["10 minutes to lose", 2, "5"])),
        idea("When is it right?", r`\text{hours} = \frac{\text{minutes wrong}}{\text{minutes an hour}}`, ["Fast must lose. Slow must gain.", "Set right and left alone: it is right again after 12 hours of error.", "12 hours = 720 minutes."], equalParts(["10 minutes to lose", 2, "5"])),
        q("19b4a765-44cf-4d89-9097-d64c5cf0f1b9", after(equalParts(["15 minutes to gain", 3, "5"]))),
        q("c1798ac8-d569-4d7e-897e-3a9ff3706c24", after(equalParts(["20 minutes to lose", 5, "4"]))),
        q("71903164-c41c-42d3-9269-f25c45bae398", after(bars(["18 minutes to lose", [[4, "4"], [4, "4"], [4, "4"], [4, "4"], [2, "2"]]]))),
        q("359e9d37-2e55-418f-a222-845a4f55f7f6", after(bars(["40 minutes to lose", [...Array.from({ length: 6 }, (): [number, string] => [6, "6"]), [4, "4"]]]))),
        q("1bee9f7a-97ce-41cf-ae53-3169fedf6362", hourOf(75)),
      ],
      exam: [
        ask("Back to true time", "A clock loses 10 minutes an hour. It has moved 50 minutes. How long really?", "1 hour.", undefined, hourOf(50)),
        idea("True time", r`\text{true} = \text{shown} \times \frac{60}{60 \pm \text{rate}}`, ["Gains 6: it shows 66 for every true 60.", "Loses 4: it shows 56 for every true 60.", "Turn hours into minutes first."], hourOf(50)),
        q("fe622023-1bfd-4466-a862-d57bceb25d14", hourOf(54)),
        q("ebf82ff0-4814-4d4c-b79e-29e88fe4ebb9", after(hourOf(30))),
        q("2951e27d-36da-4cfd-b95c-a2553888f4d0", hourOf(56)),
        q("72d4a7ca-726b-45b9-a50d-3f4a377e9681", hourOf(66)),
        q("e5d054ee-d931-4175-b24a-e814f28da072", hourOf(50)),
        challenge("406678fa-d310-4adb-a631-74d70daf55fd", motion(66, { marks: [[60, "60 min"]] }, ["A", 0, 64, 0, 1], ["B", 0, 54, 0, 1])),
      ],
      close: [
        wrong("Right again", "Gains 60 minutes, so it is right again", "It must gain 12 hours: 720 minutes", clock([[12, 0], [1, 0]])),
        recap("Error = rate × hours.", "Comes right: wrong ÷ rate.", "Right again: 720 ÷ rate.", "True = shown × 60 ÷ what it shows in an hour."),
        ...homework("636fc44a-359e-466c-b6d5-48d182180035", "b2d4a2d3-666d-42be-a567-ec72ecf25d0a", "30db83ef-0477-427d-88ff-63302cf42c92", "a6ae0af7-5480-4527-a2ce-d526f43423f3", "f405595b-ff18-4237-8f4a-4757ec81ab24", "9ee79492-abd7-4e6c-93ef-0381e5f90355"),
      ],
    },
  ],
);
