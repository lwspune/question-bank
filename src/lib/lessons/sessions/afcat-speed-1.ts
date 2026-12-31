import { bars, road, stretch, withAnswer } from "../pictures";
import type { LessonSession } from "../types";

/** AFCAT Speed, Time and Distance, session 1 of 10 (owner OK 2026-12-31). From /notes/afcat-maths, shortened. */
export const AFCAT_SPEED_1: LessonSession = {
  slug: "afcat-speed-time-distance-1",
  exam: "AFCAT",
  subject: "Numerical Ability",
  chapter: "Speed, Time and Distance",
  number: 1,
  title: "The formula, units, and why faster means less time",
  goal: "Find speed, distance or time in the right units, add up a trip in parts, and turn a ratio of speeds into a ratio of times.",
  stages: [
    {
      id: "recall",
      minutes: 5,
      slides: [
        {
          kind: "try",
          title: "Minutes into hours",
          prompt: "Write 45 minutes in hours. Then write 2 h 15 min in hours.",
          answer: "\\(\\tfrac34\\) h, that is 0.75 h. And 2.25 h.",
          working: "Divide the minutes by 60: \\(\\tfrac{45}{60} = \\tfrac34\\) and \\(\\tfrac{15}{60} = \\tfrac14\\).",
          picture: withAnswer(bars(["One hour", [[45, "45 min", "¾ h"], [15, "15 min", "¼ h"]]])),
        },
        {
          kind: "try",
          title: "A ratio of fractions",
          prompt: "Write \\(\\tfrac12 : \\tfrac13\\) as a ratio of whole numbers.",
          answer: "\\(3 : 2\\)",
          working: "Multiply both by 6, the LCM of 2 and 3.",
        },
      ],
    },
    {
      id: "basic",
      minutes: 15,
      slides: [
        {
          kind: "try",
          title: "Distance in one hour",
          prompt: "A bus covers 120 km in 3 hours at a steady speed. How far does it go in 1 hour?",
          answer: "40 km. That is its speed: 40 km/h.",
          picture: withAnswer(stretch("Start", "End", [[1, "1 h", 1, "40 km"], [1, "1 h", 1, "40 km"], [1, "1 h", 1, "40 km"]])),
        },
        {
          kind: "idea",
          title: "Speed is distance covered in one unit of time",
          formula: "\\text{speed} = \\dfrac{\\text{distance}}{\\text{time}}",
          points: [
            "Know any two of speed, distance and time, and you can find the third.",
            "distance = speed × time",
            "time = distance ÷ speed",
          ],
        },
        {
          kind: "worked",
          title: "Find the distance",
          prompt: "A cyclist rides at 18 km/h for 2 h 40 min. How far does he go?",
          steps: [
            "Time in hours: 2 h 40 min is \\(2\\tfrac{40}{60} = \\tfrac83\\) h.",
            "Distance = speed × time \\(= 18 \\times \\tfrac83\\).",
          ],
          answer: "48 km",
          picture: withAnswer(stretch("Start", "End", [[3, "1 h", 3, "18 km"], [3, "1 h", 3, "18 km"], [2, "40 min", 2, "12 km"]])),
        },
        {
          kind: "mistake",
          title: "Minutes are not decimals",
          wrong: "2 h 45 min = 2.45 h",
          right: "2 h 45 min = \\(2\\tfrac{45}{60}\\) h = 2.75 h",
          picture: withAnswer(bars(["2 h 45 min", [[4, "1 h"], [4, "1 h"], [3, "45 min"], [1, "", "", "idle"]]])),
        },
        {
          kind: "idea",
          title: "Changing km/h to m/s",
          formula: "1 \\text{ km/h} = \\dfrac{1000 \\text{ m}}{3600 \\text{ s}} = \\dfrac{5}{18} \\text{ m/s}",
          points: [
            "km/h to m/s: multiply by \\(\\tfrac{5}{18}\\). So 72 km/h = 20 m/s.",
            "m/s to km/h: multiply by \\(\\tfrac{18}{5}\\). So 15 m/s = 54 km/h.",
            "Quick check: the number in m/s is always the smaller one.",
          ],
        },
        { kind: "question", questionId: "e724d2ee-ceba-45e2-b4b0-d752b0b0977c" },
      ],
    },
    {
      id: "build",
      minutes: 15,
      slides: [
        {
          kind: "idea",
          title: "A trip in parts: find each time, then add",
          points: [
            "Time for each part = its distance ÷ its speed.",
            "Total time = the times of all the parts added up.",
            "Going and coming back: the distance is the same both ways.",
          ],
          picture: road("A", "B", ["going: d ÷ first speed", 2], ["coming back: d ÷ second speed", 3]),
        },
        { kind: "question", questionId: "e1b01726-91ee-4ddd-96e0-0d23f60c5889" },
        {
          kind: "worked",
          title: "Find the distance from the total time",
          prompt: "A man rides to a town at 15 km/h and walks back at 5 km/h. The round trip takes 8 h. How far is the town?",
          steps: [
            "Call the distance \\(d\\). Time going is \\(\\tfrac{d}{15}\\), time back is \\(\\tfrac{d}{5}\\).",
            "Add them: \\(\\tfrac{d}{15} + \\tfrac{d}{5} = \\tfrac{4d}{15}\\).",
            "That is 8 h, so \\(\\tfrac{4d}{15} = 8\\).",
          ],
          answer: "30 km",
          picture: road("Home", "Town", ["15 km/h", 1], ["5 km/h", 3]),
        },
        { kind: "question", questionId: "c35db5a3-1552-44ca-a263-9421304e6ac0", picture: road("Village", "School", ["3 km/h", 2], ["2 km/h", 3]) },
        {
          kind: "try",
          title: "Two speeds on one road",
          prompt: "A road is 120 km long. How long does it take at 40 km/h? And at 60 km/h?",
          answer: "3 h and 2 h. Speeds \\(2 : 3\\), times \\(3 : 2\\).",
          picture: withAnswer(bars(["At 40 km/h", [[3, "3 h"]]], ["At 60 km/h", [[2, "2 h"]]])),
        },
        {
          kind: "idea",
          title: "Same distance: the ratio turns upside down",
          formula: "\\text{speeds } a : b \\;\\Rightarrow\\; \\text{times } b : a",
          points: [
            "The faster one takes less time.",
            "At \\(\\tfrac34\\) of the usual speed, the time is \\(\\tfrac43\\) of the usual time.",
            "Three speeds \\(a : b : c\\) give times \\(\\tfrac1a : \\tfrac1b : \\tfrac1c\\).",
          ],
          picture: bars(["Usual speed", [[1, ""], [1, ""], [1, ""]]], ["¾ of it: 4 parts of time, not 3", [[1, ""], [1, ""], [1, ""], [1, ""]]]),
        },
        { kind: "question", questionId: "d14d117b-8ca4-4033-b13c-0f8f18667bb3", picture: withAnswer(bars(["Speed 2", [[6, "time 6"]]], ["Speed 3", [[4, "time 4"]]], ["Speed 4", [[3, "time 3"]]])) },
        {
          kind: "worked",
          title: "Reaching on time",
          prompt: "A bus must cover 280 km in 4 h. After 2 h it has covered only 110 km. What speed does it need now?",
          steps: ["Distance left: \\(280 - 110 = 170\\) km.", "Time left: \\(4 - 2 = 2\\) h.", "Speed needed: \\(170 \\div 2\\)."],
          answer: "85 km/h",
          picture: stretch("Start", "End", [[110, "110 km", 2, "first 2 h"], [170, "? km", 2, "last 2 h"]]),
        },
      ],
    },
    {
      id: "exam",
      minutes: 20,
      slides: [
        { kind: "question", questionId: "5f256474-e2df-4786-a91f-080223a6869f", picture: withAnswer(bars(["Motorcycle, 30 km/h", [[6.2, "6.2 h"]]], ["Train, 24 km/h", [[7.75, "7.75 h"]]])) },
        { kind: "question", questionId: "286930ed-fd99-41fb-996a-9df67ae52e93", picture: road("A", "B", ["25 km/h", 4], ["4 km/h", 25]) },
        { kind: "question", questionId: "4272546c-474b-4fa9-ba8a-8e3048e49d8d", picture: stretch("Start", "End", [[40, "40% done", 2, "first 2 h"], [60, "60% left", 2, "last 2 h"]]) },
        { kind: "question", questionId: "9ffeb03f-864e-4c16-bc66-3a39e335c850", challenge: true, picture: stretch("Start", "End", [[2, "4 km/h", 2 / 4, "⅔ of the way"], [1, "5 km/h", 1 / 5, "⅓"]]) },
      ],
    },
    {
      id: "close",
      minutes: 5,
      slides: [
        {
          kind: "mistake",
          title: "Turn the ratio upside down",
          wrong: "Speeds \\(4 : 5\\), so times \\(4 : 5\\)",
          right: "Speeds \\(4 : 5\\), so times \\(5 : 4\\)",
          picture: withAnswer(bars(["Speed 4", [[5, "time 5"]]], ["Speed 5", [[4, "time 4"]]])),
        },
        {
          kind: "recap",
          points: [
            "Speed = distance ÷ time. Match the units first.",
            "km/h to m/s: multiply by \\(\\tfrac{5}{18}\\).",
            "A trip in parts: find each time, then add.",
            "Same distance: speeds \\(a : b\\) give times \\(b : a\\).",
          ],
        },
        {
          kind: "homework",
          questionIds: [
            "6f86a11e-7904-46dd-b288-c0dd23d23701",
            "88984d77-f38c-4caa-9754-8a3f39b9fd85",
            "4c142c7d-626b-49b6-8085-1faf6d8b4da0",
          ],
        },
        {
          kind: "homework",
          questionIds: [
            "c82f398a-4aed-4b8e-96f4-1cdad92e53f8",
            "1a15d45f-c627-4c24-aa4e-765679d457ce",
            "ddf12e71-2c96-404b-a528-6e284901c667",
          ],
        },
      ],
    },
  ],
};
