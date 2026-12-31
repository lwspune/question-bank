import { bars, road, stretch, withAnswer } from "../pictures";
import type { LessonSession } from "../types";

/** AFCAT Speed, Time and Distance, session 2 of 10: average speed. From /notes/afcat-maths, shortened. */
export const AFCAT_SPEED_2: LessonSession = {
  slug: "afcat-speed-time-distance-2",
  exam: "AFCAT",
  subject: "Numerical Ability",
  chapter: "Speed, Time and Distance",
  number: 2,
  title: "Average speed",
  goal: "Find the average speed of any trip, use the short way for equal distances, and handle stops.",
  stages: [
    {
      id: "recall",
      minutes: 5,
      slides: [
        {
          kind: "try",
          title: "Time for each part",
          prompt: "You go 60 km at 30 km/h and come back at 20 km/h. How long does each part take?",
          answer: "2 h going, 3 h coming back.",
          working: "Time = distance ÷ speed: \\(60 \\div 30 = 2\\) and \\(60 \\div 20 = 3\\).",
          picture: road("Home", "Town", ["60 km at 30 km/h", 2], ["60 km at 20 km/h", 3]),
        },
        {
          kind: "try",
          title: "A number all three divide",
          prompt: "What is the smallest number that 10, 15 and 30 all divide?",
          answer: "30, their LCM.",
        },
      ],
    },
    {
      id: "basic",
      minutes: 15,
      slides: [
        {
          kind: "try",
          title: "One steady speed",
          prompt: "That trip was 120 km in 5 hours. Which one steady speed would cover it in the same time?",
          answer: "\\(120 \\div 5 = 24\\) km/h. This is the average speed.",
          picture: withAnswer(bars(["The real trip", [[2, "2 h", "30 km/h"], [3, "3 h", "20 km/h"]]], ["One steady speed", [[5, "5 h", "24 km/h"]]])),
        },
        {
          kind: "idea",
          title: "Average speed is total distance over total time",
          formula: "\\text{average speed} = \\dfrac{\\text{total distance}}{\\text{total time}}",
          points: ["First find the time for each part.", "Add all the distances. Add all the times.", "Divide once, at the end."],
          picture: stretch("Start", "End", [[3, "d₁", 3, "time t₁"], [4, "d₂", 2, "time t₂"], [3, "d₃", 4, "time t₃"]]),
        },
        {
          kind: "mistake",
          title: "Do not average the speeds",
          wrong: "30 km/h going, 20 km/h back: \\(\\tfrac{30 + 20}{2} = 25\\) km/h",
          right: "120 km in 5 h: \\(\\tfrac{120}{5} = 24\\) km/h",
          picture: withAnswer(bars(["More time at 20, so the average is nearer 20", [[2, "2 h at 30"], [3, "3 h at 20"]]])),
        },
        { kind: "question", questionId: "b61db005-be4d-4847-8ce6-b01e0557f260", picture: withAnswer(bars(["5 hours in all", [[3, "15 km", "3 h"], [2, "20 km", "2 h"]]])) },
        {
          kind: "worked",
          title: "Two parts, two speeds",
          prompt: "A bus goes 90 km at 45 km/h, then 120 km at 40 km/h. Find its average speed.",
          steps: [
            "Times: \\(90 \\div 45 = 2\\) h and \\(120 \\div 40 = 3\\) h.",
            "Total distance: \\(90 + 120 = 210\\) km. Total time: 5 h.",
            "Average speed \\(= 210 \\div 5\\).",
          ],
          answer: "42 km/h",
          picture: stretch("Start", "End", [[90, "45 km/h", 2, "90 km"], [120, "40 km/h", 3, "120 km"]]),
        },
        { kind: "question", questionId: "a53cad2a-fa47-4e33-bdd9-1f4b9d3dd546", picture: withAnswer(bars(["8 hours in all", [[3, "150 km", "3 h"], [5, "200 km", "5 h"]]])) },
      ],
    },
    {
      id: "build",
      minutes: 15,
      slides: [
        {
          kind: "try",
          title: "Does the distance matter?",
          prompt: "Going at 60 km/h, coming back at 40 km/h. Find the average speed if the road is 120 km. Then if it is 240 km.",
          answer: "48 km/h both times.",
          working: "\\(\\tfrac{240}{2 + 3} = 48\\) and \\(\\tfrac{480}{4 + 6} = 48\\).",
          picture: withAnswer(bars(["120 km each way", [[2, "2 h"], [3, "3 h"]]], ["240 km each way", [[4, "4 h"], [6, "6 h"]]])),
        },
        {
          kind: "idea",
          title: "Equal distances: a short way",
          formula: "\\text{average speed} = \\dfrac{2ab}{a + b}",
          points: [
            "Use it when the distance at speed \\(a\\) equals the distance at speed \\(b\\).",
            "The answer is always nearer the slower speed, because more time goes there.",
          ],
          picture: road("A", "B", ["going at speed a", 2], ["coming back at speed b", 3]),
        },
        { kind: "question", questionId: "f93923bd-1801-478d-8a6b-ce977752a5be", picture: withAnswer(bars(["Time: 3 parts to 2", [[3, "at 100"], [2, "at 150"]]])) },
        {
          kind: "worked",
          title: "Three equal parts",
          prompt: "A man covers three equal distances at 10, 15 and 30 km/h. Find his average speed.",
          steps: [
            "Any distance works, so take 30 km for each part: the LCM.",
            "Times: \\(3 + 2 + 1 = 6\\) h.",
            "Total distance: \\(3 \\times 30 = 90\\) km. Average speed \\(= 90 \\div 6\\).",
          ],
          answer: "15 km/h",
          picture: withAnswer(bars(["6 hours in all", [[3, "3 h", "at 10"], [2, "2 h", "at 15"], [1, "1 h", "at 30"]]])),
        },
        { kind: "question", questionId: "5389c464-dded-49dd-83bd-e755489aa2c6", picture: withAnswer(bars(["Time: 4 parts to 3 to 2", [[4, "at 3"], [3, "at 4"], [2, "at 6"]]])) },
        {
          kind: "idea",
          title: "Equal times: here the plain average is right",
          formula: "\\text{average speed} = \\dfrac{a + b}{2}",
          points: [
            "Use it when the time at speed \\(a\\) equals the time at speed \\(b\\).",
            "2 h at 20 km/h and 2 h at 30 km/h: 100 km in 4 h, so 25 km/h.",
            "Read the question: does it say equal distance or equal time?",
          ],
          picture: bars(["Same time at each speed", [[2, "2 h", "40 km"], [2, "2 h", "60 km"]]]),
        },
        { kind: "question", questionId: "f6780f8f-644e-4d21-92b6-fc4f99700afe", picture: bars(["Same time at each speed", [[1, "8 km/h"], [1, "12 km/h"], [1, "16 km/h"]]]) },
      ],
    },
    {
      id: "exam",
      minutes: 20,
      slides: [
        {
          kind: "worked",
          title: "Minutes stopped in each hour",
          prompt: "A bus runs at 60 km/h without stops and averages 48 km/h with stops. How many minutes does it stop in each hour?",
          steps: [
            "In one hour, stops cost it \\(60 - 48 = 12\\) km.",
            "It would cover those 12 km at its running speed, 60 km/h.",
            "Time stopped \\(= \\tfrac{12}{60}\\) h.",
          ],
          answer: "12 minutes",
          picture: withAnswer(bars(["One hour", [[48, "48 min running"], [12, "12 min", "", "idle"]]])),
        },
        { kind: "question", questionId: "2a36e185-a4d2-4baa-9a5f-17b4d6a07071", picture: withAnswer(bars(["One hour", [[50, "50 min running"], [10, "10 min", "", "idle"]]])) },
        {
          kind: "try",
          title: "With and against the stream",
          prompt: "A boat does 8 km/h in still water. The river flows at 2 km/h. How fast does it go with the stream? And against it?",
          answer: "10 km/h with the stream, 6 km/h against it.",
          working: "The river adds its speed one way and takes it away the other way.",
          picture: withAnswer(road("Up", "Down", ["with: 8 + 2 = 10 km/h", 6], ["against: 8 − 2 = 6 km/h", 10])),
        },
        { kind: "question", questionId: "62e0cabb-485d-4ff8-bf40-ee84a1ade983", picture: withAnswer(road("Start", "Upstream", ["going: 4.5 − 1.5 = 3 km/h", 2], ["back: 4.5 + 1.5 = 6 km/h", 1])) },
        { kind: "question", questionId: "51cc247f-b92f-4a1a-abe9-1625a2c84fce", picture: stretch("Start", "End", [[1, "x km/h", 2, "30 km"], [1, "2x km/h", 1, "30 km"]]) },
        { kind: "question", questionId: "9979d611-4e8c-4712-acf5-a10acb971191", challenge: true, picture: stretch("Start", "End", [[1, "3 km/h", 1 / 3, "¼"], [2, "4 km/h", 2 / 4, "½"], [1, "6 km/h", 1 / 6, "¼"]]) },
      ],
    },
    {
      id: "close",
      minutes: 5,
      slides: [
        {
          kind: "mistake",
          title: "Stops count in the total time",
          wrong: "60 km in 1 h, rest 30 min, 60 km in 1 h: \\(\\tfrac{120}{2} = 60\\) km/h",
          right: "The rest is part of the trip: \\(\\tfrac{120}{2.5} = 48\\) km/h",
          picture: withAnswer(bars(["2½ hours in all", [[2, "1 h", "60 km"], [1, "½ h", "rest", "idle"], [2, "1 h", "60 km"]]])),
        },
        {
          kind: "recap",
          points: [
            "Average speed = total distance ÷ total time.",
            "Equal distances: \\(\\tfrac{2ab}{a + b}\\), or take the LCM as the distance.",
            "Equal times: the plain average of the speeds.",
            "Stops are part of the total time.",
          ],
        },
        { kind: "homework", questionIds: ["cc8da888-2b69-4c1f-aac3-7c39dd68a629", "aa5f63b1-45fb-454f-830a-239f33250239", "b93b4b79-45a1-4ced-a23a-33d60c732249"] },
        { kind: "homework", questionIds: ["96f1c2d4-48e5-4cb8-b683-055dcb4011b8", "2af3519b-6560-4607-a37f-3adfe394c9a8", "cbafae8b-fc6b-4a09-a1c9-297e2db25d5c"] },
      ],
    },
  ],
};
