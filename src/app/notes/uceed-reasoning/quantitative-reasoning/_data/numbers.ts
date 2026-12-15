import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_AL_QR_NUMBERS_NOTE: SubtopicNote = {
  subtopicName: "Numbers, Charts and Chance",
  title: "Numbers, Charts and Chance",
  oneLineDefinition:
    "Number puzzles about digits, divisibility and averages, reading pie charts and graphs, and simple probability.",
  whyItMatters:
    "This page has 18 questions, from 2015 to 2025, 8 of them EASY. A few rules (divisibility, the product rule for probability, reading slices as fractions) settle most of them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucaqr-number-puzzles",
      name: "Number puzzles",
      intuition:
        "Number puzzles narrow down quickly once you use the strongest constraint first: what the last digit must be, which numbers divide which, what must add up to what.",
      definition:
        "- **Divisibility:** by 2 if the last digit is even; by 5 if it ends in 0 or 5; by 3 if the digit sum is divisible by 3; by 9 likewise; by 4 if the last two digits are.\n" +
        "- **Divisible by 2 and 5 together:** must end in 0.\n" +
        "- **Averages:** total divided by count; a steadier set has its values closer to the average.\n" +
        "- **Largest results:** to maximise a product or power, use the largest numbers where they matter most and test the few layouts.\n" +
        "- **Repeated steps:** run the rule a few times and look for the pattern or the stopping point.\n" +
        "- **Crossing puzzles:** when a group crosses with a shared torch or umbrella, send the slowest together and the fastest back.",
      table: {
        columns: ["Divisible by", "Test"],
        rows: [
          { cells: ["2", "Last digit even"] },
          { cells: ["3", "Digit sum divisible by 3"] },
          { cells: ["4", "Last two digits divisible by 4"] },
          { cells: ["5", "Last digit 0 or 5"] },
          { cells: ["9", "Digit sum divisible by 9"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which three-digit number using 1, 2 and 4 once each is divisible by 4 and by 2?",
        steps: ["Last two digits must form a multiple of 4: 12, 24 work; 14, 42, 21, 41 do not.", "Candidates 412 and 124; both even."],
        answer: "124 or 412",
      },
      practiceSet: [
        { prompt: "Is 5,832 divisible by 9?", answer: "Yes, digit sum 18" },
        { prompt: "What must a number divisible by both 2 and 5 end in?", answer: "0" },
        { prompt: "Average of 4, 8, 9, 11?", answer: "8" },
      ],
      pyqExampleId: "e2749ba8-5022-4b5c-86ee-fa80256212a0",
      traps: [
        {
          title: "No leading zero",
          body: "A three-digit number cannot start with 0. Drop any arrangement that puts 0 first.",
        },
        {
          title: "Strongest rule first",
          body: "Start with the rule that removes most options (usually the last digit). Testing every arrangement wastes time.",
        },
        {
          title: "Slow ones together",
          body: "In crossing puzzles, the slowest people should cross together so their slowness is paid once.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucaqr-chance-charts",
      name: "Probability, charts and graphs",
      intuition:
        "Probability is favourable over possible. When events happen together, multiply; when the answer can happen in different ways, add the ways. Charts are read by estimating each slice or bar as a fraction of the whole.",
      definition:
        "- **Single event:** favourable outcomes over total outcomes.\n" +
        "- **Not happening:** 1 minus the probability it happens.\n" +
        "- **Both (independent):** multiply. **Either way (separate cases):** add the cases.\n" +
        "- **Exactly one of two:** P(A) times (1 minus P(B)) plus (1 minus P(A)) times P(B).\n" +
        "- **Without replacement:** the second draw has one fewer item.\n" +
        "- **Pie charts:** a quarter of the circle is 25%; estimate each slice against quarters and halves.\n" +
        "- **Sets:** at least one = total minus neither; both = A plus B minus at least one.",
      table: {
        columns: ["Want", "Rule"],
        rows: [
          { cells: ["A and B", "Multiply"] },
          { cells: ["A or B (separate)", "Add"] },
          { cells: ["Not A", "1 minus P(A)"] },
          { cells: ["At least one", "1 minus P(none)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two coins are tossed. What is the probability of exactly one head?",
        steps: ["Head then tail: 0.5 times 0.5 = 0.25.", "Tail then head: 0.25. Add the two cases."],
        answer: "0.5",
      },
      practiceSet: [
        { prompt: "A bag has 4 red and 6 blue balls. Chance of red?", answer: "0.4" },
        { prompt: "100 surveyed, 20 read neither paper. How many read at least one?", answer: "80" },
        { prompt: "A slice covers about a third of a pie chart. What percent is that?", answer: "About 33%" },
      ],
      pyqExampleId: "b7b573a4-445d-49c8-8e51-9b8cb97305ac",
      traps: [
        {
          title: "Exactly one has two ways",
          body: "Exactly one of two events can happen as A-only or B-only. Add both cases.",
        },
        {
          title: "Read the complement",
          body: "When a question gives the chance of failing, convert it to the chance of success before multiplying.",
        },
        {
          title: "Estimating slices",
          body: "Compare each pie slice with a quarter or a half rather than guessing a number directly.",
        },
      ],
    },
  ],
};
