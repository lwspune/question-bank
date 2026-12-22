import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_CI_COMMON_NOTE: SubtopicNote = {
  subtopicName: "Common Tangents and Touching Circles",
  title: "Common Tangents and Touching Circles",
  oneLineDefinition:
    "Two circles share up to four tangents, and the length of each kind comes from one right triangle built on the line joining the centres.",
  whyItMatters:
    "Eleven questions in the bank, eight from the 2024 shifts and three from 2025, every one EASY. Two formulas and one table cover them all: the direct tangent uses the difference of the radii, the transverse tangent their sum.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslcico-count",
      name: "How two circles can sit, and how many tangents they share",
      intuition:
        "Pull two circles apart slowly. While one is inside the other they share no tangent; as they separate they touch, cross, touch again on the outside, and finally stand apart. Each step adds one common tangent, from none up to four.",
      definition:
        "- Compare the distance between the centres \\(d\\) with the sum \\(R + r\\) and the difference \\(R - r\\) of the radii.\n" +
        "- **Touching circles**: the point of contact lies on the line joining the centres. Touching outside, \\(d = R + r\\); touching inside, \\(d = R - r\\).\n" +
        "- Circles apart have 2 **direct** tangents (both circles on the same side) and 2 **transverse** tangents (crossing between them).\n" +
        "- The greatest number of common tangents two circles can have is 4.",
      table: {
        columns: ["Position", "Test on the distance d", "Common tangents"],
        rows: [
          { cells: ["Apart", "d greater than R + r", "4"] },
          { cells: ["Touching outside", "d equal to R + r", "3"] },
          { cells: ["Crossing at two points", "d between R − r and R + r", "2"] },
          { cells: ["Touching inside", "d equal to R − r", "1"] },
          { cells: ["One inside the other", "d less than R − r", "0"] },
        ],
        caption: "R and r are the two radii, R the larger.",
      },
      practiceSet: [
        { prompt: "Two circles of radii 6 cm and 4 cm have centres 10 cm apart. How many common tangents do they have?", answer: "3" },
        { prompt: "Two circles of radii 9 cm and 5 cm have centres 4 cm apart. How many common tangents do they have?", answer: "1" },
        { prompt: "Two circles of radii 7 cm and 3 cm have centres 6 cm apart. How many common tangents do they have?", answer: "2" },
        { prompt: "Two circles of radii 8 cm and 3 cm have centres 2 cm apart. How many common tangents do they have?", answer: "0" },
      ],
      pyqExampleId: "6c8a8bc7-0a72-4712-a7e8-4b662a921613",
      traps: [
        {
          title: "Counting tangents without measuring the gap",
          body:
            "The number of common tangents depends on where the circles sit, not on their sizes. Compare the distance between the centres with the sum and the difference of the radii first.",
        },
        {
          title: "Touching outside gives three, not two",
          body:
            "Two circles touching on the outside keep both direct tangents and add the tangent at the point of contact, three in all.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslcico-direct",
      name: "Length of a direct common tangent",
      intuition:
        "Join the centres, then slide the tangent across to pass through the smaller centre. You get a right triangle whose hypotenuse is the distance between the centres and whose short side is the difference of the radii; the tangent is the third side.",
      definition:
        "- **Direct common tangent**: \\(\\sqrt{d^2 - (R - r)^2}\\).\n" +
        "- **Circles touching outside**: put \\(d = R + r\\) and it becomes \\(2\\sqrt{R r}\\).\n" +
        "- Worked backwards: from the tangent and one radius of two touching circles, \\(R r = \\left(\\frac{t}{2}\\right)^2\\).\n" +
        "- **Fast route**: for touching circles go straight to \\(2\\sqrt{R r}\\); for others look for a triple in \\(d\\), \\(R - r\\) and the answer.",
      formula: {
        label: "Direct common tangent",
        latex: "\\sqrt{d^2 - (R - r)^2} \\qquad \\text{touching outside: } 2\\sqrt{R r}",
      },
      authoredExample: {
        prompt: "Two circles of radii 11 cm and 4 cm have centres 25 cm apart. Find the length of a direct common tangent.",
        steps: [
          "\\(R - r = 7\\).",
          "\\(\\sqrt{25^2 - 7^2} = \\sqrt{625 - 49} = \\sqrt{576} = 24\\) cm.",
        ],
        answer: "24 cm",
      },
      selfCheckExample: {
        prompt: "Two circles of radii 25 cm and 9 cm touch each other on the outside. Find the length of their direct common tangent.",
        steps: ["\\(2\\sqrt{25 \\times 9} = 2 \\times 15 = 30\\) cm."],
        answer: "30 cm",
      },
      practiceSet: [
        {
          prompt: "Two circles of radii 9 cm and 4 cm have centres 13 cm apart. Find the length of a direct common tangent.",
          answer: "12 cm",
        },
        {
          prompt: "Two circles of radii 36 cm and 4 cm touch each other on the outside. Find the length of their direct common tangent.",
          answer: "24 cm",
        },
        {
          prompt: "Two circles touch on the outside and their direct common tangent is 24 cm. One radius is 16 cm. Find the other.",
          answer: "9 cm",
          method: "\\(16 r = 12^2 = 144\\).",
        },
      ],
      pyqExampleId: "fad04103-b4e6-4254-bd6c-bc75b20fb5e4",
      traps: [
        {
          title: "Using the sum of the radii for a direct tangent",
          body:
            "The direct tangent uses the DIFFERENCE of the radii, \\(R - r\\). The sum belongs to the transverse tangent.",
        },
        {
          title: "Using the shortcut when the circles do not touch",
          body:
            "\\(2\\sqrt{R r}\\) holds only when the circles touch on the outside. For circles apart, use \\(\\sqrt{d^2 - (R - r)^2}\\) with the given distance.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslcico-transverse",
      name: "Length of a transverse common tangent",
      intuition:
        "A transverse tangent crosses the line of centres between the circles. Slide it through one centre and the right triangle's short side becomes the sum of the radii, so the tangent is shorter than the direct one.",
      definition:
        "- **Transverse (internal) common tangent**: \\(\\sqrt{d^2 - (R + r)^2}\\).\n" +
        "- It exists only when the circles are apart, \\(d > R + r\\).\n" +
        "- Worked backwards: \\(d^2 = t^2 + (R + r)^2\\).\n" +
        "- For the same two circles the transverse tangent is always shorter than the direct one.\n" +
        "- **Fast route**: leave a surd as it is: \\(\\sqrt{d^2 - (R + r)^2}\\) often lands on \\(k\\sqrt{m}\\); pull out the largest square factor and match the options.",
      formula: {
        label: "Transverse common tangent",
        latex: "\\sqrt{d^2 - (R + r)^2} \\qquad d^2 = t^2 + (R + r)^2",
      },
      authoredExample: {
        prompt: "Two circles of radii 6 cm and 3 cm have centres 15 cm apart. Find the length of a transverse common tangent.",
        steps: [
          "\\(R + r = 9\\).",
          "\\(\\sqrt{15^2 - 9^2} = \\sqrt{225 - 81} = \\sqrt{144} = 12\\) cm.",
        ],
        answer: "12 cm",
      },
      selfCheckExample: {
        prompt: "Two circles of radii 9 cm and 6 cm have a transverse common tangent of 20 cm. How far apart are their centres?",
        steps: ["\\(d = \\sqrt{20^2 + 15^2} = \\sqrt{625} = 25\\) cm."],
        answer: "25 cm",
      },
      practiceSet: [
        {
          prompt: "Two circles of radii 5 cm and 2 cm have centres 25 cm apart. Find the length of a transverse common tangent.",
          answer: "24 cm",
        },
        {
          prompt: "Two circles of radius 4 cm each have centres 10 cm apart. Find the length of a transverse common tangent.",
          answer: "6 cm",
        },
        {
          prompt: "Two circles of radii 5 cm and 3 cm have centres 12 cm apart. Find the length of a transverse common tangent.",
          answer: "\\(4\\sqrt{5}\\) cm",
          method: "\\(\\sqrt{144 - 64} = \\sqrt{80}\\).",
        },
      ],
      pyqExampleId: "a8e41e30-8535-41a5-9583-b791d15f1ac7",
      traps: [
        {
          title: "Mixing up the two tangents",
          body:
            "Transverse means the tangent crosses between the circles, and it uses the SUM of the radii. Direct means both circles lie on one side, and it uses the difference.",
        },
        {
          title: "A transverse tangent longer than the direct one",
          body:
            "For the same pair of circles the transverse tangent is the shorter. If your transverse answer is longer than the direct one, you have swapped sum and difference.",
        },
      ],
    },
  ],
};
