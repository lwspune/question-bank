import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_PR_OUTCOMES_NOTE: SubtopicNote = {
  subtopicName: "Outcomes and the Addition Rule",
  title: "Outcomes and the Addition Rule",
  oneLineDefinition:
    "Favourable outcomes over total outcomes, and adding the chances of separate cases.",
  whyItMatters:
    "5 questions, 3 of them EASY. Careful counting is the whole method.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmpr-draws",
      name: "Cards and digit arrangements",
      intuition:
        "When every selection is equally likely, count the good ones and divide by all of them.",
      definition:
        "- \\(P(E)=\\dfrac{n(E)}{n(S)}\\)\n" +
        "- **Cards**: \\(52\\) cards, \\(4\\) suits of \\(13\\), and \\(4\\) of each rank.\n" +
        "- **Drawn together**: use \\(\\binom nr\\) on both top and bottom.\n" +
        "- **Arrangements**: a condition on one place can be read from that place alone.\n" +
        "- Each digit is equally likely to be last.",
      visualizationSlug: "sample-space-event",
      formula: {
        label: "Drawing two together",
        latex: "P=\\dfrac{\\binom{m}{2}}{\\binom{N}{2}}",
      },
      authoredExample: {
        prompt: "Two cards are drawn together from a pack. Find the chance that both are hearts.",
        steps: [
          "\\(\\binom{13}{2}=78\\) and \\(\\binom{52}{2}=1326\\).",
        ],
        answer: "\\(\\dfrac1{17}\\)",
      },
      selfCheckExample: {
        prompt: "A \\(3\\) digit number is made from \\(1,2,3,4,5\\) without repetition. Find the chance that it is even.",
        steps: [
          "The last digit is \\(2\\) or \\(4\\).",
        ],
        answer: "\\(\\dfrac25\\)",
      },
      practiceSet: [
        { prompt: "Chance of a red card in one draw?", answer: "\\(\\dfrac12\\)" },
        { prompt: "\\(\\binom{5}{2}\\)?", answer: "\\(10\\)" },
        { prompt: "Both red, two cards together?", answer: "\\(\\dfrac{25}{102}\\)" },
        { prompt: "Digits \\(2,4,6,7\\) all used once. Chance the number is even?", answer: "\\(\\dfrac34\\)" },
      ],
      pyqExampleId: "a6b01913-5ba0-4e32-875f-469c42c95d80",
      traps: [
        {
          title: "With or without replacement",
          body: "Cards drawn together are not replaced. Squaring the one card chance is then wrong.",
        },
        {
          title: "Counting all numbers",
          body: "You need not list every arrangement. Fix the place that carries the condition.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmpr-sums",
      name: "Sums on three dice",
      intuition:
        "List the unordered sets that give the total, then count the orders of each set.",
      definition:
        "- Three dice give \\(6^3=216\\) outcomes.\n" +
        "- A set with **all different** numbers has \\(6\\) orders.\n" +
        "- A set with **one pair** has \\(3\\) orders.\n" +
        "- A **triple** has \\(1\\) order.\n" +
        "- List the sets with the smallest number first, so none is missed.",
      visualizationSlug: "dice-sum-grid",
      formula: {
        label: "Orders of a set",
        latex: "3!=6,\\quad\\dfrac{3!}{2!}=3,\\quad1",
      },
      authoredExample: {
        prompt: "Find the chance of a total of \\(5\\) with three dice.",
        steps: [
          "Sets: \\((1,1,3)\\) and \\((1,2,2)\\).",
          "Orders: \\(3+3=6\\).",
        ],
        answer: "\\(\\dfrac1{36}\\)",
      },
      selfCheckExample: {
        prompt: "Find the chance of a total of \\(7\\) with three dice.",
        steps: [
          "Sets: \\(115,124,133,223\\).",
          "Orders: \\(3+6+3+3=15\\).",
        ],
        answer: "\\(\\dfrac{5}{72}\\)",
      },
      practiceSet: [
        { prompt: "Orders of \\((2,2,5)\\)?", answer: "\\(3\\)" },
        { prompt: "Orders of \\((1,2,6)\\)?", answer: "\\(6\\)" },
        { prompt: "Chance of a total of \\(3\\) with three dice?", answer: "\\(\\dfrac1{216}\\)" },
        { prompt: "Chance of a total of \\(7\\) with two dice?", answer: "\\(\\dfrac16\\)" },
      ],
      pyqExampleId: "3bd0800f-2068-4b09-a65a-2f915a73acd4",
      traps: [
        {
          title: "Unordered sets only",
          body: "The number of sets is not the number of outcomes. Each set must be multiplied by its orders.",
        },
        {
          title: "A missed set",
          body: "Include sets with repeats and the triple. Leaving one out changes the count.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmpr-biased",
      name: "A biased die thrown twice",
      intuition:
        "Reduce each throw to odd or even. Then two throws have only four patterns.",
      definition:
        "- \"Odd is \\(k\\) times as likely as even\" gives \\(P(O)=\\dfrac{k}{k+1}\\).\n" +
        "- Sum **even**: odd odd, or even even.\n" +
        "- Sum **odd**: one odd and one even, in either order.\n" +
        "- The throws are independent, so multiply.\n" +
        "- The two cases are separate, so add.",
      formula: {
        label: "Sum even",
        latex: "P=P(O)^2+P(E)^2",
      },
      authoredExample: {
        prompt: "Even numbers are twice as likely as odd numbers on a die. Find the chance that the sum of two throws is even.",
        steps: [
          "\\(P(E)=\\dfrac23\\), \\(P(O)=\\dfrac13\\).",
          "\\(\\dfrac49+\\dfrac19\\).",
        ],
        answer: "\\(\\dfrac59\\)",
      },
      selfCheckExample: {
        prompt: "A coin has \\(P(H)=0.6\\). Find the chance that two tosses agree.",
        steps: [
          "\\(0.36+0.16\\).",
        ],
        answer: "\\(0.52\\)",
      },
      practiceSet: [
        { prompt: "Odd is \\(4\\) times as likely as even. \\(P(O)\\)?", answer: "\\(\\dfrac45\\)" },
        { prompt: "Fair die, two throws: sum odd?", answer: "\\(\\dfrac12\\)" },
        { prompt: "\\(P(O)=p\\). Chance of two odds?", answer: "\\(p^2\\)" },
        { prompt: "Complement of \"sum even\"?", answer: "Sum odd" },
      ],
      pyqExampleId: "6f0ab396-c43d-42b5-a837-41d2f98e6ead",
      traps: [
        {
          title: "Treating it as fair",
          body: "A biased die does not give \\(\\dfrac12\\) for odd. Use the stated ratio.",
        },
        {
          title: "Ratio and probability",
          body: "A ratio of \\(k\\) to \\(1\\) gives a probability out of \\(k+1\\) parts.",
        },
      ],
    },
  ],
};
