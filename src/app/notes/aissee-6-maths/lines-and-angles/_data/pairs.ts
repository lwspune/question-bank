import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_LI_PAIRS_NOTE: SubtopicNote = {
  subtopicName: "Complementary and Supplementary Angles",
  title: "Complementary and Supplementary Angles",
  oneLineDefinition:
    "Two angles that add to 90° are complementary and two that add to 180° are supplementary, so the complement of an angle is 90° minus it and the supplement is 180° minus it.",
  whyItMatters:
    "Ten questions, three EASY and seven MODERATE, and two or three in every paper since 2023. Four find a complement or a supplement, or judge statements about them, and six chain the steps: take a fraction of a right angle, find its complement, then its supplement, and sometimes name the type.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6lipa-complement",
      name: "Complement and supplement",
      intuition:
        "Two angles that fit together into a square corner are complementary: they add to 90°. Two that fit together into a straight line are supplementary: they add to 180°. So to find a partner angle, just take the angle away from 90° or from 180°.",
      definition:
        "- **Complementary**: add to **90°**. Complement of x = 90° − x.\n" +
        "- **Supplementary**: add to **180°**. Supplement of x = 180° − x.\n" +
        "- Memory aid: **C** for corner (90°), **S** for straight (180°).\n" +
        "- Two **acute** angles can be complementary; two **right** angles are supplementary.\n" +
        "- Two acute angles are **never** supplementary (they add to less than 180°), and two obtuse angles are never supplementary either (more than 180°).\n" +
        "- An acute and an obtuse angle can be supplementary but are **never complementary**.",
      formula: {
        label: "Complement and supplement",
        latex: "\\text{complement} = 90^\\circ - x, \\qquad \\text{supplement} = 180^\\circ - x",
        symbols: [{ symbol: "x", meaning: "the angle you are given" }],
      },
      authoredExample: {
        prompt: "An angle is \\(\\frac{2}{3}\\) of a straight angle. Find its supplement.",
        steps: [
          "The angle: \\(\\frac{2}{3} \\times 180^\\circ = 120^\\circ\\).",
          "Supplement: \\(180^\\circ - 120^\\circ = 60^\\circ\\).",
        ],
        answer: "60°",
      },
      selfCheckExample: {
        prompt: "Find the complement of 35°.",
        steps: ["90° − 35°."],
        answer: "55°",
      },
      practiceSet: [
        { prompt: "Find the supplement of 72°.", answer: "180° − 72° = 108°" },
        { prompt: "The complement of an angle is \\(\\frac{3}{5}\\) of a right angle. Find the angle.", answer: "The complement is 54°, so the angle is 90° − 54° = 36°" },
        { prompt: "Can two obtuse angles be supplementary?", answer: "No. Two obtuse angles add to more than 180°" },
        { prompt: "An angle is one-ninth of a straight angle. Find its complement.", answer: "180° ÷ 9 = 20°, so the complement is 70°" },
      ],
      pyqExampleId: "c5fd0562-af28-4921-99c5-3025363a44c6",
      traps: [
        {
          title: "Mixing up complement and supplement",
          body: "The complement uses 90°, the supplement 180°. The supplement of 50° is 130°; its complement is 40°.",
        },
        {
          title: "Answering with the given angle",
          body: "When the supplement of an angle is given and the angle is asked, take it away from 180°. If the supplement is 40°, the angle is 140°, not 40°.",
        },
        {
          title: "Calling any two acute angles supplementary",
          body: "Two acute angles add to less than 180°, so they can never be supplementary. Two right angles can.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6lipa-chain",
      name: "Chains: a fraction of an angle, its complement, its supplement",
      intuition:
        "These questions read like a chain of instructions. Start from the innermost words and work outwards: first find the angle described (such as one-third of a right angle), then its complement, then the supplement of that. Each step uses the answer of the step before.",
      definition:
        "- **Read from the inside out**: \"the supplement of the complement of A\" means find A, then its complement, then the supplement of that.\n" +
        "- Fractions of a right angle: **half = 45°**, a third = 30°, a fifth = 18°, a tenth = 9°.\n" +
        "- \"Three times of the half of a right angle\" is 3 × 45° = 135°.\n" +
        "- Shortcut: for an acute angle x, the **supplement of its complement is 90° + x**.\n" +
        "- If the question then asks the type, name the final angle (45° is both acute and half of a right angle).",
      formula: {
        label: "Supplement of the complement",
        latex: "180^\\circ - (90^\\circ - x) = 90^\\circ + x",
        symbols: [{ symbol: "x", meaning: "an acute angle" }],
      },
      authoredExample: {
        prompt: "Find the supplement of the complement of one-sixth of a straight angle.",
        steps: [
          "One-sixth of a straight angle: \\(180^\\circ \\div 6 = 30^\\circ\\).",
          "Its complement: \\(90^\\circ - 30^\\circ = 60^\\circ\\).",
          "The supplement of that: \\(180^\\circ - 60^\\circ = 120^\\circ\\). Check with the shortcut: \\(90^\\circ + 30^\\circ = 120^\\circ\\).",
        ],
        answer: "120°",
      },
      selfCheckExample: {
        prompt: "Find the complement of the supplement of 130°.",
        steps: ["The supplement of 130° is 50°; then take 50° from 90°."],
        answer: "40°",
      },
      practiceSet: [
        { prompt: "Find the supplement of the complement of 25°.", answer: "Complement 65°, supplement 115°" },
        { prompt: "Find the supplement of four-fifths of a right angle.", answer: "72°, so the supplement is 108°" },
        { prompt: "The supplement of an angle is 2 times 40°. Find the angle and name its type.", answer: "180° − 80° = 100°, obtuse" },
        { prompt: "Find the complement of the complement of 38°.", answer: "52°, then 38°" },
      ],
      pyqExampleId: "bf7989f8-67fc-4762-9dcc-70b4ee566307",
      traps: [
        {
          title: "Working from the outside in",
          body: "In \"the supplement of the complement of 15°\" the complement comes first: 75°, then the supplement 105°. Doing the supplement first gives nonsense.",
        },
        {
          title: "Taking a fraction of the wrong angle",
          body: "A right angle is 90° and a straight angle is 180°. One-fourth of a straight angle is 45°, but one-fourth of a right angle is 22½°.",
        },
        {
          title: "Picking only one true statement about the answer",
          body: "A 45° angle is acute and it is also half of a right angle. When a question lists several descriptions, check every one.",
        },
      ],
    },
  ],
};
