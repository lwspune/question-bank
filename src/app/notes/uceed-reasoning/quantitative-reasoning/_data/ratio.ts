import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_AL_QR_RATIO_NOTE: SubtopicNote = {
  subtopicName: "Ratio, Speed and Time",
  title: "Ratio, Speed and Time",
  oneLineDefinition:
    "Ratios, percentages and mixtures, speed and relative speed, clock hands, ages and fractions of time.",
  whyItMatters:
    "This page has 25 questions, from 2016 to 2026, 10 of them EASY, the most on any page of this chapter. The methods are school arithmetic; the care is in setting up the right quantity.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucaqr-ratio",
      name: "Ratios, percentages and mixtures",
      intuition:
        "Ratio questions turn into one equation once you name the unknown and put everything in the same unit. Percent of what, ratio of what to what: be exact about the base.",
      definition:
        "- **Percent of a whole:** if x is p percent of the total, the total is x times 100/p.\n" +
        "- **Mixtures:** add the amounts of each ingredient, then divide by the new total. A mixture's percentage always lies between the percentages of the parts.\n" +
        "- **Exchange rates:** write each as an equation (2 parrots = 1 fish) and substitute until only the asked unit is left.\n" +
        "- **Sets in percentages:** use a Venn diagram; fill the centre first, then work outward.\n" +
        "- **Fractions of time:** subtract the known fractions from 1 to find what is left.\n" +
        "- **Ages:** write each statement as an equation in present ages; 'n years ago' subtracts n from everyone.\n" +
        "- **Similar shapes:** equal ratios of sides; areas scale with the square.",
      table: {
        columns: ["Problem", "Setup"],
        rows: [
          { cells: ["x is p% of total", "Total = 100x / p"] },
          { cells: ["Mixture", "Add the amounts, divide by the total"] },
          { cells: ["Exchange", "Substitute equations"] },
          { cells: ["Ages", "Equations in present ages"] },
        ],
      },
      selfCheckExample: {
        prompt: "5 kg of syrup that is 10% sugar is mixed with 15 kg that is 30% sugar. What percent sugar is the mixture?",
        steps: ["Sugar: 0.5 + 4.5 = 5 kg.", "Total 20 kg: 5 / 20."],
        answer: "25%",
      },
      practiceSet: [
        { prompt: "300 is 15% of a number. What is the number?", answer: "2000" },
        { prompt: "A person sleeps a third of a day and works a quarter. What fraction is left?", answer: "5/12" },
        { prompt: "A is twice B. In 10 years A will be 1.5 times B. How old is B now?", answer: "10" },
      ],
      pyqExampleId: "1e36e0e2-ea8a-4284-a32e-f6b65fb219e4",
      traps: [
        {
          title: "Percent of what",
          body: "A percentage is always of some base. Check whether it is of the whole, of a part, or of last year's value.",
        },
        {
          title: "Averaging percentages",
          body: "The percentage of a mixture is not the plain average of the parts unless their amounts are equal.",
        },
        {
          title: "Units",
          body: "Convert hours to minutes or kilometres to metres before combining numbers.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucaqr-speed-clocks",
      name: "Speed, relative speed and clocks",
      intuition:
        "Speed problems are distance equals speed times time, written carefully. Two movers are easier together: their speeds add when they approach and subtract when one chases the other. Clock hands are two runners on a circular track.",
      definition:
        "- **Basic:** distance = speed times time. km/h to m/s: multiply by 5/18.\n" +
        "- **Relative speed:** opposite directions add; same direction subtract. Two trains pass each other in the time to cover the sum of their lengths at that relative speed.\n" +
        "- **Round tracks:** runners meet again when the faster has gained a full lap.\n" +
        "- **Clock hands:** the minute hand turns 6 degrees a minute, the hour hand half a degree; the minute hand gains 5.5 degrees a minute.\n" +
        "- **Angle at h:m:** |30h minus 5.5m| degrees (take 360 minus this if over 180).\n" +
        "- **Saving time on a pick-up:** a car that meets someone early saves the time of the stretch it no longer drives, there and back.",
      table: {
        columns: ["Situation", "Rule"],
        rows: [
          { cells: ["Approaching", "Add speeds"] },
          { cells: ["Chasing", "Subtract speeds"] },
          { cells: ["Minute hand", "6 degrees a minute"] },
          { cells: ["Hour hand", "0.5 degrees a minute"] },
          { cells: ["Angle at h:m", "|30h minus 5.5m|"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the angle between the hands at 3:20?",
        steps: ["|30 times 3 minus 5.5 times 20| = |90 minus 110|.", "That is 20 degrees."],
        answer: "20 degrees",
      },
      practiceSet: [
        { prompt: "Convert 72 km/h to m/s.", answer: "20 m/s" },
        { prompt: "How many times a day are the hands of a clock at right angles?", answer: "44" },
        { prompt: "Two people walk towards each other at 4 and 6 km/h from 20 km apart. When do they meet?", answer: "After 2 hours" },
      ],
      pyqExampleId: "719d54ab-c28d-4303-9e1c-fc5ccc9ba56d",
      traps: [
        {
          title: "Hour hand moves too",
          body: "Between hours the hour hand creeps forward. Ignoring it gives wrong angles and wrong meeting times.",
        },
        {
          title: "Train length",
          body: "To pass completely, a train covers its own length (and the other train's) as well as any distance between.",
        },
        {
          title: "Average speed",
          body: "Average speed is total distance over total time, not the average of the speeds.",
        },
      ],
    },
  ],
};
