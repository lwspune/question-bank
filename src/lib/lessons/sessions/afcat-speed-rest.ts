import { bars, dial, motion, race, road, withAnswer } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;

/** AFCAT Speed, Time and Distance, sessions 4 to 10. From /notes/afcat-maths, shortened. */
export const AFCAT_SPEED_REST = chapter(
  { exam: "AFCAT", subject: "Numerical Ability", chapter: "Speed, Time and Distance", slug: "afcat-speed-time-distance" },
  [
    {
      title: "Relative speed: meeting and catching up",
      goal: "Decide whether to add or subtract two speeds, then find when and where two people meet or one catches the other.",
      recall: [
        ask("Gap after one hour", "Two cars leave the same point the same way at 60 km/h and 50 km/h. How far apart are they after 1 hour?", "10 km.", "One goes 60 km, the other 50 km.", motion(60, {}, ["50 km/h", 0, 50, 0, 1], ["60 km/h", 0, 60, 0, 1])),
        ask("And the opposite way", "Now they leave in opposite directions. How far apart are they after 1 hour?", "110 km.", "60 km one way and 50 km the other way.", motion(110, { marks: [[50, "start"]] }, ["60 km/h", 50, 110, 0, 1], ["50 km/h", 50, 0, 0, 1])),
      ],
      basic: [
        ask("How fast does the gap change?", "Two people 12 km apart walk towards each other at 4 km/h and 2 km/h. By how much does the gap shrink in one hour?", "6 km every hour, so they meet after 2 hours.", undefined, motion(12, {}, ["4 km/h", 0, 8, 0, 2], ["2 km/h", 12, 8, 0, 2])),
        idea("Relative speed: how fast the gap changes", r`\text{opposite ways: } a + b \qquad \text{same way: } a - b`, ["Moving towards each other or apart: add the speeds.", "Moving the same way: subtract the smaller from the bigger.", "Time = gap ÷ relative speed."]),
        q("d096e67a-b913-46ea-ae89-478f97ec5668", withAnswer(motion(40, {}, ["45 km/h", 0, 33.75, 0, 0.75], ["40 km/h", 0, 30, 0, 0.75]))),
        q("09647c61-b3cb-4ef1-a545-3e204df727d9"),
        worked("When and where they meet", "Two towns are 360 km apart. Trains leave them together, towards each other, at 50 km/h and 70 km/h. When and where do they meet?", ["Towards each other, so add: $50 + 70 = 120$ km/h.", "Time: $360 \\div 120 = 3$ h.", "The first train has gone $50 \\times 3 = 150$ km."], "After 3 h, 150 km from the first town", withAnswer(motion(360, { marks: [[150, "150 km"]] }, ["50 km/h", 0, 150, 0, 3], ["70 km/h", 360, 150, 0, 3]))),
        q("d80d0711-c8b3-47aa-981a-d0a28d4f4b87", withAnswer(motion(500, { marks: [[200, "200 km"]] }, ["20 km/h", 0, 200, 0, 10], ["30 km/h", 500, 200, 0, 10]))),
      ],
      build: [
        ask("A late start", "A car leaves P at 7 am at 40 km/h. At 8 am another car leaves Q, 400 km away, towards P. How big is the gap at 8 am?", "360 km. The first car has already gone 40 km."),
        worked("One starts later", "P and Q are 400 km apart. A car leaves P at 7 am at 40 km/h. Another leaves Q at 8 am at 50 km/h towards P. When do they meet?", ["Gap at 8 am: $400 - 40 = 360$ km.", "Now both move. They close at $40 + 50 = 90$ km/h.", "$360 \\div 90 = 4$ h after 8 am."], "12 noon", motion(400, {}, ["P: 40 km/h, from 7 am", 0, 200, 0, 5], ["Q: 50 km/h, from 8 am", 400, 200, 1, 5])),
        q("2587d6ec-967c-4927-a2ea-00132126c358"),
        idea("Catching up from behind", r`\text{time} = \dfrac{\text{head start}}{\text{faster} - \text{slower}}`, ["The chaser gains only the difference of the speeds.", "A head start in time is a gap: slower speed × that time.", "The chaser runs further, by exactly the head start."], motion(180, {}, ["ahead", 60, 180, 0, 3], ["chaser", 0, 180, 0, 3])),
        q("4bfdb713-ca92-48f6-b220-5e9c76eec7f8", motion(1000, {}, ["thief, 8 km/h", 200, 1000, 0, 360], ["policeman, 10 km/h", 0, 1000, 0, 360])),
        q("18ec94b1-ed2f-4192-9f9c-e8fc4028eb17", motion(800, {}, ["thief, 80 km/h", 0, 800, 0, 10], ["police, 100 km/h, 2 h later", 0, 800, 2, 10])),
      ],
      exam: [
        q("1d348bd7-f26b-4e67-878a-18b0dda28546", withAnswer(motion(1320, { marks: [[600, "600 km"]] }, ["50 km/h", 0, 600, 0, 12], ["60 km/h", 1320, 600, 0, 12]))),
        q("1e5a011a-bb7d-414d-bd87-2a620575fc4a"),
        worked("The bird between two trains", "Two trains 150 km apart run towards each other at 40 km/h and 35 km/h. A bird flies to and fro between them at 60 km/h until they meet. How far does it fly?", ["Do not follow the zigzags. Ask how long it flies.", "The trains meet after $150 \\div 75 = 2$ h.", "The bird flies for those 2 h at 60 km/h."], "120 km", motion(150, {}, ["40 km/h", 0, 80, 0, 2], ["35 km/h", 150, 80, 0, 2])),
        q("27cbc83f-88c5-4fd5-ae1a-ad9bab8a811e"),
        idea("After they meet", r`\dfrac{v_A}{v_B} = \sqrt{\dfrac{t_B}{t_A}}`, ["$t_A$ and $t_B$ are the times each still needs after meeting.", "The one that finishes sooner is the faster one."]),
        challenge("9a8b3e5b-9462-4a3d-aa06-5280efeef17f"),
      ],
      close: [
        wrong("Moving apart still adds", "Cars drive away from each other at 30 and 50 km/h: gap grows at $50 - 30 = 20$ km/h", "Opposite ways, so it grows at $50 + 30 = 80$ km/h", withAnswer(motion(80, { marks: [[30, "start"]] }, ["50 km/h", 30, 80, 0, 1], ["30 km/h", 30, 0, 0, 1]))),
        recap("Opposite ways: add the speeds. Same way: subtract.", "Time = gap ÷ relative speed.", "A late start: first take off what the early one covered alone.", "Bird problems: bird's speed × meeting time."),
        ...homework("156a4dc3-1d62-4f90-b576-35f7772ec9d8", "03d9ede0-d614-4158-b796-b40b2fd605c0", "0674082c-3d7d-4d55-bfcf-21b43d3b6d4b", "00e36dc4-a0a6-4eb8-b71c-c4eeca1339d5", "051be050-f4db-46dc-a6c1-6229edb1b18d", "ddb041bf-d2eb-4fbf-9761-ff932c13c7d5"),
      ],
    },
    {
      title: "Trains",
      goal: "Find how long a train takes to pass a pole, a platform, a person or another train.",
      recall: [
        ask("Change the units", "Write 72 km/h and 90 km/h in m/s.", "20 m/s and 25 m/s.", r`Multiply by $\tfrac{5}{18}$.`),
        ask("Add or subtract?", "Two trains go the same way at 60 km/h and 45 km/h. What is their relative speed? And if they go opposite ways?", "15 km/h the same way, 105 km/h opposite ways."),
      ],
      basic: [
        ask("Passing a pole", "A 100 m train passes a pole. How far does the front of the train travel, from reaching the pole until the back clears it?", "100 m: its own length.", undefined, motion(300, { marks: [[150, "pole"]] }, ["100 m train", 50, 150, 0, 1, 100])),
        idea("A pole or a standing man: one train length", r`\text{time} = \dfrac{\text{length of train}}{\text{speed}}`, ["Change the speed to m/s first, because the length is in metres.", "Any thin thing counts as a pole: a post, a tree, a standing man."]),
        q("0ec04fa8-7d40-451d-a1ff-4766d69f16a7", withAnswer(motion(300, { marks: [[150, "post"]] }, ["20 m/s", 30, 150, 0, 6, 120]))),
        ask("Now a platform", "The same 100 m train passes a 150 m platform. How far does the front travel, until the back clears the platform?", "250 m: the train plus the platform.", undefined, motion(400, { zones: [[125, 275, "150 m"]] }, ["100 m train", 25, 275, 0, 1, 100])),
        idea("A platform or a bridge: add its length", r`\text{time} = \dfrac{\text{train} + \text{platform}}{\text{speed}}`, ["Distance = length of train + length of platform.", "So platform = speed × time − length of train."]),
        worked("Crossing a platform", "A 200 m train at 90 km/h crosses a 300 m platform. How long does it take?", [r`$90 \times \tfrac{5}{18} = 25$ m/s.`, "Distance: $200 + 300 = 500$ m.", "Time: $500 \\div 25$."], "20 seconds", motion(740, { zones: [[220, 520, "300 m"]] }, ["200 m train", 20, 520, 0, 20, 200])),
        q("1ef34bf2-bab6-46d1-8a53-c0161f817a2a", withAnswer(bars(["Signal post", [[10, "10 s: itself"]]], ["Bridge", [[10, "10 s: itself"], [10, "10 s: bridge"]]]))),
      ],
      build: [
        ask("The extra time", "A train passes a pole in 5 s and a 200 m platform in 10 s. What does it do in the extra 5 seconds?", "It covers the 200 m of the platform. So its speed is 40 m/s.", undefined, withAnswer(bars(["Pole", [[5, "5 s"]]], ["Platform", [[5, "5 s: itself"], [5, "5 s: 200 m"]]]))),
        idea("Two crossings give the speed", r`\text{speed} = \dfrac{\text{extra length}}{\text{extra time}}`, ["Pole and platform: the extra length is the whole platform.", "Two platforms: the extra length is their difference.", "Then length of train = speed × time for the pole."], bars(["Pole", [[5, "train"]]], ["Platform", [[5, "train"], [6, "extra length"]]])),
        q("06c1e6c7-5ff1-4e93-be4d-70bc24b63c88", withAnswer(bars(["Standing man", [[8, "8 s"]]], ["Platform", [[8, "8 s"], [20, "20 s: 140 m"]]]))),
        idea("A moving man: use the relative speed", r`\text{time} = \dfrac{\text{length of train}}{\text{relative speed}}`, ["He walks the same way as the train: subtract his speed.", "He walks towards it: add his speed.", "The distance is still only the train's length."], motion(300, {}, ["train", 10, 190, 0, 1, 90], ["man, same way", 100, 190, 0, 1])),
        q("05d052c6-09e2-4783-b3ac-6c81eecb70b9", motion(300, {}, ["train, 60 km/h", 20, 120, 0, 6, 110], ["man, 6 km/h", 130, 120, 0, 6])),
        q("9b32cfdb-62c1-4401-a4b8-869134c6626c", motion(400, {}, ["man in the slower train", 200, 280, 0, 8], ["faster train", 200, 100, 0, 8, 180])),
      ],
      exam: [
        ask("Two trains", "A 190 m train and a 230 m train go past each other. What distance do they cover together, from front meeting front to back leaving back?", "420 m: both lengths.", undefined, motion(840, {}, ["190 m train", 230, 440, 0, 1, 190], ["230 m train", 420, 210, 0, 1, 230])),
        idea("Two trains: both lengths, relative speed", r`\text{time} = \dfrac{L_1 + L_2}{\text{relative speed}}`, ["Opposite ways: add the speeds. It is over quickly.", "Same way, overtaking: subtract. It takes much longer."], motion(1000, {}, ["overtaking: 50 km/h", 0, 800, 0, 1, 100], ["36 km/h", 100, 700, 0, 1, 100])),
        q("18ba74eb-a6aa-4427-b686-e87518c88820", motion(760, {}, ["120 m, 42 km/h", 260, 400, 0, 12, 120], ["180 m, 48 km/h", 380, 220, 0, 12, 180])),
        q("5ffb4aef-1e22-4db4-bd8b-d31bdba3ef4b", motion(620, {}, ["46 km/h", 0, 460, 0, 36, 50], ["36 km/h", 50, 410, 0, 36, 50])),
        q("dcc36632-6bfd-4193-8fd1-7d08ed2898dd", withAnswer(motion(380, {}, ["10 m/s", 60, 180, 0, 12, 150], ["15 m/s", 210, 30, 0, 12, 150]))),
        challenge("0829d58a-1bbe-4698-953a-d4ea22c680c2"),
      ],
      close: [
        wrong("Metres go with metres per second", "180 m train at 81 km/h: $180 \\div 81$", r`$81 \times \tfrac{5}{18} = 22.5$ m/s, so $180 \div 22.5 = 8$ s`),
        recap("Pole or standing man: length of train only.", "Platform or bridge: train + platform.", "Moving man: train length ÷ relative speed.", "Two trains: both lengths ÷ relative speed."),
        ...homework("35f00194-234a-46b3-ac5d-ede196ca44c4", "09fcf7fa-4945-4d32-b17c-442a34a8a145", "273ee905-d928-49e2-9b85-6ce833ded324", "22bfa1ff-e02b-4cfa-8fe0-feaf41348a0e", "f7eab958-dc2f-452f-90c0-67a639bd2818", "72541619-761b-4605-a8fe-245d078af872"),
      ],
    },
    {
      title: "Boats and streams",
      goal: "Find speeds with and against the stream, and get the boat's and the stream's speeds back from them.",
      recall: [
        ask("Help or hold back", "You walk at 5 km/h on a moving belt that goes 2 km/h. How fast do you pass the wall if you walk with the belt? Against it?", "7 km/h with it, 3 km/h against it.", undefined, withAnswer(motion(7, {}, ["with: 7 km/h", 0, 7, 0, 1], ["against: 3 km/h", 7, 4, 0, 1]))),
        ask("Sum and difference", "Two numbers add up to 22 and differ by 8. Find them.", "15 and 7.", r`$\tfrac{22 + 8}{2} = 15$ and $\tfrac{22 - 8}{2} = 7$.`),
      ],
      basic: [
        ask("On a river", "A boat does 14 km/h in still water. The stream flows at 4 km/h. Find its speed downstream and upstream.", "18 km/h downstream, 10 km/h upstream.", undefined, withAnswer(road("Up", "Down", ["down: 18 km/h", 10], ["up: 10 km/h", 18]))),
        idea("Downstream add, upstream subtract", r`\text{down} = b + s \qquad \text{up} = b - s`, ["$b$ is the boat's speed in still water. $s$ is the stream's speed.", "Downstream means with the stream. Upstream means against it.", "\"Speed of the boat\" in a question means still water."], bars(["Downstream", [[7, "boat"], [2, "stream"]]], ["Upstream", [[5, "what is left"], [2, "stream", "", "idle"]]])),
        q("43765a01-de36-4108-b7c8-8bc250d35608", withAnswer(bars(["Still water: 6 km/h", [[4, "4 left"], [2, "stream 2", "", "idle"]]]))),
        q("3878e26e-bbec-45bb-ba8d-d8775c9e0c8f", withAnswer(bars(["Downstream: 22 km/h", [[18, "boat 18"], [4, "4"]]]))),
        worked("There and back", "A boat does 14 km/h in still water and the stream flows at 4 km/h. It goes 90 km downstream and comes back. How long does it take?", ["Downstream 18 km/h: $90 \\div 18 = 5$ h.", "Upstream 10 km/h: $90 \\div 10 = 9$ h."], "14 hours", road("Up", "Down", ["18 km/h", 5], ["10 km/h", 9])),
        q("46fc3a1e-8bad-4544-91cb-0c913c332ce0", withAnswer(bars(["Downstream: 12 km/h", [[10, "boat 10"], [2, "2"]]]))),
      ],
      build: [
        ask("Work backwards", "A boat goes 15 km/h downstream and 7 km/h upstream. Find its speed in still water, and the stream's speed.", "11 km/h and 4 km/h.", "Same as the two numbers at the start: half the sum, half the difference.", withAnswer(bars(["Downstream: 15", [[11, "boat 11"], [4, "4"]]], ["Upstream: 7", [[7, "7"], [4, "4", "", "idle"]]]))),
        idea("Half the sum, half the difference", r`b = \dfrac{\text{down} + \text{up}}{2} \qquad s = \dfrac{\text{down} - \text{up}}{2}`, ["First find each speed: distance ÷ time for that way.", "The difference counts the stream twice, so halve it."]),
        q("a4b27725-6be1-4a77-9cf8-43e317c5d1b3", withAnswer(bars(["Downstream: 6 km/h", [[5.5, "boat 5.5"], [0.5, ""]]], ["Upstream: 5 km/h", [[5, "5"], [0.5, "", "", "idle"]]]))),
        q("7efc7939-f414-48e2-b61d-31ef48df7539", withAnswer(bars(["Downstream: 6 km/h", [[4.5, "boat 4.5"], [1.5, "1.5"]]], ["Upstream: 3 km/h", [[3, "3"], [1.5, "1.5", "", "idle"]]]))),
        worked("Times in minutes", "A boat goes 10 km downstream in 40 minutes and comes back in 1 hour. Find the speed of the stream.", [r`Downstream: $10 \div \tfrac{40}{60} = 15$ km/h.`, "Upstream: $10 \\div 1 = 10$ km/h.", r`Stream: $\tfrac{15 - 10}{2}$.`], "2.5 km/h", withAnswer(road("Up", "Down", ["15 km/h", 2], ["10 km/h", 3]))),
        q("02a7c8a6-1fa0-4a2a-b1cd-f631f52b5a83", withAnswer(bars(["Downstream: 8 km/h", [[5, "boat 5"], [3, "3"]]], ["Upstream: 2 km/h", [[2, "2"], [3, "3", "", "idle"]]]))),
      ],
      exam: [
        ask("Twice as long", "Going up takes twice as long as coming down the same stretch. What is the ratio of the downstream speed to the upstream speed?", "$2 : 1$. Twice the time means half the speed.", undefined, road("Up", "Down", ["quick", 1], ["twice as long", 2])),
        idea("Same distance or same time", r`k \text{ times as long upstream} \;\Rightarrow\; b + s = k(b - s)`, ["Same distance: the times turn the speed ratio upside down.", "Same time: the distances are in the ratio of the speeds."]),
        q("1b1c60f6-161c-486f-a9d8-74f661622fbe", withAnswer(bars(["Downstream: 20 km/h", [[15, "boat 15"], [5, "5"]]], ["Upstream: 10 km/h", [[10, "10"], [5, "5", "", "idle"]]]))),
        q("90a10de9-eca5-43f8-b250-669f0b7a5d26", withAnswer(motion(12, {}, ["with the current: 12 km/h", 0, 12, 0, 1], ["against it: 6 km/h", 0, 6, 0, 1]))),
        q("3ecf8633-a803-4a57-b25c-e1a74d190164"),
        q("d3d079b2-4767-4adf-a01b-6514c24f9d7f", withAnswer(motion(26, {}, ["downstream: 13 km/h", 0, 26, 0, 2], ["upstream: 7 km/h", 0, 14, 0, 2]))),
        challenge("322226cb-bd2c-4200-8ac3-f8dd3af386a4"),
      ],
      close: [
        wrong("Halve the difference", "Down 15, up 7: the stream is $15 - 7 = 8$ km/h", r`The stream is $\tfrac{15 - 7}{2} = 4$ km/h`),
        recap("Downstream = boat + stream. Upstream = boat − stream.", "Boat = half the sum. Stream = half the difference.", "$k$ times as long upstream: $b + s = k(b - s)$.", "Same time: distances are in the ratio of the speeds."),
        ...homework("361aa52c-2061-48d1-9258-bab09857fdd2", "1592cd8f-386b-4745-a9e2-9380c1e8afd9", "36a2c7c5-dd99-495a-9a20-120b8476ed42", "453ec3e0-5a87-46e8-816f-6516c190229c", "18137971-8719-4af0-91ae-c79276479bf3", "3084a297-61ae-47ee-ac01-bedde69eb7f6"),
      ],
    },
    {
      title: "Boats: round trips and two-trip problems",
      goal: "Solve the harder boat questions: out and back in a total time, and two trips that give two equations.",
      recall: [
        ask("Two speeds", "A boat does 10 km/h in still water and the stream flows at 2 km/h. Find its two speeds on the river.", "12 km/h downstream and 8 km/h upstream.", undefined, withAnswer(bars(["Downstream", [[10, "boat 10"], [2, "2"]]], ["Upstream", [[8, "8"], [2, "2", "", "idle"]]]))),
        ask("Add the fractions", r`Add $\tfrac{d}{12} + \tfrac{d}{8}$.`, r`$\tfrac{5d}{24}$`, r`$\tfrac{2d}{24} + \tfrac{3d}{24}$`),
      ],
      basic: [
        ask("Out and back", "That boat goes 24 km out and 24 km back. How long is the round trip?", "5 hours.", "$24 \\div 12 = 2$ h and $24 \\div 8 = 3$ h.", road("Start", "Down", ["12 km/h", 2], ["8 km/h", 3])),
        idea("A round trip: add the two times", r`\dfrac{d}{b + s} + \dfrac{d}{b - s} = T`, ["The distance is the same both ways. The times are not.", "Put in what you know, then solve for what is left."], road("Start", "Down", ["quick, with the stream", 2], ["slow, against it", 3])),
        q("4535b308-baad-4aba-b238-86e61c533b7c", road("A", "B", ["12 km/h", 1], ["6 km/h", 2])),
        worked("Distance from the total time", "A boat rows at 10 km/h in still water on a 2 km/h stream. It goes out and back in 5 h. How far out does it go?", [r`$\tfrac{d}{12} + \tfrac{d}{8} = 5$.`, r`$\tfrac{5d}{24} = 5$.`], "24 km", road("Start", "Down", ["12 km/h", 2], ["8 km/h", 3])),
        q("3e8b7a74-93ad-4a3b-91df-50bec97bee1d", road("Start", "Up", ["3 km/h", 2], ["6 km/h", 1])),
      ],
      build: [
        ask("Try the options", "A boat goes 10 km up and 10 km back on a 5 km/h stream, in 50 minutes. Could its still-water speed be 20 km/h?", r`No. $\tfrac{10}{15} + \tfrac{10}{25}$ h is 64 minutes, too long. It must be faster.`),
        idea("When the boat's speed is unknown", undefined, ["The equation is a quadratic. Trying the options is quicker.", "Start with an option that divides the distances easily.", "Too long? The boat is faster. Too short? It is slower."]),
        q("b8501e66-8435-4f53-bc56-9b9f26192abe", withAnswer(road("Start", "Up", ["20 km/h", 3], ["30 km/h", 2]))),
        worked("A difference of times", "A boat's still-water speed is 15 km/h. Going 40 km up takes 2 h more than going 40 km down. Find the stream's speed.", [r`$\tfrac{40}{15 - s} - \tfrac{40}{15 + s} = 2$.`, "Try $s = 5$: $\\tfrac{40}{10} = 4$ h and $\\tfrac{40}{20} = 2$ h.", "The difference is 2 h, as asked."], "5 km/h", withAnswer(road("Up", "Down", ["20 km/h", 2], ["10 km/h", 4]))),
        q("052fc9c3-e9e2-468f-9280-026cd61aa9e4", withAnswer(road("Start", "Down", ["8 km/h", 3], ["6 km/h", 4]))),
      ],
      exam: [
        worked("Two trips, two equations", "A boat goes 12 km up and 36 km down in 6 h. It goes 20 km up and 24 km down in 7 h. Find its upstream and downstream speeds.", [r`Let $x = \tfrac{1}{\text{up}}$ and $y = \tfrac{1}{\text{down}}$: $12x + 36y = 6$ and $20x + 24y = 7$.`, r`First equation $\times \tfrac53$: $20x + 60y = 10$. Subtract: $36y = 3$.`, r`So $y = \tfrac{1}{12}$, and then $x = \tfrac14$.`], "4 km/h upstream, 12 km/h downstream", withAnswer(bars(["First trip: 6 h", [[3, "12 up: 3 h"], [3, "36 down: 3 h"]]], ["Second trip: 7 h", [[5, "20 up: 5 h"], [2, "24: 2 h"]]]))),
        q("c4095782-99c5-497f-8bdb-de99db1909f4", withAnswer(bars(["First trip: 10 h", [[6, "30 up: 6 h"], [4, "44 down: 4 h"]]], ["Second trip: 13 h", [[8, "40 up: 8 h"], [5, "55 down: 5 h"]]]))),
        challenge("488139b2-8b56-40fa-8e51-0bd1b653d409"),
        ask("Two boats on one river", "Two boats head towards each other. One is with the stream, one against it. Does the stream change when they meet?", "No. One gains what the other loses, so they close at $b_1 + b_2$.", undefined, motion(20, {}, ["with the stream", 0, 12, 0, 1], ["against it", 20, 12, 0, 1])),
        q("2865e75c-f2e1-4582-98a2-391caafbee90"),
      ],
      close: [
        wrong("Use the reciprocals", r`$\tfrac{12}{u} + \tfrac{36}{d} = 6$, solved for $u$ and $d$ as they stand`, r`Put $x = \tfrac1u$, $y = \tfrac1d$. Then $12x + 36y = 6$ is easy`),
        recap("Round trip: add the time down and the time up.", "Boat's speed unknown: try the options.", r`Two trips: use $x = \tfrac{1}{\text{up}}$ and $y = \tfrac{1}{\text{down}}$.`, "Two boats meeting: the stream cancels."),
        ...homework("3a26a726-c098-4533-8239-305ccc3ed068", "11bac3d7-0fa0-4475-b513-65191a97a506"),
      ],
    },
    {
      title: "Races",
      goal: "Turn 'beats by 20 m' or 'beats by 5 s' into a ratio of speeds, and handle head starts and three runners.",
      recall: [
        ask("Same time", "A runs at 10 m/s and B at 8 m/s. How far has each gone after 50 seconds?", "500 m and 400 m.", undefined, motion(500, {}, ["A: 10 m/s", 0, 500, 0, 50], ["B: 8 m/s", 0, 400, 0, 50])),
        ask("Ratio", "In that time, what is the ratio of the distances? And of the speeds?", "Both are $5 : 4$. In the same time, distances follow the speeds."),
      ],
      basic: [
        ask("Beaten by 40 m", "In a 400 m race A beats B by 40 m. How far has B run when A finishes?", "360 m.", undefined, motion(400, { marks: [[400, "finish"]] }, ["A", 0, 400, 0, 1], ["B", 0, 360, 0, 1])),
        idea("'Beats by x metres' is a ratio of speeds", r`\dfrac{v_A}{v_B} = \dfrac{D}{D - x}`, ["$D$ is the length of the race.", "When A finishes, B has run $D - x$ in the same time."]),
        q("175ad2e2-b1fc-4f91-a4ce-bccb860791f9", withAnswer(motion(1200, { marks: [[1200, "finish"]] }, ["A: 10 m/s", 0, 1200, 0, 120], ["B: 9 m/s", 0, 1080, 0, 120]))),
        worked("A longer race", "In a 400 m race A beats B by 40 m. By how much does A beat B in a 1000 m race?", ["Speeds: $400 : 360 = 10 : 9$.", r`While A runs 1000 m, B runs $\tfrac{9}{10} \times 1000 = 900$ m.`], "100 m", withAnswer(motion(1000, { marks: [[1000, "finish"]] }, ["A", 0, 1000, 0, 1], ["B", 0, 900, 0, 1]))),
        q("457a3934-79b3-4856-911d-d0cd751dea77", withAnswer(motion(100, { marks: [[100, "finish"]] }, ["A", 0, 100, 0, 1], ["B", 0, 87.5, 0, 1]))),
        q("79920670-4177-47e5-a0be-56d4cbe0bd93", withAnswer(race("Start", "Finish", ["A: 40 s", 40], ["B: 48 s", 48]))),
      ],
      build: [
        ask("A head start", "A gives B a start of 100 m in a 1000 m race. How far does B have to run?", "900 m.", undefined, motion(1000, { marks: [[1000, "finish"]] }, ["A", 0, 1000, 0, 1], ["B starts 100 m ahead", 100, 900, 0, 1])),
        idea("With a head start", undefined, ["B has only $D$ − start left to run.", "Find A's time to finish. See how far B gets in that time.", "Dead heat: both reach the finish together."]),
        q("0940c928-93b2-42c0-b168-2e0ae7f31408", withAnswer(motion(1000, { marks: [[1000, "finish"]] }, ["A: 10 m/s", 0, 1000, 0, 100], ["B: 8 m/s", 100, 900, 0, 100]))),
        q("e8614ea5-d6ba-4f11-bfee-15fb0e0bd569", withAnswer(motion(400, { marks: [[400, "finish"]] }, ["A: 10 m/s", 0, 400, 0, 40], ["B: 8 m/s", 40, 400, 0, 45]))),
        worked("Start for a dead heat", "In a 600 m race A runs at 6 m/s and B at 5 m/s. What start must A give B so that they finish together?", ["A finishes in $600 \\div 6 = 100$ s.", "In 100 s B runs $5 \\times 100 = 500$ m.", "So B must have $600 - 500$ m less to run."], "100 m", withAnswer(motion(600, { marks: [[600, "finish"]] }, ["A: 6 m/s", 0, 600, 0, 100], ["B: 5 m/s", 100, 600, 0, 100]))),
        q("a5890db9-8107-4f41-b2e7-ff733c025382", withAnswer(motion(1200, { marks: [[1200, "finish"]] }, ["A", 0, 1200, 0, 1], ["B starts 240 m ahead", 240, 1200, 0, 1]))),
      ],
      exam: [
        q("75fd07c2-80f1-4472-a78b-f26f98ac8355", motion(800, { marks: [[800, "finish"]] }, ["A", 0, 800, 0, 1], ["B starts 80 m ahead", 80, 760, 0, 1])),
        ask("Three runners", "In 100 m, A beats B by 10 m and B beats C by 10 m. Does A beat C by 20 m?", "No, by 19 m.", r`When A finishes, B is at 90 m. C runs $\tfrac{90}{100}$ of B's 90 m, that is 81 m.`, withAnswer(motion(100, { marks: [[100, "finish"]] }, ["A", 0, 100, 0, 1], ["B", 0, 90, 0, 1], ["C", 0, 81, 0, 1]))),
        q("1287a4d9-79c5-4257-a5c8-b17db34150a9", withAnswer(motion(100, { marks: [[100, "finish"]] }, ["A", 0, 100, 0, 1], ["B", 0, 90, 0, 1], ["C", 0, 85.5, 0, 1]))),
        q("2cf305da-9d7f-4ea1-8d4c-6e901dc43243"),
        q("42ad7780-7cfd-4011-90e1-f93c12b2f888"),
        challenge("7dcd8757-5bbb-461b-a6ea-2776d72dfc08"),
      ],
      close: [
        wrong("Distances do not add, times do", "A beats B by 25 m, B beats C by 50 m in 250 m: A beats C by 75 m", r`C runs $\tfrac{200}{250} \times 225 = 180$ m, so A beats C by 70 m`),
        recap("Same time: distances are in the ratio of the speeds.", "'Beats by $x$ m': speeds are $D : (D - x)$.", "Head start: B has only $D$ − start to run.", "Three runners: chain the ratios. Only times add up."),
        ...homework("0c1e248b-b8a9-4ac2-9b24-15ea160aeb97", "21c920b6-1b0e-4e3c-be25-409434ea4d7e", "39c27ff4-9996-4c85-8e9d-be707029043b", "0c68bee9-5dc5-4d8c-9860-260c4977def3", "a2063248-9bee-4a8c-ad47-edecca86017d", "49ad162b-2938-4e55-a966-333783035c6d"),
      ],
    },
    {
      title: "Circular tracks",
      goal: "Find when two runners on a round track meet, how often, and when they are together at the start again.",
      recall: [
        ask("Relative speed", "Two people run at 5 m/s and 3 m/s. What is their relative speed the same way? And opposite ways?", "2 m/s the same way, 8 m/s opposite ways."),
        ask("LCM", "Find the LCM of 40, 50 and 75.", "600.", r`$40 = 2^3 \cdot 5$, $50 = 2 \cdot 5^2$, $75 = 3 \cdot 5^2$, so $2^3 \cdot 3 \cdot 5^2$.`),
      ],
      basic: [
        ask("Opposite ways", "A and B start together on a 400 m track and run opposite ways at 5 m/s and 3 m/s. When they first meet, how far have they run in all?", "400 m, one whole lap between them. So after $400 \\div 8 = 50$ s.", undefined, dial([[0, "Start"]], ["5 m/s", 0, 0.625], ["3 m/s", 0, -0.375])),
        ask("The same way", "Now they run the same way. How much more must A run before he is next to B again?", "One whole lap more: 400 m. So after $400 \\div 2 = 200$ s.", undefined, dial([[0, "Start"]], ["5 m/s", 0, 2.5], ["3 m/s", 0, 1.5])),
        idea("First meeting: one lap to close", r`\text{opposite: } \dfrac{L}{a + b} \qquad \text{same way: } \dfrac{L}{a - b}`, ["$L$ is the length of the track.", "Starting from opposite ends of a diameter: only half a lap to close."]),
        q("36140a71-548a-4660-bd6f-d28264d72c3b", dial([[0, "Start"]], ["P: 6 m/s", 0, 0.4], ["Q: 9 m/s", 0, -0.6])),
        q("2dace3c0-c137-43f9-bd8d-be3cdccc5f64", dial([[0, "Start"]], ["A: 8 m/s", 0, 2], ["B: 12 m/s", 0, 3])),
        q("22092b68-fbaf-418b-91bd-ca3ddb4ed831"),
      ],
      build: [
        ask("Counting meetings", "Two joggers run opposite ways and meet every 30 seconds. How many times do they meet in 2 minutes? In 100 seconds?", "4 times, and 3 times.", "Only whole meetings count: $100 \\div 30 = 3.3$, so 3."),
        idea("How many times they meet", r`\text{number} = \dfrac{\text{total time}}{\text{time for one meeting}}`, ["Drop any fraction. A part meeting is not a meeting.", "The third meeting comes at 3 × the first."]),
        q("15e3a217-3b65-48ad-99c0-6a9b8a7836b3", dial([[0, "Start"]], ["5 m/s", 0, 5 / 12], ["7 m/s", 0, -7 / 12])),
        q("37f0edad-612b-4306-aa2f-b0654cee287b", withAnswer(dial([[0, "Start"]], ["A: 4 laps", 0, 4], ["B: 3 laps", 0, 3]))),
        worked("Lap times, not speeds", "A laps a track in 30 s and B in 50 s, the same way. When is A first one lap ahead?", [r`In one second A runs $\tfrac{1}{30}$ of a lap and B $\tfrac{1}{50}$.`, r`A gains $\tfrac{1}{30} - \tfrac{1}{50} = \tfrac{2}{150} = \tfrac{1}{75}$ of a lap a second.`], "After 75 s", dial([[0, "Start"]], ["A: 2½ laps", 0, 2.5], ["B: 1½ laps", 0, 1.5])),
        q("0d05b708-639d-4e47-8169-80c2aa676bdb", withAnswer(dial([[0, "Start"]], ["A: 3 laps", 0, 3], ["B: 2 laps", 0, 2]))),
      ],
      exam: [
        ask("Together at the start", "A laps in 2 minutes and B in 3 minutes. When are both back at the starting line together?", "After 6 minutes, the LCM of 2 and 3.", undefined, dial([[0, "Start"]], ["A: 3 laps", 0, 3], ["B: 2 laps", 0, 2])),
        idea("Back at the start together: LCM of lap times", r`\text{time} = \text{LCM}(t_1, t_2, t_3)`, ["Lap time = length of track ÷ speed.", "Meeting somewhere on the track is not the same as meeting at the start."]),
        q("7df254ab-f9a5-4414-8668-e840a346d76d", withAnswer(dial([[0, "Start"]], ["A: 3 laps", 0, 3], ["B: 4 laps", 0, 4], ["C: 6 laps", 0, 6]))),
        q("0f70874e-41b1-4e83-8e97-e4da4c22a33d", withAnswer(dial([[0, "Start"]], ["A: 3 laps", 0, 3], ["B: 2 laps", 0, 2]))),
        q("1d0056b2-a22a-4b59-b0eb-c2493a9079a7"),
        challenge("6d41d5f7-b02e-4089-a0b6-30e452882c35"),
      ],
      close: [
        wrong("The same way needs a whole lap", "Same way on 400 m, gaining 2 m/s: they meet after $200 \\div 2 = 100$ s", "Half a lap ahead is the furthest apart. They meet after $400 \\div 2 = 200$ s", withAnswer(dial([[0, "Start"]], ["A after 100 s", 0, 1.25], ["B after 100 s", 0, 0.75]))),
        recap("Opposite ways: lap ÷ sum of speeds.", "Same way: lap ÷ difference of speeds.", "Count only whole meetings.", "Together at the start: LCM of the lap times."),
        ...homework("85c6f1bd-08af-4068-b7e9-0bce7ef1df8b", "01645e38-62c6-465e-a49a-8297b31b8603", "03cdca74-088f-4b97-9742-059a0f6e849d", "051471bc-7f76-42a2-82c3-a3ca8e464c17", "27073320-4d71-4a9d-b3aa-8ac6e0c07945", "60414596-9831-4887-a3bd-2c1c54db5269"),
      ],
    },
  ],
  4
);
