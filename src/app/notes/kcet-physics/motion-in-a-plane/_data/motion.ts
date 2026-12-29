import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_MP_MOTION_NOTE: SubtopicNote = {
  subtopicName: "Projectile and Circular Motion",
  title: "Projectile and Circular Motion",
  oneLineDefinition:
    "What stays constant in a projectile, how its height depends on the angle, and where the acceleration points on a circle.",
  whyItMatters:
    "5 questions, 4 of them EASY. Ask first which quantities stay the same.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpmp-projectile",
      name: "Projectile motion",
      intuition:
        "Gravity pulls only downwards. So the sideways motion goes on at a steady speed, while the vertical motion is that of a stone thrown straight up.",
      definition:
        "- \\(u_x=u\\cos\\theta\\) is constant. \\(u_y=u\\sin\\theta-gt\\).\n" +
        "- Greatest height \\(H=\\dfrac{u^2\\sin^2\\theta}{2g}\\).\n" +
        "- Range \\(R=\\dfrac{u^2\\sin2\\theta}{g}\\), greatest at \\(45^\\circ\\).\n" +
        "- Time of flight \\(T=\\dfrac{2u\\sin\\theta}{g}\\).\n" +
        "- Angles \\(\\theta\\) and \\(90^\\circ-\\theta\\) give the same range.",
      visualizationSlug: "kin-projectile-parabola",
      formula: {
        label: "Greatest height",
        latex: "H=\\dfrac{u^2\\sin^2\\theta}{2g}",
      },
      authoredExample: {
        prompt: "Two balls are thrown with the same speed at \\(30^\\circ\\) and \\(60^\\circ\\). Compare the greatest heights and the ranges.",
        steps: [
          "\\(\\sin^2\\): \\(\\dfrac14\\) and \\(\\dfrac34\\).",
          "\\(30^\\circ+60^\\circ=90^\\circ\\), so the ranges are equal.",
        ],
        answer: "Heights 1 : 3, ranges 1 : 1",
      },
      selfCheckExample: {
        prompt: "A ball is thrown at 20 m/s at \\(30^\\circ\\). Find the time of flight. (\\(g=10\\ m\\,s^{-2}\\))",
        steps: [
          "\\(\\dfrac{2\\times20\\times0.5}{10}\\).",
        ],
        answer: "2 s",
      },
      practiceSet: [
        { prompt: "Acceleration at the highest point?", answer: "g downwards" },
        { prompt: "Speed at the top for u = 10 m/s at 60°?", answer: "5 m/s" },
        { prompt: "Same speed, 20° and 70°: ratio of ranges?", answer: "1 : 1" },
        { prompt: "\\(R=4H\\) at which angle?", answer: "\\(45^\\circ\\)" },
      ],
      pyqExampleId: "f020e66d-e7c6-4ac6-b702-31a6a1e10403",
      traps: [
        {
          title: "Square the sine",
          body: "For \\(30^\\circ\\) and \\(45^\\circ\\) the sines are as \\(1:\\sqrt2\\), and the heights as \\(1:2\\). The square comes from \\(u_y^2\\).",
        },
        {
          title: "Which body is first",
          body: "\\(H_1:H_2=\\tan^2\\theta:1\\) for \\(\\theta\\) and \\(90^\\circ-\\theta\\). The option \\(\\tan\\theta:1\\) is the ratio of the times of flight.",
        },
        {
          title: "Equal ranges do not mean equal heights",
          body: "Angles that add up to \\(90^\\circ\\) give the same range, so \\(1:1\\) looks right. The question asked for heights.",
        },
        {
          title: "Average velocity changes too",
          body: "Between different pairs of points the average velocity is different. Only the horizontal component is the same everywhere.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpmp-circle",
      name: "Uniform circular motion",
      intuition:
        "The speed stays the same but the direction turns. A turning velocity needs an acceleration, and it points to the centre, because the body is always pulled away from the straight line.",
      definition:
        "- \\(a=\\dfrac{v^2}r=\\omega^2r\\), towards the centre.\n" +
        "- Circle \\((x-h)^2+(y-k)^2=r^2\\): centre \\((h,k)\\), radius \\(r\\).\n" +
        "- Direction of \\(\\vec a\\): from the particle to the centre.\n" +
        "- Over one full turn: displacement 0, average velocity 0, average acceleration 0.\n" +
        "- Average speed over one turn: \\(\\dfrac{2\\pi r}{T}\\), not 0.",
      visualizationSlug: "imat-circular-motion",
      formula: {
        label: "Centripetal acceleration",
        latex: "a=\\dfrac{v^2}{r}",
      },
      authoredExample: {
        prompt: "A particle moves on \\(x^2+(y-1)^2=9\\) at 6 m/s (SI units). Find its acceleration at its rightmost point.",
        steps: [
          "\\(r=3\\) m: \\(a=\\dfrac{36}{3}=12\\ m\\,s^{-2}\\).",
          "From the rightmost point the centre is to the left.",
        ],
        answer: "\\(-12\\hat i\\ m\\,s^{-2}\\)",
      },
      selfCheckExample: {
        prompt: "A body goes round a circle of radius 7 m in 11 s. Find its average speed over one turn. (\\(\\pi=\\dfrac{22}7\\))",
        steps: [
          "\\(\\dfrac{2\\times22\\times7}{7\\times11}\\).",
        ],
        answer: "4 m/s",
      },
      practiceSet: [
        { prompt: "Speed doubled, same circle: acceleration?", answer: "4 times" },
        { prompt: "Angle between velocity and acceleration?", answer: "90°" },
        { prompt: "Change in velocity over half a turn, speed v?", answer: "2v" },
        { prompt: "ω = 3 rad/s, r = 2 m. Acceleration?", answer: "\\(18\\ m\\,s^{-2}\\)" },
      ],
      pyqExampleId: "586f119e-a51a-480b-a78d-e749dab0fb8a",
      traps: [
        {
          title: "Radius from the equation",
          body: "25 is \\(r^2\\), so \\(r=5\\) m and \\(a=\\dfrac45\\). If you divide by 25 you get 0.16.",
        },
        {
          title: "Up, not down",
          body: "At the lowest point the centre is above, so the direction is \\(+\\hat j\\). \\(\\hat i\\) would belong to the leftmost point.",
        },
        {
          title: "The 2 only shifts the centre",
          body: "\\((x-2)^2\\) moves the circle to the right. It changes neither the radius nor the acceleration.",
        },
        {
          title: "Speed is not velocity",
          body: "After a full turn the average velocity is zero but the average speed is not. The question asked for the incorrect statement.",
        },
      ],
    },
  ],
};
