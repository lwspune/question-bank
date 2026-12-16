import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_SP_SPEED_NOTE: SubtopicNote = {
  subtopicName: "Speed and Distance",
  title: "Speed and Distance",
  oneLineDefinition:
    "Distance is speed × time, so time is distance ÷ speed and speed is distance ÷ time, with every unit matching.",
  whyItMatters:
    "All ten questions of the chapter are on this page. Two use the formula directly, three change between hours, minutes, seconds and metres, and five change the speed or the time and ask what happens to the rest.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6spsp-formula",
      name: "Distance, speed and time",
      intuition:
        "Speed tells you how far you go in one unit of time. A car at 60 km/h goes 60 km in each hour, so in 3 hours it goes 60 + 60 + 60 = 180 km. Turn this round and you can find the time or the speed too.",
      definition:
        "- **Distance = speed × time.**\n" +
        "- **Time = distance ÷ speed.**\n" +
        "- **Speed = distance ÷ time.**\n" +
        "- The units must match: a speed in **km/h** needs a time in **hours** and gives a distance in **km**.\n" +
        "- 60 minutes make 1 hour, so 120 minutes = 2 hours and 180 minutes = 3 hours.",
      formula: {
        label: "Distance, speed and time",
        latex: "\\text{Distance} = \\text{Speed} \\times \\text{Time} \\qquad \\text{Time} = \\frac{\\text{Distance}}{\\text{Speed}} \\qquad \\text{Speed} = \\frac{\\text{Distance}}{\\text{Time}}",
        symbols: [
          { symbol: "Distance", meaning: "how far, for example in km" },
          { symbol: "Speed", meaning: "distance in one unit of time, for example km/h" },
          { symbol: "Time", meaning: "how long, for example in hours" },
        ],
      },
      authoredExample: {
        prompt: "A bus travels at 55 km/h. How far does it go in 4 hours? How long does it take to cover 330 km at the same speed?",
        steps: [
          "Distance \\(= 55 \\times 4 = 220\\) km.",
          "Time \\(= 330 \\div 55 = 6\\) hours. Check: \\(55 \\times 6 = 330\\).",
        ],
        answer: "220 km; 6 hours",
      },
      selfCheckExample: {
        prompt: "A cyclist rides 48 km in 3 hours. Find the speed.",
        steps: ["Speed \\(= 48 \\div 3\\)."],
        answer: "16 km/h",
      },
      practiceSet: [
        { prompt: "A train runs at 80 km/h. How far does it travel in 7 hours?", answer: "560 km" },
        { prompt: "A car covers 455 km at 65 km/h. How long does it take?", answer: "455 ÷ 65 = 7 hours" },
        { prompt: "A man walks 18 km in 4 hours. Find his speed.", answer: "4.5 km/h" },
        { prompt: "A scooter goes at 40 km/h. How far does it go in 120 minutes?", answer: "120 minutes = 2 hours, so 80 km" },
      ],
      pyqExampleId: "9fd135fc-0401-4ef9-a403-e475d1cf59a2",
      traps: [
        {
          title: "Dividing the wrong way",
          body: "Time is distance ÷ speed. 330 km at 55 km/h takes 330 ÷ 55 = 6 hours; 55 ÷ 330 makes no sense as a time.",
        },
        {
          title: "Using minutes as hours",
          body: "With a speed in km/h, change minutes to hours first. 40 km/h for 120 minutes is 40 × 2 = 80 km, not 40 × 120.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6spsp-units",
      name: "Hours, minutes, seconds and metres",
      intuition:
        "Many questions give the speed in one unit and ask the answer in another: minutes instead of hours, or metres instead of kilometres. Find the answer in the given units, then change it, or change the units first. Either way, use the facts below.",
      definition:
        "- **1 hour = 60 minutes**, **1 minute = 60 seconds**, so **1 hour = 3600 seconds**.\n" +
        "- **1 km = 1000 m.**\n" +
        "- **Hours to minutes: multiply by 60.** \\(\\frac{1}{4}\\) hour = 15 minutes, \\(\\frac{2}{3}\\) hour = 40 minutes.\n" +
        "- **Minutes to hours: divide by 60.** 45 minutes = \\(\\frac{45}{60} = \\frac{3}{4}\\) hour.\n" +
        "- **km/h to m/s**: multiply by 1000 and divide by 3600, which is the same as multiplying by \\(\\frac{5}{18}\\). So 18 km/h = 5 m/s.",
      formula: {
        label: "Changing units",
        latex: "1\\ \\text{km/h} = \\frac{1000}{3600}\\ \\text{m/s} = \\frac{5}{18}\\ \\text{m/s} \\qquad \\text{minutes} = \\text{hours} \\times 60",
        symbols: [
          { symbol: "km/h", meaning: "kilometres in one hour" },
          { symbol: "m/s", meaning: "metres in one second" },
        ],
      },
      authoredExample: {
        prompt: "A cyclist rides at 18 km/h. How many minutes does she take to ride 6 km? What is her speed in metres per second?",
        steps: [
          "Time \\(= 6 \\div 18 = \\frac{1}{3}\\) hour.",
          "In minutes: \\(\\frac{1}{3} \\times 60 = 20\\) minutes.",
          "Speed in m/s: \\(18 \\times \\frac{5}{18} = 5\\) m/s.",
        ],
        answer: "20 minutes; 5 m/s",
      },
      selfCheckExample: {
        prompt: "A runner takes 50 seconds for one lap. How many minutes does he take for 6 laps at the same speed?",
        steps: ["\\(50 \\times 6 = 300\\) seconds, and \\(300 \\div 60\\)."],
        answer: "5 minutes",
      },
      practiceSet: [
        { prompt: "A car moves at 54 km/h. What is its speed in metres per second?", answer: "54 × 5/18 = 15 m/s" },
        { prompt: "A man walks at 4 km/h. How many minutes does he take to walk 3 km?", answer: "¾ hour = 45 minutes" },
        { prompt: "A train moves at 72 km/h. How many metres does it go in 8 seconds?", answer: "20 m/s × 8 = 160 m" },
        { prompt: "Write 45 minutes as a fraction of an hour.", answer: "¾ hour" },
      ],
      pyqExampleId: "f5fcd24a-759f-4241-9ff2-61cfaa8886a6",
      traps: [
        {
          title: "Taking 1 hour as 60 seconds",
          body: "1 hour is 60 minutes, and each minute is 60 seconds, so 1 hour is 3600 seconds.",
        },
        {
          title: "Leaving the answer in hours",
          body: "When the question asks for minutes, multiply the hours by 60. A quarter of an hour is 15 minutes, not 0.25 minutes.",
        },
        {
          title: "Forgetting 1 km is 1000 m",
          body: "To change km/h into metres per second, multiply by 1000 for the metres and divide by 3600 for the seconds.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6spsp-change",
      name: "When the speed changes",
      intuition:
        "If you go faster over the same road, you get there sooner; the road does not get longer. So when a question changes the speed, first find what stays the same (the distance, or the time), then use it with the new speed.",
      definition:
        "- **Same distance, new speed**: find the distance first (speed × time), then new time = distance ÷ new speed.\n" +
        "- **Same time, new speed**: find the time first (distance ÷ speed), then new distance = new speed × time.\n" +
        "- For the same distance, **double the speed halves the time**, and **half the speed doubles the time**.\n" +
        "- \"How much **less** time\" asks for old time − new time, not the new time.\n" +
        "- A time like \\(1\\frac{1}{2}\\) hours is \\(\\frac{3}{2}\\) hours. To divide by it, multiply by \\(\\frac{2}{3}\\).",
      formula: {
        label: "Same distance at a new speed",
        latex: "\\text{new time} = \\frac{\\text{old speed} \\times \\text{old time}}{\\text{new speed}}",
        symbols: [
          { symbol: "old speed × old time", meaning: "the distance, which stays the same" },
          { symbol: "new speed", meaning: "the changed speed" },
        ],
      },
      authoredExample: {
        prompt: "A car covers a distance in 6 hours at 50 km/h. At what speed must it go to cover the same distance in 4 hours? How long would it take at 60 km/h?",
        steps: [
          "The distance stays the same: \\(50 \\times 6 = 300\\) km.",
          "To do it in 4 hours: speed \\(= 300 \\div 4 = 75\\) km/h.",
          "At 60 km/h: time \\(= 300 \\div 60 = 5\\) hours.",
        ],
        answer: "75 km/h; 5 hours",
      },
      selfCheckExample: {
        prompt: "A boy cycles for 3 hours at 12 km/h. How far would he go in the same time at 15 km/h?",
        steps: ["The time stays 3 hours, so the new distance is \\(15 \\times 3\\)."],
        answer: "45 km",
      },
      practiceSet: [
        { prompt: "If the speed of a car is doubled, what happens to the time it takes for the same distance?", answer: "The time is halved" },
        { prompt: "A bus takes 30 minutes to cover a distance at 60 km/h. How many minutes would it take at 40 km/h?", answer: "Distance 30 km, so ¾ hour = 45 minutes" },
        { prompt: "A scooter covers a distance in 2 hours at 45 km/h. At what speed would it cover the same distance in 1½ hours?", answer: "90 ÷ 1.5 = 60 km/h" },
        { prompt: "A cyclist covers 24 km in 2 hours. If he rides 3 km/h faster, how long will he take for the same 24 km?", answer: "24 ÷ 15 = 1.6 hours = 1 hour 36 minutes" },
      ],
      pyqExampleId: "48bbaca1-84ba-4446-8728-781d9aaca35d",
      traps: [
        {
          title: "Halving the time when the speed is halved",
          body: "Going slower takes longer. For the same distance, half the speed means double the time.",
        },
        {
          title: "Giving the new time for how much less",
          body: "If the old trip took 50 minutes and the new one takes 35, the time saved is 15 minutes, not 35.",
        },
        {
          title: "Changing the distance with the speed",
          body: "When a question says the same distance, the distance is fixed. Find it from the first speed and time, and keep it.",
        },
      ],
    },
  ],
};
