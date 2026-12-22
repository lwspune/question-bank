import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_TR_APPLICATIONS_NOTE: SubtopicNote = {
  subtopicName: "Applications of Similarity",
  title: "Heights from Shadows with Similar Triangles",
  oneLineDefinition:
    "At one moment the sun's rays fall at the same angle everywhere, so an upright object and its shadow make a triangle similar to that of any other upright object.",
  whyItMatters:
    "1 question: the 2026 paper asked for the height of a tower from its shadow and the shadow of a pole measured at the same time.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmtr-shadows",
      name: "Height over shadow stays the same",
      intuition:
        "Stand a stick and a tower side by side in the sun. The taller one throws the longer shadow, and in exactly the same proportion. Height divided by shadow is the same number for both.",
      definition:
        "- The pole and the tower stand vertically, so each makes a right angle with the ground.\n" +
        "- At the same time the sun's rays make **equal angles** with the ground.\n" +
        "- So the two triangles (object, shadow, ray) are similar by **AA similarity**.\n" +
        "- Corresponding sides are in one ratio: \\(\\dfrac{\\text{height}_1}{\\text{shadow}_1} = \\dfrac{\\text{height}_2}{\\text{shadow}_2}\\).\n" +
        "- **Lamp post:** a person walks away from a lamp. The big triangle has the lamp post as height and (distance from the post + shadow) as base; the small one has the person and the shadow.\n" +
        "- Write the reason for similarity in your answer before the ratio.",
      formula: {
        label: "Height and shadow at the same time",
        latex: "\\frac{h_1}{s_1} = \\frac{h_2}{s_2}",
        symbols: [
          { symbol: "\\(h_1, h_2\\)", meaning: "heights of the two upright objects" },
          { symbol: "\\(s_1, s_2\\)", meaning: "lengths of their shadows at the same moment" },
        ],
      },
      authoredExample: {
        prompt: "A 2.5 m pole casts a shadow 3 m long. At the same time a building casts a shadow 18 m long. Find the height of the building.",
        steps: [
          "The sun's rays make equal angles with the ground and both objects are vertical, so the two triangles are similar (AA).",
          "Let the height be \\(h\\) m: \\(\\dfrac{h}{18} = \\dfrac{2.5}{3}\\).",
          "\\(h = \\dfrac{2.5 \\times 18}{3} = 15\\).",
        ],
        answer: "15 m",
      },
      selfCheckExample: {
        prompt: "A boy 1.5 m tall stands 4 m from the foot of a lamp post. The lamp is 4.5 m above the ground. Find the length of his shadow.",
        steps: [
          "Let the shadow be \\(x\\) m. The big triangle's base is \\(4 + x\\).",
          "\\(\\dfrac{4.5}{1.5} = \\dfrac{4 + x}{x}\\), so \\(3x = 4 + x\\).",
          "\\(2x = 4\\).",
        ],
        answer: "2 m",
      },
      practiceSet: [
        { prompt: "A 1.2 m stick casts a shadow 1.6 m long. At the same time a tree casts a shadow 24 m long. Find the height of the tree.", answer: "18 m" },
        { prompt: "A 9 m tower casts a shadow 6 m long. At the same time, how long is the shadow of a 3 m pole?", answer: "2 m" },
      ],
      pyqExampleId: "b06ea351-7e7f-4526-b2b4-a30844d857a4",
      traps: [
        {
          title: "Turning one ratio upside down",
          body: "Keep height over shadow on both sides of the equation. Height over shadow on one side and shadow over height on the other gives a wrong answer.",
        },
        {
          title: "No reason for the similar triangles",
          body: "Say why the triangles are similar: both objects are vertical and the sun's rays make equal angles at the same time. The bare ratio loses that step.",
        },
      ],
    },
  ],
};
