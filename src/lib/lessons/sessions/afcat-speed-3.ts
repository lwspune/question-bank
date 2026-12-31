import { bars, race, withAnswer } from "../pictures";
import type { LessonSession } from "../types";

/** AFCAT Speed, Time and Distance, session 3 of 10: late and early. From /notes/afcat-maths, shortened. */
export const AFCAT_SPEED_3: LessonSession = {
  slug: "afcat-speed-time-distance-3",
  exam: "AFCAT",
  subject: "Numerical Ability",
  chapter: "Speed, Time and Distance",
  number: 3,
  title: "Late and early",
  goal: "Turn minutes late or early into the usual time, and use two speeds to find the distance.",
  stages: [
    {
      id: "recall",
      minutes: 5,
      slides: [
        {
          kind: "try",
          title: "Speed and time",
          prompt: "You walk at \\(\\tfrac34\\) of your usual speed. What fraction of the usual time do you take?",
          answer: "\\(\\tfrac43\\) of the usual time.",
          working: "Same road, so the fraction turns upside down.",
          picture: race("Home", "School", ["usual speed", 3], ["¾ of the usual speed", 4]),
        },
        {
          kind: "try",
          title: "Percent into a fraction",
          prompt: "20% slower: what fraction of the usual speed is that? And 25% faster?",
          answer: "\\(\\tfrac45\\) and \\(\\tfrac54\\) of the usual speed.",
          working: "\\(\\tfrac{80}{100} = \\tfrac45\\) and \\(\\tfrac{125}{100} = \\tfrac54\\).",
        },
      ],
    },
    {
      id: "basic",
      minutes: 15,
      slides: [
        {
          kind: "try",
          title: "How late?",
          prompt: "School is 4 km away. You usually walk at 4 km/h. Today you walk at 3 km/h. How many minutes late are you?",
          answer: "20 minutes late.",
          working: "Usual time: 60 minutes. Today: \\(\\tfrac43 \\times 60 = 80\\) minutes.",
          picture: race("Home", "School", ["4 km/h", 3], ["3 km/h", 4]),
        },
        {
          kind: "idea",
          title: "Slower: the delay is a fraction of the usual time",
          formula: "\\text{speed} \\times \\dfrac34 \\;\\Rightarrow\\; \\text{time} \\times \\dfrac43 \\;\\Rightarrow\\; \\text{delay} = \\dfrac13 \\text{ of the usual time}",
          points: [
            "Turn the speed fraction upside down. This gives the new time.",
            "Take away 1 (the usual time). What is left is the delay.",
            "Set the delay equal to the minutes late, and find the usual time.",
          ],
          picture: bars(["Usual time: 3 parts", [[1, ""], [1, ""], [1, ""]]], ["At ¾ of the speed: 4 parts", [[1, ""], [1, ""], [1, ""], [1, "late"]]]),
        },
        { kind: "question", questionId: "b2255725-4c2e-4c25-8503-cf746a4252c6", picture: withAnswer(bars(["Usual time: 5 parts of 8", [[8, "8"], [8, "8"], [8, "8"], [8, "8"], [8, "8"]]], ["At ⅚ of the speed: 6 parts", [[8, "8"], [8, "8"], [8, "8"], [8, "8"], [8, "8"], [8, "late"]]])) },
        {
          kind: "mistake",
          title: "Use the time fraction, not the speed fraction",
          wrong: "\\(\\tfrac45\\) of the speed, 12 minutes late: \\(\\tfrac15 t = 12\\), so \\(t = 60\\)",
          right: "Time is \\(\\tfrac54 t\\), so the delay is \\(\\tfrac14 t = 12\\) and \\(t = 48\\) minutes",
          picture: withAnswer(bars(["Usual time: 48 minutes", [[12, "12"], [12, "12"], [12, "12"], [12, "12"]]], ["At ⅘ of the speed: 60 minutes", [[12, "12"], [12, "12"], [12, "12"], [12, "12"], [12, "12 late"]]])),
        },
        {
          kind: "worked",
          title: "A percent cut in speed",
          prompt: "A bus runs 40% slower than usual and arrives 30 minutes late. Find its usual time.",
          steps: [
            "40% slower is \\(\\tfrac{60}{100} = \\tfrac35\\) of the usual speed.",
            "So the time is \\(\\tfrac53\\) of the usual time \\(t\\).",
            "Delay: \\(\\tfrac53 t - t = \\tfrac23 t = 30\\).",
          ],
          answer: "45 minutes",
          picture: withAnswer(bars(["Usual time", [[45, "45 min"]]], ["40% slower", [[45, "45 min"], [30, "30 min late"]]])),
        },
        { kind: "question", questionId: "9e9eee08-1c00-4587-b938-e09e6b6ddac4", picture: withAnswer(bars(["Usual time", [[45, "45 min"]]], ["25% slower", [[45, "45 min"], [15, "15 late"]]])) },
      ],
    },
    {
      id: "build",
      minutes: 15,
      slides: [
        {
          kind: "try",
          title: "How early?",
          prompt: "A trip usually takes 60 minutes. Today you go at \\(\\tfrac65\\) of the usual speed. How many minutes do you save?",
          answer: "10 minutes.",
          working: "The time is \\(\\tfrac56 \\times 60 = 50\\) minutes, so you save \\(\\tfrac16\\) of the usual time.",
          picture: race("Home", "Office", ["6/5 of the usual speed", 5], ["usual speed", 6]),
        },
        {
          kind: "idea",
          title: "Faster: the saving is a fraction of the usual time",
          formula: "\\text{speed} \\times \\dfrac65 \\;\\Rightarrow\\; \\text{time} \\times \\dfrac56 \\;\\Rightarrow\\; \\text{saving} = \\dfrac16 \\text{ of the usual time}",
          points: [
            "Turn the fraction upside down, as before.",
            "Now take it away from 1. What is left is the time saved.",
          ],
          picture: bars(["Usual time: 6 parts", [[1, ""], [1, ""], [1, ""], [1, ""], [1, ""], [1, ""]]], ["At 6/5 of the speed: 5 parts", [[1, ""], [1, ""], [1, ""], [1, ""], [1, ""], [1, "saved", "", "idle"]]]),
        },
        { kind: "question", questionId: "fa1f1a93-82e3-4ed7-9ec6-5946aa73dfdd", picture: withAnswer(bars(["Normal time: 4 parts of 15", [[15, "15"], [15, "15"], [15, "15"], [15, "15"]]], ["At 4/3 of the speed: 3 parts", [[15, "15"], [15, "15"], [15, "15"], [15, "15 early", "", "idle"]]])) },
        {
          kind: "worked",
          title: "Starts late, arrives on time",
          prompt: "A man starts 20 minutes late. He goes 50% faster and still arrives on time. Find his usual time.",
          steps: [
            "He lost 20 minutes at the start, so the faster speed saved 20 minutes.",
            "50% faster is \\(\\tfrac32\\) of the speed, so the time is \\(\\tfrac23 t\\).",
            "Saving: \\(t - \\tfrac23 t = \\tfrac13 t = 20\\).",
          ],
          answer: "60 minutes",
          picture: race("Home", "Office", ["usual day", 60], ["today: late start, 50% faster", 40, 20]),
        },
        { kind: "question", questionId: "7ca29ba5-a892-4935-af83-87536d53f3a3", picture: race("Home", "Office", ["usual day", 75], ["today: late start, 25% faster", 60, 15]) },
        { kind: "question", questionId: "927d2fc4-c8e4-4a83-bdb9-a091b1e61f9a", picture: withAnswer(bars(["Usual time", [[40, "40 min"]]], ["Today", [[8, "8 lost", "", "idle"], [32, "32 min left"]]])) },
      ],
    },
    {
      id: "exam",
      minutes: 20,
      slides: [
        { kind: "question", questionId: "04c428f3-00b8-4c7a-8db6-dca1258f0c33", picture: withAnswer(bars(["80% of the speed", [[60, "60 min"], [15, "15 late"]]], ["Usual speed", [[60, "60 min"]]], ["120% of the speed", [[50, "50 min"], [10, "", "", "idle"]]])) },
        {
          kind: "try",
          title: "The gap between two trips",
          prompt: "At 3 km/h a boy is 8 minutes late. At 5 km/h he is 8 minutes early. How many minutes longer is the slow trip?",
          answer: "16 minutes. Late and early add up.",
          working: "He passes from 8 after the bell to 8 before it. In hours, the gap is \\(\\tfrac{16}{60} = \\tfrac{4}{15}\\) h.",
          picture: withAnswer(bars(["At 3 km/h", [[32, "till the bell"], [8, "8 late"]]], ["At 5 km/h", [[24, "walking"], [8, "8 early", "", "idle"]]])),
        },
        {
          kind: "worked",
          title: "Two speeds give the distance",
          prompt: "At 3 km/h a boy reaches school 8 minutes late. At 5 km/h he is 8 minutes early. How far is the school?",
          steps: [
            "Gap between the two times: 16 minutes \\(= \\tfrac{4}{15}\\) h.",
            "Same road \\(d\\): \\(\\tfrac d3 - \\tfrac d5 = \\tfrac{2d}{15}\\).",
            "So \\(\\tfrac{2d}{15} = \\tfrac{4}{15}\\).",
          ],
          answer: "2 km",
          picture: race("Home", "School", ["5 km/h", 3], ["3 km/h", 5]),
        },
        { kind: "question", questionId: "28cd7987-cc99-428a-a68a-602528f4d3fa", picture: race("Home", "Office", ["5 km/h", 4], ["4 km/h", 5]) },
        { kind: "question", questionId: "286a151f-3078-46a2-a6d3-aeb8cf641754", picture: withAnswer(bars(["At 40 km/h", [[19, "19 min"], [11, "11 late"]]], ["At 50 km/h", [[19, "19 min"], [5, "5 late"]]])) },
        { kind: "question", questionId: "d9a1fab5-24bb-4132-a3d6-01d95c09c994", challenge: true, picture: withAnswer(bars(["At 4 km/h: 5 min late", [[40, "40 min"], [5, "5"]]], ["At 5 km/h: 4 min early", [[36, "36 min"], [4, "4", "", "idle"]]], ["At 4.5 km/h: on time", [[40, "40 min"]]])) },
      ],
    },
    {
      id: "close",
      minutes: 5,
      slides: [
        {
          kind: "mistake",
          title: "Speeds in km/h need the gap in hours",
          wrong: "\\(\\tfrac d3 - \\tfrac d5 = 16\\), so \\(d = 120\\) km",
          right: "\\(\\tfrac d3 - \\tfrac d5 = \\tfrac{16}{60}\\), so \\(d = 2\\) km",
        },
        {
          kind: "recap",
          points: [
            "Turn the speed fraction upside down to get the time fraction.",
            "Slower: time fraction minus 1 is the delay. Faster: 1 minus it is the saving.",
            "Starts late but arrives on time: the saving equals the late start.",
            "Late and early: add the minutes. Both late: subtract.",
          ],
        },
        { kind: "homework", questionIds: ["4d5e2052-2df4-4bb4-be32-b7003a7fd706", "f2da12d2-0fed-4449-98fd-506ae5daedad", "cc760ba4-8587-44fc-94aa-f5f2cd821e86"] },
        { kind: "homework", questionIds: ["c2c86532-a370-408b-a36c-38b8b229240d", "56498fcf-4857-46ed-8133-d1887052e57a", "36c1cf6a-528f-4b1e-a91a-6cd209159125"] },
      ],
    },
  ],
};
