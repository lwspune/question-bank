import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_QA_WORD_NOTE: SubtopicNote = {
  subtopicName: "Word Problems",
  title: "Word Problems",
  oneLineDefinition:
    "Handle motion on tracks, bridges and races with relative speed, and set up ages, averages, leaks, work and fractions as one equation each.",
  whyItMatters:
    "Fourteen questions in the bank: five on speed, tracks and races, and nine on ages, averages, leaks, work, clocks and fractions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscgqawp-motion",
      name: "Speed on tracks, bridges and races",
      intuition:
        "Two walkers on a circular track, a train passing a man and then a bridge, a race with a head start: each is solved by watching the gap between two moving things.",
      definition:
        "- **Circular track, opposite directions:** they meet once for each round of their combined speed. Meetings in time t = (sum of rounds per hour) × t.\n" +
        "- **Same direction:** use the difference instead.\n" +
        "- **A train passing a man, then a bridge:** the extra time is the bridge length divided by the train's speed.\n" +
        "- **Late and early at two speeds:** the time difference (late plus early) equals distance ÷ slower − distance ÷ faster.\n" +
        "- **Race with a start:** in the same time, distances are in the ratio of speeds.",
      authoredExample: {
        prompt: "A train passes a pole in 10 seconds and a 250 m platform in 20 seconds. Find its length and speed.",
        steps: [
          "The extra 10 seconds cover the 250 m platform, so the speed is 25 m/s.",
          "In 10 seconds it covers its own length: 25 × 10 = 250 m.",
          "25 m/s = 90 km/h.",
        ],
        answer: "250 m, 25 m/s",
      },
      selfCheckExample: {
        prompt: "Two cyclists go round a track in opposite directions at 4 and 5 rounds an hour, starting together at 9:00 a.m. How many times do they pass each other before 9:40 a.m.?",
        steps: ["They meet 9 times an hour.", "In 40 minutes: 9 × 2/3 = 6, the sixth meeting falls exactly at 9:40.", "So they pass 5 times before 9:40."],
        answer: "5",
      },
      practiceSet: [
        { prompt: "P runs 1.5 times as fast as Q. In a race, P gives Q a start of 50 m and they finish together. How long is the race?", answer: "150 m", method: "Q runs 2/3 of the course in the same time." },
        { prompt: "Walking at 4 km/h a clerk is 10 minutes late; at 5 km/h he is 5 minutes early. How far is the office?", answer: "5 km", method: "d/4 − d/5 = 15 minutes." },
      ],
      pyqExampleId: "8991359c-fc30-4b72-a2b0-913051080905",
      traps: [
        {
          title: "Late and early as one difference",
          body: "Five minutes late at one speed and ten early at the other is a gap of fifteen minutes, not five.",
        },
        {
          title: "Counting a meeting at the end",
          body: "'Before 8:00' leaves out a meeting that falls exactly at 8:00. Work out whether the last count is a whole number.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgqawp-other",
      name: "Ages, averages, leaks, work and fractions",
      intuition:
        "Each of these is one equation in disguise. Name the unknown, write the sentence as symbols, and solve; the trick is in the reading, not the algebra.",
      definition:
        "- **Averages of pairs:** turn each average into a total (twice the average) and add or subtract the totals.\n" +
        "- **A leak:** fill rate − leak rate = net rate. Leak alone empties the tank in 1 ÷ (fill rate − net rate).\n" +
        "- **Work with hours:** workers × days × hours a day stays the same for the same job.\n" +
        "- **Fractions of a whole:** the part named by a number is 1 minus all the fractions given.\n" +
        "- **Ages:** a person 'n years younger' stays n years younger forever; move everyone by the same years.\n" +
        "- **Clock hands opposite:** 11 times in 12 hours, so 22 in a day (the same as coinciding).",
      authoredExample: {
        prompt: "A tap fills a tank in 3 hours. With a leak it takes 5 hours. How long would the leak take to empty the full tank?",
        steps: [
          "Leak rate = 1/3 − 1/5 = 5/15 − 3/15 = 2/15 of the tank an hour.",
          "Time = 15 ÷ 2.",
          "7.5 hours.",
        ],
        answer: "7½ hours",
      },
      selfCheckExample: {
        prompt: "The average of a and b is 30, of b and c is 35, and of a, b and c is 32. Find the average of a and c.",
        steps: ["a + b = 60, b + c = 70, a + b + c = 96.", "b = 60 + 70 − 96 = 34.", "a + c = 96 − 34 = 62, average 31."],
        answer: "31",
      },
      practiceSet: [
        { prompt: "A post stands in a pond: 2/5 of it is in the mud, 1/3 in the water and 8 m above the water. How tall is it?", answer: "30 m", method: "8 m is 1 − 2/5 − 1/3 = 4/15." },
        { prompt: "12 workers working 5 hours a day finish a job in 10 days. How many days do 10 workers working 6 hours a day take?", answer: "10", method: "600 worker-hours ÷ 60." },
      ],
      pyqExampleId: "452ebe4b-2454-4966-9996-73ab6a395713",
      traps: [
        {
          title: "Adding the leak",
          body: "A leak works against the tap. Its rate is the tap's rate minus the net rate, not their sum.",
        },
        {
          title: "Answering for the wrong person",
          body: "Age chains (A's friend is younger than B, who is older than C) end with a question about one person. Check whose age is asked before choosing.",
        },
      ],
    },
  ],
};
