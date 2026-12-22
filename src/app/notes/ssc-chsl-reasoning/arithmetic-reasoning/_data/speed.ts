import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RAR_SPEED_NOTE: SubtopicNote = {
  subtopicName: "Speed, Work and Equations",
  title: "Speed, Work and Equations",
  oneLineDefinition:
    "Distance is speed times time, average speed is total distance over total time, work is men times days, and any other story becomes one equation in one unknown that the options can test for you.",
  whyItMatters:
    "Nine questions, all from the 2025 shifts. Six are speed and work: three use distance, speed and time (one of them a train in a tunnel), two ask an average speed and one asks how many men finish a job sooner. The other three build an equation from a story, and two of those are MODERATE, the only ones in the chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrarsp-distance",
      name: "Distance, speed and time",
      intuition:
        "One relation does all the work: distance equals speed times time. The marks are lost on units (minutes inside a km per hour speed) and on trains, where the train's own length is part of the distance.",
      definition:
        "- **The relation:** distance = speed × time, so speed = distance ÷ time and time = distance ÷ speed.\n" +
        "- **Minutes with km/h:** turn minutes into hours by dividing by 60. 40 minutes is 2/3 of an hour.\n" +
        "- **km/h to m/s:** multiply by 5/18. 36 km/h is 10 m/s, 54 km/h is 15 m/s, 72 km/h is 20 m/s.\n" +
        "- **A train passing a pole or a person:** it covers its own length.\n" +
        "- **A train passing a tunnel, bridge or platform:** it covers its own length plus that length.\n" +
        "- **Fast route:** read a speed per minute. 60 km/h is 1 km a minute and 90 km/h is 1.5 km a minute.",
      formula: {
        label: "Distance, the unit change, and a train crossing",
        latex: "D = S \\times T \\qquad 1\\ \\text{km/h} = \\frac{5}{18}\\ \\text{m/s} \\qquad D_{\\text{cross}} = L_{\\text{train}} + L_{\\text{tunnel}}",
        symbols: [
          { symbol: "\\(D, S, T\\)", meaning: "distance, speed and time" },
          { symbol: "\\(L\\)", meaning: "a length in metres" },
        ],
      },
      authoredExample: {
        prompt: "A train 150 m long crosses a bridge 250 m long in 20 seconds. What is its speed in metres per second?",
        steps: [
          "To clear the bridge the train covers the bridge and its own length: \\(250 + 150 = 400\\) m.",
          "Speed \\(= 400 \\div 20 = 20\\) m/s.",
          "In km/h that is \\(20 \\times \\frac{18}{5} = 72\\).",
        ],
        answer: "20 m/s",
      },
      selfCheckExample: {
        prompt: "A scooter runs at 54 km/h. How far does it go in 40 minutes?",
        steps: [
          "40 minutes \\(= \\frac{40}{60} = \\frac{2}{3}\\) hour.",
          "Distance \\(= 54 \\times \\frac{2}{3} = 36\\) km.",
        ],
        answer: "36 km",
      },
      practiceSet: [
        { prompt: "Convert 90 km/h into metres per second.", answer: "25 m/s", method: "\\(90 \\times \\frac{5}{18} = 25\\)." },
        { prompt: "A cyclist covers 45 km in 3 hours. What is the cyclist's speed?", answer: "15 km/h", method: "\\(45 \\div 3 = 15\\)." },
        { prompt: "A train 120 m long passes a pole in 6 seconds. What is its speed in m/s?", answer: "20 m/s", method: "Past a pole it covers only its own length: \\(120 \\div 6 = 20\\)." },
        { prompt: "How many minutes does a car at 48 km/h take to cover 36 km?", answer: "45 minutes", method: "\\(36 \\div 48 = \\frac{3}{4}\\) hour, which is 45 minutes." },
      ],
      pyqExampleId: "26d92911-e2ab-4237-ad21-6781efab3b31",
      traps: [
        {
          title: "Leaving out the train's own length",
          body:
            "A train clears a bridge only when its last coach is off it, so the distance is bridge plus train. Using the bridge alone gives a speed that is too low, and that number is usually an option.",
        },
        {
          title: "Multiplying a km/h speed by minutes",
          body:
            "54 km/h for 40 minutes is not \\(54 \\times 40\\) km. Change 40 minutes to 2/3 of an hour first, or use the speed per minute.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrarsp-average",
      name: "Average speed of a whole journey",
      intuition:
        "Average speed is not the average of the speeds. A car spends longer on the slow part of a trip, so the slow speed pulls the answer down below the plain mean.",
      definition:
        "- **Always true:** average speed = total distance ÷ total time.\n" +
        "- **Same distance at two speeds** (going and coming back): average speed \\(= \\frac{2xy}{x + y}\\).\n" +
        "- **Same time at two speeds:** here, and only here, the average is the plain mean \\(\\frac{x + y}{2}\\).\n" +
        "- **Fast route:** for equal distances, pick a distance both speeds divide (their LCM), find the two times and divide. The answer is always a little below the plain mean.",
      formula: {
        label: "Average speed, and the equal-distance shortcut",
        latex: "\\bar{v} = \\frac{\\text{total distance}}{\\text{total time}} \\qquad \\bar{v} = \\frac{2xy}{x + y}",
        symbols: [
          { symbol: "\\(\\bar{v}\\)", meaning: "the average speed" },
          { symbol: "\\(x, y\\)", meaning: "the two speeds over equal distances" },
        ],
      },
      authoredExample: {
        prompt: "A man drives to the market at 30 km/h and returns by the same road at 20 km/h. What is his average speed for the round trip?",
        steps: [
          "The two distances are equal, so use \\(\\frac{2xy}{x + y} = \\frac{2 \\times 30 \\times 20}{50} = 24\\) km/h.",
          "Check: take the road as 60 km. Going takes 2 hours, returning 3 hours, so 120 km in 5 hours is 24 km/h.",
        ],
        answer: "24 km/h",
      },
      selfCheckExample: {
        prompt: "A bus runs at 50 km/h for 3 hours and then at 70 km/h for 1 hour. What is its average speed?",
        steps: [
          "Total distance \\(= 150 + 70 = 220\\) km; total time \\(= 4\\) hours.",
          "Average speed \\(= 220 \\div 4 = 55\\) km/h.",
        ],
        answer: "55 km/h",
      },
      practiceSet: [
        { prompt: "A boy cycles to school at 12 km/h and back home by the same road at 6 km/h. What is his average speed?", answer: "8 km/h", method: "\\(\\frac{2 \\times 12 \\times 6}{18} = 8\\)." },
        { prompt: "A runner goes at 10 km/h for 1 hour and then at 16 km/h for 2 hours. What is the average speed?", answer: "14 km/h", method: "\\((10 + 32) \\div 3 = 14\\)." },
        { prompt: "A car drives 2 hours at 45 km/h and 2 more hours at 55 km/h. What is the average speed?", answer: "50 km/h", method: "The two times are equal, so the plain mean works: \\((45 + 55) \\div 2 = 50\\)." },
      ],
      pyqExampleId: "6b5155af-b58a-4ca8-b685-2ee2124bf64d",
      traps: [
        {
          title: "Taking the plain mean when the distances are equal",
          body:
            "Going at 30 km/h and returning at 20 km/h does not average 25 km/h. The slow trip takes longer, so the true average is 24 km/h.",
        },
        {
          title: "Using the equal-distance shortcut when the times are given",
          body:
            "When the question gives hours at each speed, the distances differ. Find the two distances, add them, and divide by the total hours.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrarsp-work",
      name: "Men, days and the same job",
      intuition:
        "A job needs a fixed amount of labour. If 10 men need 8 days, the job is 80 man-days, however you split it. More men means fewer days, in the same proportion.",
      definition:
        "- **Size of the job:** men × days, or men × days × hours a day when hours are given.\n" +
        "- **Same job, new team:** keep the product fixed. \\(M_1 D_1 = M_2 D_2\\).\n" +
        "- **Men and days move opposite ways:** halve the days and you need twice the men.\n" +
        "- **Fast route:** multiply by the inverse ratio. Days go from 12 to 4, so the team grows 12/4 = 3 times: 5 men become 15.",
      formula: {
        label: "The same work done by two teams",
        latex: "M_1 D_1 = M_2 D_2 \\qquad M_1 D_1 H_1 = M_2 D_2 H_2",
        symbols: [
          { symbol: "\\(M\\)", meaning: "the number of workers" },
          { symbol: "\\(D\\)", meaning: "the number of days" },
          { symbol: "\\(H\\)", meaning: "hours worked a day" },
        ],
      },
      authoredExample: {
        prompt: "12 workers build a wall in 15 days. How many days will 20 workers take to build the same wall?",
        steps: [
          "The wall is \\(12 \\times 15 = 180\\) worker-days.",
          "With 20 workers: \\(180 \\div 20 = 9\\) days.",
        ],
        answer: "9 days",
      },
      selfCheckExample: {
        prompt: "6 machines take 10 hours to print an order. How many machines are needed to print it in 4 hours?",
        steps: [
          "The order is \\(6 \\times 10 = 60\\) machine-hours.",
          "In 4 hours: \\(60 \\div 4 = 15\\) machines.",
        ],
        answer: "15 machines",
      },
      practiceSet: [
        { prompt: "8 painters finish a house in 9 days. How many days will 12 painters take?", answer: "6 days", method: "\\(8 \\times 9 = 72\\) painter-days, and \\(72 \\div 12 = 6\\)." },
        { prompt: "15 men working 8 hours a day finish a job in 4 days. How many days will 10 men working 6 hours a day take?", answer: "8 days", method: "\\(15 \\times 8 \\times 4 = 480\\) man-hours; each day the new team gives \\(10 \\times 6 = 60\\), so 8 days." },
      ],
      pyqExampleId: "605e9cea-022f-419e-9b51-77fb08be75cb",
      traps: [
        {
          title: "Treating men and days as moving together",
          body:
            "Fewer days need more men, not fewer. If 12 workers take 15 days, then 20 workers take 9 days, and an answer above 15 is wrong at a glance.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrarsp-equations",
      name: "Equations from a story",
      intuition:
        "Name the one thing you do not know, write each sentence of the story as an equation, and solve. When solving looks long, the four options are four guesses you can test in seconds.",
      definition:
        "- **Choose the unknown:** usually the thing asked for, or the thing everything else depends on.\n" +
        "- **Consecutive numbers:** for an odd count, the middle number is the sum divided by the count. Odd or even consecutive numbers go up in steps of 2.\n" +
        "- **Sharing a fixed bill:** if T is shared by x people and k drop out, each of the rest pays \\(\\frac{T}{x - k}\\) instead of \\(\\frac{T}{x}\\).\n" +
        "- **Fast route:** put each option back into the story. For a shared bill, only options that divide the total are possible.\n" +
        "- **Read the last line again:** say whether the question wants the number planned, the number who came, the largest or the smallest.",
      formula: {
        label: "Middle of consecutive numbers, and a shared bill after some drop out",
        latex: "\\text{middle} = \\frac{\\text{sum}}{n} \\qquad \\frac{T}{x - k} - \\frac{T}{x} = e",
        symbols: [
          { symbol: "\\(n\\)", meaning: "how many consecutive numbers (an odd count)" },
          { symbol: "\\(T\\)", meaning: "the fixed total to be shared" },
          { symbol: "\\(x\\)", meaning: "the number of people planned" },
          { symbol: "\\(k\\)", meaning: "the number who dropped out" },
          { symbol: "\\(e\\)", meaning: "the extra each remaining person pays" },
        ],
      },
      authoredExample: {
        prompt: "The sum of three consecutive even numbers is 78. What is the smallest of them?",
        steps: [
          "The middle number is \\(78 \\div 3 = 26\\).",
          "Even numbers go up in steps of 2, so the three are 24, 26 and 28.",
          "Check: \\(24 + 26 + 28 = 78\\).",
        ],
        answer: "24",
      },
      selfCheckExample: {
        prompt: "A group planned to share a ₹120 bill equally. Two of them left, so each of the others paid ₹5 more. How many people paid the bill?",
        steps: [
          "If x planned, \\(\\frac{120}{x - 2} - \\frac{120}{x} = 5\\), which gives \\(x(x - 2) = 48\\), so \\(x = 8\\).",
          "The number who paid is \\(8 - 2 = 6\\).",
          "Check: ₹120 among 8 is ₹15 each; among 6 it is ₹20 each, ₹5 more.",
        ],
        answer: "6",
      },
      practiceSet: [
        { prompt: "The sum of four consecutive whole numbers is 50. What is the largest of them?", answer: "14", method: "The average is 12.5, so the middle two are 12 and 13; the numbers are 11, 12, 13 and 14." },
        { prompt: "Two numbers add up to 37 and differ by 5. What is the larger number?", answer: "21", method: "Larger \\(= (37 + 5) \\div 2 = 21\\)." },
        { prompt: "A number is doubled and then 7 is added, giving 39. What is the number?", answer: "16", method: "\\(2n + 7 = 39\\), so \\(2n = 32\\)." },
      ],
      pyqExampleId: "97e2eb4e-fb3e-4a0b-a10f-5e8a1be49acb",
      traps: [
        {
          title: "Answering the number planned when the question asks who came",
          body:
            "In a shared-bill question the equation gives the number who planned. If the question asks how many turned up, take away the ones who dropped out before you mark an option.",
        },
        {
          title: "Giving the middle number when the largest is asked",
          body:
            "The sum divided by the count gives the middle of the consecutive numbers. Step up or down from it to the number the question names.",
        },
      ],
    },
  ],
};
