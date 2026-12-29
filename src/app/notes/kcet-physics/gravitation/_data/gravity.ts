import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_GR_GRAVITY_NOTE: SubtopicNote = {
  subtopicName: "Acceleration due to Gravity",
  title: "Acceleration due to Gravity",
  oneLineDefinition:
    "What decides g on a planet, and how gravity falls with height.",
  whyItMatters:
    "3 questions, 2 of them from 2026. Always measure the distance from the centre.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpgr-planet",
      name: "g on a planet and at a height",
      intuition:
        "The Earth pulls as if all its mass were at the centre. So what counts is how far you are from the centre. On a mountain you are hardly farther away, and \\(g\\) hardly changes.",
      definition:
        "- On the surface: \\(g=\\dfrac{GM}{R^2}=\\dfrac43\\pi G\\rho R\\).\n" +
        "- Same density: \\(g\\propto R\\). Same mass: \\(g\\propto\\dfrac1{R^2}\\).\n" +
        "- At height \\(h\\): \\(g'=\\dfrac{g}{(1+h/R)^2}\\).\n" +
        "- Small height only: \\(g'\\approx g\\left(1-\\dfrac{2h}R\\right)\\).\n" +
        "- At depth \\(d\\): \\(g'=g\\left(1-\\dfrac dR\\right)\\), and zero at the centre.",
      visualizationSlug: "cet-g-height-depth",
      formula: {
        label: "Gravity at a height",
        latex: "g'=\\dfrac{g}{\\left(1+\\dfrac hR\\right)^2}",
      },
      authoredExample: {
        prompt: "Find \\(g\\) at a height of \\(2R\\) above the surface of the Earth. (\\(g=9\\ m\\,s^{-2}\\) on the surface)",
        steps: [
          "Distance from the centre: \\(3R\\).",
          "\\(\\dfrac99\\).",
        ],
        answer: "\\(1\\ m\\,s^{-2}\\)",
      },
      selfCheckExample: {
        prompt: "A planet has the same radius as the Earth but 5 times its density. Find \\(g\\) there in terms of \\(g\\) on the Earth.",
        steps: [
          "\\(g\\propto\\rho R\\).",
        ],
        answer: "5g",
      },
      practiceSet: [
        { prompt: "g at height R?", answer: "g/4" },
        { prompt: "g at the depth R/2?", answer: "g/2" },
        { prompt: "Same mass, half the radius: g?", answer: "4 times" },
        { prompt: "Mass of a 6 kg body on the Moon?", answer: "6 kg" },
      ],
      pyqExampleId: "cbfc704e-8f85-4c4e-83c3-8052cbd3aa51",
      traps: [
        {
          title: "Do not use the short formula",
          body: "At \\(h=\\dfrac R2\\) the formula \\(1-\\dfrac{2h}R\\) gives zero, and zero was printed. It is good only when \\(h\\) is very small compared with \\(R\\).",
        },
        {
          title: "Same density or same mass",
          body: "With the same density a planet of twice the size has 8 times the mass. So \\(\\dfrac{8}{4}=2\\). If only the radius grew, \\(g\\) would fall to \\(\\dfrac g4\\).",
        },
        {
          title: "Height is not distance",
          body: "At a height of half the radius the distance from the centre is \\(\\dfrac{3R}2\\). Then \\(\\dfrac49\\times9.8\\approx4.4\\).",
        },
        {
          title: "Going down is different",
          body: "Below the surface \\(g\\) falls in a straight line, and only the mass inside your depth pulls. Do not use the formula for height.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpgr-weight",
      name: "Weight between the Earth and the Moon",
      intuition:
        "Two people pull a rope from opposite sides. As you leave the Earth, its pull becomes weak and the pull of the Moon grows. At one place they are equal, and you weigh nothing.",
      definition:
        "- Pull of a body: \\(\\dfrac{GMm}{r^2}\\). It never becomes exactly zero.\n" +
        "- Neutral point: \\(\\dfrac{M_1}{x^2}=\\dfrac{M_2}{(d-x)^2}\\).\n" +
        "- So \\(\\dfrac{x}{d-x}=\\sqrt{\\dfrac{M_1}{M_2}}\\).\n" +
        "- The neutral point is nearer to the lighter body.\n" +
        "- The size of the net force falls to zero there and then rises again.",
      formula: {
        label: "Neutral point",
        latex: "\\dfrac{x}{d-x}=\\sqrt{\\dfrac{M_1}{M_2}}",
      },
      authoredExample: {
        prompt: "Two stars have masses \\(M\\) and \\(16M\\) and are \\(d\\) apart. How far from the lighter star is the net pull zero?",
        steps: [
          "\\(\\dfrac{x}{d-x}=\\sqrt{\\dfrac1{16}}=\\dfrac14\\).",
          "\\(4x=d-x\\).",
        ],
        answer: "\\(\\dfrac d5\\)",
      },
      selfCheckExample: {
        prompt: "Equal masses are \\(d\\) apart. Where is the net pull on a third body zero?",
        steps: [
          "\\(x=d-x\\).",
        ],
        answer: "In the middle",
      },
      practiceSet: [
        { prompt: "Distance doubled: force?", answer: "1/4" },
        { prompt: "Both masses doubled, same distance: force?", answer: "4 times" },
        { prompt: "Is the neutral point nearer the Earth or the Moon?", answer: "The Moon" },
        { prompt: "Direction of the net force after it, going to the Moon?", answer: "Towards the Moon" },
      ],
      pyqExampleId: "5a6988bf-8934-4100-8d9f-28ef35da2977",
      traps: [
        {
          title: "Zero, then up again",
          body: "The curve must touch zero and rise to a smaller end value, because \\(g'\\) on the Moon is less than \\(g\\). Only curve C does both.",
        },
        {
          title: "The size is never negative",
          body: "Curve D goes below zero. That would show a direction, but weight as a size cannot be negative.",
        },
        {
          title: "Constant velocity does not remove the weight",
          body: "The ship moves without acceleration, so the passenger's weight here is just the net pull of the Earth and the Moon. Only the distance changes it.",
        },
      ],
    },
  ],
};
