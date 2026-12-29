import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_MP_PROJECTILE_NOTE: SubtopicNote = {
  subtopicName: "Projectile Motion",
  title: "Projectile Motion",
  oneLineDefinition:
    "Constant horizontal velocity, changing vertical velocity, and the formulas for time, height and range.",
  whyItMatters:
    "9 questions: 1 from KEAM Pharmacy and 8 from KEAM Engineering (3 from 2026). Resolve the starting velocity first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepmp-parts",
      name: "The two parts of the motion",
      intuition:
        "Gravity is vertical, so it cannot change the horizontal velocity. The time is always decided by the vertical part.",
      definition:
        "- \\(v_x=u\\cos\\theta\\) all the time, and \\(v_y=u\\sin\\theta-gt\\).\n" +
        "- At angle \\(\\phi\\) during the flight the speed is \\(\\dfrac{u\\cos\\theta}{\\cos\\phi}\\).\n" +
        "- On returning to the starting level, \\(v_x\\) is the same and \\(v_y\\) is reversed.\n" +
        "- Thrown horizontally from height \\(h\\): \\(t=\\sqrt{\\dfrac{2h}{g}}\\) and distance \\(ut\\).\n" +
        "- Path: \\(y=x\\tan\\theta-\\dfrac{gx^2}{2u^2\\cos^2\\theta}\\), a parabola. For \\(\\vec u=a\\hat i+b\\hat j\\) put \\(t=\\dfrac xa\\) in \\(y=bt-\\dfrac12gt^2\\).",
      visualizationSlug: "kin-projectile-parabola",
      formula: {
        label: "Horizontal throw",
        latex: "x=u\\sqrt{\\dfrac{2h}{g}}",
      },
      authoredExample: {
        prompt: "A stone is thrown horizontally at 12 m/s from a height of 20 m (\\(g=10\\)). Find how far from the foot it lands and its vertical velocity there.",
        steps: [
          "\\(t=\\sqrt{\\dfrac{40}{10}}=2\\) s.",
          "\\(x=12\\times2\\) and \\(v_y=10\\times2\\).",
        ],
        answer: "24 m and 20 m/s",
      },
      selfCheckExample: {
        prompt: "A body is thrown at 40 m/s at \\(60^\\circ\\). Find its speed when it moves at \\(45^\\circ\\).",
        steps: [
          "\\(v_x=40\\cos60^\\circ=20\\).",
          "\\(v\\cos45^\\circ=20\\).",
        ],
        answer: "\\(20\\sqrt2\\) m/s",
      },
      practiceSet: [
        { prompt: "Speed at the top, for 20 m/s at 60°?", answer: "10 m/s" },
        { prompt: "Acceleration at the top?", answer: "\\(g\\) downwards" },
        { prompt: "Time to fall 80 m (\\(g=10\\))?", answer: "4 s" },
        { prompt: "\\(u_y=20\\), \\(g=10\\): height after 1 s?", answer: "15 m" },
      ],
      pyqExampleId: "41f9cf2e-e6e1-4458-9db8-43c633f4c94d",
      traps: [
        {
          title: "Resolving again and again",
          body: "The horizontal velocity at \\(45^\\circ\\) and later at \\(30^\\circ\\) is the same number. Only the vertical part has changed.",
        },
        {
          title: "Height in the first second",
          body: "Use \\(u_yt-\\dfrac12gt^2\\) with the vertical part of the velocity. With the full velocity the height is too large.",
        },
        {
          title: "Horizontal speed does not change the time",
          body: "Two balls from the same height, one dropped and one thrown horizontally, land together.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepmp-range",
      name: "Time, height and range formulas",
      intuition:
        "The three formulas have the same \\(u\\) and \\(\\theta\\). So ratios remove \\(u\\) and \\(g\\), and only a function of the angle is left.",
      definition:
        "- \\(T=\\dfrac{2u\\sin\\theta}{g}\\), \\(H=\\dfrac{u^2\\sin^2\\theta}{2g}\\), \\(R=\\dfrac{u^2\\sin2\\theta}{g}\\).\n" +
        "- \\(\\dfrac HR=\\dfrac{\\tan\\theta}{4}\\).\n" +
        "- Angles \\(\\theta\\) and \\(90^\\circ-\\theta\\) give equal ranges.\n" +
        "- \\(R\\) is greatest at \\(45^\\circ\\): \\(\\dfrac{u^2}{g}\\).",
      formula: {
        label: "Height and range",
        latex: "\\dfrac HR=\\dfrac{\\tan\\theta}{4}",
      },
      authoredExample: {
        prompt: "For what angle is the range four times the greatest height?",
        steps: [
          "\\(\\dfrac HR=\\dfrac14=\\dfrac{\\tan\\theta}{4}\\).",
        ],
        answer: "\\(45^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "The range is 90 m for a speed of 30 m/s. Find the range at the same angle for 10 m/s.",
        steps: [
          "\\(R\\propto u^2\\): divide by 9.",
        ],
        answer: "10 m",
      },
      practiceSet: [
        { prompt: "Range at 20° equals the range at which other angle?", answer: "\\(70^\\circ\\)" },
        { prompt: "Greatest range for \\(u=20\\), \\(g=10\\)?", answer: "40 m" },
        { prompt: "Ratio of heights for 30° and 60°?", answer: "\\(1:3\\)" },
        { prompt: "Ratio of times for 30° and 90°?", answer: "\\(1:2\\)" },
      ],
      pyqExampleId: "681b2338-9177-4030-9aab-de164d6fe3b9",
      traps: [
        {
          title: "Same range, different time",
          body: "Angles \\(\\theta\\) and \\(90^\\circ-\\theta\\) share the range only. Their times are in the ratio \\(\\tan\\theta:1\\).",
        },
        {
          title: "Upside-down tangent",
          body: "\\(\\dfrac0{R}\\) has \\(\\dfrac{\\tan\\theta}{4}\\). Writing \\(\\dfrac RH\\) in its place inverts the answer.",
        },
        {
          title: "Range goes as the square",
          body: "Going from 40 to 50 m/s multiplies the range by \\(\\dfrac{25}{16}\\), not by \\(\\dfrac54\\).",
        },
      ],
    },
  ],
};
