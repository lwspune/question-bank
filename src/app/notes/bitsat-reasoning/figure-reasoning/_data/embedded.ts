import type { SubtopicNote } from "@/app/notes/_types";

export const BITR_FI_EMBEDDED_NOTE: SubtopicNote = {
  subtopicName: "Embedded Figures",
  title: "Embedded Figures",
  oneLineDefinition:
    "Finding a given shape hidden inside a bigger drawing.",
  whyItMatters:
    "6 questions, 1 of them EASY. Rotation is not allowed, so the lines must keep their direction.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitrfi-find",
      name: "Finding the hidden shape",
      intuition:
        "Do not look for the whole shape at once. Pick its most unusual line, find it in each option, and then check the other lines around it.",
      definition:
        "- **No rotation**: keep every line in the same direction and on the same side.\n" +
        "- **Extra lines are fine**: the option may have more lines around the shape.\n" +
        "- **All lines needed**: one missing or broken line rejects the option.\n" +
        "- **Start with slants**: slanting lines and steps are the quickest test.\n" +
        "- **Length matters**: a line that stops early does not count.",
      visualizationSlug: "ssc-t2-segment-digits",
      formula: {
        label: "Test for an option",
        latex: "\\text{every line of the shape}\\subseteq\\text{lines of the option}",
      },
      authoredExample: {
        prompt: "The shape to find is the letter L. Which holds it: a square with its sides, or a circle with one diameter?",
        steps: [
          "An L needs one upright line and one level line from its foot.",
          "The square has both in its left side and bottom side.",
        ],
        answer: "The square",
      },
      selfCheckExample: {
        prompt: "You must find a plus sign. An option has only two parallel slanting lines. Can it hold the plus?",
        steps: [
          "A plus needs an upright and a level line that cross.",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Does a square with both middle lines contain a plus sign?", answer: "Yes" },
        { prompt: "Is a turned shape allowed when rotation is not?", answer: "No" },
        { prompt: "Can the option have extra lines?", answer: "Yes" },
        { prompt: "One side of the shape is missing in an option. Keep it?", answer: "No" },
      ],
      pyqExampleId: "89083e64-164c-47f7-abad-52985d886b3e",
      traps: [
        {
          title: "Rotated or flipped copy",
          body: "An option may hold the shape mirrored or turned. It looks right at a glance, so compare which side each slant leans to.",
        },
        {
          title: "One short line",
          body: "Choices often differ by a line that stops halfway. Follow each line from end to end.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitrfi-absent",
      name: "Finding the part that is not there",
      intuition:
        "Now three options can be traced and one cannot. Check each option and tick it off; the one with an impossible line is the answer.",
      definition:
        "- **Read the word not**: you want the piece that cannot be traced.\n" +
        "- **Check contact**: a line that touches another in the piece must touch in the figure too.\n" +
        "- **Check gaps**: a shape standing free in the figure cannot sit on a line in the piece.\n" +
        "- **Sizes**: the piece must have the same proportions.",
      formula: {
        label: "For a not question",
        latex: "\\text{answer}=\\text{the piece with a line or contact not in the figure}",
      },
      authoredExample: {
        prompt: "A figure is a square with one diagonal. Which part is not in it: one side, one diagonal, or a circle?",
        steps: [
          "The figure has no curved line.",
        ],
        answer: "The circle",
      },
      selfCheckExample: {
        prompt: "A figure has a circle above a square with a gap between them. Can a piece showing the circle resting on the square be traced?",
        steps: [
          "The figure has a gap, the piece has contact.",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "In a not question, how many options are traceable out of 4?", answer: "3" },
        { prompt: "Does a free triangle in the figure match a triangle on a line?", answer: "No, if they touch in the piece" },
        { prompt: "Is a plus sign inside a square with one diagonal only?", answer: "No" },
        { prompt: "Read the question for which word?", answer: "not" },
      ],
      pyqExampleId: "8861c5f1-447c-4d4f-91c8-9a4030fd4013",
      traps: [
        {
          title: "Answering the usual way",
          body: "The first traceable option looks like a win. In a \"not embedded\" question it is the one to reject.",
        },
        {
          title: "Ignoring the gap",
          body: "Two shapes may be right on their own and wrong in how they sit together. Check where they touch.",
        },
      ],
    },
  ],
};
