import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BN_SPEED_NOTE: SubtopicNote = {
  subtopicName: "Time, Work and Speed",
  title: "Time, Work and Speed",
  oneLineDefinition:
    "Work and pipes add rates per hour; speed questions use distance = speed × time, with speeds adding or subtracting when two things move at once.",
  whyItMatters:
    "Fifteen questions in the bank: four on work and pipes, six on speed, races, wind and escalators, and five on trains and two movers meeting.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscsbnsp-work",
      name: "Time and work, pipes and cisterns",
      intuition:
        "Turn each worker or pipe into the fraction of the job it does in one hour or one day. Rates add; times never do.",
      definition:
        "1. A job finished in n hours means a rate of 1/n of the job each hour.\n" +
        "2. Working together, **rates add**. A pipe that empties, or a leak, has a negative rate.\n" +
        "3. **Time together** = 1 ÷ (sum of the rates).\n" +
        "4. **Person-hours:** persons × hours a day × days is the same for the same amount of work, so it grows in proportion to the work.\n" +
        "- A leak's rate = rate of the pipe alone − rate of the pipe with the leak.",
      authoredExample: {
        prompt: "Pipe A fills a tank in 6 hours and pipe B in 8 hours. Pipe C empties it in 24 hours. With all three open, how long does the tank take to fill?",
        steps: [
          "Rates: 1/6 + 1/8 − 1/24 = (4 + 3 − 1)/24 = 6/24 = 1/4 of the tank an hour.",
          "Time = 1 ÷ 1/4.",
        ],
        answer: "4 hours",
      },
      selfCheckExample: {
        prompt: "A can do a job in 10 days and B in 15 days. How long do they take together?",
        steps: ["1/10 + 1/15 = 5/30 = 1/6 of the job a day."],
        answer: "6 days",
      },
      practiceSet: [
        { prompt: "A tap fills a tank in 3 hours, but with a leak it takes 4 hours. How long does the leak take to empty a full tank?", answer: "12 hours", method: "1/3 − 1/4 = 1/12." },
        { prompt: "20 workers, 6 hours a day, finish a job in 12 days. How many days do 30 workers, 8 hours a day, take?", answer: "6 days", method: "20 × 6 × 12 = 1440 = 30 × 8 × d." },
      ],
      pyqExampleId: "bbd84abe-41f0-4ccf-8b5b-f1762f497cbc",
      traps: [
        {
          title: "Adding the times",
          body: "Two people who each take some days do not take the sum or the average together. Add their rates, then turn the rate back into time.",
        },
        {
          title: "Losing the minus sign",
          body: "A pipe that empties the tank works against the others. Subtract its rate; adding it gives a fill time that is far too short.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscsbnsp-speed",
      name: "Speed, races, wind and escalators",
      intuition:
        "Distance = speed × time (अंतर = वेग × वेळ). Every speed question is that one rule, applied to the right distance with the units lined up.",
      definition:
        "1. **distance = speed × time.** To change km/h to m/s multiply by 5/18.\n" +
        "2. **Same distance at two speeds:** d/s₁ − d/s₂ = the difference in time.\n" +
        "3. **Wind or stream:** speed with it = s + w; against it = s − w.\n" +
        "4. **Moving escalator:** the steps on it = the steps a person takes + the steps the escalator moves in that time.\n" +
        "- **'A beats B by x m or t s'** means B runs those x metres in t seconds.\n" +
        "- Average speed for two equal distances is 2ab/(a + b), not (a + b)/2.",
      authoredExample: {
        prompt: "At 40 km/h a car arrives on time; at 50 km/h it arrives 30 minutes early. Find the distance.",
        steps: [
          "d/40 − d/50 = 1/2 hour.",
          "d(5 − 4)/200 = 1/2, so d = 100.",
        ],
        answer: "100 km",
      },
      selfCheckExample: {
        prompt: "A boat goes at 12 km/h in still water and the stream flows at 3 km/h. How long does it take to go 45 km upstream?",
        steps: ["Upstream speed = 12 − 3 = 9 km/h.", "45 ÷ 9."],
        answer: "5 hours",
      },
      practiceSet: [
        { prompt: "Convert 72 km/h into m/s.", answer: "20 m/s", method: "72 × 5/18." },
        { prompt: "In a 400 m race A beats B by 20 m or 4 seconds. Find B's speed.", answer: "5 m/s", method: "B runs 20 m in 4 s." },
      ],
      pyqExampleId: "f360d6b4-7ef3-4eb4-a4a6-781b6a48924e",
      traps: [
        {
          title: "Minutes mixed with hours",
          body: "A speed in km/h needs a time in hours. Change 30 minutes to 1/2 hour before it goes into the equation.",
        },
        {
          title: "Averaging two speeds",
          body: "Going and returning over the same road at a and b, the average is 2ab/(a + b). The plain average overstates it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscsbnsp-relative",
      name: "Relative speed: trains and meeting",
      intuition:
        "When two things move at once, look at how fast the gap between them closes. That speed, over the distance that must close, gives the time.",
      definition:
        "1. **Towards each other** (opposite directions): speeds add. **Same direction:** speeds subtract.\n" +
        "2. **A train passing a man or a pole** covers its own length; **passing another train**, the sum of both lengths.\n" +
        "3. **Two movers a distance apart** meet after distance ÷ (sum of speeds).\n" +
        "4. **A later start:** first move the early one for its head start, then apply rule 3 to the gap left.\n" +
        "- Something going back and forth between them (like a fly) moves for exactly the time until they meet.",
      authoredExample: {
        prompt: "Trains 120 m and 180 m long run in opposite directions at 45 km/h and 63 km/h. How long do they take to cross each other?",
        steps: [
          "Relative speed = 45 + 63 = 108 km/h = 108 × 5/18 = 30 m/s.",
          "Distance = 120 + 180 = 300 m.",
          "Time = 300 ÷ 30.",
        ],
        answer: "10 seconds",
      },
      selfCheckExample: {
        prompt: "A 150 m train runs at 54 km/h. How long does it take to pass a pole?",
        steps: ["54 km/h = 15 m/s.", "150 ÷ 15."],
        answer: "10 seconds",
      },
      practiceSet: [
        { prompt: "Two cyclists 90 km apart ride towards each other at 20 km/h and 25 km/h. When do they meet?", answer: "After 2 hours", method: "90 ÷ 45." },
        { prompt: "Two 200 m trains run the same way at 70 km/h and 50 km/h. How long does the faster take to pass the slower?", answer: "72 seconds", method: "20 km/h = 50/9 m/s; 400 ÷ 50/9." },
      ],
      pyqExampleId: "5637b761-b6e7-4f97-8313-7bb82e1571ac",
      traps: [
        {
          title: "One train's length only",
          body: "Two trains are clear of each other only when both lengths have gone past. Use the sum of the lengths.",
        },
        {
          title: "Adding speeds in the same direction",
          body: "Moving the same way, the gap closes only at the difference of the speeds. Add them only when the two move towards each other.",
        },
      ],
    },
  ],
};
